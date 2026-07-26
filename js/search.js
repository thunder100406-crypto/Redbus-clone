/* ==========================================================================
   BUSGO PRO - SEARCH ENGINE & FILTERING LOGIC
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const fromParam = urlParams.get("from") || "Mumbai";
  const toParam = urlParams.get("to") || "Goa";
  const dateParam = urlParams.get("date") || "2026-08-01";

  // Set Search Header Values
  const routeHeader = document.getElementById("search-route-title");
  const dateHeader = document.getElementById("search-date-title");
  if (routeHeader) routeHeader.textContent = `${fromParam} ➔ ${toParam}`;
  if (dateHeader) dateHeader.textContent = `Date: ${dateParam}`;

  // Inputs population
  const fromInput = document.getElementById("filter-from");
  const toInput = document.getElementById("filter-to");
  if (fromInput) fromInput.value = fromParam;
  if (toInput) toInput.value = toParam;

  // Retrieve Master Bus List from LocalStorage
  let masterBuses = JSON.parse(localStorage.getItem("busgo_buses") || "[]");

  // Render initial list
  renderBusResults(masterBuses);

  // Setup Filters Listener
  setupFilterListeners(masterBuses);
});

function renderBusResults(buses) {
  const container = document.getElementById("bus-results-container");
  const countBadge = document.getElementById("buses-count");
  if (countBadge) countBadge.textContent = `${buses.length} Buses Found`;

  if (!container) return;

  if (buses.length === 0) {
    container.innerHTML = `
      <div class="glass-card" style="padding: 3rem; text-align: center; color: var(--text-muted);">
        <i class="fa-solid fa-bus-simple" style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;"></i>
        <h3>No Buses Available matching your filters</h3>
        <p>Try resetting filters or picking a different date.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = buses.map(bus => `
    <div class="glass-card tilt-card" style="padding: 1.6rem; margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 1.2rem;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
        
        <!-- Bus Brand & Info -->
        <div style="display: flex; gap: 1.2rem; align-items: center;">
          <img src="${bus.image}" alt="${bus.name}" style="width: 80px; height: 80px; border-radius: var(--radius-md); object-fit: cover;">
          <div>
            <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.2rem;">
              <h3 style="font-size: 1.15rem;">${bus.name}</h3>
              <span class="badge badge-success"><i class="fa-solid fa-star"></i> ${bus.rating}</span>
            </div>
            <p style="font-size: 0.85rem; color: var(--text-muted);">${bus.type} • ${bus.operator}</p>
            
            <!-- Amenities Badges -->
            <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem; color: var(--primary); font-size: 0.9rem;">
              ${bus.amenities.includes('wifi') ? '<i class="fa-solid fa-wifi" title="Free High-Speed Wi-Fi"></i>' : ''}
              ${bus.amenities.includes('charging') ? '<i class="fa-solid fa-plug" title="Charging Port"></i>' : ''}
              ${bus.amenities.includes('water') ? '<i class="fa-solid fa-bottle-water" title="Complimentary Water"></i>' : ''}
              ${bus.amenities.includes('blanket') ? '<i class="fa-solid fa-mattress-pillow" title="Clean Blanket"></i>' : ''}
              ${bus.amenities.includes('live_track') ? '<i class="fa-solid fa-location-dot" title="Live GPS Tracking"></i>' : ''}
            </div>
          </div>
        </div>

        <!-- Duration & Timings -->
        <div style="display: flex; align-items: center; gap: 1.5rem; text-align: center;">
          <div>
            <span style="font-size: 1.25rem; font-weight: 800;">${bus.departureTime}</span>
            <p style="font-size: 0.8rem; color: var(--text-muted);">${bus.from}</p>
          </div>
          
          <div style="display: flex; flex-direction: column; align-items: center;">
            <span style="font-size: 0.75rem; color: var(--text-light); font-weight: 600;">${bus.duration}</span>
            <div style="width: 80px; height: 2px; background: var(--border-color); position: relative; margin: 4px 0;">
              <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--primary); position: absolute; top: -3px; left: 0;"></div>
              <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--primary); position: absolute; top: -3px; right: 0;"></div>
            </div>
            <span style="font-size: 0.7rem; color: var(--success); font-weight: 700;">Direct</span>
          </div>

          <div>
            <span style="font-size: 1.25rem; font-weight: 800;">${bus.arrivalTime}</span>
            <p style="font-size: 0.8rem; color: var(--text-muted);">${bus.to}</p>
          </div>
        </div>

        <!-- Pricing & Book CTA -->
        <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end;">
          <div style="display: flex; align-items: center; gap: 0.4rem;">
            <span style="font-size: 0.85rem; color: var(--text-light); text-decoration: line-through;">${formatCurrency(bus.originalPrice)}</span>
            <span style="font-size: 1.4rem; font-weight: 800; color: var(--primary);">${formatCurrency(bus.price)}</span>
          </div>
          <span style="font-size: 0.75rem; color: var(--warning); font-weight: 700; margin-bottom: 0.6rem;">${bus.availableSeats} Seats Left</span>

          <a href="seat-selection.html?busId=${bus.id}&from=${encodeURIComponent(bus.from)}&to=${encodeURIComponent(bus.to)}" class="btn btn-primary btn-sm">
            Select Seats <i class="fa-solid fa-chevron-right"></i>
          </a>
        </div>

      </div>
    </div>
  `).join("");
}

function setupFilterListeners(masterBuses) {
  const acCheck = document.getElementById("filter-ac");
  const nonAcCheck = document.getElementById("filter-nonac");
  const sleeperCheck = document.getElementById("filter-sleeper");
  const priceSlider = document.getElementById("price-range-slider");
  const priceValLabel = document.getElementById("price-slider-value");
  const sortSelect = document.getElementById("sort-by-select");

  function applyFilters() {
    let filtered = [...masterBuses];

    // AC Filter
    if (acCheck && acCheck.checked && !nonAcCheck.checked) {
      filtered = filtered.filter(b => b.isAC);
    } else if (nonAcCheck && nonAcCheck.checked && !acCheck.checked) {
      filtered = filtered.filter(b => !b.isAC);
    }

    // Sleeper Filter
    if (sleeperCheck && sleeperCheck.checked) {
      filtered = filtered.filter(b => b.isSleeper);
    }

    // Price Max Filter
    if (priceSlider) {
      const maxPrice = parseInt(priceSlider.value);
      if (priceValLabel) priceValLabel.textContent = formatCurrency(maxPrice);
      filtered = filtered.filter(b => b.price <= maxPrice);
    }

    // Sorting
    if (sortSelect) {
      const val = sortSelect.value;
      if (val === "cheapest") filtered.sort((a, b) => a.price - b.price);
      else if (val === "fastest") filtered.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
      else if (val === "rating") filtered.sort((a, b) => b.rating - a.rating);
      else if (val === "departure") filtered.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    }

    renderBusResults(filtered);
  }

  if (acCheck) acCheck.addEventListener("change", applyFilters);
  if (nonAcCheck) nonAcCheck.addEventListener("change", applyFilters);
  if (sleeperCheck) sleeperCheck.addEventListener("change", applyFilters);
  if (priceSlider) priceSlider.addEventListener("input", applyFilters);
  if (sortSelect) sortSelect.addEventListener("change", applyFilters);
}
