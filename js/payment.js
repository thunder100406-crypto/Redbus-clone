/* ==========================================================================
   BUS TICKET BOOKER - SECURE PAYMENT GATEWAY ENGINE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const draft = JSON.parse(localStorage.getItem("busgo_draft_booking") || "{}");
  
  // Format Currency Helper
  const formatCurrency = window.formatCurrency || ((amt) => `₹${amt}`);

  // Base Prices calculation
  const finalAmount = draft.finalAmount || draft.basePrice || 1250;
  const originalAmount = draft.originalPrice || Math.round(finalAmount * 1.28);
  const discountAmount = Math.max(0, originalAmount - finalAmount);

  // Update Header & Summary Amounts
  const totalAmountHeader = document.getElementById("pay-total-amount");
  const origAmountHeader = document.getElementById("pay-original-amount");
  const savingsTagHeader = document.getElementById("pay-savings-tag");

  if (totalAmountHeader) totalAmountHeader.textContent = formatCurrency(finalAmount);
  if (origAmountHeader) origAmountHeader.textContent = formatCurrency(originalAmount);
  if (savingsTagHeader) {
    if (discountAmount > 0) {
      savingsTagHeader.textContent = `You Save ${formatCurrency(discountAmount)}!`;
      savingsTagHeader.style.display = "inline-block";
    } else {
      savingsTagHeader.style.display = "none";
    }
  }

  // Update Journey Sidebar Summary
  const busNameEl = document.getElementById("sum-bus-name");
  const operatorEl = document.getElementById("sum-operator");
  const routeEl = document.getElementById("sum-route");
  const timeEl = document.getElementById("sum-time");
  const boardingEl = document.getElementById("sum-boarding");
  const seatsEl = document.getElementById("sum-seats");
  const passengerNameEl = document.getElementById("sum-passenger-name");

  const origFareEl = document.getElementById("sum-orig-fare");
  const discountAmtEl = document.getElementById("sum-discount-amt");
  const finalFareEl = document.getElementById("sum-final-fare");

  if (busNameEl) busNameEl.textContent = draft.busName || "IntrCity SmartBus Premium";
  if (operatorEl) operatorEl.textContent = draft.operator || "IntrCity SmartBus";
  if (routeEl) routeEl.textContent = `${draft.from || 'Chennai'} ➔ ${draft.to || 'Dindigul'}`;
  if (timeEl) timeEl.textContent = draft.departureTime || "20:15";
  if (boardingEl) boardingEl.textContent = draft.boarding || "Koyambedu Omni Stand";
  if (seatsEl) seatsEl.textContent = (draft.seats && draft.seats.length) ? draft.seats.join(", ") : "L4, L5";
  
  if (passengerNameEl) {
    const firstPax = (draft.passengers && draft.passengers.length) ? draft.passengers[0].name : "Alex Morgan";
    passengerNameEl.textContent = firstPax;
  }

  if (origFareEl) origFareEl.textContent = formatCurrency(originalAmount);
  if (discountAmtEl) discountAmtEl.textContent = `- ${formatCurrency(discountAmount)}`;
  if (finalFareEl) finalFareEl.textContent = formatCurrency(finalAmount);

  // Tab Switching Logic
  const tabs = document.querySelectorAll(".pay-tab");
  const contents = document.querySelectorAll(".pay-tab-content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      contents.forEach(c => c.style.display = "none");

      tab.classList.add("active");
      const target = tab.getAttribute("data-target");
      const targetContent = document.getElementById(target);
      if (targetContent) targetContent.style.display = "block";
    });
  });

  // Handle Payment Submissions
  const payNowBtns = document.querySelectorAll(".trigger-payment-btn");
  payNowBtns.forEach(btn => {
    btn.addEventListener("click", () => processPayment(finalAmount, draft));
  });
});

function processPayment(totalPaid, draft) {
  const modal = document.getElementById("payment-loader-modal");
  if (modal) modal.style.display = "flex";

  // Simulate Payment Gateway Handshake
  setTimeout(() => {
    if (modal) modal.style.display = "none";

    // Trigger Celebration Confetti
    if (window.confetti) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    }

    if (window.showToast) {
      showToast("Payment Successful! Generating E-Ticket...", "success");
    }

    // Generate Final Confirmed Booking Object
    const bookings = JSON.parse(localStorage.getItem("busgo_bookings") || "[]");
    const pnrCode = "BGO-" + Math.floor(100000 + Math.random() * 900000);

    const newBooking = {
      bookingId: pnrCode,
      pnr: pnrCode,
      busName: draft.busName || "IntrCity SmartBus Premium",
      operator: draft.operator || "IntrCity SmartBus",
      from: draft.from || "Chennai",
      to: draft.to || "Dindigul",
      boarding: draft.boarding || "Koyambedu Omni Stand",
      date: draft.date || "2026-08-01",
      departureTime: draft.departureTime || "20:15",
      arrivalTime: draft.arrivalTime || "05:40",
      seats: (draft.seats && draft.seats.length) ? draft.seats : ["L4", "L5"],
      totalPaid: totalPaid || 1250,
      originalFare: draft.originalPrice || Math.round(totalPaid * 1.28),
      status: "CONFIRMED",
      paymentMethod: "UPI / Card",
      passengers: draft.passengers || [{ name: "Alex Morgan", age: 28, gender: "Male" }],
      email: draft.email || "alex.morgan@busticketbooker.com",
      phone: draft.phone || "+91 98765 43210",
      bookedAt: new Date().toISOString()
    };

    bookings.unshift(newBooking);
    localStorage.setItem("busgo_bookings", JSON.stringify(bookings));
    localStorage.setItem("busgo_latest_ticket", JSON.stringify(newBooking));

    // Redirect to E-Ticket View
    setTimeout(() => {
      window.location.href = "ticket.html?pnr=" + pnrCode;
    }, 1200);

  }, 2200);
}
