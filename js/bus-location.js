/* ==========================================================================
   LIVE BUS LOCATION TRACKER - GPS ENGINE & LEAFLET MAP INTERACTION
   ========================================================================== */

let map = null;
let busMarker = null;
let routePolylineLayer = null;
let liveTelemetryInterval = null;
let currentBusData = null;

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const busIdParam = urlParams.get("busId") || "CHE-DIN-001";

  initBusLocationApp(busIdParam);
});

async function initBusLocationApp(targetBusId) {
  try {
    let busList = [];
    try {
      const response = await fetch("data/bus-locations.json");
      if (response.ok) {
        const data = await response.json();
        busList = data.buses || [];
      }
    } catch (e) {
      console.warn("Using fallback local bus location dataset.");
    }

    if (!busList || busList.length === 0) {
      busList = getFallbackBusLocations();
    }

    // Populate search selector
    populateBusSelector(busList, targetBusId);

    // Find requested bus or default to first
    let activeBus = busList.find(b => b.busId.toLowerCase() === targetBusId.toLowerCase());
    if (!activeBus) activeBus = busList[0];

    currentBusData = activeBus;

    // Render UI and Map
    renderBusTelemetryInfo(activeBus);
    renderRouteTimeline(activeBus);
    initLeafletMap(activeBus);

    // Setup event listeners
    setupLocationEventListeners(busList);

    // Start simulated live movement telemetry updates
    startLiveTelemetryLoop();

  } catch (err) {
    console.error("Error initializing bus location engine:", err);
  }
}

// Populate search bus dropdown
function populateBusSelector(buses, activeId) {
  const selectEl = document.getElementById("track-bus-select");
  if (!selectEl) return;

  let optionsHtml = "";
  buses.forEach(b => {
    const isSelected = b.busId.toLowerCase() === activeId.toLowerCase() ? "selected" : "";
    optionsHtml += `<option value="${b.busId}" ${isSelected}>🚌 ${b.busName} (${b.route}) - ${b.busId}</option>`;
  });

  selectEl.innerHTML = optionsHtml;
}

// Initialize Leaflet Interactive Map
function initLeafletMap(bus) {
  const mapContainer = document.getElementById("bus-live-map");
  if (!mapContainer) return;

  const loc = bus.currentLocation;

  // Initialize Map if not already created
  if (!map) {
    map = L.map("bus-live-map", {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([loc.lat, loc.lng], 13);

    // Dark/Light tile layer based on design system
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors | Bus Tracker Live'
    }).addTo(map);
  } else {
    map.setView([loc.lat, loc.lng], 13);
  }

  // Draw Route Polyline if available
  if (routePolylineLayer) {
    map.removeLayer(routePolylineLayer);
  }

  if (bus.routePolyline && bus.routePolyline.length > 0) {
    routePolylineLayer = L.polyline(bus.routePolyline, {
      color: '#E63946',
      weight: 5,
      opacity: 0.8,
      dashArray: '8, 8'
    }).addTo(map);

    map.fitBounds(routePolylineLayer.getBounds(), { padding: [40, 40] });
  }

  // Add Custom Animated Bus Marker
  if (busMarker) {
    map.removeLayer(busMarker);
  }

  const busIcon = L.divIcon({
    className: 'custom-bus-marker',
    html: `
      <div style="background: var(--primary, #E63946); color: white; width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(230,57,70,0.6); border: 3px solid white; font-size: 1.2rem; transform: scale(1); animation: pulse 2s infinite;">
        <i class="fa-solid fa-bus"></i>
      </div>
    `,
    iconSize: [44, 44],
    iconAnchor: [22, 22]
  });

  busMarker = L.marker([loc.lat, loc.lng], { icon: busIcon }).addTo(map);

  busMarker.bindPopup(`
    <div style="font-family: sans-serif; padding: 4px;">
      <h4 style="margin: 0 0 4px; color: #1D3557;">${bus.busName}</h4>
      <p style="margin: 0; font-size: 0.82rem; color: #64748B;">📍 ${loc.areaName}, ${loc.city}</p>
      <span style="display: inline-block; margin-top: 6px; background: #2ECC71; color: white; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: bold;">
        ⚡ Speed: ${loc.speedKmPh} km/h
      </span>
    </div>
  `).openPopup();
}

