import type { Category, Dish, Settings, StorefrontData } from "./types"
import { restaurant } from "@/restaurant.config"

/**
 * Content for Demo Mode. It is also what "Import sample menu" copies
 * into Supabase the first time a production database is connected.
 * Edit freely: nothing else depends on these exact values.
 *
 * DEMO DRAFT: the dish names, prices, descriptions, allergens and dietary
 * labels below are placeholders written for a demo. Chef Nuel must confirm
 * every one of them (allergens especially) before real customers see them.
 * Prices are in pesewas: 6500 = GH₵65.00.
 */

export const seedSettings: Settings = restaurant.settings

export const seedCategories: Category[] = [
  { id: "cat-salads", name: "Signature Salads", note: "What we are best known for", position: 0 },
  { id: "cat-continental", name: "Continental Dishes", note: "Classics, cooked fresh", position: 1 },
  { id: "cat-local", name: "Local Favourites Our Way", note: "Ghanaian favourites with a modern twist", position: 2 },
  { id: "cat-chops", name: "Small Chops", note: "For sharing", position: 3 },
  { id: "cat-lunch", name: "Office Lunch Packs", note: "Order 24 hours ahead", position: 4 },
  { id: "cat-events", name: "Event Catering", note: "Price on request", position: 5 },
]

const img = (file: string) => `/images/dishes/${file}`

