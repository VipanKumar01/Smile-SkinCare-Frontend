export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  addresses: string[];
}

export interface Category {
  id: number;
  name: string;
  description: string;
  image: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  expiryDate: string;
  price: number;
  originalPrice?: number;
  allergens: string;
  image: string;
  categoryId: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  tags?: string[];
}

export interface Blog {
  id: number;
  title: string;
  subtitle: string;
  tableOfContents: string[];
  headings: string[];
  descriptions: string[];
  seoKeywords: string[];
  seoDescription: string;
  categoryId: number | null;
  date: string;
  readTime: string;
  image: string;
  author: string;
}

export interface Order {
  id: string;
  userId: string;
  items: { productId: number; quantity: number; price: number }[];
  total: number;
  status: string;
  date: string;
  address: string;
}

export const users: User[] = [
  {
    id: "u1",
    name: "Vipan Kumar",
    email: "vipan@test.com",
    password: "password123",
    phone: "+91 9876543210",
    addresses: ["123 Main St, Mumbai", "456 Park Ave, Delhi"],
  },
  {
    id: "u2",
    name: "Demo Test",
    email: "demo@smile.com",
    password: "welcome123",
    phone: "+91 9988776655",
    addresses: ["789 Oak Rd, Bangalore"],
  },
];

export const categories: Category[] = [
  { id: 1, name: "Moisturizers", description: "Hydrating creams and lotions for supple, glowing skin", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=400&fit=crop" },
  { id: 2, name: "Cleansers", description: "Face washes and makeup removers for a clean canvas", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop" },
  { id: 3, name: "Serums", description: "Targeted treatment solutions for radiant results", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop" },
  { id: 4, name: "Sunscreens", description: "SPF protection for all skin types", image: "https://images.unsplash.com/photo-1657023828553-18c23601c4d7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 5, name: "Masks", description: "Sheet masks and clay treatments for pampering", image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop" },
];

export const products: Product[] = [
  {
    id: 1, name: "Hydrating Glow Cream", description: "A luxuriously rich moisturizer infused with hyaluronic acid and squalane. Delivers deep hydration while creating a luminous, dewy finish that lasts all day.",
    expiryDate: "2025-12", price: 899, originalPrice: 1199, allergens: "None", categoryId: 1, rating: 4.7, reviewCount: 234, inStock: true, tags: ["Bestseller"],
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500&h=500&fit=crop",
  },
  {
    id: 2, name: "Vitamin C Brightening Serum", description: "A potent 20% Vitamin C serum that fights dark spots and uneven tone. Formulated with ferulic acid for enhanced stability and antioxidant protection.",
    expiryDate: "2025-06", price: 1299, originalPrice: 1599, allergens: "Citric acid", categoryId: 3, rating: 4.8, reviewCount: 189, inStock: true, tags: ["New"],
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop",
  },
  {
    id: 3, name: "Gentle Foaming Cleanser", description: "A pH-balanced foaming cleanser that removes impurities without stripping natural oils. Enriched with chamomile and green tea extract.",
    expiryDate: "2025-09", price: 599, allergens: "None", categoryId: 2, rating: 4.5, reviewCount: 312, inStock: true,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop",
  },
  {
    id: 4, name: "Mineral Matte Sunscreen SPF50", description: "A lightweight mineral sunscreen that provides broad-spectrum protection with a non-greasy matte finish. Perfect under makeup.",
    expiryDate: "2025-08", price: 749, originalPrice: 999, allergens: "Zinc oxide", categoryId: 4, rating: 4.6, reviewCount: 156, inStock: true, tags: ["Trending"],
    image: "https://images.unsplash.com/photo-1664530964755-34124fdea06c?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5, name: "Overnight Repair Mask", description: "A nourishing sleeping mask that works overnight to repair and rejuvenate your skin. Infused with retinol and peptides.",
    expiryDate: "2025-11", price: 1099, allergens: "Shea butter", categoryId: 5, rating: 4.4, reviewCount: 98, inStock: true,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500&h=500&fit=crop",
  },
  {
    id: 6, name: "Rose Water Toning Mist", description: "A refreshing facial mist made from pure Kannauj roses. Hydrates, tones, and sets makeup beautifully throughout the day.",
    expiryDate: "2026-03", price: 449, allergens: "None", categoryId: 1, rating: 4.3, reviewCount: 278, inStock: true,
    image: "https://images.unsplash.com/photo-1766241883912-a665e7af9132?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7, name: "Niacinamide Pore Minimizer", description: "A 10% niacinamide serum that visibly reduces pore size, controls oil production, and improves skin texture within weeks.",
    expiryDate: "2025-10", price: 999, allergens: "None", categoryId: 3, rating: 4.6, reviewCount: 145, inStock: true, tags: ["Bestseller"],
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&h=500&fit=crop",
  },
  {
    id: 8, name: "Micellar Cleansing Water", description: "An ultra-gentle micellar water that effortlessly removes makeup and impurities. No rinsing required – perfect for on-the-go cleansing.",
    expiryDate: "2026-01", price: 399, allergens: "None", categoryId: 2, rating: 4.2, reviewCount: 201, inStock: true,
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=500&h=500&fit=crop",
  },
  {
    id: 9, name: "Aqua Gel Sunscreen SPF30", description: "A water-light gel sunscreen that absorbs instantly with zero white cast. Infused with aloe vera for extra hydration.",
    expiryDate: "2025-07", price: 549, allergens: "None", categoryId: 4, rating: 4.5, reviewCount: 167, inStock: true,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop",
  },
  {
    id: 10, name: "Turmeric Glow Clay Mask", description: "An Ayurvedic-inspired clay mask with turmeric and sandalwood. Detoxifies pores while brightening complexion naturally.",
    expiryDate: "2026-02", price: 799, allergens: "Turmeric", categoryId: 5, rating: 4.7, reviewCount: 89, inStock: true, tags: ["New"],
    image: "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=500&h=500&fit=crop",
  },
  {
    id: 11, name: "Retinol Night Cream", description: "An advanced anti-aging night cream with encapsulated retinol. Reduces fine lines while you sleep without irritation.",
    expiryDate: "2025-12", price: 1499, originalPrice: 1899, allergens: "Retinol", categoryId: 1, rating: 4.8, reviewCount: 76, inStock: true, tags: ["Premium"],
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=500&h=500&fit=crop",
  },
  {
    id: 12, name: "AHA BHA Exfoliating Serum", description: "A chemical exfoliant combining glycolic and salicylic acids. Reveals smoother, brighter skin with regular use.",
    expiryDate: "2025-08", price: 1199, allergens: "AHA, BHA", categoryId: 3, rating: 4.4, reviewCount: 134, inStock: true,
    image: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=500&h=500&fit=crop",
  },
];

export const blogs: Blog[] = [
  {
    id: 1, title: "The Ultimate Guide to Hyaluronic Acid", subtitle: "Discover why this moisture magnet is a skincare staple",
    tableOfContents: ["What is Hyaluronic Acid?", "How It Works", "Types of HA", "How to Use", "Best Products"],
    headings: ["What is Hyaluronic Acid?", "The Science Behind Hydration", "Molecular Weights Explained", "Application Tips", "Our Top Picks"],
    descriptions: [
      "Hyaluronic acid is a naturally occurring substance in our skin that holds up to 1,000 times its weight in water. As we age, our natural HA production declines, leading to dryness and fine lines.",
      "HA works by drawing moisture from the environment and deeper skin layers to the surface. This creates a plumping effect that smooths fine lines and gives skin a dewy, youthful appearance.",
      "Low molecular weight HA penetrates deeper for long-lasting hydration. High molecular weight forms a protective barrier on the surface. Multi-weight formulas offer the best of both worlds.",
      "Apply HA to damp skin for maximum absorption. Layer it under a moisturizer to lock in hydration. Use morning and night for best results.",
      "Our Hydrating Glow Cream combines multiple weights of HA with squalane for unparalleled moisture retention.",
    ],
    seoKeywords: ["hyaluronic acid", "skin hydration", "anti-aging", "moisturizer"], seoDescription: "Learn everything about hyaluronic acid and how it can transform your skincare routine.",
    categoryId: 1, date: "2024-12-15", readTime: "8 min read", image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&h=400&fit=crop", author: "Dr. Ananya Reddy",
  },
  {
    id: 2, title: "Vitamin C: Morning vs Night Application", subtitle: "Timing your Vitamin C for maximum glow",
    tableOfContents: ["Why Vitamin C?", "Morning Benefits", "Night Application", "Combining with Other Actives", "Conclusion"],
    headings: ["The Power of Vitamin C", "Morning Application Advantages", "Nighttime Use Benefits", "Ingredient Pairing Guide", "Final Verdict"],
    descriptions: [
      "Vitamin C is one of the most researched skincare ingredients. It fights free radicals, brightens skin, and boosts collagen production.",
      "Using Vitamin C in the morning provides antioxidant protection against UV damage and pollution. It enhances your sunscreen's effectiveness.",
      "Night application allows Vitamin C to work with your skin's natural repair cycle. Some find it less irritating when used at night.",
      "Pair Vitamin C with Vitamin E and ferulic acid for enhanced stability. Avoid combining with niacinamide at high concentrations or retinol.",
      "Morning application is generally recommended for maximum photoprotection. Start with every other day if you have sensitive skin.",
    ],
    seoKeywords: ["vitamin c serum", "brightening", "morning routine", "night routine"], seoDescription: "Should you use Vitamin C in the morning or at night? We break down the science.",
    categoryId: 3, date: "2024-11-28", readTime: "6 min read", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=400&fit=crop", author: "Meera Joshi",
  },
  {
    id: 3, title: "Understanding SPF: Chemical vs Mineral", subtitle: "Choose the right sun protection for your skin type",
    tableOfContents: ["SPF Basics", "Chemical Sunscreens", "Mineral Sunscreens", "Which to Choose", "Application Tips"],
    headings: ["What SPF Really Means", "How Chemical Filters Work", "Mineral Protection Explained", "Making the Right Choice", "Sun Safety Tips"],
    descriptions: [
      "SPF measures protection against UVB rays. SPF 30 blocks 97% of UVB rays while SPF 50 blocks 98%. Reapplication matters more than higher numbers.",
      "Chemical sunscreens absorb UV rays and convert them to heat. They're lightweight and blend easily but may irritate sensitive skin.",
      "Mineral sunscreens sit on top of skin and reflect UV rays. Zinc oxide and titanium dioxide are the active ingredients. They're gentle but can leave a white cast.",
      "Choose mineral for sensitive/acne-prone skin. Choose chemical for darker skin tones or active lifestyles. Hybrid formulas offer the best of both.",
      "Apply a generous amount (two finger lengths for face) 15 minutes before sun exposure. Reapply every 2 hours or after swimming.",
    ],
    seoKeywords: ["sunscreen", "SPF", "mineral sunscreen", "chemical sunscreen"], seoDescription: "Chemical vs mineral sunscreen: understand the difference and pick what's right for you.",
    categoryId: 4, date: "2024-10-20", readTime: "7 min read", image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=800&h=400&fit=crop", author: "Dr. Ananya Reddy",
  },
  {
    id: 4, title: "Building a Minimalist Skincare Routine", subtitle: "Less is more — a 3-step routine that actually works",
    tableOfContents: ["Why Minimalism?", "The 3 Essentials", "Morning Routine", "Night Routine", "When to Add More"],
    headings: ["The Case for Simplicity", "Cleanser, Moisturizer, SPF", "Your AM Routine", "Your PM Routine", "Upgrading Your Routine"],
    descriptions: [
      "A 10-step routine isn't for everyone. Research shows that a simple, consistent routine often outperforms complex regimens.",
      "Every skin type needs three things: a gentle cleanser, a good moisturizer, and daily SPF. These form the foundation of healthy skin.",
      "Morning: Splash with water or gentle cleanser → moisturizer → SPF. That's it. Simple, effective, sustainable.",
      "Evening: Cleanser (double cleanse if wearing makeup) → treatment (optional) → moisturizer. Let your skin breathe.",
      "Only add products when you identify a specific concern. Introduce one new product at a time and wait 2 weeks before adding another.",
    ],
    seoKeywords: ["minimalist skincare", "simple routine", "skincare basics"], seoDescription: "Build an effective skincare routine with just 3 products.",
    categoryId: null, date: "2024-09-05", readTime: "5 min read", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=400&fit=crop", author: "Priya Kapoor",
  },
  {
    id: 5, title: "Ingredients to Avoid for Sensitive Skin", subtitle: "Navigate your skincare labels with confidence",
    tableOfContents: ["Common Irritants", "Fragrances", "Alcohols", "Essential Oils", "Safe Alternatives"],
    headings: ["Know Your Triggers", "The Fragrance Problem", "Drying vs Fatty Alcohols", "Essential Oils Myth", "Gentle Alternatives"],
    descriptions: [
      "Sensitive skin reacts to ingredients that others tolerate fine. Common triggers include fragrances, certain preservatives, and harsh surfactants.",
      "Fragrance is the #1 cause of cosmetic contact dermatitis. Even 'natural' fragrances can irritate. Look for 'fragrance-free' (not 'unscented').",
      "Denatured alcohol (alcohol denat.) dries skin. But fatty alcohols like cetyl and cetearyl alcohol are actually moisturizing and safe.",
      "Tea tree, lavender, and peppermint oils are popular but highly irritating for sensitive skin. Their 'natural' label doesn't mean gentle.",
      "Opt for ceramides, centella asiatica, oat extract, and allantoin. These ingredients soothe and strengthen your skin barrier.",
    ],
    seoKeywords: ["sensitive skin", "skincare ingredients", "irritants", "gentle skincare"], seoDescription: "Identify and avoid common skincare ingredients that trigger sensitivity.",
    categoryId: null, date: "2024-08-12", readTime: "9 min read", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&h=400&fit=crop", author: "Meera Joshi",
  },
];

export const mockOrders: Order[] = [
  {
    id: "ORD001", userId: "u1", items: [{ productId: 1, quantity: 2, price: 899 }, { productId: 2, quantity: 1, price: 1299 }],
    total: 3097, status: "Delivered", date: "2024-12-01", address: "123 Main St, Mumbai",
  },
  {
    id: "ORD002", userId: "u1", items: [{ productId: 4, quantity: 1, price: 749 }],
    total: 749, status: "In Transit", date: "2024-12-10", address: "456 Park Ave, Delhi",
  },
  {
    id: "ORD003", userId: "u2", items: [{ productId: 3, quantity: 1, price: 599 }, { productId: 5, quantity: 1, price: 1099 }],
    total: 1698, status: "Processing", date: "2024-12-15", address: "789 Oak Rd, Bangalore",
  },
];
