// seed.js
const  dns = require ('node:dns')
dns.setServers(['8.8.8.8', '8.8.4.4']);
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const DB_NAME = require("./constants");

// ─── Import your actual models ────────────────────────────────────────────────
const User    = require("./model/user");
const Product = require("./model/product");
const Order   = require("./model/order");

// ─── Connect (same way your connectDB does it) ────────────────────────────────
const MONGO_URI = `${process.env.MONGO_URI}/${DB_NAME}`;

// ─── Users ────────────────────────────────────────────────────────────────────
const rawUsers = [
  { name: "Admin User",  email: "admin@shoppy.com",  password: "Admin@123", role: "admin", isVerified: true  },
  { name: "Riya Sharma", email: "riya@example.com",  password: "User@1234", role: "user",  isVerified: true  },
  { name: "Arjun Mehta", email: "arjun@example.com", password: "User@1234", role: "user",  isVerified: true  },
  { name: "Priya Singh", email: "priya@example.com", password: "User@1234", role: "user",  isVerified: false },
  { name: "Rahul Verma", email: "rahul@example.com", password: "User@1234", role: "user",  isVerified: true  },
  { name: "Sneha Iyer",  email: "sneha@example.com", password: "User@1234", role: "user",  isVerified: true  },
  { name: "Vikram Rao",  email: "vikram@example.com", password: "User@1234", role: "user", isVerified: true  },
  { name: "Neha Gupta",  email: "neha@example.com",  password: "User@1234", role: "user",  isVerified: true  },
];

// ─── Products ─────────────────────────────────────────────────────────────────
const productsData = [
  {
    name:        "Wireless Bluetooth Earbuds",
    description: "True wireless earbuds with active noise cancellation, 30hr battery life, and premium sound quality.",
    price:       1999,
    category:    "Electronics",
    stock:       80,
    imageurl:    "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
    rating:      4.5,
    numReviews:  120,
  },
  {
    name:        "Men's Running Shoes",
    description: "Lightweight breathable mesh running shoes with cushioned sole, ideal for daily jogging.",
    price:       1499,
    category:    "Footwear",
    stock:       150,
    imageurl:    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    rating:      4.2,
    numReviews:  85,
  },
  {
    name:        "Stainless Steel Water Bottle",
    description: "1 litre double-walled insulated bottle. Keeps cold 24hrs, hot 12hrs.",
    price:       499,
    category:    "Kitchen",
    stock:       200,
    imageurl:    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
    rating:      4.7,
    numReviews:  240,
  },
  {
    name:        "Mechanical Gaming Keyboard",
    description: "TKL layout with blue switches, full RGB backlight, and anti-ghosting technology.",
    price:       3499,
    category:    "Electronics",
    stock:       40,
    imageurl:    "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400",
    rating:      4.6,
    numReviews:  65,
  },
  {
    name:        "Yoga Mat 6mm",
    description: "Non-slip eco-friendly TPE yoga mat with carry strap, perfect for yoga and pilates.",
    price:       699,
    category:    "Fitness",
    stock:       110,
    imageurl:    "https://images.unsplash.com/photo-1601925228008-c4b0e5b8a8c8?w=400",
    rating:      4.3,
    numReviews:  98,
  },
  {
    name:        "30L Hiking Backpack",
    description: "Water-resistant polyester backpack with padded laptop compartment and multiple organizer pockets.",
    price:       999,
    category:    "Bags",
    stock:       70,
    imageurl:    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    rating:      4.4,
    numReviews:  53,
  },
  {
    name:        "Apple MacBook Air 13-inch",
    description: "Thin and light laptop with Apple silicon, Liquid Retina display, 16GB RAM and 256GB SSD.",
    price:       99900,
    category:    "Electronics",
    stock:       25,
    imageurl:    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    rating:      4.8,
    numReviews:  310,
  },
  {
    name:        "Apple MacBook Pro 14-inch",
    description: "High-performance laptop with Apple silicon, Liquid Retina XDR display, 16GB RAM and 512GB SSD.",
    price:       169900,
    category:    "Electronics",
    stock:       15,
    imageurl:    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    rating:      4.9,
    numReviews:  180,
  },
  {
    name:        "Over-Ear Wireless Headphones",
    description: "Bluetooth headphones with deep bass, soft ear cushions and 40hr battery life.",
    price:       2999,
    category:    "Electronics",
    stock:       60,
    imageurl:    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    rating:      4.4,
    numReviews:  150,
  },
  {
    name:        "Smart Watch",
    description: "Fitness watch with heart rate monitor, sleep tracking and 7-day battery.",
    price:       2499,
    category:    "Electronics",
    stock:       90,
    imageurl:    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    rating:      4.1,
    numReviews:  205,
  },
  {
    name:        "UV Protection Sunglasses",
    description: "Classic unisex sunglasses with UV400 protection and a lightweight frame.",
    price:       799,
    category:    "Accessories",
    stock:       120,
    imageurl:    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
    rating:      4.0,
    numReviews:  47,
  },
  {
    name:        "Ceramic Coffee Mug",
    description: "350ml microwave-safe ceramic mug for tea and coffee.",
    price:       299,
    category:    "Kitchen",
    stock:       180,
    imageurl:    "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400",
    rating:      4.6,
    numReviews:  92,
  },
];

