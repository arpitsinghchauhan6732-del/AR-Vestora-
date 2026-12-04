import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// In-Memory Database for VESTORA E-commerce Platform
let categories = [
  { id: 'cat-1', name: 'School Textbooks', slug: 'school-textbooks', type: 'Books', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80' },
  { id: 'cat-2', name: 'College & Reference Books', slug: 'college-books', type: 'Books', image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=80' },
  { id: 'cat-3', name: 'Competitive Exam Books', slug: 'competitive-exams', type: 'Books', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80' },
  { id: 'cat-4', name: 'Novels & Fiction', slug: 'novels', type: 'Books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80' },
  { id: 'cat-5', name: 'Notebooks & Diaries', slug: 'notebooks', type: 'Stationery', image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&q=80' },
  { id: 'cat-6', name: 'Pens & Pencils', slug: 'pens-pencils', type: 'Stationery', image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=80' },
  { id: 'cat-7', name: 'Geometry & Math Kits', slug: 'geometry-kits', type: 'Stationery', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80' },
  { id: 'cat-8', name: 'School Bags & Backpacks', slug: 'school-bags', type: 'School Supplies', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80' },
  { id: 'cat-9', name: 'Water Bottles & Lunch Boxes', slug: 'bottles-lunchboxes', type: 'School Supplies', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80' },
  { id: 'cat-10', name: 'Art & Craft Materials', slug: 'art-craft', type: 'Stationery', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80' },
];

let products = [
  {
    id: 'prod-1',
    name: 'NCERT Mathematics Textbook for Class 10 (Latest Edition)',
    sku: 'VEST-BK-M10',
    category: 'School Textbooks',
    categoryType: 'Books',
    images: [
      'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&q=80',
      'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&q=80'
    ],
    description: 'Official NCERT Mathematics textbook for Class 10 students following the latest CBSE curriculum. Includes comprehensive solved examples, theorems, and practice problem sets.',
    brand: 'NCERT / VESTORA Verified',
    mrp: 350,
    sellingPrice: 299,
    discountPercentage: 14,
    stock: 120,
    specifications: { 'Publisher': 'NCERT', 'Language': 'English', 'Binding': 'Paperback', 'Pages': 320, 'Class': '10th' },
    ratings: 4.8,
    reviewCount: 142,
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: true
  },
  {
    id: 'prod-2',
    name: 'Comprehensive Physics for JEE Main & Advanced (Vol 1 & 2)',
    sku: 'VEST-BK-JEEP',
    category: 'Competitive Exam Books',
    categoryType: 'Books',
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80'
    ],
    description: 'The ultimate guide for engineering aspirants preparing for JEE Main & Advanced. Authored by top IIT faculty with over 5,000 solved numerical problems and conceptual shortcuts.',
    brand: 'Vestora Academic Press',
    mrp: 1299,
    sellingPrice: 999,
    discountPercentage: 23,
    stock: 85,
    specifications: { 'Author': 'Dr. R. K. Sharma', 'Edition': '2026 Revised', 'Binding': 'Hardcover', 'Pages': 980 },
    ratings: 4.9,
    reviewCount: 310,
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: true
  },
  {
    id: 'prod-3',
    name: 'Classmate A4 Spiral Notebook 240 Pages (Pack of 4)',
    sku: 'VEST-ST-NB4',
    category: 'Notebooks & Diaries',
    categoryType: 'Stationery',
    images: [
      'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&q=80',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80'
    ],
    description: 'High-grade virgin paper notebooks with durable spiral binding. Smooth writing surface suitable for gel, ballpoint, and fountain pens without ink bleed-through.',
    brand: 'Classmate',
    mrp: 440,
    sellingPrice: 360,
    discountPercentage: 18,
    stock: 250,
    specifications: { 'Size': 'A4', 'Pages': '240 per book', 'Ruling': 'Single Line', 'GSM': '70 GSM' },
    ratings: 4.7,
    reviewCount: 520,
    isBestSeller: true,
    isNewArrival: true,
    isFeatured: true
  },
  {
    id: 'prod-4',
    name: 'Apsara Absolute Extra Dark Pencils (Pack of 20 with Sharpener & Eraser)',
    sku: 'VEST-ST-PEN20',
    category: 'Pens & Pencils',
    categoryType: 'Stationery',
    images: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&q=80',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80'
    ],
    description: 'Premium bonded lead pencils that offer dark, smooth writing with minimal breakage. Each box includes a high-precision plastic sharpener and dust-free eraser.',
    brand: 'Apsara',
    mrp: 150,
    sellingPrice: 125,
    discountPercentage: 16,
    stock: 400,
    specifications: { 'Pack Size': '20 Pencils', 'Grade': 'Extra Dark HB', 'Includes': 'Sharpener & Eraser' },
    ratings: 4.8,
    reviewCount: 890,
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: true
  },
  {
    id: 'prod-5',
    name: 'Milton Bolt Insulated Stainless Steel Water Bottle 750ml',
    sku: 'VEST-SS-WB75',
    category: 'Water Bottles & Lunch Boxes',
    categoryType: 'School Supplies',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80',
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600&q=80'
    ],
    description: 'Vacuum insulated 18/8 stainless steel bottle that keeps liquids hot or cold for up to 24 hours. Leak-proof, rust-free, and designed with a sturdy carrying loop for school and college students.',
    brand: 'Milton',
    mrp: 799,
    sellingPrice: 599,
    discountPercentage: 25,
    stock: 90,
    specifications: { 'Capacity': '750 ml', 'Material': 'Food Grade Stainless Steel', 'Insulation': 'Double Wall Thermosteel' },
    ratings: 4.6,
    reviewCount: 215,
    isBestSeller: false,
    isNewArrival: true,
    isFeatured: true
  },
  {
    id: 'prod-6',
    name: 'Wildcraft Ergonomic School Backpack 35L with Rain Cover',
    sku: 'VEST-SS-BG35',
    category: 'School Bags & Backpacks',
    categoryType: 'School Supplies',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
      'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?w=600&q=80'
    ],
    description: 'Spacious 3-compartment backpack engineered for heavy school and college loads. Features padded shoulder straps, breathable mesh back panel, laptop sleeve, and built-in waterproof rain cover.',
    brand: 'Wildcraft',
    mrp: 2499,
    sellingPrice: 1799,
    discountPercentage: 28,
    stock: 60,
    specifications: { 'Capacity': '35 Liters', 'Compartments': '3 Main + Bottle Pockets', 'Warranty': '5 Years International' },
    ratings: 4.9,
    reviewCount: 430,
    isBestSeller: true,
    isNewArrival: true,
    isFeatured: true
  },
  {
    id: 'prod-7',
    name: 'Natraj Master Precision Geometry Box with Compass & Divider',
    sku: 'VEST-ST-GEO',
    category: 'Geometry & Math Kits',
    categoryType: 'Stationery',
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80',
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&q=80'
    ],
    description: 'All-in-one geometry box featuring rust-proof brass compass, divider, scaled protractor, set squares, and mechanical pencil. Essential for school and engineering math exams.',
    brand: 'Natraj',
    mrp: 120,
    sellingPrice: 99,
    discountPercentage: 17,
    stock: 300,
    specifications: { 'Material': 'Die-Cast Metal & High-Impact Plastic', 'Items': '10-Piece Box Set' },
    ratings: 4.5,
    reviewCount: 180,
    isBestSeller: false,
    isNewArrival: false,
    isFeatured: false
  },
  {
    id: 'prod-8',
    name: 'Atomic Habits by James Clear (Global Bestseller Paperback)',
    sku: 'VEST-BK-ATOMIC',
    category: 'Novels & Fiction',
    categoryType: 'Books',
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80'
    ],
    description: 'An easy & proven way to build good habits & break bad ones. Millions of copies sold worldwide. A must-read self-improvement book for students and professionals.',
    brand: 'Penguin / Vestora',
    mrp: 499,
    sellingPrice: 399,
    discountPercentage: 20,
    stock: 150,
    specifications: { 'Author': 'James Clear', 'Genre': 'Self-Help / Psychology', 'Pages': 320 },
    ratings: 4.9,
    reviewCount: 1250,
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: true
  }
];

let cart: { productId: string; quantity: number }[] = [];
let wishlist: string[] = ['prod-1', 'prod-3'];

let coupons = [
  { code: 'VESTORA10', discountPercent: 10, minOrder: 299 },
  { code: 'SCHOOL20', discountPercent: 20, minOrder: 999 },
  { code: 'FLAT50', discountPercent: 0, flatDiscount: 50, minOrder: 500 }
];

let orders: any[] = [
  {
    id: 'ORD-89421',
    customerName: 'Aarav Sharma',
    phone: '9876543210',
    email: 'aarav@example.com',
    address: 'Flat 402, Sunshine Apartments, MG Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560001',
    items: [
      { productId: 'prod-1', name: 'NCERT Mathematics Textbook for Class 10', price: 299, quantity: 1, image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&q=80' },
      { productId: 'prod-3', name: 'Classmate A4 Spiral Notebook 240 Pages', price: 360, quantity: 2, image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&q=80' }
    ],
    subtotal: 1019,
    shippingFee: 0,
    discount: 101.9,
    total: 917.1,
    paymentMethod: 'COD',
    paymentStatus: 'Pending',
    status: 'Out for Delivery',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    trackingHistory: [
      { status: 'Order Placed', time: new Date(Date.now() - 86400000 * 2).toISOString() },
      { status: 'Confirmed', time: new Date(Date.now() - 86400000 * 1.8).toISOString() },
      { status: 'Shipped', time: new Date(Date.now() - 86400000).toISOString() },
      { status: 'Out for Delivery', time: new Date(Date.now() - 3600000 * 4).toISOString() }
    ]
  }
];

let reviews = [
  { id: 'rev-1', productId: 'prod-1', author: 'Priya Verma', rating: 5, comment: 'Excellent book packaging and fast delivery to Delhi!', date: '2026-11-20' },
  { id: 'rev-2', productId: 'prod-2', author: 'Rahul Gupta', rating: 5, comment: 'Best JEE physics practice problems available in India.', date: '2026-11-25' }
];

// API Endpoints

// Get Categories
app.get('/api/categories', (req: Request, res: Response) => {
  res.json(categories);
});

// Get Products with filtering & search
app.get('/api/products', (req: Request, res: Response) => {
  const { category, search, minPrice, maxPrice, sort, featured } = req.query;
  let result = [...products];

  if (category && category !== 'All') {
    result = result.filter(p => p.category === category || p.categoryType === category);
  }

  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
  }

  if (minPrice) {
    result = result.filter(p => p.sellingPrice >= Number(minPrice));
  }

  if (maxPrice) {
    result = result.filter(p => p.sellingPrice <= Number(maxPrice));
  }

  if (featured === 'true') {
    result = result.filter(p => p.isFeatured);
  }

  if (sort === 'price-low') {
    result.sort((a, b) => a.sellingPrice - b.sellingPrice);
  } else if (sort === 'price-high') {
    result.sort((a, b) => b.sellingPrice - a.sellingPrice);
  } else if (sort === 'rating') {
    result.sort((a, b) => b.ratings - a.ratings);
  } else if (sort === 'newest') {
    result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
  }

  res.json(result);
});

// Get Single Product
app.get('/api/products/:id', (req: Request, res: Response) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const productReviews = reviews.filter(r => r.productId === product.id);
  res.json({ ...product, relatedProducts: related, reviews: productReviews });
});

// Cart Endpoints
app.get('/api/cart', (req: Request, res: Response) => {
  const cartWithDetails = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...item, product };
  }).filter(i => i.product != null);
  res.json(cartWithDetails);
});

