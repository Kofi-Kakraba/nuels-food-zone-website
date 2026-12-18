import type { RestaurantConfig } from "@/lib/restaurant-config"

/**
 * The restaurant this site belongs to. For a new restaurant, either edit this
 * file or run `npm run new-restaurant -- --name "Harbour Kitchen"`.
 */
export const restaurant: RestaurantConfig = {
  slug: "nuels-food-zone",
  settings: {
    name: "Nuel's Foodzone",
    tagline: "Your Home of Quality Delicacies",
    description:
      "Catering and diner in Takoradi and Accra, founded in 2015 by chef Nuel Appoh. Continental dishes and Ghanaian favourites with a modern twist, best known for our salads. We also do office lunch packs, small chops and event catering for weddings, funerals and corporate occasions. Please order at least 24 hours ahead.",
    logoUrl: "/images/dishes/Nuels-Foodzone-logo-transparent.png",
    phone: "+233 50 001 0134",
    email: "nuelsfoodzone.accra@gmail.com",
    addressLine: "Tullow Cafeteria, Pickford St",
    city: "Takoradi",
    postcode: "",
    mapUrl: "https://maps.google.com/?q=Tullow+Cafeteria+Pickford+St+Takoradi",
    timezone: "Africa/Accra",
    currency: "GHS",
    locale: "en-GH",
    hours: {
      mon: { closed: false, open: "07:00", close: "17:00" },
      tue: { closed: false, open: "07:00", close: "17:00" },
      wed: { closed: false, open: "07:00", close: "17:00" },
      thu: { closed: false, open: "07:00", close: "17:00" },
      fri: { closed: false, open: "07:00", close: "17:00" },
      sat: { closed: true, open: "07:00", close: "17:00" },
      sun: { closed: true, open: "07:00", close: "17:00" },
    },
    orderingEnabled: true,
    pickupEnabled: true,
    deliveryEnabled: true,
    deliveryFeeCents: 2000,
    deliveryMinimumCents: 10000,
    prepMinutes: 25,
    deliveryNote:
      "Orders need 24 hours' notice. Call or WhatsApp us to arrange delivery, large orders and event quotes.",
    heroTitle: "Authentic Ghanaian delicacies, crafted for your table and every occasion.",
    heroIntro:
      "From daily diner specials and meal boxes to full-scale event catering across Accra and Sekondi–Takoradi.",
    storyTitle: "Good food for every table, since 2015.",
    storyBody:
      "Nuel's Foodzone is a catering business founded in Takoradi in 2015 by chef Nuel Appoh. We cook continental dishes and Ghanaian favourites with a modern twist, and our salads are what people know us for.\n\nBesides the daily diner, we pack office lunches, make small chops, and cater weddings, funerals and corporate events. Our Accra hub handles event catering and meal boxes, and our Takoradi diner is at Tullow Cafeteria on Pickford Street.\n\nPlease give us 24 hours' notice on every order so we can cook it fresh.",
    instagramUrl: "https://instagram.com/nuelsFoodzone_accra",
    brandAccent: "#D90304",
  },
  theme: {
    dark: "#005a00",
    darkInk: "#f4f8ef",
  },
  fonts: "editorial",
  images: {
    og: { url: "/images/dishes/Nuels-catering-basket.jpg", width: 1548, height: 1161 },
    story: [
      {
        src: "/images/story/nuel-chef-portrait-3.webp",
        alt: "Chef Nuel Appoh in his white Nuel's Foodzone chef jacket",
      },
      {
        src: "/images/story/nuel-food-zone-owner-portrait.webp",
        alt: "Nuel smiling in the Nuel's Foodzone diner",
      },
    ],
  },
  storyStats: [
    { value: "2015", label: "founded in Takoradi" },
    { value: "2", label: "cities, Accra and Takoradi" },
    { value: "24h", label: "notice on every order" },
  ],
}
