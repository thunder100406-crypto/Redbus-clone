/* ==========================================================================
   AREA BUSES FINDER ENGINE - LIVE LOCALITY BUS SCHEDULE & BOARDING TRACKER
   ========================================================================== */

// --- MASTER DATASTORE: CITIES & LOCAL BOARDING POINTS ---
const AREA_DATASTORE = {
  "Chennai": [
    { id: "chn-koyambedu", name: "Koyambedu Omni Bus Stand", code: "KOY", popularity: "High", busesPassing: 45, areaZone: "Central Chennai" },
    { id: "chn-guindy", name: "Guindy TVK Industrial Estate / Metro", code: "GND", popularity: "High", busesPassing: 38, areaZone: "South Chennai" },
    { id: "chn-tambaram", name: "Tambaram West Bus Stop / MEPZ", code: "TBM", popularity: "High", busesPassing: 42, areaZone: "South Chennai Suburbs" },
    { id: "chn-porur", name: "Porur Toll Gate / Signal", code: "POR", popularity: "Medium", busesPassing: 26, areaZone: "West Chennai" },
    { id: "chn-velachery", name: "Velachery Railway Station / Vijaya Nagar", code: "VLC", popularity: "Medium", busesPassing: 19, areaZone: "South Chennai" },
    { id: "chn-egmore", name: "Egmore Railway Station / Fountain Plaza", code: "EGM", popularity: "Medium", busesPassing: 22, areaZone: "Central Chennai" },
    { id: "chn-maduravoyal", name: "Maduravoyal Bypass Junction", code: "MAD", popularity: "Medium", busesPassing: 30, areaZone: "West Chennai" },
    { id: "chn-perungalathur", name: "Perungalathur Bus Stop", code: "PGL", popularity: "High", busesPassing: 44, areaZone: "South Suburbs" }
  ],
  "Dindigul": [
    { id: "din-busstand", name: "Dindigul Central Bus Stand", code: "DGL-CBS", popularity: "High", busesPassing: 28, areaZone: "Town Center" },
    { id: "din-bypass", name: "Dindigul Bypass / Palani Road Collectorate", code: "DGL-BYP", popularity: "High", busesPassing: 34, areaZone: "Highway Junction" },
    { id: "din-thadikombu", name: "Thadikombu Road Junction", code: "DGL-TDK", popularity: "Medium", busesPassing: 18, areaZone: "North Dindigul" },
    { id: "din-nethaji", name: "Nethaji Nagar Bus Stop", code: "DGL-NTJ", popularity: "Low", busesPassing: 12, areaZone: "East Dindigul" }
  ],
  "Bengaluru": [
    { id: "blr-majestic", name: "Kempegowda Bus Station (Majestic)", code: "MAJ", popularity: "High", busesPassing: 60, areaZone: "Central Bengaluru" },
    { id: "blr-silkboard", name: "Central Silk Board Junction", code: "CSB", popularity: "High", busesPassing: 55, areaZone: "South Bengaluru" },
    { id: "blr-madiwala", name: "Madiwala Police Station / St. John's", code: "MDW", popularity: "High", busesPassing: 50, areaZone: "South-East Bengaluru" },
    { id: "blr-ecity", name: "Electronic City Toll Gate Phase 1", code: "ECE", popularity: "High", busesPassing: 42, areaZone: "South Bengaluru" },
    { id: "blr-tin-factory", name: "Tin Factory / KR Puram Station", code: "TNF", popularity: "High", busesPassing: 48, areaZone: "East Bengaluru" },
    { id: "blr-hebbal", name: "Hebbal Flyover Bus Stop", code: "HBL", popularity: "Medium", busesPassing: 35, areaZone: "North Bengaluru" }
  ],
  "Mumbai": [
    { id: "bom-dadar", name: "Dadar TT Circle / Asiad Bus Terminus", code: "DDR", popularity: "High", busesPassing: 52, areaZone: "Central Mumbai" },
    { id: "bom-borivali", name: "Borivali East (National Park / Nancy Colony)", code: "BVI", popularity: "High", busesPassing: 48, areaZone: "Western Suburbs" },
    { id: "bom-thane", name: "Thane West (Kopri / Nitin Company Junction)", code: "TNE", popularity: "High", busesPassing: 40, areaZone: "Thane Region" },
    { id: "bom-andheri", name: "Andheri East (Bisleri Compound / Highway)", code: "ADH", popularity: "Medium", busesPassing: 32, areaZone: "Western Suburbs" },
    { id: "bom-vashi", name: "Vashi Highway / Plaza Bus Stop", code: "VSH", popularity: "High", busesPassing: 38, areaZone: "Navi Mumbai" }
  ],
  "Delhi": [
    { id: "del-anandvihar", name: "Anand Vihar ISBT / Metro Station", code: "ANV", popularity: "High", busesPassing: 65, areaZone: "East Delhi" },
    { id: "del-kashmirigate", name: "Kashmere Gate ISBT Platform 4", code: "KSM", popularity: "High", busesPassing: 70, areaZone: "North Delhi" },
    { id: "del-dhaulakuan", name: "Dhaula Kuan Metro Bus Stop", code: "DKN", popularity: "High", busesPassing: 45, areaZone: "South-West Delhi" },
    { id: "del-nizamuddin", name: "Sarai Kale Khan ISBT / Nizamuddin", code: "SKK", popularity: "High", busesPassing: 50, areaZone: "South Delhi" },
    { id: "del-rkpuram", name: "RK Puram Sector 1 Bus Hub", code: "RKP", popularity: "Medium", busesPassing: 25, areaZone: "South Delhi" }
  ],
  "Coimbatore": [
    { id: "cbe-gandhipuram", name: "Gandhipuram Central Bus Stand", code: "GDP", popularity: "High", busesPassing: 36, areaZone: "Central Coimbatore" },
    { id: "cbe-singanallur", name: "Singanallur Bus Stand", code: "SNG", popularity: "High", busesPassing: 30, areaZone: "East Coimbatore" },
    { id: "cbe-hopecollege", name: "Hope College Bus Stop", code: "HPC", popularity: "Medium", busesPassing: 22, areaZone: "Avinashi Road" }
  ],
  "Hyderabad": [
    { id: "hyd-mgbs", name: "Mahatma Gandhi Bus Station (MGBS)", code: "MGB", popularity: "High", busesPassing: 58, areaZone: "Central Hyderabad" },
    { id: "hyd-ameerpet", name: "Ameerpet Metro Station Bus Stop", code: "AMP", popularity: "High", busesPassing: 42, areaZone: "Central Hyderabad" },
    { id: "hyd-kukatpally", name: "Kukatpally Housing Board (KPHB)", code: "KPH", popularity: "High", busesPassing: 49, areaZone: "North-West Hyderabad" },
    { id: "hyd-gachibowli", name: "Gachibowli Outer Ring Road Signal", code: "GCB", popularity: "High", busesPassing: 35, areaZone: "IT Corridor" }
  ]
};

