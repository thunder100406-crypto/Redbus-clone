/* ==========================================================================
   MULTI-ROUTE COMPARISON & DIRECT CAB ENGINE
   ========================================================================== */

let masterRoutesData = [];
let currentRouteFilter = "All";

document.addEventListener("DOMContentLoaded", () => {
  initRouteOptionsApp();
});

async function initRouteOptionsApp() {
  try {
    let routes = [];
    try {
      const response = await fetch("data/route-options.json");
      if (response.ok) {
        const data = await response.json();
        routes = data.routes || [];
      }
    } catch (e) {
      console.warn("Using fallback route options dataset.");
    }

    if (!routes || routes.length === 0) {
      routes = getFallbackRoutesData();
    }

    masterRoutesData = routes;

    initRouteFilterChips();
    renderRouteCards(routes);
    setupRouteSearchListeners();

  } catch (err) {
    console.error("Error initializing route options:", err);
  }
}

// Render Filter Chips
function initRouteFilterChips() {
  const container = document.getElementById("route-filter-chips");
  if (!container) return;

  const categories = [
    { label: "All Routes", value: "All", icon: "fa-layer-group" },
    { label: "Direct Cab", value: "Direct Cab", icon: "fa-taxi" },
    { label: "CHEAPEST", value: "CHEAPEST", icon: "fa-tag" },
    { label: "FASTEST", value: "FASTEST", icon: "fa-bolt" },
    { label: "Via Tiruchirappalli", value: "Via Tiruchirappalli", icon: "fa-route" },
    { label: "Via Madurai", value: "Via Madurai", icon: "fa-route" },
    { label: "Via Karur", value: "Via Karur", icon: "fa-route" },
    { label: "Via Namakkal", value: "Via Namakkal", icon: "fa-route" },
    { label: "Via Dharapuram", value: "Via Dharapuram", icon: "fa-route" }
  ];

  let html = "";
  categories.forEach(cat => {
    const isActive = currentRouteFilter === cat.value ? "active" : "";
    html += `
      <button class="area-chip ${isActive}" onclick="filterRoutesByCategory('${cat.value}')">
        <i class="fa-solid ${cat.icon}"></i> ${cat.label}
      </button>
    `;
  });

  container.innerHTML = html;
}

function filterRoutesByCategory(category) {
  currentRouteFilter = category;
  initRouteFilterChips();

  let filtered = [...masterRoutesData];

  if (category === "Direct Cab") {
    filtered = filtered.filter(r => r.type === "Direct Cab");
  } else if (category === "CHEAPEST") {
    filtered = filtered.filter(r => r.badge === "CHEAPEST");
  } else if (category === "FASTEST") {
    filtered = filtered.filter(r => r.badge === "FASTEST");
  } else if (category.startsWith("Via ")) {
    filtered = filtered.filter(r => r.type === category);
  }

  renderRouteCards(filtered);
}

// Render Cards
function renderRouteCards(routes) {
  const container = document.getElementById("route-cards-container");
  const countEl = document.getElementById("routes-count-label");

  if (!container) return;

  if (countEl) {
    countEl.innerHTML = `Showing <strong style="color: var(--primary);">${routes.length} Travel Options</strong> for Pudukkottai ➔ Kodaikanal`;
  }

  if (routes.length === 0) {
    container.innerHTML = `
      <div class="glass-card" style="text-align: center; padding: 3rem; margin-top: 1rem;">
        <i class="fa-solid fa-route" style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;"></i>
        <h3>No matching route options found</h3>
        <p style="color: var(--text-muted);">Try selecting "All Routes" filter to see all connecting options.</p>
        <button onclick="filterRoutesByCategory('All')" class="btn btn-primary btn-sm" style="margin-top: 1rem;">View All Routes</button>
      </div>
    `;
    return;
  }

  container.innerHTML = routes.map(r => {
    const badgeHtml = r.badge ? `<span class="badge ${r.badgeClass || 'badge-primary'}" style="font-size: 0.72rem; padding: 0.25rem 0.6rem; font-weight: 800;"><i class="fa-solid fa-star"></i> ${r.badge}</span>` : '';
    const viaText = r.via ? `<span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600;">(Via ${r.via})</span>` : '';
    
    // Construct Waypoint Timeline String
    let waypointsHtml = `
      <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.4rem; font-size: 0.95rem; font-weight: 700; color: var(--secondary);">
        <span>${r.from}</span>
        ${r.via ? `<i class="fa-solid fa-chevron-right" style="font-size: 0.75rem; color: var(--primary);"></i> <span style="color: var(--primary);">${r.via}</span>` : ''}
        <i class="fa-solid fa-chevron-right" style="font-size: 0.75rem; color: var(--primary);"></i>
        <span>${r.to}</span>
      </div>
    `;

    return `
      <div class="glass-card area-bus-card" style="padding: 1.6rem; margin-bottom: 1.4rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); transition: all 0.3s ease;">
        <div style="display: grid; grid-template-columns: 1.4fr 1.2fr 1fr; gap: 1.5rem; align-items: center;">
          
          <!-- Column 1: Route Title & Waypoints -->
          <div>
            <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.3rem;">
              ${badgeHtml}
              <span class="badge badge-primary" style="font-size: 0.72rem; background: var(--secondary-light); color: var(--secondary); font-weight: 700;">
                <i class="fa-solid fa-van-shuttle"></i> ${r.mode}
              </span>
            </div>

            <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--text-dark); margin-bottom: 0.2rem;">
              ${r.title} ${viaText}
            </h3>

            ${waypointsHtml}
          </div>

          <!-- Column 2: Approx Travel Time & Specs -->
          <div style="background: var(--bg-main); padding: 0.9rem 1.2rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color); text-align: center;">
            <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Approx Travel Time</span>
            <div style="font-size: 1.4rem; font-weight: 800; color: var(--primary); margin-top: 0.1rem;">
              <i class="fa-solid fa-clock" style="font-size: 1.1rem; margin-right: 4px;"></i> ${r.approxTime}
            </div>
            <span style="font-size: 0.72rem; color: var(--success); font-weight: 700; display: block; margin-top: 0.2rem;">
              <i class="fa-solid fa-circle-check"></i> ${r.legs ? r.legs.length : 1} Leg Connection
            </span>
          </div>

          <!-- Column 3: Pricing & Action Button -->
          <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end;">
            <div style="font-size: 1.6rem; font-weight: 800; color: var(--primary);">${r.priceText}</div>
            <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700; margin-bottom: 0.8rem;">Onwards per traveller / cab</span>

            <button type="button" onclick="openRouteDetailsModal('${r.id}')" class="btn ${r.btnClass || 'btn-primary'} btn-sm" style="box-shadow: 0 4px 14px var(--primary-glow); width: 100%; text-align: center; white-space: nowrap;">
              ${r.btnText || 'BOOK CAB'} <i class="fa-solid fa-arrow-right" style="margin-left: 4px;"></i>
            </button>
          </div>

        </div>
      </div>
    `;
  }).join("");
}

