import { ShoppingBag, Smartphone, Shirt, Home, Sparkles, Bike, BookOpen, Utensils } from "lucide-react";

export const categories = [
  { name: "Electronics", icon: Smartphone, count: 1240, color: "from-cyan-400 to-blue-500" },
  { name: "Fashion", icon: Shirt, count: 980, color: "from-purple-400 to-pink-500" },
  { name: "Home & Living", icon: Home, count: 640, color: "from-blue-400 to-indigo-500" },
  { name: "Beauty", icon: Sparkles, count: 420, color: "from-pink-400 to-purple-500" },
  { name: "Sports", icon: Bike, count: 310, color: "from-cyan-400 to-emerald-500" },
  { name: "Books", icon: BookOpen, count: 280, color: "from-amber-400 to-orange-500" },
  { name: "Food", icon: Utensils, count: 510, color: "from-rose-400 to-red-500" },
  { name: "Marketplace", icon: ShoppingBag, count: 1500, color: "from-indigo-400 to-violet-500" },
];

export const products = [
  { id: "1", name: "Wireless Pro Headphones", price: 149, oldPrice: 199, rating: 4.8, reviews: 1280, store: "AudioMax", image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=600&q=80", badge: "Hot" },
  { id: "2", name: "Smart Watch Ultra", price: 299, oldPrice: 359, rating: 4.9, reviews: 920, store: "TechHub", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80", badge: "New" },
  { id: "3", name: "Modern Leather Bag", price: 89, oldPrice: 120, rating: 4.7, reviews: 540, store: "Nomad Co.", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80", badge: "-25%" },
  { id: "4", name: "Premium Sneakers", price: 129, oldPrice: 179, rating: 4.8, reviews: 2010, store: "StreetStep", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80", badge: "Trending" },
  { id: "5", name: "Minimal Desk Lamp", price: 59, oldPrice: 79, rating: 4.6, reviews: 320, store: "Lumen", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80" },
  { id: "6", name: "DSLR Camera Kit", price: 899, oldPrice: 1099, rating: 4.9, reviews: 410, store: "PixelPro", image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80", badge: "Pro" },
  { id: "7", name: "Wireless Earbuds", price: 79, oldPrice: 99, rating: 4.5, reviews: 1650, store: "AudioMax", image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=80" },
  { id: "8", name: "Designer Sunglasses", price: 119, oldPrice: 159, rating: 4.7, reviews: 780, store: "VueLab", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80", badge: "New" },
];

export const stores = [
  { name: "TechHub", category: "Electronics", rating: 4.9, products: 240, image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&q=80" },
  { name: "AudioMax", category: "Audio", rating: 4.8, products: 120, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80" },
  { name: "StreetStep", category: "Fashion", rating: 4.7, products: 380, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&q=80" },
  { name: "Nomad Co.", category: "Accessories", rating: 4.9, products: 95, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80" },
];

export const testimonials = [
  { name: "Amina H.", role: "Customer", quote: "SoMart is the cleanest shopping experience I've used in Somalia. Lightning fast.", avatar: "https://i.pravatar.cc/100?img=47" },
  { name: "Yusuf A.", role: "Seller", quote: "I tripled my sales in 60 days. The seller dashboard is gorgeous and powerful.", avatar: "https://i.pravatar.cc/100?img=12" },
  { name: "Khadija M.", role: "Customer", quote: "Beautiful UI, real reviews, and trusted stores. My new go-to marketplace.", avatar: "https://i.pravatar.cc/100?img=32" },
];

export const plans = [
  { name: "Starter", price: 0, tagline: "For new sellers", features: ["Up to 20 products", "Basic analytics", "Standard support"], highlight: false },
  { name: "Growth", price: 29, tagline: "Most popular", features: ["Up to 500 products", "Advanced analytics", "Priority support", "Promo tools"], highlight: true },
  { name: "Enterprise", price: 99, tagline: "For brands", features: ["Unlimited products", "Custom branding", "Dedicated manager", "API access"], highlight: false },
];

export const stats = [
  { value: 25000, label: "Active Buyers", suffix: "+" },
  { value: 1200, label: "Verified Sellers", suffix: "+" },
  { value: 48000, label: "Products Listed", suffix: "+" },
  { value: 99, label: "Uptime", suffix: "%" },
];