// State Store
let currentCity = "Chennai";
let currentArea = "All";
let areaBusesList = [];

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const cityQuery = urlParams.get("city");
  const areaQuery = urlParams.get("area");

  if (cityQuery && AREA_DATASTORE[cityQuery]) {
    currentCity = cityQuery;
  }
  if (areaQuery) {
    currentArea = areaQuery;
  }

  initAreaUI();
  fetchAndRenderAreaBuses();
});

// Initialize UI Selectors and Chips
function initAreaUI() {
  const citySelect = document.getElementById("area-city-select");
  const areaSelect = document.getElementById("area-locality-select");
  const areaChipsContainer = document.getElementById("area-quick-chips");
  const searchInput = document.getElementById("area-search-input");

  if (citySelect) {
    citySelect.value = currentCity;
    citySelect.addEventListener("change", (e) => {
      currentCity = e.target.value;
      currentArea = "All";
      populateLocalitySelect();
      renderAreaChips();
      fetchAndRenderAreaBuses();
    });
  }

  populateLocalitySelect();
  renderAreaChips();

  if (areaSelect) {
    areaSelect.addEventListener("change", (e) => {
      currentArea = e.target.value;
      renderAreaChips();
      fetchAndRenderAreaBuses();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      fetchAndRenderAreaBuses();
    });
  }

  // Geolocation Button Listener
  const geoBtn = document.getElementById("detect-location-btn");
  if (geoBtn) {
    geoBtn.addEventListener("click", detectUserLocation);
  }

  // Setup Filters
  setupAreaFilterListeners();
}

