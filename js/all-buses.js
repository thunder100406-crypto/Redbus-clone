/* ==========================================================================
   ALL TAMIL NADU BUSES & PLACES EXPLORER ENGINE
   ========================================================================== */

let allTNPlaces = [];
let allTNBuses = [];
let activeTNPlace = "All Places";

document.addEventListener("DOMContentLoaded", () => {
  initAllBusesApp();
});

async function initAllBusesApp() {
  try {
    let tnData = { placesTN: [], buses: [] };
    try {
      const resp = await fetch("data/tn-buses.json");
      if (resp.ok) {
        tnData = await resp.json();
      }
    } catch (e) {
      console.warn("Using local TN dataset fallback.");
    }

    allTNPlaces = tnData.placesTN || getFallbackTNPlaces();
    allTNBuses = tnData.buses || getFallbackTNBuses();

    renderTNPlacesChips();
    renderAllBusesFeed(allTNBuses);
    setupTNListeners();

  } catch (err) {
    console.error("Error initializing Tamil Nadu network browser:", err);
  }
}

// Render Places Quick Chips
function renderTNPlacesChips() {
  const container = document.getElementById("tn-places-chips");
  if (!container) return;

  let html = `
    <button class="area-chip ${activeTNPlace === 'All Places' ? 'active' : ''}" onclick="selectTNPlaceChip('All Places')">
      <i class="fa-solid fa-map"></i> All Places (${allTNPlaces.length})
    </button>
  `;

  allTNPlaces.forEach(place => {
    const isActive = activeTNPlace === place ? "active" : "";
    html += `
      <button class="area-chip ${isActive}" onclick="selectTNPlaceChip('${place.replace(/'/g, "\\'")}')">
        <i class="fa-solid fa-location-dot"></i> ${place}
      </button>
    `;
  });

  container.innerHTML = html;
}

function selectTNPlaceChip(placeName) {
  activeTNPlace = placeName;
  renderTNPlacesChips();
  filterAndRenderTNBuses();
}

// Filter and Render
function filterAndRenderTNBuses() {
  const searchInput = document.getElementById("tn-search-input");
  const query = searchInput ? searchInput.value.toLowerCase().trim() : "";

  let filtered = [...allTNBuses];

  // Filter by selected place
  if (activeTNPlace !== "All Places") {
    filtered = filtered.filter(b => 
      b.from.toLowerCase() === activeTNPlace.toLowerCase() ||
      b.to.toLowerCase() === activeTNPlace.toLowerCase()
    );

    // If exact static count is small, generate additional dynamic buses for the selected place
    if (filtered.length < 5) {
      filtered = [...filtered, ...generateDynamicTNBuses(activeTNPlace)];
    }
  }

  // Filter by query string
  if (query) {
    filtered = filtered.filter(b => 
      b.name.toLowerCase().includes(query) ||
      b.from.toLowerCase().includes(query) ||
      b.to.toLowerCase().includes(query) ||
      b.operator.toLowerCase().includes(query)
    );
  }

  renderAllBusesFeed(filtered);
}