// ─── Seed ─────────────────────────────────────────────────────────────────────
async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅  Connected to MongoDB:");

    // ── Clear collections ───────────────────────────────────────────────────
    await Order.deleteMany({});
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log("🗑️   Cleared Orders, Users, Products");

    // ── Hash passwords & insert users ───────────────────────────────────────
    const hashedUsers = await Promise.all(
      rawUsers.map(async (u) => {
        const salt           = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(u.password, salt);
        return { ...u, password: hashedPassword, verified: u.isVerified };
      })
    );
    const users = await User.insertMany(hashedUsers);
    console.log(`👤  Seeded ${users.length} users`);
    users.forEach((u) => console.log(`    • ${u.name} (${u.role}) — ${u.email}`));

    // ── Insert products ─────────────────────────────────────────────────────
    const products = await Product.insertMany(productsData);
    console.log(`📦  Seeded ${products.length} products`);

    // ── Build orders ────────────────────────────────────────────────────────
    const regularUsers = users.filter((u) => u.role === "user");

    const addresses = [
      { fullname: "Riya Sharma", street: "12 MG Road",      city: "Mumbai"    },
      { fullname: "Arjun Mehta", street: "45 Park Street",  city: "Kolkata"   },
      { fullname: "Priya Singh", street: "7 Civil Lines",   city: "Delhi"     },
      { fullname: "Rahul Verma", street: "88 Anna Salai",   city: "Chennai"   },
      { fullname: "Sneha Iyer",  street: "23 Brigade Road", city: "Bengaluru" },
      { fullname: "Vikram Rao",  street: "5 Banjara Hills", city: "Hyderabad" },
      { fullname: "Neha Gupta",  street: "18 Hazratganj",   city: "Lucknow"   },
    ];

    const statuses = ["pending", "shipped", "delivered"];

    const ordersData = regularUsers.map((user, i) => {
      const p1          = products[i % products.length];
      const p2          = products[(i + 2) % products.length];
      const items       = [
        { product: p1._id, quantity: 1 },
        { product: p2._id, quantity: 2 },
      ];
      const totalAmount = p1.price * 1 + p2.price * 2;
      return {
        user:      user._id,
        products:  items,
        totalAmount,
        address:   addresses[i] || addresses[0],
        paymentId: `pay_SEED${Date.now()}${i}`,
        status:    statuses[i % statuses.length],
      };
    });

    const orders = await Order.insertMany(ordersData);
    console.log(`🛒  Seeded ${orders.length} orders`);

    console.log("\n🎉  Database seeded successfully!\n");
    console.log("─────────────────────────────────────────────────");
    console.log("  Admin → admin@shoppy.com   pw: Admin@123");
    console.log("  User  → riya@example.com   pw: User@1234");
    console.log("─────────────────────────────────────────────────\n");

  } catch (err) {
    console.error("❌  Seeding failed:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌  Disconnected from MongoDB");
  }
}

seed();