// Populate Area Dropdown for selected city
function populateLocalitySelect() {
  const areaSelect = document.getElementById("area-locality-select");
  if (!areaSelect) return;

  const areas = AREA_DATASTORE[currentCity] || [];
  let optionsHtml = `<option value="All">📍 All Localities & Stops in ${currentCity}</option>`;

  areas.forEach(a => {
    const selectedAttr = (a.name === currentArea || a.id === currentArea) ? "selected" : "";
    optionsHtml += `<option value="${a.name}" ${selectedAttr}>${a.name} (${a.code})</option>`;
  });

  areaSelect.innerHTML = optionsHtml;
}

// Render Quick Pills / Chips for Area
function renderAreaChips() {
  const container = document.getElementById("area-quick-chips");
  if (!container) return;

  const areas = AREA_DATASTORE[currentCity] || [];
  let chipsHtml = `
    <button class="area-chip ${currentArea === 'All' ? 'active' : ''}" onclick="selectAreaChip('All')">
      <i class="fa-solid fa-layer-group"></i> All Areas
    </button>
  `;

  areas.forEach(a => {
    const isActive = currentArea === a.name;
    chipsHtml += `
      <button class="area-chip ${isActive ? 'active' : ''}" onclick="selectAreaChip('${a.name.replace(/'/g, "\\'")}')">
        <i class="fa-solid fa-location-dot"></i> ${a.name.split('/')[0]}
      </button>
    `;
  });

  container.innerHTML = chipsHtml;
}

function selectAreaChip(areaName) {
  currentArea = areaName;
  const areaSelect = document.getElementById("area-locality-select");
  if (areaSelect) areaSelect.value = areaName;
  renderAreaChips();
  fetchAndRenderAreaBuses();
}