// Render Buses Feed
function renderAllBusesFeed(buses) {
  const container = document.getElementById("tn-buses-feed-container");
  const countEl = document.getElementById("tn-buses-count-label");

  if (!container) return;

  if (countEl) {
    countEl.innerHTML = `Showing <strong style="color: var(--primary);">${buses.length} Active Buses</strong> in Tamil Nadu Network <span>(${activeTNPlace})</span>`;
  }

  if (buses.length === 0) {
    container.innerHTML = `
      <div class="glass-card" style="text-align: center; padding: 3.5rem; margin-top: 1rem;">
        <i class="fa-solid fa-bus-slash" style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;"></i>
        <h3>No direct buses found for "${activeTNPlace}"</h3>
        <p style="color: var(--text-muted); max-width: 460px; margin: 0.5rem auto 1.5rem;">
          Try searching another place or select "All Places" to see available Tamil Nadu express buses.
        </p>
        <button onclick="selectTNPlaceChip('All Places')" class="btn btn-primary btn-sm">View All Tamil Nadu Buses</button>
      </div>
    `;
    return;
  }

  const formatCurrency = window.formatCurrency || ((amt) => `₹${amt}`);

  container.innerHTML = buses.map(bus => {
    const origPrice = bus.originalPrice || Math.round(bus.price * 1.25);
    const discountPct = Math.round(((origPrice - bus.price) / origPrice) * 100);

    return `
      <div class="glass-card area-bus-card" style="padding: 1.6rem; margin-bottom: 1.4rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); transition: all 0.3s ease;">
        <div style="display: grid; grid-template-columns: 1.4fr 1.2fr 1fr; gap: 1.5rem; align-items: center;">
          
          <!-- Column 1: Operator & Route info -->
          <div>
            <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.4rem; flex-wrap: wrap;">
              <span class="badge badge-success" style="font-size: 0.72rem; padding: 0.25rem 0.6rem;">
                <i class="fa-solid fa-circle-check"></i> ${bus.isAC ? 'A/C Certified' : 'Non-A/C Express'}
              </span>
              <span class="badge badge-primary" style="font-size: 0.72rem; background: var(--secondary-light); color: var(--secondary); font-weight: 700;">
                <i class="fa-solid fa-location-dot"></i> ${bus.boardingArea || bus.from}
              </span>
            </div>

            <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--text-dark); margin-bottom: 0.2rem;">${bus.name}</h3>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">
              ${bus.type} • ${bus.operator}
            </p>

            <div style="font-size: 0.85rem; font-weight: 700; color: var(--secondary);">
              📍 Route: <span style="color: var(--primary);">${bus.from} ➔ ${bus.to}</span>
            </div>
          </div>

          <!-- Column 2: Timings -->
          <div style="display: flex; align-items: center; justify-content: center; gap: 1rem; text-align: center; background: var(--bg-main); padding: 0.9rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
            <div>
              <span style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">${bus.departureTime}</span>
              <p style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">${bus.from}</p>
            </div>

            <div style="display: flex; flex-direction: column; align-items: flex-end; align-items: center;">
              <span style="font-size: 0.7rem; color: var(--primary); font-weight: 800;">${bus.duration || '08h 30m'}</span>
              <div style="width: 60px; height: 2px; background: var(--primary); position: relative; margin: 3px 0;">
                <div style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary); position: absolute; top: -2px; left: 0;"></div>
                <div style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary); position: absolute; top: -2px; right: 0;"></div>
              </div>
              <span style="font-size: 0.68rem; color: var(--success); font-weight: 700;">Daily Service</span>
            </div>

            <div>
              <span style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">${bus.arrivalTime}</span>
              <p style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">${bus.to}</p>
            </div>
          </div>

          <!-- Column 3: Price & CTAs -->
          <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end;">
            <div style="display: flex; align-items: baseline; gap: 0.5rem; flex-wrap: wrap; justify-content: flex-end;">
              <span style="font-size: 0.9rem; color: var(--text-light); text-decoration: line-through; font-weight: 600;">${formatCurrency(origPrice)}</span>
              <span class="badge badge-success" style="font-size: 0.7rem; padding: 0.15rem 0.4rem; font-weight: 800;">${discountPct}% OFF</span>
              <span style="font-size: 1.5rem; font-weight: 800; color: var(--primary);">${formatCurrency(bus.price)}</span>
            </div>

            <span style="font-size: 0.75rem; color: var(--warning); font-weight: 700; margin-bottom: 0.8rem;">
              🔥 ${bus.availableSeats || 18} Seats Available
            </span>

            <div style="display: flex; gap: 0.6rem; width: 100%;">
              <a href="bus-location.html?busId=${bus.id}" class="btn btn-outline btn-sm" style="flex: 1; text-align: center; font-size: 0.8rem; padding: 0.4rem 0.6rem;">
                <i class="fa-solid fa-location-crosshairs" style="color: var(--primary);"></i> Track Live
              </a>
              <a href="seat-selection.html?busId=${bus.id}&from=${encodeURIComponent(bus.from)}&to=${encodeURIComponent(bus.to)}" class="btn btn-primary btn-sm" style="flex: 1.2; box-shadow: 0 4px 14px var(--primary-glow); text-align: center; font-size: 0.82rem; padding: 0.4rem 0.6rem;">
                Book Seat <i class="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

        </div>
      </div>
    `;
  }).join("");
}

