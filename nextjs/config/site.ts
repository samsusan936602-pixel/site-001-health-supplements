export const siteConfig = {
  name: "Espina Trade",
  tagline: "The Supplement Index",
  description: "Browse 120 supplements across six practical categories, with product images, variants, specifications, and ingredient details in one clear index.",
  url: "https://espinatrade.com",
  email: "support@espinatrade.com",
  phone: "+1 (858) 769-9651",
  address: {
    street: "15175 Innovation Dr Suite 330",
    city: "San Diego",
    state: "CA",
    zip: "92128",
    country: "United States",
  },
  shipping: { freeThreshold: 50, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "ESPINA TRADE LLC", state: "", governingLaw: "United States" },
};

export const categories = [
  { id: "vitamins", slug: "vitamins", name: "Vitamins & Minerals", description: "Essential daily vitamins and minerals for foundational health" },
  { id: "fitness", slug: "fitness", name: "Fitness & Performance", description: "Creatine, protein, and performance supplements for active lifestyles" },
  { id: "digestive", slug: "digestive", name: "Digestive Health", description: "Probiotics, enzymes, and gut support for better digestion" },
  { id: "joint", slug: "joint", name: "Joint & Bone Support", description: "Glucosamine, chondroitin, and bone-building nutrients" },
  { id: "heart", slug: "heart", name: "Heart & Blood Sugar", description: "Cardiovascular support and blood sugar management" },
  { id: "greens", slug: "greens", name: "Greens & Superfoods", description: "Nutrient-dense greens, superfoods, and antioxidant blends" },
];

export const navLinks = [
  { label: "Vitamins", href: "/shop?cat=vitamins", mega: false },
  { label: "Fitness", href: "/shop?cat=fitness", mega: false },
  { label: "Digestive", href: "/shop?cat=digestive", mega: false },
  { label: "Joint Health", href: "/shop?cat=joint", mega: false },
  { label: "Heart Health", href: "/shop?cat=heart", mega: false },
  { label: "Greens", href: "/shop?cat=greens", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];
