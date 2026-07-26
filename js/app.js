/* ==========================================================================
   BUSGO PRO - MAIN APPLICATION ENGINE
   ========================================================================== */

// --- INITIAL MOCK DATASTORE & PERSISTENCE ---
const DEFAULT_CITIES = [
  "Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Ahmedabad",
  "Chennai", "Kolkata", "Pune", "Jaipur", "Surat",
  "Goa", "Kochi", "Chandigarh", "Indore", "Lucknow"
];

const DEFAULT_BUSES = [
  {
    id: "BUS-101",
    name: "IntrCity SmartBus Premium",
    operator: "IntrCity SmartBus",
    type: "AC Sleeper 2+1",
    isAC: true,
    isSleeper: true,
    departureTime: "21:30",
    arrivalTime: "06:30",
    duration: "9h 00m",
    price: 1250,
    originalPrice: 1600,
    rating: 4.8,
    reviewsCount: 342,
    availableSeats: 18,
    amenities: ["wifi", "charging", "water", "blanket", "live_track"],
    from: "Mumbai",
    to: "Goa",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "BUS-102",
    name: "VRL Multi-Axle Volvo Gold",
    operator: "VRL Travels",
    type: "AC Multi-Axle Semi-Sleeper",
    isAC: true,
    isSleeper: false,
    departureTime: "22:15",
    arrivalTime: "07:45",
    duration: "9h 30m",
    price: 980,
    originalPrice: 1200,
    rating: 4.6,
    reviewsCount: 512,
    availableSeats: 12,
    amenities: ["charging", "water", "movie", "live_track"],
    from: "Mumbai",
    to: "Goa",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "BUS-103",
    name: "Zingbus Luxury Express",
    operator: "Zingbus",
    type: "Non-AC Seater 2+2",
    isAC: false,
    isSleeper: false,
    departureTime: "18:00",
    arrivalTime: "04:30",
    duration: "10h 30m",
    price: 650,
    originalPrice: 850,
    rating: 4.2,
    reviewsCount: 189,
    availableSeats: 24,
    amenities: ["water", "charging"],
    from: "Mumbai",
    to: "Goa",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "BUS-104",
    name: "KSRTC FlyBus Platinum",
    operator: "KSRTC",
    type: "AC Sleeper 2+1",
    isAC: true,
    isSleeper: true,
    departureTime: "20:45",
    arrivalTime: "06:00",
    duration: "9h 15m",
    price: 1400,
    originalPrice: 1750,
    rating: 4.9,
    reviewsCount: 620,
    availableSeats: 8,
    amenities: ["wifi", "charging", "water", "blanket", "snack", "live_track"],
    from: "Bengaluru",
    to: "Hyderabad",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "BUS-105",
    name: "Orange Tours Royal Class",
    operator: "Orange Tours",
    type: "AC Seater / Sleeper 2+1",
    isAC: true,
    isSleeper: true,
    departureTime: "23:00",
    arrivalTime: "08:15",
    duration: "9h 15m",
    price: 1100,
    originalPrice: 1400,
    rating: 4.5,
    reviewsCount: 290,
    availableSeats: 15,
    amenities: ["wifi", "charging", "water", "live_track"],
    from: "Delhi",
    to: "Jaipur",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80"
  }
];

const DEFAULT_OFFERS = [
  { code: "BUSGO20", discount: "20% OFF", text: "Save up to ₹250 on first booking", minBooking: 500, expiry: "Valid till end of month" },
  { code: "FESTIVE300", discount: "₹300 FLAT", text: "Flat discount on Luxury Sleeper buses", minBooking: 1200, expiry: "Limited period deal" },
  { code: "SUPERUPI", discount: "15% CASHBACK", text: "Get instant cashback using UPI payment", minBooking: 400, expiry: "Valid for all users" },
  { code: "WEEKEND50", discount: "50% OFF", text: "Special weekend discount on intercity routes", minBooking: 800, expiry: "Sat-Sun bookings" }
];

// Currencies Conversion Table (Base INR)
const CURRENCIES = {
  INR: { symbol: "₹", rate: 1 },
  USD: { symbol: "$", rate: 0.012 },
  EUR: { symbol: "€", rate: 0.011 },
  GBP: { symbol: "£", rate: 0.0095 }
};

// Initialize Application LocalStorage State
function initLocalStorage() {
  if (!localStorage.getItem("busgo_cities")) {
    localStorage.setItem("busgo_cities", JSON.stringify(DEFAULT_CITIES));
  }
  if (!localStorage.getItem("busgo_buses")) {
    localStorage.setItem("busgo_buses", JSON.stringify(DEFAULT_BUSES));
  }
  if (!localStorage.getItem("busgo_offers")) {
    localStorage.setItem("busgo_offers", JSON.stringify(DEFAULT_OFFERS));
  }
  if (!localStorage.getItem("busgo_currency")) {
    localStorage.setItem("busgo_currency", "INR");
  }
  if (!localStorage.getItem("busgo_user")) {
    localStorage.setItem("busgo_user", JSON.stringify({
      name: "Alex Morgan",
      email: "alex.morgan@busgo.pro",
      phone: "+91 98765 43210",
      wallet: 1500,
      rewards: 350,
      savedPassengers: [
        { name: "Alex Morgan", age: 28, gender: "Male" },
        { name: "Sarah Morgan", age: 26, gender: "Female" }
      ]
    }));
  }
  if (!localStorage.getItem("busgo_bookings")) {
    localStorage.setItem("busgo_bookings", JSON.stringify([
      {
        bookingId: "BGO-884920",
        busName: "IntrCity SmartBus Premium",
        operator: "IntrCity SmartBus",
        from: "Mumbai",
        to: "Goa",
        date: "2026-08-01",
        departureTime: "21:30",
        seats: ["U4", "U5"],
        totalPaid: 2200,
        status: "CONFIRMED",
        passengers: [{ name: "Alex Morgan", age: 28, gender: "Male" }]
      }
    ]));
  }
}