// Generate Dynamic Buses for Any Tamil Nadu Place
function generateDynamicTNBuses(place) {
  const popularDests = ["Chennai", "Madurai", "Coimbatore", "Tiruchirappalli", "Salem", "Tirunelveli", "Dindigul", "Rameshwaram", "Ooty", "Kodaikanal"];
  const operators = ["SETC Express", "TNSTC Volvo", "Parveen Travels", "SRM Transports", "Vignesh TAT", "Universal Travels", "Rathi Meena"];
  
  const generated = [];
  for (let i = 0; i < 4; i++) {
    const dest = popularDests[(i * 3) % popularDests.length];
    if (dest.toLowerCase() === place.toLowerCase()) continue;

    const op = operators[i % operators.length];
    const basePrice = 350 + (i * 120);

    generated.push({
      id: `TN-DYN-${place.substring(0, 3).toUpperCase()}-${101 + i}`,
      name: `${op} ${i % 2 === 0 ? 'AC Sleeper' : 'Express Seater'}`,
      operator: op,
      type: `${i % 2 === 0 ? 'A/C Sleeper (2+1)' : 'Non-A/C Seater (2+2)'}`,
      isAC: i % 2 === 0,
      isSleeper: i % 2 === 0,
      departureTime: `2${i}:15`,
      arrivalTime: `0${i + 5}:30`,
      duration: `07h 45m`,
      price: basePrice,
      originalPrice: Math.round(basePrice * 1.25),
      rating: 4.6,
      availableSeats: 14 + (i * 4),
      from: place,
      to: dest,
      boardingArea: `${place} Central Stand`
    });
  }
  return generated;
}

// Setup Event Listeners
function setupTNListeners() {
  const searchInput = document.getElementById("tn-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", filterAndRenderTNBuses);
  }

  const acOnly = document.getElementById("tn-filter-ac");
  const sleeperOnly = document.getElementById("tn-filter-sleeper");

  if (acOnly) acOnly.addEventListener("change", () => {
    let filtered = [...allTNBuses];
    if (acOnly.checked) filtered = filtered.filter(b => b.isAC);
    renderAllBusesFeed(filtered);
  });

  if (sleeperOnly) sleeperOnly.addEventListener("change", () => {
    let filtered = [...allTNBuses];
    if (sleeperOnly.checked) filtered = filtered.filter(b => b.isSleeper);
    renderAllBusesFeed(filtered);
  });
}

function getFallbackTNPlaces() {
  return ["Chennai", "Madurai", "Coimbatore", "Tiruchirappalli", "Salem", "Tirunelveli", "Dindigul", "Thanjavur", "Pudukkottai", "Kodaikanal", "Ooty", "Rameshwaram"];
}

function getFallbackTNBuses() {
  return [
    {
      id: "TN-101",
      name: "SETC Ultra Deluxe AC Sleeper",
      operator: "SETC Tamil Nadu",
      type: "AC Sleeper 2+1",
      isAC: true,
      isSleeper: true,
      departureTime: "21:00",
      arrivalTime: "05:30",
      duration: "8h 30m",
      price: 850,
      originalPrice: 1100,
      rating: 4.6,
      availableSeats: 18,
      from: "Chennai",
      to: "Madurai",
      boardingArea: "Koyambedu Omni Stand"
    }
  ];
}
