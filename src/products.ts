// ===========================================================================================
// ===== EDIT YOUR PRODUCTS HERE =====
//
// HOW TO ADD A NEW PRODUCT:
//   1. Copy one product object (from the opening { to the closing },)
//   2. Paste it anywhere inside the `products` array
//   3. Fill in your details and save
//
// HOW TO REMOVE A PRODUCT:
//   Delete the entire product object (including the trailing comma if needed)
//
// HOW TO CHANGE AFFILIATE LINK:
//   Update the `link` field with your Amazon affiliate URL
//
// CATEGORIES (used for filter buttons):
//   "all" works on all products. For custom filters, add category names like:
//   "kitchen", "cleaning", "home", "gadgets", "beauty", "fitness"
//
// RATING:
//   Use a number between 0 and 5 (e.g., 4.5, 3.8, 5)
//
// BADGE (optional):
//   Short label shown on image corner. E.g., "#1 Best Seller", "Hot Deal", "New"
//   Set to "" to hide the badge.
//
// ===========================================================================================

export interface Product {
  id: number;
  title: string;
  price: string;
  originalPrice?: string;
  image: string;
  link: string;
  rating: number;
  reviews: string;
  category: string;
  badge?: string;
  benefits: [string, string, string];
}

export const products: Product[] = [

  // ===== PRODUCT 1 =====
  {
    id: 1,
    title: "Prestige Iris Induction Cooktop 1600W with Auto Shutoff",
    price: "₹1,899",
    originalPrice: "₹3,495",
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80",
    link: "https://www.amazon.in/dp/B00X4WY3MU?tag=YOUR_AFFILIATE_TAG",
    rating: 4.5,
    reviews: "32,000+",
    category: "kitchen",
    badge: "#1 Best Seller",
    benefits: [
      "1600W powerful heating — boils water in 3 min",
      "Auto shut-off for complete safety",
      "7 preset menus for everyday cooking"
    ]
  },

  // ===== PRODUCT 2 =====
  {
    id: 2,
    title: "Milton Thermosteel Carafe 1 Litre — 24hr Hot & Cold",
    price: "₹499",
    originalPrice: "₹899",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    link: "https://www.amazon.in/dp/B07GKH5KYS?tag=YOUR_AFFILIATE_TAG",
    rating: 4.4,
    reviews: "18,500+",
    category: "kitchen",
    badge: "Hot Deal",
    benefits: [
      "Keeps hot for 24 hours, cold for 12 hours",
      "100% food-grade stainless steel interior",
      "Wide mouth — easy to fill and clean"
    ]
  },

  // ===== PRODUCT 3 =====
  {
    id: 3,
    title: "Scotch-Brite Scrub Pad Combo — Pack of 10",
    price: "₹149",
    originalPrice: "₹249",
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&q=80",
    link: "https://www.amazon.in/dp/B00UZZE0PQ?tag=YOUR_AFFILIATE_TAG",
    rating: 4.6,
    reviews: "45,000+",
    category: "cleaning",
    badge: "Under ₹200",
    benefits: [
      "Removes tough grease without scratching",
      "Long-lasting fibres — outlast ordinary pads",
      "Safe for non-stick, glass & steel surfaces"
    ]
  },

  // ===== PRODUCT 4 =====
  {
    id: 4,
    title: "Harpic Powerplus Disinfectant Toilet Cleaner — 1L x 2",
    price: "₹199",
    originalPrice: "₹348",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    link: "https://www.amazon.in/dp/B00T7TG8GE?tag=YOUR_AFFILIATE_TAG",
    rating: 4.3,
    reviews: "22,000+",
    category: "cleaning",
    badge: "",
    benefits: [
      "Kills 99.9% germs and bacteria instantly",
      "Removes tough stains and limescale build-up",
      "Clinically tested & dermatologically approved"
    ]
  },

  // ===== PRODUCT 5 =====
  {
    id: 5,
    title: "Kuber Industries Multipurpose Fridge Storage Organiser Set of 6",
    price: "₹399",
    originalPrice: "₹699",
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600&q=80",
    link: "https://www.amazon.in/dp/B07HL7GMQ4?tag=YOUR_AFFILIATE_TAG",
    rating: 4.2,
    reviews: "9,800+",
    category: "kitchen",
    badge: "",
    benefits: [
      "6-piece set fits all standard fridge shelves",
      "BPA-free, food-safe transparent plastic",
      "Stackable design doubles your fridge space"
    ]
  },

  // ===== PRODUCT 6 =====
  {
    id: 6,
    title: "Lizol Disinfectant Surface & Floor Cleaner Lavender 2L",
    price: "₹289",
    originalPrice: "₹430",
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&q=80",
    link: "https://www.amazon.in/dp/B00DMMZFWY?tag=YOUR_AFFILIATE_TAG",
    rating: 4.5,
    reviews: "61,000+",
    category: "cleaning",
    badge: "Amazon's Choice",
    benefits: [
      "Kills 99.9% germs on all hard surfaces",
      "Refreshing lavender fragrance — lasts hours",
      "Safe for kitchen, bathroom & floor cleaning"
    ]
  },

];

// ===========================================================================================
// ===== FILTER BUTTONS =====
//
// Add or remove filter categories here. The "all" filter always shows all products.
// Make sure `value` matches the `category` field in the products above.
//
// ===========================================================================================

export const filters = [
  { label: "All",         value: "all"      },
  { label: "Under ₹500",  value: "under500" },
  { label: "Kitchen",     value: "kitchen"  },
  { label: "Cleaning",    value: "cleaning" },
];
