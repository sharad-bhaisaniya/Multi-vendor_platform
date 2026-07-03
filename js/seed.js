/**
 * ============================================================
 * seed.js — Dummy Data Seeder
 * ============================================================
 *
 * PURPOSE: Populate LocalStorage with realistic demo data.
 * In a real app, this would be a MongoDB seed script
 * (e.g., npm run seed) executed server-side.
 *
 * This runs ONCE when the app first loads.
 * ============================================================
 */

function seedDatabase() {
  const settings = DB.getSettings();
  if (settings.initialized) return; // Already seeded

  console.log('[SEED] Initializing database with demo data...');

  // ── 1. CATEGORIES ─────────────────────────────────────────
  const categories = [
    { name: 'Electronics',   icon: '💻', color: '#3b82f6', description: 'Gadgets, devices and tech accessories' },
    { name: 'Fashion',       icon: '👗', color: '#ec4899', description: 'Clothing, trends and style' },
    { name: 'Shoes',         icon: '👟', color: '#f59e0b', description: 'Footwear for every occasion' },
    { name: 'Mobile',        icon: '📱', color: '#8b5cf6', description: 'Smartphones and mobile accessories' },
    { name: 'Fruits',        icon: '🍎', color: '#ef4444', description: 'Fresh fruits delivered daily' },
    { name: 'Vegetables',    icon: '🥦', color: '#10b981', description: 'Organic and fresh vegetables' },
    { name: 'Books',         icon: '📚', color: '#6366f1', description: 'Books, stationery and education' },
    { name: 'Accessories',   icon: '⌚', color: '#f97316', description: 'Bags, jewelry and accessories' },
  ];
  categories.forEach(cat => DB.addItem(DB.COLLECTIONS.CATEGORIES, cat));

  // ── 2. USERS ───────────────────────────────────────────────
  // Admin Account
  const admin = DB.addItem(DB.COLLECTIONS.USERS, {
    name: 'Super Admin',
    email: 'admin@example.com',
    password: '123456',
    role: 'admin',
    phone: '+91 98765 43210',
    address: 'Mumbai, Maharashtra',
    avatar: '',
    status: 'active'
  });

  // Vendor 1 — TechZone
  const vendor1 = DB.addItem(DB.COLLECTIONS.USERS, {
    name: 'Arjun Sharma',
    email: 'vendor1@example.com',
    password: '123456',
    role: 'vendor',
    phone: '+91 99887 76543',
    address: 'Bengaluru, Karnataka',
    avatar: '',
    status: 'active'
  });

  DB.addItem(DB.COLLECTIONS.VENDORS, {
    userId: vendor1.id,
    shopName: 'TechZone',
    description: 'Premium electronics and mobile accessories at best prices. Serving 10,000+ happy customers.',
    rating: 4.5,
    totalSales: 1250,
    totalRevenue: 562500,
    banner: '',
    status: 'active'
  });

  // Vendor 2 — FreshMart
  const vendor2 = DB.addItem(DB.COLLECTIONS.USERS, {
    name: 'Priya Patel',
    email: 'vendor2@example.com',
    password: '123456',
    role: 'vendor',
    phone: '+91 88776 65432',
    address: 'Ahmedabad, Gujarat',
    avatar: '',
    status: 'active'
  });

  DB.addItem(DB.COLLECTIONS.VENDORS, {
    userId: vendor2.id,
    shopName: 'FreshMart',
    description: 'Your neighborhood online grocery store. Fresh fruits, vegetables, and daily essentials.',
    rating: 4.7,
    totalSales: 3400,
    totalRevenue: 204000,
    banner: '',
    status: 'active'
  });

  // Customer Account
  const customer = DB.addItem(DB.COLLECTIONS.USERS, {
    name: 'Rahul Verma',
    email: 'customer@example.com',
    password: '123456',
    role: 'customer',
    phone: '+91 77665 54321',
    address: '42, MG Road, Pune, Maharashtra',
    avatar: '',
    status: 'active'
  });

  // ── 3. PRODUCTS (30+ items) ────────────────────────────────
  // Vendor 1 (TechZone) Products — Electronics, Mobile, Accessories, Fashion, Shoes, Books
  const v1Products = [
    {
      title: 'iPhone 15 Pro Max',
      description: 'The most powerful iPhone ever with A17 Pro chip, titanium design, and a 48MP camera system. Perfect for creators and professionals.',
      price: 134900, discount: 5, stock: 25, rating: 4.8, reviews: 842,
      category: 'Mobile', tags: ['apple', 'iphone', '5g', 'flagship'],
      images: ['https://placehold.co/400x400/111827/ffffff?text=iPhone+15+Pro']
    },
    {
      title: 'Samsung Galaxy S24 Ultra',
      description: 'Samsung\'s ultimate flagship with AI features, built-in S Pen, and a stunning 200MP camera. For those who want the best of Android.',
      price: 124999, discount: 8, stock: 18, rating: 4.7, reviews: 623,
      category: 'Mobile', tags: ['samsung', 'android', '5g', 's-pen'],
      images: ['https://placehold.co/400x400/1e293b/ffffff?text=Galaxy+S24']
    },
    {
      title: 'Sony WH-1000XM5 Headphones',
      description: 'Industry-leading noise cancellation with 30-hour battery life. Crystal clear calls with HD Voice and Multipoint connection.',
      price: 29990, discount: 15, stock: 42, rating: 4.9, reviews: 1204,
      category: 'Electronics', tags: ['sony', 'headphones', 'noise-cancelling', 'wireless'],
      images: ['https://placehold.co/400x400/0f172a/ffffff?text=Sony+WH-XM5']
    },
    {
      title: 'MacBook Air M3',
      description: 'Thin, light, and packed with the power of the M3 chip. Up to 18 hours battery life. Perfect for students and professionals.',
      price: 114900, discount: 3, stock: 10, rating: 4.9, reviews: 389,
      category: 'Electronics', tags: ['apple', 'laptop', 'macbook', 'm3'],
      images: ['https://placehold.co/400x400/6b7280/ffffff?text=MacBook+Air+M3']
    },
    {
      title: 'Apple Watch Series 9',
      description: 'Powerful health features including ECG, blood oxygen, crash detection and the new double tap gesture. Your ultimate health companion.',
      price: 41900, discount: 10, stock: 30, rating: 4.6, reviews: 512,
      category: 'Accessories', tags: ['apple', 'smartwatch', 'health', 'fitness'],
      images: ['https://placehold.co/400x400/059669/ffffff?text=Apple+Watch+S9']
    },
    {
      title: 'iPad Air 5th Gen',
      description: 'Featuring the M1 chip, a stunning 10.9" Liquid Retina display, and USB-C. Ideal for creativity, learning and entertainment.',
      price: 59900, discount: 7, stock: 15, rating: 4.7, reviews: 298,
      category: 'Electronics', tags: ['apple', 'ipad', 'tablet', 'm1'],
      images: ['https://placehold.co/400x400/3b82f6/ffffff?text=iPad+Air']
    },
    {
      title: 'Nike Air Max 270',
      description: 'Inspired by the Air Max 180 and Air Max 93, the Nike Air Max 270 delivers MAX cushioning under foot for all-day comfort.',
      price: 12995, discount: 20, stock: 55, rating: 4.5, reviews: 735,
      category: 'Shoes', tags: ['nike', 'running', 'sports', 'air-max'],
      images: ['https://placehold.co/400x400/ef4444/ffffff?text=Nike+Air+Max']
    },
    {
      title: 'Levi\'s Slim Fit Jeans',
      description: 'Classic 511 slim fit jeans in premium stretch denim. Versatile style that works from office to weekend. Available in multiple washes.',
      price: 3999, discount: 25, stock: 80, rating: 4.3, reviews: 421,
      category: 'Fashion', tags: ['levis', 'jeans', 'denim', 'casual'],
      images: ['https://placehold.co/400x400/1e40af/ffffff?text=Levi\'s+Jeans']
    },
    {
      title: 'Logitech MX Master 3',
      description: 'Advanced wireless mouse built for creators. Electromagnetic scroll wheel with hyper-fast scrolling and App-Specific customizations.',
      price: 9995, discount: 12, stock: 35, rating: 4.8, reviews: 867,
      category: 'Electronics', tags: ['logitech', 'mouse', 'wireless', 'productivity'],
      images: ['https://placehold.co/400x400/374151/ffffff?text=MX+Master+3']
    },
    {
      title: 'Anker 65W USB-C Charger',
      description: 'GaNPrime technology packs more power in a smaller size. Charge your laptop, phone, and tablet all at once from a single outlet.',
      price: 2999, discount: 0, stock: 120, rating: 4.6, reviews: 1532,
      category: 'Accessories', tags: ['anker', 'charger', 'usb-c', 'gan'],
      images: ['https://placehold.co/400x400/047857/ffffff?text=Anker+Charger']
    },
    {
      title: 'Ray-Ban Aviator Sunglasses',
      description: 'The iconic timeless classic. Polarized lenses protect your eyes while the gold frame adds a touch of elegance to any look.',
      price: 8500, discount: 10, stock: 40, rating: 4.4, reviews: 286,
      category: 'Accessories', tags: ['ray-ban', 'sunglasses', 'polarized', 'classic'],
      images: ['https://placehold.co/400x400/92400e/ffffff?text=Ray-Ban+Aviator']
    },
    {
      title: 'Adidas Ultraboost 22',
      description: 'Engineered for long runs. BOOST midsole returns energy with every step. Primeknit upper provides ultimate comfort and fit.',
      price: 13999, discount: 18, stock: 45, rating: 4.6, reviews: 512,
      category: 'Shoes', tags: ['adidas', 'running', 'boost', 'sports'],
      images: ['https://placehold.co/400x400/18181b/ffffff?text=Adidas+Ultraboost']
    },
    {
      title: 'Harry Potter Complete Box Set',
      description: 'All 7 Harry Potter books in a beautiful collector\'s edition box set. Perfect gift for young readers and lifelong fans.',
      price: 3499, discount: 15, stock: 60, rating: 4.9, reviews: 2103,
      category: 'Books', tags: ['harry-potter', 'fantasy', 'fiction', 'bestseller'],
      images: ['https://placehold.co/400x400/7c3aed/ffffff?text=Harry+Potter+Set']
    },
    {
      title: 'OnePlus Nord CE 3 Lite',
      description: '108MP OIS camera, 67W SUPERVOOC charging, 5000mAh battery. The best value flagship experience under ₹20,000.',
      price: 18999, discount: 5, stock: 28, rating: 4.2, reviews: 389,
      category: 'Mobile', tags: ['oneplus', 'android', '5g', 'budget'],
      images: ['https://placehold.co/400x400/6366f1/ffffff?text=OnePlus+Nord']
    },
    {
      title: 'Premium Laptop Backpack',
      description: 'Anti-theft design with USB charging port and hidden pockets. Water-resistant 30L capacity fits 15.6" laptops. Perfect for travel.',
      price: 2499, discount: 20, stock: 75, rating: 4.4, reviews: 634,
      category: 'Accessories', tags: ['backpack', 'laptop', 'travel', 'anti-theft'],
      images: ['https://placehold.co/400x400/1f2937/ffffff?text=Laptop+Backpack']
    },
    {
      title: 'Atomic Habits by James Clear',
      description: 'The #1 New York Times bestseller. Tiny changes, remarkable results. Proven framework for improving every day.',
      price: 599, discount: 30, stock: 200, rating: 4.8, reviews: 4521,
      category: 'Books', tags: ['self-help', 'habits', 'productivity', 'bestseller'],
      images: ['https://placehold.co/400x400/dc2626/ffffff?text=Atomic+Habits']
    },
  ];

  v1Products.forEach(p => {
    DB.addItem(DB.COLLECTIONS.PRODUCTS, {
      ...p,
      vendorId: vendor1.id,
      status: 'active'
    });
  });

  // Vendor 2 (FreshMart) Products — Groceries, Fashion, Books
  const v2Products = [
    {
      title: 'Organic Alphonso Mangoes (1 dozen)',
      description: 'Premium GI-tagged Ratnagiri Alphonso mangoes. Handpicked, naturally ripened, and delivered fresh to your doorstep.',
      price: 799, discount: 0, stock: 150, rating: 4.9, reviews: 876,
      category: 'Fruits', tags: ['mango', 'alphonso', 'organic', 'ratnagiri'],
      images: ['https://placehold.co/400x400/f59e0b/ffffff?text=Alphonso+Mango']
    },
    {
      title: 'Fresh Strawberries (500g)',
      description: 'Juicy Mahabaleshwar strawberries, freshly harvested. Rich in antioxidants and vitamins. Perfect for desserts and smoothies.',
      price: 299, discount: 10, stock: 80, rating: 4.7, reviews: 421,
      category: 'Fruits', tags: ['strawberry', 'fresh', 'mahabaleshwar', 'berries'],
      images: ['https://placehold.co/400x400/ef4444/ffffff?text=Strawberries']
    },
    {
      title: 'Organic Broccoli (500g)',
      description: 'Certified organic broccoli, rich in fiber and vitamins. Pesticide-free and farm-fresh. Great for health-conscious families.',
      price: 149, discount: 0, stock: 200, rating: 4.5, reviews: 203,
      category: 'Vegetables', tags: ['broccoli', 'organic', 'vegetable', 'healthy'],
      images: ['https://placehold.co/400x400/059669/ffffff?text=Broccoli']
    },
    {
      title: 'Cherry Tomatoes (500g)',
      description: 'Vine-ripened cherry tomatoes bursting with flavor. Perfect for salads, pasta, and snacking. Sourced from local farms.',
      price: 129, discount: 0, stock: 300, rating: 4.6, reviews: 167,
      category: 'Vegetables', tags: ['tomato', 'cherry', 'fresh', 'salad'],
      images: ['https://placehold.co/400x400/b91c1c/ffffff?text=Cherry+Tomatoes']
    },
    {
      title: 'Fresh Baby Spinach (200g)',
      description: 'Tender baby spinach leaves, triple-washed and ready to eat. High in iron, calcium, and antioxidants.',
      price: 99, discount: 0, stock: 180, rating: 4.4, reviews: 132,
      category: 'Vegetables', tags: ['spinach', 'leafy', 'green', 'healthy'],
      images: ['https://placehold.co/400x400/16a34a/ffffff?text=Baby+Spinach']
    },
    {
      title: 'Dragon Fruit (Pack of 2)',
      description: 'Exotic dragon fruit from tropical farms. Rich in fiber, antioxidants, and immune-boosting vitamin C.',
      price: 249, discount: 5, stock: 60, rating: 4.8, reviews: 89,
      category: 'Fruits', tags: ['dragon-fruit', 'exotic', 'tropical', 'superfood'],
      images: ['https://placehold.co/400x400/db2777/ffffff?text=Dragon+Fruit']
    },
    {
      title: 'Organic Bananas (1 Dozen)',
      description: 'Sweet Robusta bananas from organic certified farms in Maharashtra. Great source of potassium and energy.',
      price: 79, discount: 0, stock: 500, rating: 4.5, reviews: 643,
      category: 'Fruits', tags: ['banana', 'organic', 'potassium', 'energy'],
      images: ['https://placehold.co/400x400/eab308/ffffff?text=Organic+Bananas']
    },
    {
      title: 'Bell Peppers Mixed Pack (500g)',
      description: 'Colorful red, yellow, and green bell peppers. Perfect for stir-fries, salads, and stuffed pepper recipes.',
      price: 199, discount: 15, stock: 120, rating: 4.3, reviews: 98,
      category: 'Vegetables', tags: ['bell-pepper', 'capsicum', 'colorful', 'salad'],
      images: ['https://placehold.co/400x400/f97316/ffffff?text=Bell+Peppers']
    },
    {
      title: 'Printed Cotton Kurti (Women)',
      description: 'Elegant hand-block printed cotton kurti with intricate floral patterns. Comfortable, breathable and perfect for daily wear.',
      price: 1299, discount: 25, stock: 45, rating: 4.4, reviews: 312,
      category: 'Fashion', tags: ['kurti', 'cotton', 'traditional', 'women'],
      images: ['https://placehold.co/400x400/a855f7/ffffff?text=Cotton+Kurti']
    },
    {
      title: 'Men\'s Casual Polo Shirt',
      description: 'Premium piqué cotton polo shirt with contrast tipping. Classic fit with ribbed collar and two-button placket.',
      price: 999, discount: 10, stock: 70, rating: 4.2, reviews: 228,
      category: 'Fashion', tags: ['polo', 'men', 'casual', 'cotton'],
      images: ['https://placehold.co/400x400/0369a1/ffffff?text=Polo+Shirt']
    },
    {
      title: 'The Alchemist - Paulo Coelho',
      description: 'A fable about following your dreams. One of the best-selling books in history, translated into 80 languages.',
      price: 299, discount: 20, stock: 150, rating: 4.7, reviews: 8432,
      category: 'Books', tags: ['alchemist', 'coelho', 'philosophy', 'bestseller'],
      images: ['https://placehold.co/400x400/d97706/ffffff?text=The+Alchemist']
    },
    {
      title: 'Bata Formal Oxford Shoes',
      description: 'Classic full-grain leather Oxford shoes with Goodyear welt construction. Built to last with superior comfort cushioning.',
      price: 3999, discount: 15, stock: 30, rating: 4.3, reviews: 156,
      category: 'Shoes', tags: ['bata', 'formal', 'oxford', 'leather'],
      images: ['https://placehold.co/400x400/292524/ffffff?text=Oxford+Shoes']
    },
    {
      title: 'Fresh Mixed Berries Pack (400g)',
      description: 'A premium mix of blueberries, raspberries, and blackberries. Loaded with antioxidants. Perfect for smoothies and breakfast bowls.',
      price: 449, discount: 0, stock: 40, rating: 4.8, reviews: 76,
      category: 'Fruits', tags: ['berries', 'blueberry', 'raspberry', 'antioxidant'],
      images: ['https://placehold.co/400x400/4f46e5/ffffff?text=Mixed+Berries']
    },
    {
      title: 'Rich Dad Poor Dad',
      description: 'The #1 personal finance book of all time. Robert Kiyosaki shares the story of his two dads and the path to financial freedom.',
      price: 349, discount: 25, stock: 180, rating: 4.6, reviews: 6231,
      category: 'Books', tags: ['finance', 'kiyosaki', 'money', 'bestseller'],
      images: ['https://placehold.co/400x400/065f46/ffffff?text=Rich+Dad']
    },
    {
      title: 'Organic Ginger & Garlic Paste (500g)',
      description: 'Ready-to-use premium organic ginger-garlic paste. No preservatives, no artificial colors. Packed fresh for your kitchen.',
      price: 199, discount: 0, stock: 100, rating: 4.5, reviews: 341,
      category: 'Vegetables', tags: ['ginger', 'garlic', 'paste', 'organic'],
      images: ['https://placehold.co/400x400/ca8a04/ffffff?text=Ginger+Garlic']
    },
  ];

  v2Products.forEach(p => {
    DB.addItem(DB.COLLECTIONS.PRODUCTS, {
      ...p,
      vendorId: vendor2.id,
      status: 'active'
    });
  });

  // ── 4. SAMPLE ORDERS ───────────────────────────────────────
  const allProducts = DB.getData(DB.COLLECTIONS.PRODUCTS);
  const p1 = allProducts[0]; // iPhone
  const p2 = allProducts[2]; // Sony headphones
  const p3 = allProducts[14]; // Vegetables

  // Order 1 — Delivered
  DB.addItem(DB.COLLECTIONS.ORDERS, {
    customerId: customer.id,
    customerName: customer.name,
    items: [
      { productId: p1.id, title: p1.title, price: p1.price, discount: p1.discount, qty: 1, vendorId: p1.vendorId, image: p1.images[0] }
    ],
    subtotal: Utils.getDiscountedPrice(p1.price, p1.discount),
    discount: 0,
    deliveryFee: 0,
    total: Utils.getDiscountedPrice(p1.price, p1.discount),
    status: 'delivered',
    address: { name: customer.name, phone: '+91 77665 54321', street: '42, MG Road', city: 'Pune', state: 'Maharashtra', pincode: '411001' },
    timeline: [
      { status: 'pending',   label: 'Order Placed',   time: new Date(Date.now() - 7*86400000).toISOString() },
      { status: 'confirmed', label: 'Confirmed',       time: new Date(Date.now() - 6*86400000).toISOString() },
      { status: 'packed',    label: 'Packed',          time: new Date(Date.now() - 5*86400000).toISOString() },
      { status: 'shipped',   label: 'Shipped',         time: new Date(Date.now() - 3*86400000).toISOString() },
      { status: 'delivered', label: 'Delivered',       time: new Date(Date.now() - 1*86400000).toISOString() }
    ],
    paymentMethod: 'UPI',
    paymentStatus: 'paid',
    createdAt: new Date(Date.now() - 7*86400000).toISOString()
  });

  // Order 2 — Shipped
  DB.addItem(DB.COLLECTIONS.ORDERS, {
    customerId: customer.id,
    customerName: customer.name,
    items: [
      { productId: p2.id, title: p2.title, price: p2.price, discount: p2.discount, qty: 1, vendorId: p2.vendorId, image: p2.images[0] }
    ],
    subtotal: Utils.getDiscountedPrice(p2.price, p2.discount),
    discount: 0,
    deliveryFee: 0,
    total: Utils.getDiscountedPrice(p2.price, p2.discount),
    status: 'shipped',
    address: { name: customer.name, phone: '+91 77665 54321', street: '42, MG Road', city: 'Pune', state: 'Maharashtra', pincode: '411001' },
    timeline: [
      { status: 'pending',   label: 'Order Placed', time: new Date(Date.now() - 2*86400000).toISOString() },
      { status: 'confirmed', label: 'Confirmed',     time: new Date(Date.now() - 2*86400000 + 3600000).toISOString() },
      { status: 'packed',    label: 'Packed',        time: new Date(Date.now() - 1*86400000).toISOString() },
      { status: 'shipped',   label: 'Shipped',       time: new Date(Date.now() - 3600000).toISOString() }
    ],
    paymentMethod: 'Card',
    paymentStatus: 'paid',
    createdAt: new Date(Date.now() - 2*86400000).toISOString()
  });

  // Order 3 — Pending
  DB.addItem(DB.COLLECTIONS.ORDERS, {
    customerId: customer.id,
    customerName: customer.name,
    items: [
      { productId: p3.id, title: p3.title, price: p3.price, discount: p3.discount, qty: 3, vendorId: p3.vendorId, image: p3.images[0] }
    ],
    subtotal: Utils.getDiscountedPrice(p3.price, p3.discount) * 3,
    discount: 0,
    deliveryFee: 49,
    total: Utils.getDiscountedPrice(p3.price, p3.discount) * 3 + 49,
    status: 'pending',
    address: { name: customer.name, phone: '+91 77665 54321', street: '42, MG Road', city: 'Pune', state: 'Maharashtra', pincode: '411001' },
    timeline: [
      { status: 'pending', label: 'Order Placed', time: new Date().toISOString() }
    ],
    paymentMethod: 'COD',
    paymentStatus: 'pending',
    createdAt: new Date().toISOString()
  });

  // ── 5. NOTIFICATIONS ───────────────────────────────────────
  DB.addNotification(customer.id, '🛍️ Your order has been delivered! Rate your experience.', 'order');
  DB.addNotification(customer.id, '📦 Your Sony headphones order is out for delivery.', 'order');
  DB.addNotification(customer.id, '🎉 Welcome to MarketHub! Explore 30+ products from top vendors.', 'info');
  DB.addNotification(vendor1.id, '✅ New order received for iPhone 15 Pro Max!', 'order');
  DB.addNotification(vendor1.id, '📊 Your monthly sales report is ready.', 'info');
  DB.addNotification(vendor2.id, '✅ New order received for Organic Broccoli!', 'order');
  DB.addNotification(admin.id, '🏪 New vendor registered: Arjun Sharma (TechZone)', 'info');
  DB.addNotification(admin.id, '🏪 New vendor registered: Priya Patel (FreshMart)', 'info');
  DB.addNotification(admin.id, '📦 3 new orders placed today.', 'order');

  // ── 6. SAMPLE CART for Customer ────────────────────────────
  const p4 = allProducts[4]; // Apple Watch
  DB.saveCart(customer.id, [
    { productId: p4.id, qty: 1, title: p4.title, price: p4.price, discount: p4.discount, image: p4.images[0], stock: p4.stock }
  ]);

  // ── 7. MARK AS INITIALIZED ─────────────────────────────────
  DB.saveSettings({ initialized: true });

  console.log('[SEED] ✅ Database initialized with', allProducts.length + v2Products.length, 'products, 4 users, and sample orders.');
}

window.seedDatabase = seedDatabase;