// Modal Details Handler
function openRouteDetailsModal(routeId) {
  const route = masterRoutesData.find(r => r.id === routeId);
  if (!route) return;

  const modal = document.getElementById("route-details-modal");
  const content = document.getElementById("route-modal-body");
  if (!modal || !content) return;

  let legsHtml = "";
  if (route.legs) {
    legsHtml = route.legs.map((leg, idx) => `
      <div style="background: var(--bg-card); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color); margin-bottom: 0.8rem; display: flex; align-items: center; justify-content: space-between;">
        <div>
          <span style="font-size: 0.75rem; font-weight: 800; color: var(--primary);">LEG ${idx + 1}</span>
          <h4 style="font-size: 0.98rem; font-weight: 800; margin: 0.1rem 0;">${leg.from} ➔ ${leg.to}</h4>
          <span style="font-size: 0.82rem; color: var(--text-muted);">${leg.mode} • Duration: ${leg.duration}</span>
        </div>
        <div style="font-size: 1.1rem; font-weight: 800; color: var(--secondary);">${leg.fare || leg.distance}</div>
      </div>
    `).join("");
  }

  content.innerHTML = `
    <div style="margin-bottom: 1.2rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.4rem;">
        ${route.badge ? `<span class="badge ${route.badgeClass}"><i class="fa-solid fa-star"></i> ${route.badge}</span>` : ''}
        <span class="badge badge-primary">${route.mode}</span>
      </div>
      <h2 style="font-size: 1.4rem; font-weight: 800; color: var(--text-dark); margin: 0;">${route.title}</h2>
      <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.2rem;">${route.from} to ${route.to} (${route.approxTime})</p>
    </div>

    <div style="margin-bottom: 1.5rem;">
      <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--secondary); margin-bottom: 0.8rem;">ROUTE CONNECTION LEGS:</h4>
      ${legsHtml}
    </div>

    <div style="background: var(--primary-light); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--primary-glow); margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700;">TOTAL ESTIMATED FARE</span>
        <div style="font-size: 1.5rem; font-weight: 800; color: var(--primary);">${route.priceText} Onwards</div>
      </div>
      <a href="seat-selection.html?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}" class="btn btn-primary">
        Book ${route.type === 'Direct Cab' ? 'Cab Now' : 'Connecting Ticket'} <i class="fa-solid fa-arrow-right"></i>
      </a>
    </div>
  `;

  modal.style.display = "flex";
}

function closeRouteModal() {
  const modal = document.getElementById("route-details-modal");
  if (modal) modal.style.display = "none";
}

function setupRouteSearchListeners() {
  const searchInput = document.getElementById("route-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      const filtered = masterRoutesData.filter(r => 
        r.title.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q) ||
        (r.via && r.via.toLowerCase().includes(q))
      );
      renderRouteCards(filtered);
    });
  }
}

// Fallback Routes Dataset
function getFallbackRoutesData() {
  return [
    {
      id: "RTE-CAB-01",
      from: "Pudukkottai",
      via: null,
      to: "Kodaikanal",
      title: "Direct Cab",
      type: "Direct Cab",
      badge: "RECOMMENDED",
      badgeClass: "badge-primary",
      approxTime: "5h 50m",
      price: 4300,
      priceText: "₹4,300",
      mode: "Private Cab / SUV",
      legs: [{ from: "Pudukkottai", to: "Kodaikanal", mode: "Private AC Cab", duration: "5h 50m", distance: "215 km" }],
      btnText: "BOOK CAB",
      btnClass: "btn-primary"
    },
    {
      id: "RTE-TPJ-01",
      from: "Pudukkottai",
      via: "Tiruchirappalli",
      to: "Kodaikanal",
      title: "Via Tiruchirappalli",
      type: "Via Tiruchirappalli",
      badge: "CHEAPEST",
      badgeClass: "badge-success",
      approxTime: "5h 57m",
      price: 664,
      priceText: "₹664",
      mode: "Express Bus + Connecting Bus",
      legs: [
        { from: "Pudukkottai", to: "Tiruchirappalli", mode: "TNSTC Express Bus", duration: "1h 15m", fare: "₹64" },
        { from: "Tiruchirappalli", to: "Kodaikanal", mode: "Direct Hill Bus", duration: "4h 42m", fare: "₹600" }
      ],
      btnText: "View Details",
      btnClass: "btn-outline"
    }
  ];
}
