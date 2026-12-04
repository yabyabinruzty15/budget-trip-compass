
const PESO_RATE = 58; 


const SITE = {
  name: "Budget Trip Compass",
  author: "Ruzty Milez R. Yabyabin",
  email: "yabyabiruzty15@gmail.com"
};

const LEVELS = [
  { key: "budget", label: "Budget", text: "Hostels, street food and public transit." },
  { key: "mid", label: "Mid-range", text: "3-star hotel, casual dining and museums." },
  { key: "luxury", label: "Luxury", text: "4-5 star resorts, fine dining and cabs." }
];


const DESTINATIONS = [
  {
    id: "bangkok", name: "Bangkok", country: "Thailand",
    budget: 38, mid: 108, luxury: 405,
    lodging: 55, food: 25, transport: 10, activities: 18,
    bestTime: "November to February is cooler and drier. June to October is the rainy season, which one source lists as the cheapest window.",
    saveTip: "Eat at street stalls and food courts, and ride the BTS and MRT instead of taxis.",
    photos: [
      { file: "images/bangkok-1.jpg", alt: "A view of Bangkok, Thailand" },
      { file: "images/bangkok-2.jpg", alt: "Another view of Bangkok, Thailand" }
    ]
  },
  {
    id: "tokyo", name: "Tokyo", country: "Japan",
    budget: 98, mid: 285, luxury: 850,
    lodging: 150, food: 60, transport: 30, activities: 45,
    bestTime: "March to May (spring) and October to November (autumn) are mild.",
    saveTip: "Eat at ramen shops, gyudon chains and convenience-store breakfasts, and use the train network.",
    photos: [
      { file: "images/tokyo-1.jpg", alt: "A view of Tokyo, Japan" },
      { file: "images/tokyo-2.jpg", alt: "Another view of Tokyo, Japan" }
    ]
  },
  {
    id: "seoul", name: "Seoul", country: "South Korea",
    budget: 52, mid: 134, luxury: 353,
    lodging: 56, food: 40, transport: 14, activities: 24,
    bestTime: "Spring (April to June) and autumn (September to November) offer mild weather and clear skies.",
    saveTip: "Use a T-money card for subways and buses, and eat at street stalls, markets, or local kimbap spots.",
    photos: [
      { file: "images/seoul-1.jpg", alt: "A view of Seoul" },
      { file: "images/seoul-2.jpg", alt: "Another view of Seoul" }
    ]
  },
  {
    id: "lisbon", name: "Lisbon", country: "Portugal",
    budget: 66, mid: 188, luxury: 525,
    lodging: 100, food: 40, transport: 18, activities: 30,
    bestTime: "March to May and September to October are mild and less crowded than peak summer.",
    saveTip: "Eat at small local restaurants away from the busiest tourist streets, and walk or use public transport.",
    photos: [
      { file: "images/lisbon-1.jpg", alt: "A view of Lisbon, Portugal" },
      { file: "images/lisbon-2.jpg", alt: "Another view of Lisbon, Portugal" }
    ]
  },
  {
    id: "paris", name: "Paris", country: "France",
    budget: 97, mid: 275, luxury: 800,
    lodging: 150, food: 60, transport: 25, activities: 40,
    bestTime: "April to June and September to October are mild, with fewer crowds than midsummer.",
    saveTip: "Ask for tap water at restaurants, try the fixed-price lunch menu, and buy a metro pass instead of single tickets.",
    photos: [
      { file: "images/paris-1.jpg", alt: "A view of Paris, France" },
      { file: "images/paris-2.jpg", alt: "Another view of Paris, France" }
    ]
  }
];


function formatMoney(amount) {
  return "\u20B1" + Math.round(Number(amount) * PESO_RATE).toLocaleString("en-US");
}
