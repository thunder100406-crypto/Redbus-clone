/* ==========================================================================
   BUS TICKET BOOKER - MAIN APPLICATION ENGINE
   ========================================================================== */

// --- INITIAL MOCK DATASTORE & PERSISTENCE ---
const DEFAULT_CITIES = [
  // Tamil Nadu Cities & Districts
  "Chennai", "Madurai", "Coimbatore", "Tiruchirappalli", "Salem", "Tirunelveli", 
  "Erode", "Vellore", "Dindigul", "Thanjavur", "Thoothukudi", "Nagercoil", 
  "Kanyakumari", "Karur", "Namakkal", "Tiruppur", "Pudukkottai", "Kodaikanal", 
  "Ooty", "Rameshwaram", "Kumbakonam", "Cuddalore", "Kanchipuram", "Tiruvannamalai", 
  "Nagapattinam", "Karaikudi", "Ramanathapuram", "Theni", "Krishnagiri", "Hosur", 
  "Mayiladuthurai", "Dharmapuri", "Perambalur", "Ariyalur", "Tenkasi", "Virudhunagar", 
  "Sivakasi", "Rajapalayam", "Pollachi", "Ambur", "Ranipet", "Villupuram", 
  "Chidambaram", "Neyveli", "Sivagangai", "Pattukkottai", "Courtallam", "Valparai",
  // Other Major Metros & Hubs
  "Bengaluru", "Hyderabad", "Mumbai", "Delhi", "Goa", "Kochi", "Thiruvananthapuram", 
  "Mysuru", "Pondicherry", "Vijayawada", "Visakhapatnam", "Pune", "Ahmedabad"
];