// Render Telemetry Cards
function renderBusTelemetryInfo(bus) {
  const loc = bus.currentLocation;
  const next = bus.nextStop;
  const driver = bus.driver;

  const headerTitle = document.getElementById("telemetry-bus-name");
  const regNo = document.getElementById("telemetry-reg-no");
  const routeText = document.getElementById("telemetry-route");

  if (headerTitle) headerTitle.textContent = bus.busName;
  if (regNo) regNo.textContent = `Reg: ${bus.registrationNo || 'TN 57 AB 8899'} | Operator: ${bus.operator}`;
  if (routeText) routeText.textContent = `${bus.from} ➔ ${bus.to}`;

  // Telemetry Badges
  const speedEl = document.getElementById("telemetry-speed");
  const areaEl = document.getElementById("telemetry-area");
  const statusEl = document.getElementById("telemetry-status");
  const etaEl = document.getElementById("telemetry-eta");

  if (speedEl) speedEl.textContent = `${loc.speedKmPh} km/h`;
  if (areaEl) areaEl.textContent = `${loc.areaName}, ${loc.city}`;
  if (statusEl) statusEl.textContent = loc.status;
  if (etaEl) etaEl.textContent = `${next.name} in ${next.etaMins} mins (${next.arrivalTime})`;

  // Driver Card
  const driverName = document.getElementById("driver-name");
  const driverPhone = document.getElementById("driver-phone");
  const driverExp = document.getElementById("driver-exp");

  if (driverName) driverName.textContent = driver.name;
  if (driverPhone) {
    driverPhone.textContent = driver.phone;
    driverPhone.href = `tel:${driver.phone.replace(/\s+/g, '')}`;
  }
  if (driverExp) driverExp.textContent = `${driver.experience} • Rating: ${driver.rating} ★`;
}

// Render Timeline Progress Bar
function renderRouteTimeline(bus) {
  const timelineContainer = document.getElementById("bus-timeline-list");
  if (!timelineContainer || !bus.timeline) return;

  let html = "";
  bus.timeline.forEach((item, index) => {
    let statusClass = "upcoming";
    let icon = "fa-circle-dot";
    let badgeLabel = "Upcoming";

    if (item.status === "completed") {
      statusClass = "completed";
      icon = "fa-circle-check";
      badgeLabel = "Passed";
    } else if (item.status === "current") {
      statusClass = "current";
      icon = "fa-bus-simple";
      badgeLabel = "Live Now";
    }

    html += `
      <div class="timeline-item ${statusClass}" style="display: flex; gap: 1.2rem; margin-bottom: 1.4rem; position: relative;">
        
        <!-- Left Icon Indicator -->
        <div style="display: flex; flex-direction: column; align-items: center; z-index: 2;">
          <div class="timeline-icon" style="width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.9rem; font-weight: bold; background: ${item.status === 'completed' ? 'var(--success)' : item.status === 'current' ? 'var(--primary)' : 'var(--border-color)'}; color: white;">
            <i class="fa-solid ${icon}"></i>
          </div>
          ${index < bus.timeline.length - 1 ? `<div style="width: 2px; height: 100%; min-height: 40px; background: ${item.status === 'completed' ? 'var(--success)' : 'var(--border-color)'}; margin-top: 4px;"></div>` : ''}
        </div>

        <!-- Right Stop Details -->
        <div class="glass-card" style="flex: 1; padding: 1rem 1.2rem; border-radius: var(--radius-sm); border: 1px solid ${item.status === 'current' ? 'var(--primary)' : 'var(--border-color)'}; background: ${item.status === 'current' ? 'var(--primary-light)' : 'var(--bg-card)'};">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <h4 style="font-size: 0.98rem; font-weight: 700; color: var(--text-dark); margin: 0;">${item.stopName}</h4>
            <span class="badge ${item.status === 'completed' ? 'badge-success' : item.status === 'current' ? 'badge-primary' : 'badge-warning'}" style="font-size: 0.72rem;">
              ${badgeLabel}
            </span>
          </div>
          <p style="font-size: 0.82rem; color: var(--text-muted); margin: 0.3rem 0 0;">
            Scheduled Time: <strong>${item.time}</strong>
          </p>
        </div>

      </div>
    `;
  });

  timelineContainer.innerHTML = html;
}