export const seedDishes: Dish[] = [
  {
    id: "dish-jollof-rice",
    categoryId: "cat-local",
    name: "Jollof rice",
    tagline: "Beef in a creamy sauce, fresh salad",
    description:
      "Our jollof rice served with tender beef in a creamy sauce with carrot and green pepper, and a fresh salad on the side.",
    priceCents: 8000,
    imageUrl: img("jollof-rice.jpg"),
    imageAlt: "A plate of orange jollof rice with beef in a creamy sauce and a fresh green salad",
    ingredients: ["Jollof rice", "Beef", "Creamy sauce", "Carrot", "Green pepper", "Salad"],
    allergens: ["celery"],
    dietary: [],
    accent: "#f2b27a",
    available: true,
    featured: true,
    inShowcase: true,
    position: 0,
  },
  {
    id: "dish-office-lunch-pack",
    categoryId: "cat-lunch",
    name: "Office lunch pack",
    tagline: "Boxed meal, fruit and a drink",
    description:
      "A boxed lunch packed for the office: your main and side in covered trays, with fruit and a drink. Call us to choose the menu for your team.",
    priceCents: 9000,
    imageUrl: img("Nuels-meal-boxes-top.jpg"),
    imageAlt: "Red boxes packed with covered meal trays, fruit, drinks and a name card",
    ingredients: ["Main dish", "Side", "Fruit", "Drink"],
    allergens: ["gluten"],
    dietary: [],
    accent: "#e98a8a",
    available: true,
    featured: true,
    inShowcase: true,
    position: 1,
  },
  {
    id: "dish-signature-salad",
    categoryId: "cat-salads",
    name: "Nuel's signature salad",
    tagline: "Grilled chicken, egg, house dressing",
    description:
      "Crisp lettuce, cucumber, tomato and carrot topped with grilled chicken and boiled egg, with our house dressing on the side.",
    priceCents: 6500,
    imageUrl: img("signature-salad.jpg"),
    imageAlt: "A bowl of fresh salad with grilled chicken and egg",
    ingredients: ["Lettuce", "Cucumber", "Tomato", "Carrot", "Grilled chicken", "Boiled egg", "House dressing"],
    allergens: ["eggs", "mustard"],
    dietary: ["dairy-free"],
    accent: "#b9d6a3",
    available: true,
    featured: true,
    inShowcase: false,
    position: 2,
  },
  {
    id: "dish-garden-salad",
    categoryId: "cat-salads",
    name: "Garden fresh salad",
    tagline: "Crisp vegetables, light dressing",
    description:
      "A big bowl of lettuce, cucumber, tomato, carrot and sweetcorn with a light vinaigrette. Add chicken or egg on request.",
    priceCents: 4500,
    imageUrl: img("garden-salad.jpg"),
    imageAlt: "A bowl of fresh green garden salad",
    ingredients: ["Lettuce", "Cucumber", "Tomato", "Carrot", "Sweetcorn", "Vinaigrette"],
    allergens: ["mustard"],
    dietary: ["vegan", "gluten-free", "dairy-free"],
    accent: "#a9d18e",
    available: true,
    featured: false,
    inShowcase: false,
    position: 3,
  },
  {
    id: "dish-grilled-chicken-chips",
    categoryId: "cat-continental",
    name: "Grilled chicken & chips",
    tagline: "Chips and coleslaw",
    description: "Marinated chicken grilled until golden, served with hot chips and creamy coleslaw.",
    priceCents: 7500,
    imageUrl: img("chicken-chips.jpg"),
    imageAlt: "Grilled chicken served with chips",
    ingredients: ["Chicken", "Chips", "Coleslaw"],
    allergens: ["eggs", "mustard"],
    dietary: ["dairy-free"],
    accent: "#ecc074",
    available: true,
    featured: false,
    inShowcase: false,
    position: 4,
  },
  {
    id: "dish-spaghetti-bolognese",
    categoryId: "cat-continental",
    name: "Spaghetti bolognese",
    tagline: "Slow-cooked beef sauce",
    description: "Spaghetti with a slow-cooked tomato and beef sauce, finished with herbs.",
    priceCents: 7000,
    imageUrl: img("spaghetti-bolognese.jpg"),
    imageAlt: "A plate of spaghetti with bolognese sauce",
    ingredients: ["Spaghetti", "Beef", "Tomato", "Onion", "Herbs"],
    allergens: ["gluten", "celery"],
    dietary: ["dairy-free"],
    accent: "#e6a07c",
    available: true,
    featured: false,
    inShowcase: false,
    position: 5,
  },
  {
    id: "dish-fried-rice-chicken",
    categoryId: "cat-local",
    name: "Fried rice & chicken",
    tagline: "Vegetable fried rice, grilled chicken",
    description: "Fried rice with carrot, peas and spring onion, served with grilled chicken and a little shito on the side.",
    priceCents: 8000,
    imageUrl: img("fried-rice-chicken.jpg"),
    imageAlt: "Fried rice with vegetables served with chicken",
    ingredients: ["Rice", "Carrot", "Peas", "Spring onion", "Grilled chicken", "Shito"],
    allergens: ["soy", "eggs", "fish"],
    dietary: ["dairy-free", "spicy"],
    accent: "#f0cf8a",
    available: true,
    featured: false,
    inShowcase: false,
    position: 6,
  },
  {
    id: "dish-small-chops-platter",
    categoryId: "cat-chops",
    name: "Small chops platter",
    tagline: "Spring rolls, samosas, wings, puff-puff",
    description:
      "A sharing platter of spring rolls, samosas, chicken wings and puff-puff with dipping sauce. Order 24 hours ahead.",
    priceCents: 12000,
    imageUrl: img("small-chops.jpg"),
    imageAlt: "A platter of small chops",
    ingredients: ["Spring rolls", "Samosas", "Chicken wings", "Puff-puff", "Dipping sauce"],
    allergens: ["gluten", "eggs"],
    dietary: ["dairy-free"],
    accent: "#e8b07a",
    available: true,
    featured: false,
    inShowcase: false,
    position: 7,
  },
  {
    id: "dish-event-catering",
    categoryId: "cat-events",
    name: "Event catering",
    tagline: "Weddings, funerals and corporate events",
    description:
      "Full catering for weddings, funerals and corporate events in Accra and Takoradi. Price on request: call or WhatsApp us with your date, guest numbers and menu ideas.",
    priceCents: 0,
    imageUrl: img("Nuels-catering-basket.jpg"),
    imageAlt: "A wicker basket of covered meal trays, fruit, bread rolls and drinks",
    ingredients: ["Menu agreed with you"],
    allergens: [],
    dietary: [],
    accent: "#9fc79a",
    available: false,
    featured: false,
    inShowcase: false,
    position: 8,
  },
]

export const seedStorefront: StorefrontData = {
  settings: seedSettings,
  categories: seedCategories,
  dishes: seedDishes,
}