const DEFAULT_BUSES = [
  // Mumbai <-> Goa Corridor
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
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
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
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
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
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },

  // Bengaluru <-> Hyderabad Corridor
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
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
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
    from: "Bengaluru",
    to: "Hyderabad",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },

  // Delhi <-> Jaipur / Manali Corridor
  {
    id: "BUS-106",
    name: "Himachal Volvo Star Express",
    operator: "HRTC Gold",
    type: "AC Multi-Axle Sleeper",
    isAC: true,
    isSleeper: true,
    departureTime: "19:30",
    arrivalTime: "07:30",
    duration: "12h 00m",
    price: 1550,
    originalPrice: 1900,
    rating: 4.7,
    reviewsCount: 410,
    availableSeats: 14,
    amenities: ["wifi", "charging", "blanket", "water", "live_track"],
    from: "Delhi",
    to: "Manali",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "BUS-107",
    name: "Rajasthan Tourism Luxury Cruiser",
    operator: "RSRTC Express",
    type: "AC Seater 2+2",
    isAC: true,
    isSleeper: false,
    departureTime: "06:00",
    arrivalTime: "11:30",
    duration: "5h 30m",
    price: 550,
    originalPrice: 700,
    rating: 4.4,
    reviewsCount: 380,
    availableSeats: 20,
    amenities: ["water", "charging"],
    from: "Delhi",
    to: "Jaipur",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },

  // Chennai <-> Coimbatore / Kochi Corridor
  {
    id: "BUS-108",
    name: "Parveen Travels Multi-Axle Sleeper",
    operator: "Parveen Travels",
    type: "AC Sleeper 2+1",
    isAC: true,
    isSleeper: true,
    departureTime: "21:00",
    arrivalTime: "06:00",
    duration: "9h 00m",
    price: 1180,
    originalPrice: 1450,
    rating: 4.8,
    reviewsCount: 295,
    availableSeats: 16,
    amenities: ["wifi", "charging", "blanket", "water", "live_track"],
    from: "Chennai",
    to: "Coimbatore",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "BUS-109",
    name: "Kallada Travels Scania Diamond",
    operator: "Kallada Travels",
    type: "AC Sleeper 2+1",
    isAC: true,
    isSleeper: true,
    departureTime: "20:15",
    arrivalTime: "07:45",
    duration: "11h 30m",
    price: 1350,
    originalPrice: 1700,
    rating: 4.6,
    reviewsCount: 420,
    availableSeats: 10,
    amenities: ["wifi", "charging", "blanket", "water", "live_track"],
    from: "Chennai",
    to: "Kochi",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },

  // Pune <-> Bengaluru Corridor
  {
    id: "BUS-110",
    name: "National Travels Volvo Sleeper",
    operator: "National Travels",
    type: "AC Sleeper 2+1",
    isAC: true,
    isSleeper: true,
    departureTime: "17:30",
    arrivalTime: "06:30",
    duration: "13h 00m",
    price: 1600,
    originalPrice: 2000,
    rating: 4.7,
    reviewsCount: 180,
    availableSeats: 22,
    amenities: ["charging", "blanket", "water", "live_track"],
    from: "Pune",
    to: "Bengaluru",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },

  // Ahmedabad <-> Mumbai Corridor
  {
    id: "BUS-111",
    name: "Eagle Corporation Sleeper",
    operator: "Eagle Travels",
    type: "AC Sleeper 2+1",
    isAC: true,
    isSleeper: true,
    departureTime: "22:00",
    arrivalTime: "06:00",
    duration: "8h 00m",
    price: 890,
    originalPrice: 1100,
    rating: 4.5,
    reviewsCount: 310,
    availableSeats: 14,
    amenities: ["wifi", "charging", "water"],
    from: "Ahmedabad",
    to: "Mumbai",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },

  // Lucknow <-> Varanasi Corridor
  {
    id: "BUS-112",
    name: "UPSRTC Janrath AC Express",
    operator: "UPSRTC",
    type: "AC Seater 2+2",
    isAC: true,
    isSleeper: false,
    departureTime: "07:00",
    arrivalTime: "13:00",
    duration: "6h 00m",
    price: 520,
    originalPrice: 650,
    rating: 4.3,
    reviewsCount: 240,
    availableSeats: 26,
    amenities: ["charging", "water"],
    from: "Lucknow",
    to: "Varanasi",
  },

  // Chennai <-> Dindigul Corridor (Full Real-Time Dataset)
  {
    id: "CHE-DIN-001",
    name: "Krish Travels",
    operator: "Krish Travels",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "19:45",
    arrivalTime: "04:15",
    duration: "08h 30m",
    price: 999,
    originalPrice: 1200,
    rating: 5.0,
    reviewsCount: 12,
    availableSeats: 25,
    singleSeats: 8,
    amenities: ["wifi", "charging", "water", "blanket", "live_track"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-002",
    name: "IntrCity SmartBus",
    operator: "IntrCity SmartBus",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:15",
    arrivalTime: "05:40",
    duration: "09h 25m",
    price: 1009,
    originalPrice: 1250,
    rating: 4.6,
    reviewsCount: 232,
    availableSeats: 35,
    singleSeats: 6,
    amenities: ["wifi", "charging", "water", "blanket", "live_track", "toilet"],
    tags: ["Toilet"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-003",
    name: "National Travels CHN",
    operator: "National Travels CHN",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "18:15",
    arrivalTime: "02:30",
    duration: "08h 15m",
    price: 1100,
    originalPrice: 1350,
    rating: 4.6,
    reviewsCount: 39,
    availableSeats: 32,
    singleSeats: 8,
    amenities: ["charging", "water", "live_track"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-004",
    name: "SAACHITH TRANSPORTS",
    operator: "SAACHITH TRANSPORTS",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:00",
    arrivalTime: "06:10",
    duration: "09h 10m",
    price: 1399,
    originalPrice: 1600,
    rating: 4.4,
    reviewsCount: 451,
    availableSeats: 23,
    singleSeats: 6,
    amenities: ["charging", "water", "blanket", "live_track"],
    tags: ["On Time"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-005",
    name: "Mr.Holidays",
    operator: "Mr.Holidays",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:45",
    arrivalTime: "05:15",
    duration: "08h 30m",
    price: 1109,
    originalPrice: 1350,
    rating: 4.6,
    reviewsCount: 244,
    availableSeats: 25,
    singleSeats: 6,
    amenities: ["wifi", "charging", "water", "live_track"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-006",
    name: "VKV Travels",
    operator: "VKV Travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:55",
    arrivalTime: "04:20",
    duration: "07h 25m",
    price: 1790,
    originalPrice: 1990,
    rating: 4.4,
    reviewsCount: 88,
    availableSeats: 26,
    singleSeats: 8,
    amenities: ["wifi", "charging", "water", "blanket", "live_track"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-007",
    name: "APS Travels",
    operator: "APS Travels",
    type: "Non A/C Seater / Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "20:15",
    arrivalTime: "05:15",
    duration: "09h 00m",
    price: 950,
    originalPrice: 1150,
    rating: 4.3,
    reviewsCount: 329,
    availableSeats: 36,
    singleSeats: 3,
    amenities: ["water", "charging"],
    tags: ["On Time", "primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-008",
    name: "Sri Elumalaiyan Transport",
    operator: "Sri Elumalaiyan Transport",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:00",
    arrivalTime: "05:00",
    duration: "08h 00m",
    price: 1099,
    originalPrice: 1300,
    rating: 4.1,
    reviewsCount: 13,
    availableSeats: 29,
    singleSeats: 7,
    amenities: ["charging", "water", "live_track"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-009",
    name: "Vignesh TAT",
    operator: "Vignesh TAT",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:01",
    arrivalTime: "04:20",
    duration: "08h 19m",
    price: 1509,
    originalPrice: 1800,
    rating: 4.9,
    reviewsCount: 9,
    availableSeats: 14,
    singleSeats: 5,
    amenities: ["wifi", "charging", "water", "blanket", "live_track"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-010",
    name: "SRK TRANSLINK (SUHARA)",
    operator: "SRK TRANSLINK",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:20",
    arrivalTime: "05:15",
    duration: "08h 55m",
    price: 1099,
    originalPrice: 1300,
    rating: 4.4,
    reviewsCount: 194,
    availableSeats: 26,
    singleSeats: 8,
    amenities: ["charging", "water", "blanket", "live_track"],
    tags: ["On Time"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-011",
    name: "Suhara Travels (SRK)",
    operator: "Suhara Travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:45",
    arrivalTime: "05:45",
    duration: "09h 00m",
    price: 1199,
    originalPrice: 1400,
    rating: 4.6,
    reviewsCount: 255,
    availableSeats: 16,
    singleSeats: 3,
    amenities: ["wifi", "charging", "water", "blanket"],
    tags: ["On Time"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-012",
    name: "Harsha Travels (Madathukulam)",
    operator: "Harsha Travels",
    type: "Volvo A/C Semi Sleeper (2+2)",
    isAC: true,
    isSleeper: false,
    departureTime: "20:20",
    arrivalTime: "05:15",
    duration: "08h 55m",
    price: 3999,
    originalPrice: 4500,
    rating: 4.4,
    reviewsCount: 65,
    availableSeats: 45,
    singleSeats: 0,
    amenities: ["wifi", "charging", "water", "movie", "live_track"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-013",
    name: "ACLS Navigator",
    operator: "ACLS Navigator",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:30",
    arrivalTime: "05:30",
    duration: "08h 00m",
    price: 1699,
    originalPrice: 1799,
    rating: 4.8,
    reviewsCount: 282,
    availableSeats: 14,
    singleSeats: 4,
    amenities: ["wifi", "charging", "water", "blanket", "live_track", "lounge"],
    tags: ["Lounge"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-014",
    name: "CMB Travels",
    operator: "CMB Travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:30",
    arrivalTime: "04:45",
    duration: "08h 15m",
    price: 1400,
    originalPrice: 1500,
    rating: 4.5,
    reviewsCount: 316,
    availableSeats: 21,
    singleSeats: 7,
    amenities: ["wifi", "charging", "water", "live_track"],
    tags: ["On Time", "primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-015",
    name: "SARGURU TRAVELS",
    operator: "SARGURU TRAVELS",
    type: "Non A/C Seater / Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "20:35",
    arrivalTime: "05:00",
    duration: "08h 25m",
    price: 700,
    originalPrice: 800,
    rating: 4.2,
    reviewsCount: 262,
    availableSeats: 23,
    singleSeats: 3,
    amenities: ["water", "charging"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-016",
    name: "MAHA TRAVELS",
    operator: "MAHA TRAVELS",
    type: "NON A/C Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "20:00",
    arrivalTime: "04:35",
    duration: "08h 35m",
    price: 795,
    originalPrice: 950,
    rating: 4.4,
    reviewsCount: 47,
    availableSeats: 13,
    singleSeats: 2,
    amenities: ["water", "charging"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-017",
    name: "Sri Elumalaiyan Transport Express",
    operator: "Sri Elumalaiyan Transport",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:00",
    arrivalTime: "05:00",
    duration: "08h 00m",
    price: 999,
    originalPrice: 1099,
    rating: 4.1,
    reviewsCount: 13,
    availableSeats: 29,
    singleSeats: 7,
    amenities: ["charging", "water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-018",
    name: "IJS TRANSPORTS",
    operator: "IJS TRANSPORTS",
    type: "NON AC Seater / Sleeper 2+1",
    isAC: false,
    isSleeper: true,
    departureTime: "20:50",
    arrivalTime: "04:15",
    duration: "07h 25m",
    price: 700,
    originalPrice: 850,
    rating: 4.3,
    reviewsCount: 68,
    availableSeats: 15,
    singleSeats: 7,
    amenities: ["water", "charging"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-019",
    name: "PVS TRAVELS",
    operator: "PVS TRAVELS",
    type: "NON A/C Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "21:00",
    arrivalTime: "04:45",
    duration: "07h 45m",
    price: 899,
    originalPrice: 1050,
    rating: 4.4,
    reviewsCount: 20,
    availableSeats: 21,
    singleSeats: 7,
    amenities: ["water", "charging"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-020",
    name: "ACLS Navigator Deluxe",
    operator: "ACLS Navigator",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:45",
    arrivalTime: "04:30",
    duration: "07h 45m",
    price: 1699,
    originalPrice: 1799,
    rating: 4.6,
    reviewsCount: 267,
    availableSeats: 20,
    singleSeats: 4,
    amenities: ["wifi", "charging", "toilet", "lounge"],
    tags: ["Toilet", "Lounge"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-021",
    name: "Friends Motors",
    operator: "Friends Motors",
    type: "Volvo Multi-Axle A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:20",
    arrivalTime: "05:15",
    duration: "08h 55m",
    price: 1399,
    originalPrice: 1499,
    rating: 4.5,
    reviewsCount: 302,
    availableSeats: 17,
    singleSeats: 2,
    amenities: ["wifi", "charging", "water", "live_track"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-022",
    name: "PALSLNT Travels",
    operator: "PALSLNT Travels",
    type: "A/C Seater / Sleeper (3+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:15",
    arrivalTime: "04:25",
    duration: "07h 10m",
    price: 975,
    originalPrice: 1150,
    rating: 4.0,
    reviewsCount: 13,
    availableSeats: 31,
    singleSeats: 5,
    amenities: ["charging", "water", "toilet"],
    tags: ["Toilet", "primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-023",
    name: "APS Travels Sleeper",
    operator: "APS Travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:25",
    arrivalTime: "05:15",
    duration: "08h 50m",
    price: 1250,
    originalPrice: 1350,
    rating: 4.3,
    reviewsCount: 177,
    availableSeats: 22,
    singleSeats: 5,
    amenities: ["charging", "water", "blanket", "live_track"],
    tags: ["On Time", "primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-024",
    name: "FlixBus Night Express",
    operator: "FlixBus",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:00",
    arrivalTime: "04:55",
    duration: "07h 55m",
    price: 1399,
    originalPrice: 1600,
    rating: 4.6,
    reviewsCount: 145,
    availableSeats: 13,
    singleSeats: 0,
    amenities: ["wifi", "charging", "water", "blanket", "live_track"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-025",
    name: "National Travels CHN Seater",
    operator: "National Travels CHN",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:00",
    arrivalTime: "05:25",
    duration: "08h 25m",
    price: 699,
    originalPrice: 899,
    rating: 3.9,
    reviewsCount: 374,
    availableSeats: 28,
    singleSeats: 7,
    amenities: ["charging", "water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-026",
    name: "ACLS Navigator Bharat Benz",
    operator: "ACLS Navigator",
    type: "Bharat Benz A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "22:10",
    arrivalTime: "05:55",
    duration: "07h 45m",
    price: 1699,
    originalPrice: 1799,
    rating: 4.6,
    reviewsCount: 373,
    availableSeats: 15,
    singleSeats: 3,
    amenities: ["wifi", "charging", "water", "lounge"],
    tags: ["Lounge"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-027",
    name: "CMB Travels Non AC",
    operator: "CMB Travels",
    type: "NON A/C Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "19:50",
    arrivalTime: "04:50",
    duration: "09h 00m",
    price: 1050,
    originalPrice: 1150,
    rating: 4.6,
    reviewsCount: 353,
    availableSeats: 17,
    singleSeats: 6,
    amenities: ["charging", "water"],
    tags: ["On Time", "primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-028",
    name: "PSNA Travels",
    operator: "PSNA Travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:00",
    arrivalTime: "06:00",
    duration: "09h 00m",
    price: 1289,
    originalPrice: 1500,
    rating: 4.2,
    reviewsCount: 421,
    availableSeats: 22,
    singleSeats: 4,
    amenities: ["wifi", "charging", "water", "live_track"],
    tags: ["On Time"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-029",
    name: "VKV Travels Gold",
    operator: "VKV Travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:55",
    arrivalTime: "04:20",
    duration: "07h 25m",
    price: 1700,
    originalPrice: 1790,
    rating: 4.4,
    reviewsCount: 88,
    availableSeats: 26,
    singleSeats: 8,
    amenities: ["wifi", "charging", "water", "live_track"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-030",
    name: "ACLS Navigator Executive",
    operator: "ACLS Navigator",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:10",
    arrivalTime: "04:50",
    duration: "07h 40m",
    price: 1699,
    originalPrice: 1799,
    rating: 4.6,
    reviewsCount: 257,
    availableSeats: 13,
    singleSeats: 3,
    amenities: ["wifi", "charging", "water", "toilet", "lounge"],
    tags: ["Toilet", "Lounge"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-031",
    name: "SARGURU TRAVELS Non-AC",
    operator: "SARGURU TRAVELS",
    type: "Non A/C Seater / Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "21:15",
    arrivalTime: "05:15",
    duration: "08h 00m",
    price: 900,
    originalPrice: 1050,
    rating: 3.9,
    reviewsCount: 6,
    availableSeats: 32,
    singleSeats: 8,
    amenities: ["water", "charging"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-032",
    name: "Krs travels Non-AC",
    operator: "Krs travels",
    type: "NON AC Seater / Sleeper 2+1",
    isAC: false,
    isSleeper: true,
    departureTime: "20:45",
    arrivalTime: "05:35",
    duration: "08h 50m",
    price: 800,
    originalPrice: 950,
    rating: 3.8,
    reviewsCount: 49,
    availableSeats: 35,
    singleSeats: 8,
    amenities: ["water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-033",
    name: "VEE VEE BUS",
    operator: "VEE VEE BUS",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:15",
    arrivalTime: "04:40",
    duration: "08h 25m",
    price: 959,
    originalPrice: 1066,
    rating: 3.8,
    reviewsCount: 106,
    availableSeats: 33,
    singleSeats: 9,
    amenities: ["charging", "water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-034",
    name: "PRM Roadways Early Express",
    operator: "PRM Roadways",
    type: "A/C Seater / Sleeper (3+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "16:00",
    arrivalTime: "01:15",
    duration: "09h 15m",
    price: 1290,
    originalPrice: 1390,
    rating: 4.1,
    reviewsCount: 31,
    availableSeats: 23,
    singleSeats: 1,
    amenities: ["charging", "water", "toilet"],
    tags: ["Toilet"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-035",
    name: "VEERA TRAVELS",
    operator: "VEERA TRAVELS",
    type: "Non A/C Seater / Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "19:05",
    arrivalTime: "03:45",
    duration: "08h 40m",
    price: 649,
    originalPrice: 800,
    rating: 4.0,
    reviewsCount: 13,
    availableSeats: 23,
    singleSeats: 6,
    amenities: ["water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-036",
    name: "SBM TRAANSPORT Premium",
    operator: "SBM TRAANSPORT",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:15",
    arrivalTime: "04:45",
    duration: "07h 30m",
    price: 1499,
    originalPrice: 1700,
    rating: 4.3,
    reviewsCount: 75,
    availableSeats: 24,
    singleSeats: 7,
    amenities: ["charging", "water", "toilet"],
    tags: ["Toilet", "primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-037",
    name: "Vetri Travels",
    operator: "Vetri Travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:45",
    arrivalTime: "05:15",
    duration: "07h 30m",
    price: 1249,
    originalPrice: 1349,
    rating: 4.1,
    reviewsCount: 15,
    availableSeats: 28,
    singleSeats: 8,
    amenities: ["charging", "water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-038",
    name: "FlixBus Evening Express",
    operator: "FlixBus",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "19:50",
    arrivalTime: "03:50",
    duration: "08h 00m",
    price: 1532,
    originalPrice: 1800,
    rating: 4.4,
    reviewsCount: 124,
    availableSeats: 20,
    singleSeats: 0,
    amenities: ["wifi", "charging", "water", "blanket", "live_track"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-039",
    name: "SRI PODARAN TRAVELS",
    operator: "SRI PODARAN TRAVELS",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:10",
    arrivalTime: "04:10",
    duration: "08h 00m",
    price: 1049,
    originalPrice: 1250,
    rating: 3.9,
    reviewsCount: 7,
    availableSeats: 30,
    singleSeats: 10,
    amenities: ["charging", "water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-040",
    name: "YBM Travels(BLM)",
    operator: "YBM Travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:15",
    arrivalTime: "05:00",
    duration: "07h 45m",
    price: 1700,
    originalPrice: 1800,
    rating: 4.4,
    reviewsCount: 80,
    availableSeats: 20,
    singleSeats: 5,
    amenities: ["wifi", "charging", "water", "blanket"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-041",
    name: "PRM Roadways Lounge",
    operator: "PRM Roadways",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:00",
    arrivalTime: "04:00",
    duration: "08h 00m",
    price: 1790,
    originalPrice: 1890,
    rating: 4.4,
    reviewsCount: 27,
    availableSeats: 21,
    singleSeats: 6,
    amenities: ["wifi", "charging", "water", "lounge"],
    tags: ["Lounge"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-042",
    name: "Geetham Travels",
    operator: "Geetham Travels",
    type: "Non A/C Seater / Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "19:10",
    arrivalTime: "04:20",
    duration: "09h 10m",
    price: 799,
    originalPrice: 950,
    rating: 3.8,
    reviewsCount: 24,
    availableSeats: 27,
    singleSeats: 8,
    amenities: ["water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-043",
    name: "PALSLNT Travels Primo",
    operator: "PALSLNT Travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "19:45",
    arrivalTime: "03:45",
    duration: "08h 00m",
    price: 1540,
    originalPrice: 1750,
    rating: 4.3,
    reviewsCount: 46,
    availableSeats: 17,
    singleSeats: 5,
    amenities: ["wifi", "charging", "water"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-044",
    name: "Essaar Bharat Benz",
    operator: "Essaar",
    type: "Bharat Benz A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:15",
    arrivalTime: "04:15",
    duration: "08h 00m",
    price: 1349,
    originalPrice: 1550,
    rating: 4.1,
    reviewsCount: 292,
    availableSeats: 17,
    singleSeats: 7,
    amenities: ["charging", "water", "live_track"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-045",
    name: "Krs travels Late Night",
    operator: "Krs travels",
    type: "NON AC Seater / Sleeper 2+1",
    isAC: false,
    isSleeper: true,
    departureTime: "22:00",
    arrivalTime: "06:00",
    duration: "08h 00m",
    price: 800,
    originalPrice: 950,
    rating: 3.5,
    reviewsCount: 95,
    availableSeats: 38,
    singleSeats: 9,
    amenities: ["water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-046",
    name: "SBM TRAANSPORT Sleeper",
    operator: "SBM TRAANSPORT",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:15",
    arrivalTime: "04:00",
    duration: "07h 45m",
    price: 1549,
    originalPrice: 1750,
    rating: 4.1,
    reviewsCount: 14,
    availableSeats: 26,
    singleSeats: 7,
    amenities: ["charging", "water"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-047",
    name: "Star Tamizhan Travels",
    operator: "Star Tamizhan Travels",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:35",
    arrivalTime: "05:55",
    duration: "09h 20m",
    price: 854,
    originalPrice: 899,
    rating: 3.8,
    reviewsCount: 5,
    availableSeats: 23,
    singleSeats: 6,
    amenities: ["charging", "water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-048",
    name: "SUBAM TRAVELS",
    operator: "SUBAM TRAVELS",
    type: "Non A/C Seater / Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "20:15",
    arrivalTime: "04:15",
    duration: "08h 00m",
    price: 999,
    originalPrice: 1150,
    rating: 3.8,
    reviewsCount: 154,
    availableSeats: 24,
    singleSeats: 4,
    amenities: ["water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-049",
    name: "Sri Krishna Travels Bharat Benz",
    operator: "Sri Krishna Travels",
    type: "Bharat Benz A/C Seater /Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "19:15",
    arrivalTime: "04:55",
    duration: "09h 40m",
    price: 900,
    originalPrice: 1050,
    rating: 3.7,
    reviewsCount: 97,
    availableSeats: 27,
    singleSeats: 6,
    amenities: ["charging", "water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-050",
    name: "National Travels CHN Non-AC",
    operator: "National Travels CHN",
    type: "NON A/C Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "20:35",
    arrivalTime: "05:00",
    duration: "08h 25m",
    price: 799,
    originalPrice: 950,
    rating: 3.9,
    reviewsCount: 133,
    availableSeats: 15,
    singleSeats: 2,
    amenities: ["water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-051",
    name: "Sri Renga Travels",
    operator: "Sri Renga Travels",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:07",
    arrivalTime: "04:22",
    duration: "07h 15m",
    price: 899,
    originalPrice: 1050,
    rating: 3.9,
    reviewsCount: 32,
    availableSeats: 17,
    singleSeats: 4,
    amenities: ["charging", "water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-052",
    name: "PERINBAM TRAVELS",
    operator: "PERINBAM TRAVELS",
    type: "Non A/C Seater / Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "19:10",
    arrivalTime: "03:40",
    duration: "08h 30m",
    price: 649,
    originalPrice: 799,
    rating: 3.7,
    reviewsCount: 103,
    availableSeats: 24,
    singleSeats: 5,
    amenities: ["water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-053",
    name: "Sri Krishna Travels Budget",
    operator: "Sri Krishna Travels",
    type: "Non A/C Seater / Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "21:30",
    arrivalTime: "05:35",
    duration: "08h 05m",
    price: 599,
    originalPrice: 750,
    rating: 3.6,
    reviewsCount: 4,
    availableSeats: 29,
    singleSeats: 10,
    amenities: ["water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-054",
    name: "Siva AMR Tours and Travels",
    operator: "Siva AMR Tours and Travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:45",
    arrivalTime: "04:45",
    duration: "08h 00m",
    price: 807,
    originalPrice: 850,
    rating: 3.8,
    reviewsCount: 23,
    availableSeats: 18,
    singleSeats: 4,
    amenities: ["charging", "water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-055",
    name: "Sri Krishna Travels Night",
    operator: "Sri Krishna Travels",
    type: "Non A/C Seater / Sleeper (2+1)",
    isAC: false,
    isSleeper: true,
    departureTime: "22:30",
    arrivalTime: "06:35",
    duration: "08h 05m",
    price: 849,
    originalPrice: 999,
    rating: 3.7,
    reviewsCount: 45,
    availableSeats: 26,
    singleSeats: 5,
    amenities: ["water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-056",
    name: "National Travels CHN Bharat Benz",
    operator: "National Travels CHN",
    type: "Bharat Benz A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "23:00",
    arrivalTime: "07:15",
    duration: "08h 15m",
    price: 1199,
    originalPrice: 1400,
    rating: 3.8,
    reviewsCount: 407,
    availableSeats: 22,
    singleSeats: 8,
    amenities: ["charging", "water", "live_track"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909520-21a4877e7747?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-057",
    name: "Krs travels AC Sleeper",
    operator: "Krs travels",
    type: "A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "21:30",
    arrivalTime: "05:30",
    duration: "08h 00m",
    price: 1100,
    originalPrice: 1300,
    rating: 3.8,
    reviewsCount: 104,
    availableSeats: 24,
    singleSeats: 5,
    amenities: ["charging", "water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-058",
    name: "MANNAN TRAVELS",
    operator: "MANNAN TRAVELS",
    type: "NON AC Seater / Sleeper 2+1",
    isAC: false,
    isSleeper: true,
    departureTime: "19:55",
    arrivalTime: "05:15",
    duration: "09h 20m",
    price: 899,
    originalPrice: 1050,
    rating: 3.7,
    reviewsCount: 37,
    availableSeats: 24,
    singleSeats: 6,
    amenities: ["water"],
    tags: [],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-059",
    name: "ARS Travels Bharat Benz",
    operator: "ARS Travels",
    type: "Bharat Benz A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "20:15",
    arrivalTime: "03:50",
    duration: "07h 35m",
    price: 1680,
    originalPrice: 1780,
    rating: 4.1,
    reviewsCount: 18,
    availableSeats: 23,
    singleSeats: 6,
    amenities: ["wifi", "charging", "water", "live_track"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1562620644-65bb4d03e842?auto=format&fit=crop&w=800&q=90"
  },
  {
    id: "CHE-DIN-060",
    name: "National Travels CHN Express",
    operator: "National Travels CHN",
    type: "A/C Seater / Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    departureTime: "18:15",
    arrivalTime: "02:25",
    duration: "08h 10m",
    price: 449,
    originalPrice: 650,
    rating: 4.5,
    reviewsCount: 220,
    availableSeats: 28,
    singleSeats: 5,
    amenities: ["charging", "water"],
    tags: ["primo"],
    from: "Chennai",
    to: "Dindigul",
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=90"
  }
];

const DEFAULT_OFFERS = [
  { code: "BOOKER20", discount: "20% OFF", text: "Save up to ₹250 on first booking", minBooking: 500, expiry: "Valid till end of month" },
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
  localStorage.setItem("busgo_cities", JSON.stringify(DEFAULT_CITIES));
  localStorage.setItem("busgo_buses", JSON.stringify(DEFAULT_BUSES));
  if (!localStorage.getItem("busgo_offers")) {
    localStorage.setItem("busgo_offers", JSON.stringify(DEFAULT_OFFERS));
  }
  if (!localStorage.getItem("busgo_currency")) {
    localStorage.setItem("busgo_currency", "INR");
  }
  if (!localStorage.getItem("busgo_user")) {
    localStorage.setItem("busgo_user", JSON.stringify({
      name: "Alex Morgan",
      email: "alex.morgan@busticketbooker.com",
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
    "refund": "Cancellation refunds are processed instantly to your Bus Ticket Booker Wallet or within 24 hours to your bank account.",
    "offer": "Use promo code 'BOOKER20' to get 20% OFF on your first booking!",
    "track": "You can track your bus live on the E-Ticket page after confirming your booking.",
    "default": "I'm Bus Ticket Booker AI! How can I assist with your journey today? You can ask about bookings, offers, refunds, or live bus status."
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

// City Autocomplete Datalist Helper
function setupCityAutocomplete() {
  const cities = JSON.parse(localStorage.getItem("busgo_cities") || "[]");
  if (!cities.length) return;

  let datalist = document.getElementById("cities-datalist");
  if (!datalist) {
    datalist = document.createElement("datalist");
    datalist.id = "cities-datalist";
    document.body.appendChild(datalist);
  }
  datalist.innerHTML = cities.map(c => `<option value="${c}">`).join("");

  const inputs = document.querySelectorAll("#from-city-input, #to-city-input, #filter-from, #filter-to");
  inputs.forEach(input => {
    input.setAttribute("list", "cities-datalist");
  });
}

// DOM Loaded Event Initialization
document.addEventListener("DOMContentLoaded", () => {
  setupThemeToggle();
  setupCurrencySelector();
  setupNavigation();
  setupChatbot();
  setupVoiceSearch();
  setupCityAutocomplete();
  registerPWA();
});
