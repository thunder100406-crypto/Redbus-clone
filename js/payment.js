/* ==========================================================================
   BUSGO PRO - PAYMENT GATEWAY ENGINE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const draft = JSON.parse(localStorage.getItem("busgo_draft_booking") || "{}");
  const amountEl = document.getElementById("pay-total-amount");
  if (amountEl) amountEl.textContent = formatCurrency(draft.finalAmount || 1250);

  // Tab switching logic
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

  // Handle Submit Payment Trigger
  const payNowBtns = document.querySelectorAll(".trigger-payment-btn");
  payNowBtns.forEach(btn => {
    btn.addEventListener("click", processPayment);
  });
});

function processPayment() {
  const modal = document.getElementById("payment-loader-modal");
  if (modal) modal.style.display = "flex";

  // Simulate Payment Handshake
  setTimeout(() => {
    if (modal) modal.style.display = "none";
    
    // Fire Confetti explosion
    if (window.confetti) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }

    showToast("Payment Successful! Generating E-Ticket...", "success");

    // Commit Draft to Final Bookings List
    const draft = JSON.parse(localStorage.getItem("busgo_draft_booking") || "{}");
    const bookings = JSON.parse(localStorage.getItem("busgo_bookings") || "[]");

    const newBooking = {
      bookingId: "BGO-" + Math.floor(100000 + Math.random() * 900000),
      busName: draft.busName || "IntrCity SmartBus Premium",
      operator: draft.operator || "IntrCity SmartBus",
      from: draft.from || "Mumbai",
      to: draft.to || "Goa",
      date: "2026-08-01",
      departureTime: draft.departureTime || "21:30",
      seats: draft.seats || ["L4"],
      totalPaid: draft.finalAmount || 1250,
      status: "CONFIRMED",
      passengers: draft.passengers || [{ name: "Alex Morgan", age: 28, gender: "Male" }]
    };

    bookings.unshift(newBooking);
    localStorage.setItem("busgo_bookings", JSON.stringify(bookings));
    localStorage.setItem("busgo_latest_ticket", JSON.stringify(newBooking));

    setTimeout(() => {
      window.location.href = "ticket.html";
    }, 1200);
  }, 2500);
}
