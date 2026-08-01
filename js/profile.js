/* ==========================================================================
   BUS TICKET BOOKER - USER PROFILE & BOOKINGS ENGINE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("busgo_user") || "{}");
  const bookings = JSON.parse(localStorage.getItem("busgo_bookings") || "[]");

  // Populate User Profile Header
  const nameEl = document.getElementById("profile-name");
  const emailEl = document.getElementById("profile-email");
  const walletEl = document.getElementById("profile-wallet-balance");
  const rewardsEl = document.getElementById("profile-rewards-points");

  if (nameEl) nameEl.textContent = user.name || "Alex Morgan";
  if (emailEl) emailEl.textContent = user.email || "alex.morgan@busticketbooker.com";
  if (walletEl) walletEl.textContent = formatCurrency(user.wallet || 1500);
  if (rewardsEl) rewardsEl.textContent = user.rewards || 350;

  // Render User Bookings List
  renderUserBookings(bookings);
});

function renderUserBookings(bookings) {
  const container = document.getElementById("user-bookings-list");
  if (!container) return;

  if (bookings.length === 0) {
    container.innerHTML = `
      <div class="glass-card" style="padding: 2.5rem; text-align: center; color: var(--text-muted);">
        <i class="fa-solid fa-ticket-simple" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 0.8rem;"></i>
        <h3>No Bookings Found</h3>
        <p>You haven't booked any bus trips yet.</p>
        <a href="search.html" class="btn btn-primary btn-sm" style="margin-top: 1rem;">Book Now</a>
      </div>
    `;
    return;
  }

  container.innerHTML = bookings.map(b => `
    <div class="glass-card" style="padding: 1.5rem; margin-bottom: 1.2rem; display: flex; flex-direction: column; gap: 1rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px dashed var(--border-color); padding-bottom: 0.8rem;">
        <div>
          <span style="font-size: 0.8rem; color: var(--text-muted);">BOOKING ID</span>
          <h4 style="font-size: 1.1rem; color: var(--primary);">${b.bookingId}</h4>
        </div>
        <span class="badge ${b.status === 'CANCELLED' ? 'badge-warning' : 'badge-success'}">${b.status}</span>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h3 style="font-size: 1.2rem;">${b.from} ➔ ${b.to}</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted);">${b.busName} • Date: ${b.date}</p>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Seats: <strong>${b.seats ? b.seats.join(', ') : 'L4'}</strong></p>
        </div>

        <div style="text-align: right;">
          <span style="font-size: 1.25rem; font-weight: 800; color: var(--text-main);">${formatCurrency(b.totalPaid)}</span>
          <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
            <a href="ticket.html" class="btn btn-outline btn-sm"><i class="fa-solid fa-eye"></i> View Ticket</a>
            ${b.status !== 'CANCELLED' ? `<button onclick="cancelBooking('${b.bookingId}')" class="btn btn-outline btn-sm" style="border-color: var(--primary); color: var(--primary);"><i class="fa-solid fa-ban"></i> Cancel</button>` : ''}
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function cancelBooking(id) {
  if (confirm(`Are you sure you want to cancel booking ${id}? A 100% refund of base fare will be added to your Bus Ticket Booker Wallet.`)) {
    let bookings = JSON.parse(localStorage.getItem("busgo_bookings") || "[]");
    let user = JSON.parse(localStorage.getItem("busgo_user") || "{}");

    bookings = bookings.map(b => {
      if (b.bookingId === id) {
        b.status = "CANCELLED";
        user.wallet = (user.wallet || 1500) + b.totalPaid;
      }
      return b;
    });

    localStorage.setItem("busgo_bookings", JSON.stringify(bookings));
    localStorage.setItem("busgo_user", JSON.stringify(user));

    showToast("Booking Cancelled! Refund added to Wallet.", "success");
    setTimeout(() => window.location.reload(), 800);
  }
}