// Event Listeners for Selector & Copy Link
function setupLocationEventListeners(busList) {
  const selectEl = document.getElementById("track-bus-select");
  if (selectEl) {
    selectEl.addEventListener("change", (e) => {
      const selectedId = e.target.value;
      const targetBus = busList.find(b => b.busId === selectedId) || busList[0];
      currentBusData = targetBus;
      
      renderBusTelemetryInfo(targetBus);
      renderRouteTimeline(targetBus);
      initLeafletMap(targetBus);
    });
  }

  const shareBtn = document.getElementById("share-live-link-btn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const url = window.location.href;
      navigator.clipboard.writeText(url).then(() => {
        const toast = document.createElement("div");
        toast.style.cssText = "position: fixed; bottom: 20px; right: 20px; background: #2ECC71; color: white; padding: 12px 20px; border-radius: 8px; font-weight: bold; z-index: 9999; box-shadow: 0 4px 12px rgba(0,0,0,0.2);";
        toast.innerHTML = `<i class="fa-solid fa-check"></i> Live Tracking Link Copied!`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
      });
    });
  }
}

// Simulated Live Movement Telemetry Loop
function startLiveTelemetryLoop() {
  if (liveTelemetryInterval) clearInterval(liveTelemetryInterval);

  liveTelemetryInterval = setInterval(() => {
    if (!currentBusData || !map || !busMarker) return;

    // Slightly wobble GPS coordinates to simulate live driving movement
    const latOffset = (Math.random() - 0.5) * 0.0006;
    const lngOffset = (Math.random() - 0.5) * 0.0006;

    currentBusData.currentLocation.lat += latOffset;
    currentBusData.currentLocation.lng += lngOffset;

    // Randomize speed slightly (e.g. 45 - 68 km/h)
    const newSpeed = Math.floor(45 + Math.random() * 23);
    currentBusData.currentLocation.speedKmPh = newSpeed;

    // Update marker position
    const newLatLng = new L.LatLng(currentBusData.currentLocation.lat, currentBusData.currentLocation.lng);
    busMarker.setLatLng(newLatLng);

    // Update speed UI
    const speedEl = document.getElementById("telemetry-speed");
    if (speedEl) speedEl.textContent = `${newSpeed} km/h`;

  }, 4000);
}

// Fallback Mock Data if JSON fetch is restricted
function getFallbackBusLocations() {
  return [
    {
      busId: "CHE-DIN-001",
      busName: "Krish Travels Luxury Sleeper",
      operator: "Krish Travels",
      registrationNo: "TN 57 AB 8899",
      route: "Chennai to Dindigul",
      from: "Chennai",
      to: "Dindigul",
      currentLocation: {
        areaName: "Koyambedu Omni Bus Terminus",
        city: "Chennai",
        landmark: "Near Pillar No. 4",
        lat: 13.0694,
        lng: 80.1948,
        speedKmPh: 24,
        status: "Boarding Passengers"
      },
      nextStop: {
        name: "Guindy TVK Estate",
        etaMins: 25,
        arrivalTime: "20:10"
      },
      driver: {
        name: "R. Selvaraj",
        phone: "+91 98765 43210",
        rating: 4.9,
        experience: "12 Years"
      },
      timeline: [
        { stopName: "Koyambedu Omni Bus Terminus", time: "19:45", status: "current" },
        { stopName: "Guindy Metro / TVK Estate", time: "20:10", status: "upcoming" },
        { stopName: "Tambaram MEPZ", time: "20:45", status: "upcoming" },
        { stopName: "Dindigul Central Bus Stand", time: "04:15", status: "upcoming" }
      ],
      routePolyline: [
        [13.0694, 80.1948],
        [13.0067, 80.2020],
        [12.9249, 80.1000],
        [10.3673, 77.9803]
      ]
    }
  ];
}
