/* ==========================================================================
   BUS TICKET BOOKER - INTERACTIVE SEAT SELECTION & BOOKING ENGINE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const busId = urlParams.get("busId") || "BUS-101";

  // Retrieve Bus Info
  const masterBuses = JSON.parse(localStorage.getItem("busgo_buses") || "[]");
  const currentBus = masterBuses.find(b => b.id === busId) || masterBuses[0];

  // Update Page Details
  const nameEl = document.getElementById("seat-bus-name");
  const routeEl = document.getElementById("seat-bus-route");
  if (nameEl) nameEl.textContent = currentBus.name;
  if (routeEl) routeEl.textContent = `${currentBus.from} ➔ ${currentBus.to} (${currentBus.departureTime} - ${currentBus.arrivalTime})`;

  // Render Seats Layouts
  renderSeatMatrix(currentBus);
});

let selectedSeats = [];

function renderSeatMatrix(bus) {
  const lowerDeckGrid = document.getElementById("lower-deck-grid");
  const upperDeckGrid = document.getElementById("upper-deck-grid");

  if (!lowerDeckGrid || !upperDeckGrid) return;

  // Mock seat layout data: L1..L12 for Lower Deck, U1..U12 for Upper Deck
  const lowerSeats = [
    { id: "L1", type: "seater", status: "booked", isFemale: false },
    { id: "L2", type: "seater", status: "available", isFemale: false },
    { id: "L3", type: "seater", status: "female", isFemale: true },
    { id: "L4", type: "seater", status: "available", isFemale: false },
    { id: "L5", type: "seater", status: "available", isFemale: false },
    { id: "L6", type: "seater", status: "booked", isFemale: false },
    { id: "L7", type: "seater", status: "available", isFemale: false },
    { id: "L8", type: "seater", status: "available", isFemale: false },
    { id: "L9", type: "seater", status: "female", isFemale: true },
    { id: "L10", type: "seater", status: "available", isFemale: false },
    { id: "L11", type: "seater", status: "booked", isFemale: false },
    { id: "L12", type: "seater", status: "available", isFemale: false }
  ];

  const upperSeats = [
    { id: "U1", type: "sleeper", status: "available", isFemale: false },
    { id: "U2", type: "sleeper", status: "available", isFemale: false },
    { id: "U3", type: "sleeper", status: "female", isFemale: true },
    { id: "U4", type: "sleeper", status: "available", isFemale: false },
    { id: "U5", type: "sleeper", status: "available", isFemale: false },
    { id: "U6", type: "sleeper", status: "booked", isFemale: false },
    { id: "U7", type: "sleeper", status: "booked", isFemale: false },
    { id: "U8", type: "sleeper", status: "available", isFemale: false },
    { id: "U9", type: "sleeper", status: "female", isFemale: true },
    { id: "U10", type: "sleeper", status: "available", isFemale: false },
    { id: "U11", type: "sleeper", status: "available", isFemale: false },
    { id: "U12", type: "sleeper", status: "available", isFemale: false }
  ];

  lowerDeckGrid.innerHTML = lowerSeats.map(s => createSeatHTML(s, bus.price)).join("");
  upperDeckGrid.innerHTML = upperSeats.map(s => createSeatHTML(s, bus.price + 200)).join("");

  // Add click handlers
  document.querySelectorAll(".seat-item").forEach(seatEl => {
    seatEl.addEventListener("click", () => {
      if (seatEl.classList.contains("booked")) return;

      const seatId = seatEl.getAttribute("data-id");
      const seatPrice = parseInt(seatEl.getAttribute("data-price"));

      if (seatEl.classList.contains("selected")) {
        seatEl.classList.remove("selected");
        selectedSeats = selectedSeats.filter(item => item.id !== seatId);
      } else {
        if (selectedSeats.length >= 6) {
          showToast("Maximum 6 seats allowed per booking!", "warning");
          return;
        }
        seatEl.classList.add("selected");
        selectedSeats.push({ id: seatId, price: seatPrice });
      }

      updateSeatSummary(bus);
    });
  });
}

function createSeatHTML(seat, price) {
  let statusClass = seat.status; // available, booked, female
  let icon = seat.type === "sleeper" ? "fa-bed" : "fa-chair";

  return `
    <div class="seat-item ${statusClass}" data-id="${seat.id}" data-price="${price}" 
         style="padding: 0.8rem; border-radius: var(--radius-sm); border: 2px solid var(--border-color); text-align: center; cursor: pointer; transition: all 0.2s ease;">
      <i class="fa-solid ${icon}" style="font-size: 1.2rem;"></i>
      <div style="font-size: 0.75rem; font-weight: 700; margin-top: 0.2rem;">${seat.id}</div>
    </div>
  `;
}

function updateSeatSummary(bus) {
  const origPriceEl = document.getElementById("original-seat-price");
  const savingsBadgeEl = document.getElementById("seat-discount-savings");

  const origPricePerSeat = bus.originalPrice || Math.round(bus.price * 1.25);
  const totalOriginalAmount = selectedSeats.length * origPricePerSeat;
  const totalSavings = totalOriginalAmount - totalAmount;

  if (seatsBadge) seatsBadge.textContent = seatIds.length ? seatIds.join(", ") : "None";
  if (totalPriceEl) totalPriceEl.textContent = formatCurrency(totalAmount);
  if (origPriceEl) {
    origPriceEl.textContent = selectedSeats.length > 0 ? formatCurrency(totalOriginalAmount) : "";
    origPriceEl.style.display = selectedSeats.length > 0 ? "inline" : "none";
  }
  if (savingsBadgeEl) {
    if (selectedSeats.length > 0 && totalSavings > 0) {
      savingsBadgeEl.textContent = `Saved ${formatCurrency(totalSavings)}!`;
      savingsBadgeEl.style.display = "inline-block";
    } else {
      savingsBadgeEl.style.display = "none";
    }
  }

  if (continueBtn) {
    if (selectedSeats.length > 0) {
      continueBtn.removeAttribute("disabled");
      continueBtn.style.opacity = "1";
    } else {
      continueBtn.setAttribute("disabled", "true");
      continueBtn.style.opacity = "0.5";
    }
  }

  // Store in LocalStorage active draft
  localStorage.setItem("busgo_draft_booking", JSON.stringify({
    busId: bus.id,
    busName: bus.name,
    operator: bus.operator,
    from: bus.from,
    to: bus.to,
    departureTime: bus.departureTime,
    arrivalTime: bus.arrivalTime,
    seats: seatIds,
    basePrice: totalAmount
  }));
}
