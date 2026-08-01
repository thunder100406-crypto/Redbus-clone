/* ==========================================================================
   BUS TICKET BOOKER - ADMIN ANALYTICS & FLEET MANAGEMENT ENGINE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Render Chart.js Analytics
  initAdminCharts();

  // Render Admin Tables
  renderAdminBuses();
  renderAdminBookings();
});

function initAdminCharts() {
  const revCtx = document.getElementById("admin-revenue-chart");
  const routeCtx = document.getElementById("admin-routes-chart");

  if (revCtx && window.Chart) {
    new Chart(revCtx, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
        datasets: [{
          label: "Monthly Revenue (₹ in Lakhs)",
          data: [12.5, 15.2, 18.0, 14.8, 22.4, 28.1, 32.5],
          borderColor: "#E63946",
          backgroundColor: "rgba(230, 57, 70, 0.15)",
          fill: true,
          tension: 0.4
        }]
      },
      options: { responsive: true, plugins: { legend: { display: false } } }
    });
  }

  if (routeCtx && window.Chart) {
    new Chart(routeCtx, {
      type: "bar",
      data: {
        labels: ["Mumbai-Goa", "Blr-Hyd", "Del-Jpr", "Pne-Blr", "Che-Kch"],
        datasets: [{
          label: "Bookings Count",
          data: [1420, 1180, 950, 780, 620],
          backgroundColor: "#1D3557",
          borderRadius: 8
        }]
      },
      options: { responsive: true, plugins: { legend: { display: false } } }
    });
  }
}

function renderAdminBuses() {
  const tbody = document.getElementById("admin-buses-tbody");
  if (!tbody) return;

  const buses = JSON.parse(localStorage.getItem("busgo_buses") || "[]");

  tbody.innerHTML = buses.map(b => `
    <tr style="border-bottom: 1px solid var(--border-color);">
      <td style="padding: 0.8rem; font-weight: 700; color: var(--primary);">${b.id}</td>
      <td style="padding: 0.8rem;">${b.name}</td>
      <td style="padding: 0.8rem;">${b.from} ➔ ${b.to}</td>
      <td style="padding: 0.8rem;">${b.type}</td>
      <td style="padding: 0.8rem; font-weight: 800;">${formatCurrency(b.price)}</td>
      <td style="padding: 0.8rem; text-align: right;">
        <button onclick="deleteAdminBus('${b.id}')" class="btn btn-outline btn-sm" style="border-color: var(--primary); color: var(--primary); padding: 0.2rem 0.5rem;"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

function deleteAdminBus(id) {
  if (confirm(`Delete Bus ${id} from operational fleet?`)) {
    let buses = JSON.parse(localStorage.getItem("busgo_buses") || "[]");
    buses = buses.filter(b => b.id !== id);
    localStorage.setItem("busgo_buses", JSON.stringify(buses));
    showToast(`Bus ${id} removed from fleet`, "info");
    renderAdminBuses();
  }
}

function renderAdminBookings() {
  const tbody = document.getElementById("admin-bookings-tbody");
  if (!tbody) return;

  const bookings = JSON.parse(localStorage.getItem("busgo_bookings") || "[]");

  tbody.innerHTML = bookings.map(b => `
    <tr style="border-bottom: 1px solid var(--border-color);">
      <td style="padding: 0.8rem; font-weight: 700;">${b.bookingId}</td>
      <td style="padding: 0.8rem;">${b.passengers[0]?.name || 'Alex Morgan'}</td>
      <td style="padding: 0.8rem;">${b.from} ➔ ${b.to}</td>
      <td style="padding: 0.8rem;">${b.date}</td>
      <td style="padding: 0.8rem; font-weight: 800; color: var(--success);">${formatCurrency(b.totalPaid)}</td>
      <td style="padding: 0.8rem;"><span class="badge badge-success">${b.status}</span></td>
    </tr>
  `).join("");
}