initLocalStorage();

// Currency Conversion Utility
function formatCurrency(amountINR) {
  const currentCurrKey = localStorage.getItem("busgo_currency") || "INR";
  const curr = CURRENCIES[currentCurrKey] || CURRENCIES.INR;
  const converted = (amountINR * curr.rate).toFixed(curr.rate === 1 ? 0 : 2);
  return `${curr.symbol}${converted}`;
}

// Toast Notification Manager
function showToast(message, type = "info") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const iconMap = {
    success: "fa-circle-check",
    warning: "fa-triangle-exclamation",
    info: "fa-circle-info",
    error: "fa-circle-xmark"
  };

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${iconMap[type] || 'fa-bell'}"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// Theme Switcher Engine
function setupThemeToggle() {
  const savedTheme = localStorage.getItem("busgo_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const themeBtns = document.querySelectorAll(".theme-toggle-btn");
  themeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", nextTheme);
      localStorage.setItem("busgo_theme", nextTheme);
      showToast(`Switched to ${nextTheme.toUpperCase()} mode`, "info");
      updateThemeIcons(nextTheme);
    });
  });
  updateThemeIcons(savedTheme);
}

function updateThemeIcons(theme) {
  const icons = document.querySelectorAll(".theme-toggle-btn i");
  icons.forEach(icon => {
    if (theme === "dark") {
      icon.className = "fa-solid fa-sun";
    } else {
      icon.className = "fa-solid fa-moon";
    }
  });
}

// Currency Selector Engine
function setupCurrencySelector() {
  const selects = document.querySelectorAll(".currency-select");
  const current = localStorage.getItem("busgo_currency") || "INR";

  selects.forEach(select => {
    select.value = current;
    select.addEventListener("change", (e) => {
      localStorage.setItem("busgo_currency", e.target.value);
      showToast(`Currency updated to ${e.target.value}`, "success");
      setTimeout(() => window.location.reload(), 300);
    });
  });
}

// Navbar Scroll Effect & Mobile Drawer
function setupNavigation() {
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }

  const toggle = document.querySelector(".mobile-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("active");
    });
  }
}

// AI Chatbot Widget Logic
function setupChatbot() {
  const trigger = document.querySelector(".chatbot-trigger");
  const modal = document.querySelector(".chatbot-modal");
  const closeBtn = document.querySelector(".chatbot-close");
  const sendBtn = document.querySelector("#chat-send-btn");
  const chatInput = document.querySelector("#chat-input");
  const chatBody = document.querySelector(".chatbot-body");

  if (!trigger || !modal) return;

  trigger.addEventListener("click", () => modal.classList.toggle("open"));
  if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.remove("open"));

  const botResponses = {
    "booking": "To book a ticket, select your From and To cities on the home search bar, pick a date, and click Search Buses!",
    "refund": "Cancellation refunds are processed instantly to your BusGo Wallet or within 24 hours to your bank account.",
    "offer": "Use promo code 'BUSGO20' to get 20% OFF on your first booking!",
    "track": "You can track your bus live on the E-Ticket page after confirming your booking.",
    "default": "I'm BusGo AI! How can I assist with your journey today? You can ask about bookings, offers, refunds, or live bus status."
  };

  function appendMsg(text, type) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${type}`;
    bubble.textContent = text;
    chatBody.appendChild(bubble);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;
    appendMsg(text, "user");
    chatInput.value = "";

    setTimeout(() => {
      const lower = text.toLowerCase();
      let key = "default";
      if (lower.includes("book") || lower.includes("bus")) key = "booking";
      else if (lower.includes("refund") || lower.includes("cancel")) key = "refund";
      else if (lower.includes("offer") || lower.includes("coupon") || lower.includes("discount")) key = "offer";
      else if (lower.includes("track") || lower.includes("location") || lower.includes("gps")) key = "track";

      appendMsg(botResponses[key], "bot");
    }, 600);
  }

  if (sendBtn && chatInput) {
    sendBtn.addEventListener("click", handleSend);
    chatInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") handleSend();
    });
  }
}

// Voice Search Simulator
function setupVoiceSearch() {
  const voiceBtns = document.querySelectorAll(".voice-search-btn");
  voiceBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      showToast("Listening... Speak your destination city now", "info");
      setTimeout(() => {
        showToast("Voice Recognized: 'Goa'", "success");
        const toInput = document.querySelector("#to-city-input");
        if (toInput) toInput.value = "Goa";
      }, 2500);
    });
  });
}

// Register PWA Service Worker
function registerPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('PWA Service Worker registered:', reg.scope))
        .catch(err => console.log('Service Worker registration failed:', err));
    });
  }
}

// DOM Loaded Event Initialization
document.addEventListener("DOMContentLoaded", () => {
  setupThemeToggle();
  setupCurrencySelector();
  setupNavigation();
  setupChatbot();
  setupVoiceSearch();
  registerPWA();
});