// HTML5 Geolocation Detector
function detectUserLocation() {
  const statusEl = document.getElementById("geo-status-msg");
  if (!navigator.geolocation) {
    if (statusEl) statusEl.textContent = "Geolocation is not supported by your browser.";
    return;
  }

  if (statusEl) {
    statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Detecting nearby boarding points...`;
    statusEl.style.color = "var(--primary)";
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      // Mock reverse geocode fallback to default city or nearest area
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      
      // Default auto switch to Chennai - Koyambedu or nearest available hub
      currentCity = "Chennai";
      currentArea = "Koyambedu Omni Bus Stand";
      
      const citySelect = document.getElementById("area-city-select");
      if (citySelect) citySelect.value = currentCity;
      populateLocalitySelect();
      renderAreaChips();
      fetchAndRenderAreaBuses();

      if (statusEl) {
        statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> Found nearest boarding area: <strong>${currentArea} (${currentCity})</strong>`;
        statusEl.style.color = "var(--success)";
      }
    },
    (error) => {
      if (statusEl) {
        statusEl.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> Location access denied. Defaulting to ${currentCity}.`;
        statusEl.style.color = "var(--warning)";
      }
    },
    { timeout: 8000 }
  );
}

// Generate / Query Buses for Selected Area & City
function fetchAndRenderAreaBuses() {
  const masterBuses = JSON.parse(localStorage.getItem("busgo_buses") || "[]");
  
  // Get default city buses
  let cityBuses = masterBuses.filter(b => 
    b.from.toLowerCase() === currentCity.toLowerCase() || 
    b.to.toLowerCase() === currentCity.toLowerCase()
  );

  // If no buses, generate dynamic list with boarding points
  if (cityBuses.length === 0) {
    cityBuses = generateAreaMockBuses(currentCity);
  } else {
    // Enrich with area boarding data if missing
    cityBuses = cityBuses.map((b, idx) => {
      const areaList = AREA_DATASTORE[currentCity] || [{ name: `${currentCity} Central Bus Stop` }];
      const pickupAreaObj = areaList[idx % areaList.length];
      return {
        ...b,
        boardingArea: pickupAreaObj.name,
        areaCode: pickupAreaObj.code || "HUB",
        pickupTime: adjustTimeOffset(b.departureTime, idx * 10),
        status: getLiveStatusBadge(b.departureTime)
      };
    });
  }

  // Filter by Area if not 'All'
  let filtered = [...cityBuses];
  if (currentArea && currentArea !== "All") {
    filtered = filtered.filter(b => 
      b.boardingArea.toLowerCase().includes(currentArea.toLowerCase()) ||
      currentArea.toLowerCase().includes(b.boardingArea.toLowerCase())
    );
    // If exact filter yields empty, show all city buses but mark the primary area
    if (filtered.length === 0) {
      filtered = cityBuses.map(b => ({ ...b, boardingArea: currentArea }));
    }
  }

  // Text search filter
  const searchInput = document.getElementById("area-search-input");
  if (searchInput && searchInput.value.trim() !== "") {
    const query = searchInput.value.toLowerCase().trim();
    filtered = filtered.filter(b => 
      b.name.toLowerCase().includes(query) ||
      b.operator.toLowerCase().includes(query) ||
      b.to.toLowerCase().includes(query) ||
      b.boardingArea.toLowerCase().includes(query)
    );
  }

  areaBusesList = filtered;
  renderAreaBusResults(filtered);
  renderAreaGuide(currentCity, currentArea);
}

// Generate Mock Area Buses dynamically for any city
function generateAreaMockBuses(city) {
  const destinations = {
    "Chennai": ["Dindigul", "Coimbatore", "Bengaluru", "Kochi", "Madurai", "Tiruchirappalli", "Salem"],
    "Dindigul": ["Chennai", "Bengaluru", "Coimbatore", "Tiruchirappalli", "Madurai", "Kanyakumari"],
    "Bengaluru": ["Hyderabad", "Chennai", "Goa", "Mumbai", "Kochi", "Pondicherry", "Mysuru"],
    "Mumbai": ["Goa", "Pune", "Ahmedabad", "Bengaluru", "Indore", "Surat", "Udaipur"],
    "Delhi": ["Jaipur", "Manali", "Shimla", "Chandigarh", "Dehradun", "Lucknow", "Varanasi"],
    "Coimbatore": ["Chennai", "Bengaluru", "Kochi", "Dindigul", "Hyderabad"],
    "Hyderabad": ["Bengaluru", "Mumbai", "Chennai", "Vijayawada", "Visakhapatnam"]
  };

  const operators = [
    "National Travels CHN", "IntrCity SmartBus", "VRL Travels", "KSRTC Platinum", 
    "Krish Travels", "Parveen Travels", "Zingbus Express", "Orange Tours", "Kallada Scania"
  ];

  const cityAreas = AREA_DATASTORE[city] || [
    { name: `${city} Main Bus Stand`, code: "MBS" },
    { name: `${city} Highway Junction`, code: "HWY" }
  ];

  const destList = destinations[city] || ["Chennai", "Bengaluru", "Dindigul", "Mumbai"];
  const list = [];

  const baseTimes = ["06:30", "08:15", "11:00", "14:30", "17:45", "19:30", "20:45", "21:30", "22:15", "23:00"];

  for (let i = 0; i < 10; i++) {
    const dest = destList[i % destList.length];
    const areaObj = cityAreas[i % cityAreas.length];
    const op = operators[i % operators.length];
    const dep = baseTimes[i % baseTimes.length];
    const isAC = i % 2 === 0;
    const isSleeper = i % 3 !== 0;

    list.push({
      id: `AREA-${city.substring(0, 3).toUpperCase()}-${101 + i}`,
      name: `${op} ${isSleeper ? 'Luxury Sleeper' : 'Express Seater'}`,
      operator: op,
      type: `${isAC ? 'A/C' : 'Non-A/C'} ${isSleeper ? 'Sleeper (2+1)' : 'Seater (2+2)'}`,
      isAC: isAC,
      isSleeper: isSleeper,
      departureTime: dep,
      pickupTime: adjustTimeOffset(dep, (i + 1) * 8),
      arrivalTime: calculateArrival(dep, 8),
      duration: "08h 30m",
      price: 650 + (i * 85),
      originalPrice: 850 + (i * 90),
      rating: (4.2 + (i % 8) * 0.1).toFixed(1),
      reviewsCount: 45 + i * 28,
      availableSeats: 8 + (i * 3) % 25,
      singleSeats: i % 2 === 0 ? 3 + (i % 4) : 0,
      amenities: ["wifi", "charging", "water", "blanket", "live_track"],
      from: city,
      to: dest,
      boardingArea: areaObj.name,
      areaCode: areaObj.code,
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90",
      status: getLiveStatusBadge(dep)
    });
  }

  return list;
}

// Render Results Grid
function renderAreaBusResults(buses) {
  const container = document.getElementById("area-bus-results-container");
  const countHeader = document.getElementById("area-buses-count");

  if (!container) return;

  if (countHeader) {
    countHeader.innerHTML = `Showing <strong style="color: var(--primary);">${buses.length} Buses</strong> available in <span>${currentArea === 'All' ? currentCity : currentArea}</span>`;
  }

  if (buses.length === 0) {
    container.innerHTML = `
      <div class="glass-card" style="text-align: center; padding: 3.5rem 1.5rem; margin-top: 1rem;">
        <div style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;">
          <i class="fa-solid fa-bus-slash"></i>
        </div>
        <h3 style="font-size: 1.3rem; margin-bottom: 0.5rem; color: var(--secondary);">No Buses Found in ${currentArea}</h3>
        <p style="color: var(--text-muted); max-width: 480px; margin: 0 auto 1.5rem;">
          We couldn't find active buses for this exact area filter. Try selecting "All Localities" or searching for a nearby area.
        </p>
        <button onclick="selectAreaChip('All')" class="btn btn-primary btn-sm">
          <i class="fa-solid fa-arrows-rotate"></i> Show All Buses in ${currentCity}
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = buses.map(bus => {
    const formatCurrency = window.formatCurrency || ((amt) => `₹${amt}`);
    const statusBadge = bus.status || { label: "Booking Open", class: "badge-success", icon: "fa-circle-check" };

    return `
      <div class="glass-card area-bus-card" style="padding: 1.6rem; margin-bottom: 1.4rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); transition: all 0.3s ease;">
        <div style="display: grid; grid-template-columns: 1.4fr 1.2fr 1fr; gap: 1.5rem; align-items: center;">
          
          <!-- Column 1: Operator & Bus Info -->
          <div>
            <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.4rem; flex-wrap: wrap;">
              <span class="badge ${statusBadge.class}" style="font-size: 0.72rem; padding: 0.25rem 0.6rem;">
                <i class="fa-solid ${statusBadge.icon}"></i> ${statusBadge.label}
              </span>
              <span class="badge badge-primary" style="font-size: 0.72rem; background: var(--secondary-light); color: var(--secondary); font-weight: 700;">
                <i class="fa-solid fa-location-dot"></i> ${bus.boardingArea}
              </span>
            </div>

            <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--text-dark); margin-bottom: 0.2rem;">${bus.name}</h3>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.6rem;">
              ${bus.type} • ${bus.operator}
            </p>

            <!-- Boarding Spot Tag -->
            <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: var(--secondary); font-weight: 700;">
              <i class="fa-solid fa-crosshairs" style="color: var(--primary);"></i>
              <span>Pickup Stop: <strong>${bus.boardingArea}</strong> @ <span style="color: var(--primary); font-size: 0.95rem;">${bus.pickupTime || bus.departureTime}</span></span>
            </div>
          </div>

          <!-- Column 2: Route & Timings -->
          <div style="display: flex; align-items: center; justify-content: center; gap: 1rem; text-align: center; background: var(--bg-main); padding: 0.9rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
            <div>
              <span style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">${bus.pickupTime || bus.departureTime}</span>
              <p style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">${bus.from}</p>
            </div>

            <div style="display: flex; flex-direction: column; align-items: center;">
              <span style="font-size: 0.7rem; color: var(--primary); font-weight: 800;">${bus.duration || '08h 30m'}</span>
              <div style="width: 60px; height: 2px; background: var(--primary); position: relative; margin: 3px 0;">
                <div style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary); position: absolute; top: -2px; left: 0;"></div>
                <div style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary); position: absolute; top: -2px; right: 0;"></div>
              </div>
              <span style="font-size: 0.68rem; color: var(--success); font-weight: 700;">Direct Route</span>
            </div>

            <div>
              <span style="font-size: 1.15rem; font-weight: 800; color: var(--text-dark);">${bus.arrivalTime || '06:00'}</span>
              <p style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">${bus.to}</p>
            </div>
          </div>

          <!-- Column 3: Price & Book Action -->
          <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end;">
            <div style="display: flex; align-items: baseline; gap: 0.5rem; flex-wrap: wrap; justify-content: flex-end;">
              ${bus.originalPrice ? `
                <span style="font-size: 0.9rem; color: var(--text-light); text-decoration: line-through; font-weight: 600;">${formatCurrency(bus.originalPrice)}</span>
                <span class="badge badge-success" style="font-size: 0.7rem; padding: 0.15rem 0.4rem; font-weight: 800;">
                  ${Math.round(((bus.originalPrice - bus.price) / bus.originalPrice) * 100)}% OFF
                </span>
              ` : ''}
              <span style="font-size: 1.5rem; font-weight: 800; color: var(--primary);">${formatCurrency(bus.price)}</span>
            </div>

            <span style="font-size: 0.75rem; color: var(--warning); font-weight: 700; margin-bottom: 0.8rem;">
              🔥 ${bus.availableSeats || 12} Seats Left Available
            </span>

            <div style="display: flex; gap: 0.6rem; width: 100%; margin-top: 0.2rem;">
              <a href="bus-location.html?busId=${bus.id}" class="btn btn-outline btn-sm" style="flex: 1; text-align: center; white-space: nowrap; font-size: 0.8rem; padding: 0.4rem 0.6rem;" title="Track Live GPS Location">
                <i class="fa-solid fa-location-crosshairs" style="color: var(--primary);"></i> Track Live
              </a>
              <a href="seat-selection.html?busId=${bus.id}&from=${encodeURIComponent(bus.from)}&to=${encodeURIComponent(bus.to)}&boarding=${encodeURIComponent(bus.boardingArea)}" class="btn btn-primary btn-sm" style="flex: 1.2; box-shadow: 0 4px 14px var(--primary-glow); text-align: center; white-space: nowrap; font-size: 0.82rem; padding: 0.4rem 0.6rem;">
                Book Seat <i class="fa-solid fa-arrow-right" style="margin-left: 2px;"></i>
              </a>
            </div>
          </div>

        </div>
      </div>
    `;
  }).join("");
}

// Render Boarding Guide Card
function renderAreaGuide(city, area) {
  const container = document.getElementById("area-guide-container");
  if (!container) return;

  const displayArea = area === "All" ? `${city} Central Bus Terminal` : area;

  container.innerHTML = `
    <div class="glass-card" style="padding: 1.8rem; margin-top: 2.5rem; border-radius: var(--radius-lg); background: linear-gradient(135deg, rgba(29,53,87,0.03) 0%, rgba(230,57,70,0.04) 100%);">
      <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1rem;">
        <div style="width: 44px; height: 44px; border-radius: 50%; background: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
          <i class="fa-solid fa-map-location-dot"></i>
        </div>
        <div>
          <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--secondary); margin: 0;">Boarding Point Info: ${displayArea}</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Verified Pickup Location & Traveller Tips</p>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.2rem; font-size: 0.88rem; color: var(--text-dark); margin-top: 1.2rem;">
        <div style="background: var(--bg-card); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          <div style="font-weight: 700; color: var(--primary); margin-bottom: 0.3rem;"><i class="fa-solid fa-clock"></i> Recommended Arrival</div>
          <p style="color: var(--text-muted); font-size: 0.82rem;">Arrive at ${displayArea} at least 15-20 minutes before your scheduled pickup time.</p>
        </div>

        <div style="background: var(--bg-card); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          <div style="font-weight: 700; color: var(--secondary); margin-bottom: 0.3rem;"><i class="fa-solid fa-phone-volume"></i> Live Tracking & Contact</div>
          <p style="color: var(--text-muted); font-size: 0.82rem;">Driver phone number & live GPS link will be sent via SMS 30 mins prior to arrival.</p>
        </div>

        <div style="background: var(--bg-card); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          <div style="font-weight: 700; color: var(--success); margin-bottom: 0.3rem;"><i class="fa-solid fa-chair"></i> Waiting Area</div>
          <p style="color: var(--text-muted); font-size: 0.82rem;">Executive passenger lounge available with shaded seating, water, and rest facilities.</p>
        </div>
      </div>
    </div>
  `;
}

// Helpers
function setupAreaFilterListeners() {
  const timeFilter = document.getElementById("filter-time-slot");
  const typeAc = document.getElementById("filter-area-ac");
  const typeSleeper = document.getElementById("filter-area-sleeper");
  const sortSelect = document.getElementById("area-sort-select");

  function applyAreaFilters() {
    let filtered = [...areaBusesList];

    if (typeAc && typeAc.checked) {
      filtered = filtered.filter(b => b.isAC);
    }

    if (typeSleeper && typeSleeper.checked) {
      filtered = filtered.filter(b => b.isSleeper);
    }

    if (timeFilter && timeFilter.value !== "all") {
      const slot = timeFilter.value; // morning, afternoon, evening, night
      filtered = filtered.filter(b => {
        const hour = parseInt(b.departureTime.split(":")[0]);
        if (slot === "morning") return hour >= 6 && hour < 12;
        if (slot === "afternoon") return hour >= 12 && hour < 16;
        if (slot === "evening") return hour >= 16 && hour < 21;
        if (slot === "night") return hour >= 21 || hour < 6;
        return true;
      });
    }

    if (sortSelect) {
      const val = sortSelect.value;
      if (val === "cheapest") filtered.sort((a, b) => a.price - b.price);
      else if (val === "rating") filtered.sort((a, b) => b.rating - a.rating);
      else if (val === "time") filtered.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    }

    renderAreaBusResults(filtered);
  }

  if (timeFilter) timeFilter.addEventListener("change", applyAreaFilters);
  if (typeAc) typeAc.addEventListener("change", applyAreaFilters);
  if (typeSleeper) typeSleeper.addEventListener("change", applyAreaFilters);
  if (sortSelect) sortSelect.addEventListener("change", applyAreaFilters);
}

function adjustTimeOffset(timeStr, offsetMins) {
  if (!timeStr) return "20:00";
  let [h, m] = timeStr.split(":").map(Number);
  let total = h * 60 + m + offsetMins;
  let nh = Math.floor(total / 60) % 24;
  let nm = total % 60;
  return `${String(nh).padStart(2, '0')}:${String(nm).padStart(2, '0')}`;
}

function calculateArrival(timeStr, durationHours) {
  if (!timeStr) return "06:00";
  let [h, m] = timeStr.split(":").map(Number);
  let nh = (h + durationHours) % 24;
  return `${String(nh).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function getLiveStatusBadge(depTime) {
  const random = Math.floor(Math.random() * 4);
  if (random === 0) return { label: "Boarding Soon (15m)", class: "badge-warning", icon: "fa-person-walking-luggage" };
  if (random === 1) return { label: "On Time", class: "badge-success", icon: "fa-circle-check" };
  if (random === 2) return { label: "Departing in 45m", class: "badge-primary", icon: "fa-bus" };
  return { label: "Seats Booking Open", class: "badge-success", icon: "fa-chair" };
}
