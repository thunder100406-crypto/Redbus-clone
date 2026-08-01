document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const fromParam = urlParams.get("from") || "Chennai";
  const toParam = urlParams.get("to") || "Dindigul";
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

  // Filter buses by route or generate dynamic buses for searched route
  let routeBuses = masterBuses.filter(b => 
    b.from.toLowerCase() === fromParam.toLowerCase() && 
    b.to.toLowerCase() === toParam.toLowerCase()
  );

  if (routeBuses.length === 0) {
    routeBuses = generateDynamicBuses(fromParam, toParam);
  }

  // Render initial list and route info
  renderRouteOverview(fromParam, toParam, routeBuses);
  renderBusResults(routeBuses);
  renderBookingGuide(fromParam, toParam);

  // Setup Filters Listener
  setupFilterListeners(routeBuses);
});

function renderRouteOverview(from, to, buses) {
  const overviewContainer = document.getElementById("route-overview-banner");
  if (!overviewContainer) return;

  const cheapestFare = buses.length ? Math.min(...buses.map(b => b.price)) : 449;

  overviewContainer.innerHTML = `
    <div class="glass-card" style="background: linear-gradient(135deg, rgba(230, 57, 70, 0.08) 0%, rgba(29, 53, 87, 0.05) 100%); border: 1px solid var(--primary-light); padding: 1.5rem; margin-bottom: 1.8rem; border-radius: var(--radius-lg); backdrop-filter: blur(10px);">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1.2rem;">
        <div>
          <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.4rem;">
            <span class="badge badge-primary"><i class="fa-solid fa-route"></i> Route Overview & Timings</span>
            <span class="badge badge-warning"><i class="fa-solid fa-shield-halved"></i> 100% Guaranteed Services</span>
          </div>
          <h2 style="font-size: 1.35rem; color: var(--text-dark); margin: 0; font-weight: 800;">
            ${from} to ${to} Bus Timings & Fare
          </h2>
          <div style="display: flex; flex-wrap: wrap; gap: 1.2rem; margin-top: 0.6rem; font-size: 0.88rem; color: var(--text-muted);">
            <span><i class="fa-solid fa-clock" style="color: var(--primary);"></i> <strong>First Bus:</strong> 06:15 PM</span>
            <span><i class="fa-solid fa-moon" style="color: var(--primary);"></i> <strong>Last Bus:</strong> 11:00 PM</span>
            <span><i class="fa-solid fa-hourglass-half" style="color: var(--primary);"></i> <strong>Duration:</strong> 08h 10m</span>
            <span><i class="fa-solid fa-bus" style="color: var(--primary);"></i> <strong>Total Fleet:</strong> ${buses.length}+ Buses Daily</span>
          </div>
        </div>

        <div style="display: flex; gap: 1.2rem; align-items: center; background: var(--bg-card); padding: 0.9rem 1.4rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);">
          <div>
            <div style="font-size: 0.72rem; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Top Operator</div>
            <div style="font-weight: 800; font-size: 1.05rem; color: var(--secondary);">National Travels CHN</div>
            <div style="font-size: 0.75rem; color: var(--success); font-weight: 700;">5 Buses on this route</div>
          </div>
          <div style="border-left: 1px solid var(--border-color); padding-left: 1.2rem; text-align: right;">
            <div style="font-size: 0.72rem; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Fares Starting</div>
            <div style="font-size: 1.45rem; font-weight: 800; color: var(--primary);">${formatCurrency(cheapestFare)} <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted);">Onwards</span></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderBookingGuide(from, to) {
  const guideContainer = document.getElementById("route-booking-guide");
  if (!guideContainer) return;

  guideContainer.innerHTML = `
    <div class="glass-card" style="margin-top: 3rem; padding: 2.2rem; border-radius: var(--radius-lg);">
      <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1rem;">
        <div style="width: 42px; height: 42px; border-radius: 50%; background: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
          <i class="fa-solid fa-circle-info"></i>
        </div>
        <h2 style="font-size: 1.45rem; color: var(--secondary); font-weight: 800;">How to Book Bus Tickets Online for ${from} to ${to}</h2>
      </div>

      <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.8rem; line-height: 1.7;">
        Booking a bus from <strong>${from}</strong> to <strong>${to}</strong> on Bus Ticket Booker is fast, secure, and hassle-free. With our modern interface, live GPS tracking, instant refunds, and top operator options (including National Travels CHN, IntrCity SmartBus, Vignesh TAT, ACLS Navigator, and Suhara Travels), booking bus tickets has never been easier!
      </p>

      <h3 style="font-size: 1.1rem; margin-bottom: 1.2rem; color: var(--text-dark);">Follow below steps to book your ${from} to ${to} bus tickets:</h3>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.2rem;">
        <div style="background: var(--bg-card); padding: 1.2rem; border-radius: var(--radius-md); border-left: 4px solid var(--primary); box-shadow: var(--shadow-sm);">
          <div style="font-weight: 800; font-size: 0.9rem; color: var(--primary); margin-bottom: 0.3rem;">Step 1: Enter Travel Details</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">Input <strong>${from}</strong> as origin, <strong>${to}</strong> as destination, and select your preferred journey date, then click ‘Search’.</p>
        </div>

        <div style="background: var(--bg-card); padding: 1.2rem; border-radius: var(--radius-md); border-left: 4px solid var(--secondary); box-shadow: var(--shadow-sm);">
          <div style="font-weight: 800; font-size: 0.9rem; color: var(--secondary); margin-bottom: 0.3rem;">Step 2: Review Options</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">Browse available buses with departure/arrival timings, bus types (AC/Non-AC, Sleeper, Volvo), ratings, seat availability, and filter preferences.</p>
        </div>

        <div style="background: var(--bg-card); padding: 1.2rem; border-radius: var(--radius-md); border-left: 4px solid var(--accent); box-shadow: var(--shadow-sm);">
          <div style="font-weight: 800; font-size: 0.9rem; color: var(--accent); margin-bottom: 0.3rem;">Step 3: Select Bus & Seats</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">Choose a suitable bus, pick single or double sleeper/seater berths, and choose your preferred boarding and dropping points.</p>
        </div>

        <div style="background: var(--bg-card); padding: 1.2rem; border-radius: var(--radius-md); border-left: 4px solid var(--warning); box-shadow: var(--shadow-sm);">
          <div style="font-weight: 800; font-size: 0.9rem; color: var(--warning); margin-bottom: 0.3rem;">Step 4: Passenger Info</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">Fill in passenger names, age, gender, and contact info. Apply coupon codes like <strong>BOOKER20</strong> for instant savings.</p>
        </div>

        <div style="background: var(--bg-card); padding: 1.2rem; border-radius: var(--radius-md); border-left: 4px solid var(--success); box-shadow: var(--shadow-sm);">
          <div style="font-weight: 800; font-size: 0.9rem; color: var(--success); margin-bottom: 0.3rem;">Step 5: Secure Payment</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">Make payment using UPI, Credit/Debit card, Net Banking, or Digital Wallets with SSL encryption.</p>
        </div>

        <div style="background: var(--bg-card); padding: 1.2rem; border-radius: var(--radius-md); border-left: 4px solid #8B5CF6; box-shadow: var(--shadow-sm);">
          <div style="font-weight: 800; font-size: 0.9rem; color: #8B5CF6; margin-bottom: 0.3rem;">Step 6: Receive E-Ticket & Track</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">Receive instant M-ticket on your phone/email and enjoy live GPS bus tracking directly on your device.</p>
        </div>
      </div>
    </div>
  `;
}

function generateDynamicBuses(from, to) {
  return [
    {
      id: `BUS-${Math.floor(200 + Math.random() * 700)}`,
      name: `IntrCity SmartBus ${from} Express`,
      operator: "IntrCity SmartBus",
      type: "AC Sleeper 2+1",
      isAC: true,
      isSleeper: true,
      departureTime: "21:00",
      arrivalTime: "06:00",
      duration: "9h 00m",
      price: 1150,
      originalPrice: 1500,
      rating: 4.8,
      reviewsCount: 280,
      availableSeats: 16,
      singleSeats: 4,
      amenities: ["wifi", "charging", "water", "blanket", "live_track"],
      tags: ["Primo"],
      from: from,
      to: to,
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
    }
  ];
}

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
        <p>Try resetting filters or adjusting max price slider.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = buses.map(bus => {
    const singleSeatsText = bus.singleSeats ? `<span class="badge badge-info" style="font-size: 0.72rem;"><i class="fa-solid fa-user"></i> ${bus.singleSeats} Single Seats</span>` : '';
    const tagsHtml = (bus.tags || []).map(t => {
      let badgeClass = "badge-primary";
      if (t.toLowerCase() === "primo") badgeClass = "badge-warning";
      if (t.toLowerCase() === "on time") badgeClass = "badge-success";
      if (t.toLowerCase() === "toilet" || t.toLowerCase() === "lounge") badgeClass = "badge-secondary";
      return `<span class="badge ${badgeClass}" style="font-size: 0.72rem;">${t}</span>`;
    }).join(" ");

    return `
      <div class="glass-card tilt-card" style="padding: 1.6rem; margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 1.2rem;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
          
          <!-- Bus Brand & Info -->
          <div style="display: flex; gap: 1.2rem; align-items: center;">
            <img src="${bus.image}" alt="${bus.name}" style="width: 80px; height: 80px; border-radius: var(--radius-md); object-fit: cover;">
            <div>
              <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.2rem; flex-wrap: wrap;">
                <h3 style="font-size: 1.15rem; font-weight: 700;">${bus.name}</h3>
                <span class="badge badge-success" style="font-size: 0.75rem;"><i class="fa-solid fa-star"></i> ${bus.rating}</span>
                <span style="font-size: 0.78rem; color: var(--text-muted);">(${bus.reviewsCount || 45} Reviews)</span>
              </div>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.4rem;">${bus.type} • ${bus.operator}</p>

              <div style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
                ${tagsHtml}
                ${singleSeatsText}
              </div>
              
              <!-- Amenities Badges -->
              <div style="display: flex; gap: 0.6rem; margin-top: 0.6rem; color: var(--primary); font-size: 0.95rem;">
                ${bus.amenities.includes('wifi') ? '<i class="fa-solid fa-wifi" title="Free High-Speed Wi-Fi"></i>' : ''}
                ${bus.amenities.includes('charging') ? '<i class="fa-solid fa-plug" title="Charging Port"></i>' : ''}
                ${bus.amenities.includes('water') ? '<i class="fa-solid fa-bottle-water" title="Complimentary Water"></i>' : ''}
                ${bus.amenities.includes('blanket') ? '<i class="fa-solid fa-mattress-pillow" title="Clean Blanket"></i>' : ''}
                ${bus.amenities.includes('live_track') ? '<i class="fa-solid fa-location-dot" title="Live GPS Tracking"></i>' : ''}
                ${bus.amenities.includes('toilet') ? '<i class="fa-solid fa-restroom" title="Bio Toilet Onboard"></i>' : ''}
                ${bus.amenities.includes('lounge') ? '<i class="fa-solid fa-couch" title="Executive Lounge Access"></i>' : ''}
              </div>
            </div>
          </div>

          <!-- Duration & Timings -->
          <div style="display: flex; align-items: center; gap: 1.5rem; text-align: center;">
            <div>
              <span style="font-size: 1.25rem; font-weight: 800; color: var(--text-dark);">${bus.departureTime}</span>
              <p style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">${bus.from}</p>
            </div>
            
            <div style="display: flex; flex-direction: column; align-items: center;">
              <span style="font-size: 0.75rem; color: var(--text-light); font-weight: 700;">${bus.duration}</span>
              <div style="width: 80px; height: 2px; background: var(--border-color); position: relative; margin: 4px 0;">
                <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--primary); position: absolute; top: -3px; left: 0;"></div>
                <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--primary); position: absolute; top: -3px; right: 0;"></div>
              </div>
              <span style="font-size: 0.7rem; color: var(--success); font-weight: 700;">Direct</span>
            </div>

            <div>
              <span style="font-size: 1.25rem; font-weight: 800; color: var(--text-dark);">${bus.arrivalTime}</span>
              <p style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">${bus.to}</p>
            </div>
          </div>

          <!-- Pricing & Book CTA -->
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
            <span style="font-size: 0.75rem; color: var(--warning); font-weight: 700; margin-bottom: 0.6rem;">${bus.availableSeats} Seats Left ${bus.singleSeats ? `| ${bus.singleSeats} Single` : ''}</span>

            <a href="seat-selection.html?busId=${bus.id}&from=${encodeURIComponent(bus.from)}&to=${encodeURIComponent(bus.to)}" class="btn btn-primary btn-sm" style="box-shadow: 0 4px 12px rgba(230,57,70,0.3);">
              Select Seats <i class="fa-solid fa-chevron-right"></i>
            </a>
          </div>

        </div>
      </div>
    `;
  }).join("");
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