app.post('/api/cart', (req: Request, res: Response) => {
  const { productId, quantity = 1 } = req.body;
  const existing = cart.find(i => i.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  res.json({ success: true, cart });
});

app.put('/api/cart', (req: Request, res: Response) => {
  const { productId, quantity } = req.body;
  const existing = cart.find(i => i.productId === productId);
  if (existing) {
    if (quantity <= 0) {
      cart = cart.filter(i => i.productId !== productId);
    } else {
      existing.quantity = quantity;
    }
  }
  res.json({ success: true, cart });
});

app.delete('/api/cart/:productId', (req: Request, res: Response) => {
  cart = cart.filter(i => i.productId !== req.params.productId);
  res.json({ success: true, cart });
});

// Wishlist Endpoints
app.get('/api/wishlist', (req: Request, res: Response) => {
  const wishProducts = products.filter(p => wishlist.includes(p.id));
  res.json(wishProducts);
});

app.post('/api/wishlist', (req: Request, res: Response) => {
  const { productId } = req.body;
  if (!wishlist.includes(productId)) {
    wishlist.push(productId);
  } else {
    wishlist = wishlist.filter(id => id !== productId);
  }
  res.json({ success: true, wishlist });
});

// Coupon Validation
app.post('/api/coupons/validate', (req: Request, res: Response) => {
  const { code, subtotal } = req.body;
  const coupon = coupons.find(c => c.code.toUpperCase() === (code || '').toUpperCase());
  if (!coupon) {
    return res.status(400).json({ error: 'Invalid coupon code' });
  }
  if (subtotal < coupon.minOrder) {
    return res.status(400).json({ error: `Minimum order of ₹${coupon.minOrder} required for this coupon` });
  }

  let discountAmount = 0;
  if (coupon.discountPercent) {
    discountAmount = (subtotal * coupon.discountPercent) / 100;
  } else if (coupon.flatDiscount) {
    discountAmount = coupon.flatDiscount;
  }

  res.json({ success: true, coupon: coupon.code, discountAmount });
});

// Orders & Checkout
app.post('/api/orders', (req: Request, res: Response) => {
  const { customerName, phone, email, address, city, state, pincode, landmark, items, subtotal, shippingFee, discount, total, paymentMethod } = req.body;
  
  if (!customerName || !phone || !address || !city || !pincode) {
    return res.status(400).json({ error: 'Please provide all required delivery details' });
  }

  const newOrder = {
    id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
    customerName,
    phone,
    email: email || '',
    address,
    city,
    state,
    pincode,
    landmark: landmark || '',
    items,
    subtotal,
    shippingFee: shippingFee || 0,
    discount: discount || 0,
    total,
    paymentMethod: paymentMethod || 'COD',
    paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Completed',
    status: 'Order Placed',
    createdAt: new Date().toISOString(),
    trackingHistory: [
      { status: 'Order Placed', time: new Date().toISOString() }
    ]
  };

  orders.unshift(newOrder);
  cart = []; // clear cart after successful order

  res.json({ success: true, order: newOrder });
});

app.get('/api/orders', (req: Request, res: Response) => {
  res.json(orders);
});

app.get('/api/orders/:id', (req: Request, res: Response) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

// Update Order Status (Admin)
app.put('/api/admin/orders/:id/status', (req: Request, res: Response) => {
  const { status } = req.body;
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  order.status = status;
  order.trackingHistory.push({ status, time: new Date().toISOString() });
  if (status === 'Delivered') {
    order.paymentStatus = 'Completed';
  } else if (status === 'Cancelled' || status === 'Refunded') {
    order.paymentStatus = 'Refunded';
  }
  res.json({ success: true, order });
});

// Razorpay Simulation
app.post('/api/razorpay/create-order', (req: Request, res: Response) => {
  const { amount } = req.body;
  const razorpayOrderId = `order_${Math.random().toString(36).substring(2, 12)}`;
  res.json({
    id: razorpayOrderId,
    amount: Math.round(amount * 100),
    currency: 'INR',
    receipt: `rcpt_${Date.now()}`
  });
});

app.post('/api/razorpay/verify', (req: Request, res: Response) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  // Verification success in simulation mode
  res.json({ success: true, paymentId: razorpay_payment_id || `pay_${Date.now()}` });
});

// Admin Stats
app.get('/api/admin/stats', (req: Request, res: Response) => {
  const totalSales = orders.reduce((sum, o) => sum + (o.paymentStatus === 'Completed' || o.paymentMethod === 'COD' ? o.total : 0), 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => ['Order Placed', 'Payment Pending', 'Confirmed', 'Processing'].includes(o.status)).length;
  const completedOrders = orders.filter(o => o.status === 'Delivered').length;
  const lowStockProducts = products.filter(p => p.stock < 30).length;

  res.json({
    totalSales,
    totalOrders,
    pendingOrders,
    completedOrders,
    totalCustomers: 1240,
    lowStockProducts,
    totalProducts: products.length
  });
});

// Admin Product CRUD
app.post('/api/admin/products', (req: Request, res: Response) => {
  const newProd = {
    id: `prod-${Date.now()}`,
    ...req.body,
    ratings: 5.0,
    reviewCount: 0
  };
  products.unshift(newProd);
  res.json({ success: true, product: newProd });
});

app.put('/api/admin/products/:id', (req: Request, res: Response) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found' });
  products[index] = { ...products[index], ...req.body };
  res.json({ success: true, product: products[index] });
});

app.delete('/api/admin/products/:id', (req: Request, res: Response) => {
  products = products.filter(p => p.id !== req.params.id);
  res.json({ success: true });
});

// Add Review
app.post('/api/reviews', (req: Request, res: Response) => {
  const { productId, author, rating, comment } = req.body;
  const newRev = {
    id: `rev-${Date.now()}`,
    productId,
    author: author || 'Verified Student',
    rating: Number(rating) || 5,
    comment,
    date: new Date().toISOString().split('T')[0]
  };
  reviews.push(newRev);
  res.json({ success: true, review: newRev });
});

// Fallback for SPA
app.get('*', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`VESTORA E-commerce server running on port ${PORT}`);
});
