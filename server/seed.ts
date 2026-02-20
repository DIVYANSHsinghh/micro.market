import { initDatabase, clearAllData } from "./db";
import { storage } from "./storage";
import bcrypt from "bcryptjs";

const seedData = async () => {
  try {
    initDatabase();
    clearAllData();
    console.log("✅ Database cleared and initialized");

    // Create users
    const hashedPassword1 = bcrypt.hashSync("password123", 10);
    const hashedPassword2 = bcrypt.hashSync("admin123", 10);

    storage.createUser({
      email: "test@example.com",
      password: hashedPassword1,
      name: "Test User",
    });

    storage.createUser({
      email: "admin@example.com",
      password: hashedPassword2,
      name: "Admin User",
    });

    console.log("👤 Created 2 users");

    // 15 products based on marketplace items (images from Unsplash – Flipkart links are product pages, not image URLs)
    const productsData = [
      {
        title: "Apple Watch SE 2 GPS 40mm (2nd Gen) Midnight",
        price: 299.99,
        description: "Apple Watch SE 2 in 40mm with Midnight aluminium case and Sport Band. Retina display, heart rate, sleep tracking, crash detection, and water resistance up to 50m. Perfect balance of features and value.",
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500",
      },
      {
        title: "Apple Watch SE 2 GPS 44mm (2nd Gen) Starlight",
        price: 329.99,
        description: "Larger 44mm Apple Watch SE 2 in Starlight aluminium with Sport Band. Bigger display, same fitness and health features, crash detection, and up to 18 hours battery life.",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500",
      },
      {
        title: "Samsung Galaxy Fit3 AMOLED",
        price: 99.99,
        description: "Samsung Galaxy Fit3 with AMOLED display and aluminium body. Up to 13-day battery life, 5ATM & IP68 water resistance, sleep tracking, and 100+ workout modes. Lightweight fitness companion.",
        image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=500",
      },
      {
        title: "Samsung Galaxy Watch FE 40mm BT",
        price: 199.99,
        description: "Samsung Galaxy Watch FE with 40mm Sapphire Crystal display. Sleep Coach, Fall Detection, heart rate monitoring, and wireless charging. Ideal entry into Samsung’s smartwatch ecosystem.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      },
      {
        title: "Samsung Galaxy Ring – AI Health",
        price: 399.99,
        description: "Samsung Galaxy Ring with AI-enabled health monitoring, Sleep Coach, and wireless charging. Compact smart ring for 24/7 activity and wellness tracking without a wrist device.",
        image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=500",
      },
      {
        title: "Miko 3 Interactive Learning Robot for Kids",
        price: 249.99,
        description: "Miko 3 ADPM interactive learning robot for kids 2 years and up. Includes max subscription for educational content, stories, and games. Screen time you can feel good about.",
        image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=500",
      },
      {
        title: "Miko 3 Learning Robot – 2-Year Max Subscription",
        price: 279.99,
        description: "Miko 3 interactive robot with 2-year Max subscription. Age-appropriate learning, emotional recognition, and parental controls. Helps build curiosity and creativity in young children.",
        image: "https://images.unsplash.com/photo-1531746795393-6cde1e901e77?w=500",
      },
      {
        title: "Poco M7 Plus 5G – Chrome Silver 128GB",
        price: 199.99,
        description: "Poco M7 Plus 5G in Chrome Silver with 128GB storage. Large display, long-lasting battery, and 5G connectivity. Great value for everyday use and media.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      },
      {
        title: "Oppo K13 5G – 7000mAh 80W – Prism Black 128GB",
        price: 229.99,
        description: "Oppo K13 5G with 7000mAh battery and 80W SuperVOOC charger in the box. Prism Black, 128GB storage. All-day battery and fast charging for heavy users.",
        image: "https://images.unsplash.com/photo-1592286927505-d4d0c7c0e138?w=500",
      },
      {
        title: "Vivo X300 – Summit Red 256GB",
        price: 549.99,
        description: "Vivo X300 in Summit Red with 256GB storage. Premium design, strong camera system, and smooth performance. Standout color and flagship-level features.",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
      },
      {
        title: "Samsung Galaxy S25+ 5G – Silver Shadow 256GB",
        price: 999.99,
        description: "Samsung Galaxy S25+ 5G in Silver Shadow with 256GB. Large display, advanced camera, and Galaxy AI features. Premium Android flagship for power users.",
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500",
      },
      {
        title: "Samsung Galaxy S25+ 5G – Navy 256GB",
        price: 999.99,
        description: "Samsung Galaxy S25+ 5G in Navy with 256GB. Same flagship specs with a bold navy finish. Galaxy AI, pro-grade camera, and long battery life.",
        image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500",
      },
      {
        title: "Samsung Galaxy S25 5G – Cobalt Violet 256GB",
        price: 899.99,
        description: "Samsung Galaxy S25 5G in Cobalt Violet, 256GB. Compact flagship with Galaxy AI, excellent camera, and vibrant color. Ideal for one-handed use.",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
      },
      {
        title: "OnePlus 13 5G – Silky Black 256GB",
        price: 799.99,
        description: "OnePlus 13 5G in Silky Black, 256GB. Fast performance, clean OxygenOS, and rapid charging. Flagship specs with OnePlus’s signature speed and smooth experience.",
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500",
      },
      {
        title: "Apple Watch Ultra 2 – Titanium",
        price: 799.99,
        description: "Apple Watch Ultra 2 in titanium. Built for endurance with 49mm display, dual-frequency GPS, depth gauge, and Action button. Up to 36 hours battery and brightest Apple Watch display.",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
      },
      // New products from marketplace images
      {
        title: "White Mechanical Keyboard with RGB Backlighting",
        price: 149.99,
        description: "Compact 75% mechanical keyboard in white with vibrant RGB backlighting. Floating keycap design, dual-function legends, media controls, and premium build. Perfect for work and gaming.",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500",
      },
      {
        title: "Black Wireless Ergonomic Mouse",
        price: 49.99,
        description: "Sleek black wireless mouse with ergonomic design. Central scroll wheel, textured grip, and green LED power indicator. Symmetrical shape for left or right hand. Long battery life.",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
      },
      {
        title: "Executive Office Chair – Light Grey",
        price: 349.99,
        description: "High-back executive office chair in light grey leather-style upholstery. Padded headrest, chrome armrests, five-star wheeled base with dual casters. Height and tilt adjustment. Professional and comfortable.",
        image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500",
      },
      {
        title: "CLAW Wireless Gaming Controller",
        price: 59.99,
        description: "Black wireless game controller with USB dongle. Xbox-style layout: dual analog sticks, D-pad, A/B/X/Y buttons, BACK/START/HOME. Textured grips and player indicator lights. For PC and compatible platforms.",
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500",
      },
      {
        title: "Light Beige Ergonomic Swivel Chair",
        price: 199.99,
        description: "Modern ergonomic swivel chair in light beige. Curved backrest, padded seat, five-star base with dual-wheel casters. Height adjustment lever. Ideal for desk, vanity, or study.",
        image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500",
      },
      {
        title: "Canon EOS 90D with EF-S 18-135mm IS USM",
        price: 1299.99,
        description: "Canon EOS 90D DSLR with EF-S 18-135mm f/3.5-5.6 IS USM zoom lens. 32.5MP APS-C sensor, 4K video, optical image stabilization. 67mm filter thread. Professional build and handling.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
      },
      {
        title: "Black & White Chunky Platform Sneakers",
        price: 119.99,
        description: "Athletic-inspired chunky sneakers in black and white with grey accents. Thick white platform sole, multi-panel upper, lace-up design. Streetwear-ready and comfortable for all-day wear.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      },
      {
        title: "Plain White Low-Top Sneakers",
        price: 79.99,
        description: "Clean white low-top sneakers with minimal design. Smooth upper, white laces and sole, subtle perforations and heel detail. Versatile and easy to pair with any outfit.",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
      },
      {
        title: "Light Grey Pebbled Leather Backpack",
        price: 129.99,
        description: "Stylish light grey backpack in pebbled leather with gold-toned zippers. Main compartment, front pocket, and side pockets. Minimalist hardware and unisex design for everyday or travel.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
      },
      {
        title: "Over-Ear Wired Headphones – Dark & Beige",
        price: 89.99,
        description: "Over-ear wired headphones with dark earcups and thin white rings. Padded beige headband, adjustable black arms, soft ear cushions. 3.5mm cable with gold-tipped jack. Clear, balanced sound.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      },
    ];

    for (const productData of productsData) {
      storage.createProduct(productData);
    }

    console.log("📦 Created 25 products");
    console.log("\n✅ Seed data created successfully!");
    console.log("\n📝 Test Credentials:");
    console.log("  Email: test@example.com | Password: password123");
    console.log("  Email: admin@example.com | Password: admin123");
    console.log("\n🎉 Database seeded!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error);
    process.exit(1);
  }
};

seedData();
