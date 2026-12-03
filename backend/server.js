const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const User = require('./models/User');
const Product = require('./models/Product');
const { startProductExpiryJob } = require('./jobs/productExpiry');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const customerRoutes = require('./routes/customerRoutes');
const chatRoutes = require('./routes/chatRoutes');

const app = express();

// Middleware
const clientOrigin = process.env.CLIENT_ORIGIN;
app.use(cors({
  origin: !clientOrigin || clientOrigin === '*' ? true : clientOrigin.split(',').map((o) => o.trim()),
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve frontend static folders
app.use('/admin', express.static(path.join(__dirname, '../admin')));
app.use('/customer', express.static(path.join(__dirname, '../customer')));

// Root redirect to customer site
app.get('/', (req, res) => {
  res.redirect('/customer/index.html');
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  const dbState = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  res.json({
    status: 'ok',
    uptime: Math.floor(process.uptime()),
    database: dbState,
    timestamp: new Date().toISOString()
  });
});

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/chat', chatRoutes);

// 404 handler for undefined API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ message: 'API endpoint not found' });
});

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error('[Error Handler]', err);
  const status = err.status || (err.name === 'ValidationError' ? 400 : 500);
  res.status(status).json({
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Seed admin account if none exists
async function seedAdmin() {
  const email = (process.env.ADMIN_EMAIL || 'studio@littleloom.com').toLowerCase();
  const existingAdmin = await User.findOne({ email });
  if (!existingAdmin) {
    await User.create({
      name: 'Little Loom Admin',
      email,
      password: process.env.ADMIN_PASSWORD || 'password',
      role: 'admin',
      phone: '+1 555-0100',
      address: 'Little Loom Studio'
    });
    console.log(`[Seed] Admin user seeded: ${email}`);
  }
}

// 22 comprehensive products for Boys & Girls (Meesho / Amazon / Flipkart style)
const initialProducts = [
  // 11 BOYS PRODUCTS
  {
    name: 'Sunny Cotton Dungaree & Tee',
    slug: 'sunny-cotton-dungaree-tee',
    category: 'Boys',
    type: 'Everyday',
    price: 36,
    originalPrice: 60,
    rating: 4.8,
    reviewsCount: 420,
    badge: 'Meesho Assured',
    stock: 24,


    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=900&q=85',
    description: 'Roomy, durable, and easy to layer. Cut from 100% breathable organic cotton twill with adjustable straps and soft inner lining.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    active: true
  },
  {
    name: 'Harbor Relaxed Linen Shirt',
    slug: 'harbor-relaxed-linen-shirt',
    category: 'Boys',
    type: 'Everyday',
    price: 32,
    originalPrice: 55,
    rating: 4.6,
    reviewsCount: 310,
    badge: 'Trending Deal',
    stock: 30,


    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=900&q=85',
    description: 'A relaxed button-up crafted with gentle slub-textured linen blend. Pre-washed for cloud-like softness that leaves room for adventure.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y'],
    active: true
  },
  {
    name: 'Ridge Utility Cargo Set',
    slug: 'ridge-utility-cargo-set',
    category: 'Boys',
    type: 'Sets',
    price: 48,
    originalPrice: 80,
    rating: 4.9,
    reviewsCount: 560,
    badge: 'Amazon Choice',
    stock: 18,


    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=85',
    description: 'A practical, pocket-forward 2-piece set designed for playground days and muddy-knee missions with elasticated flex waistband.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    active: true
  },
  {
    name: 'Royal Heritage Kurta Pajama',
    slug: 'royal-heritage-kurta-pajama',
    category: 'Boys',
    type: 'Occasion',
    price: 45,
    originalPrice: 90,
    rating: 4.9,
    reviewsCount: 780,
    badge: 'Festive Special',
    stock: 22,


    image: 'https://images.unsplash.com/photo-1582233479366-6d38bc390a08?auto=format&fit=crop&w=900&q=85',
    description: 'Traditional jacquard woven cotton silk blend kurta paired with comfortable churidar pajama. Ideal for weddings and celebrations.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-12Y'],
    active: true
  },
  {
    name: 'Urban Explorer Denim Jacket',
    slug: 'urban-explorer-denim-jacket',
    category: 'Boys',
    type: 'Layers',
    price: 54,
    originalPrice: 95,
    rating: 4.7,
    reviewsCount: 290,
    badge: 'Flipkart Assured',
    stock: 15,


    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85',
    description: 'Classic stone-washed denim outerwear with snap metal buttons, warm flannel collar, and deep pockets for treasures.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y'],
    active: true
  },
  {
    name: 'Campfire Fleece Hoodie & Joggers',
    slug: 'campfire-fleece-hoodie-joggers',
    category: 'Boys',
    type: 'Sets',
    price: 42,
    originalPrice: 70,
    rating: 4.8,
    reviewsCount: 410,
    badge: 'Best Seller',
    stock: 35,


    image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=85',
    description: 'Super-soft brushed fleece pullover hoodie with matching jogger bottoms. Keeps little guys toasty during chilly outdoor walks.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    active: true
  },
  {
    name: 'Nautical Striped Polo Set',
    slug: 'nautical-striped-polo-set',
    category: 'Boys',
    type: 'Sets',
    price: 34,
    originalPrice: 58,
    rating: 4.5,
    reviewsCount: 195,
    badge: 'Hot Deal',
    stock: 25,


    image: 'https://images.unsplash.com/photo-1471286174890-9c112ffca56a?auto=format&fit=crop&w=900&q=85',
    description: 'Premium pique cotton collar polo shirt matched with twill shorts. Clean preppy aesthetic with maximum comfort.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    active: true
  },
  {
    name: 'Dino Adventure Cotton Pajamas',
    slug: 'dino-adventure-cotton-pajamas',
    category: 'Boys',
    type: 'Everyday',
    price: 26,
    originalPrice: 45,
    rating: 4.9,
    reviewsCount: 630,
    badge: 'Meesho Top Pick',
    stock: 40,


    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=85',
    description: 'Playful dinosaur print sleepwear set woven with hypoallergenic combed organic cotton. Ribbed cuffs prevent riding up during sleep.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    active: true
  },
  {
    name: 'Classic Gentleman Blazer Suit',
    slug: 'classic-gentleman-blazer-suit',
    category: 'Boys',
    type: 'Occasion',
    price: 62,
    originalPrice: 110,
    rating: 4.9,
    reviewsCount: 220,
    badge: 'Exclusive',
    stock: 12,


    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85',
    description: 'Three-piece formal suit featuring a tailored single-breasted blazer, coordinating vest, and pleated trousers.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
    active: true
  },
  {
    name: 'Safari Stretch Cargo Chinos',
    slug: 'safari-stretch-cargo-chinos',
    category: 'Boys',
    type: 'Everyday',
    price: 30,
    originalPrice: 50,
    rating: 4.7,
    reviewsCount: 380,
    badge: 'Super Value',
    stock: 28,


    image: 'https://images.unsplash.com/photo-1503944547408-b6559a445e09?auto=format&fit=crop&w=900&q=85',
    description: 'Durable stretch cotton twill pants with reinforced knee stitching and dual cargo pockets. Easy adjustable pull-on waist.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y'],
    active: true
  },
  {
    name: 'Woodland Plaid Flannel Shirt',
    slug: 'woodland-plaid-flannel-shirt',
    category: 'Boys',
    type: 'Everyday',
    price: 28,
    originalPrice: 48,
    rating: 4.6,
    reviewsCount: 175,
    badge: 'Winter Ready',
    stock: 20,


    image: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&w=900&q=85',
    description: 'Cozy brushed cotton check shirt. Great for layering unbuttoned over graphic tees or paired with khakis for family dinners.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    active: true
  },

  // 11 GIRLS PRODUCTS
  {
    name: 'Meadow Breeze Cotton Frock',
    slug: 'meadow-breeze-cotton-frock',
    category: 'Girls',
    type: 'Everyday',
    price: 38,
    originalPrice: 65,
    rating: 4.9,
    reviewsCount: 890,
    badge: 'Meesho Assured',
    stock: 30,


    image: 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=900&q=85',
    description: 'A soft, airy cotton frock made for sunny afternoons and backyard adventures. Features delicate flutter sleeves and wooden button back.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    active: true
  },
  {
    name: 'Wildflower Tiered Twirl Dress',
    slug: 'wildflower-tiered-twirl-dress',
    category: 'Girls',
    type: 'Occasion',
    price: 52,
    originalPrice: 95,
    rating: 4.8,
    reviewsCount: 640,
    badge: 'Amazon Choice',
    stock: 18,


    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=85',
    description: 'A celebration in dress form! Three gathered tiers that swirl effortlessly, hand-painted floral meadow motifs on spun cambric cotton.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    active: true
  },
  {
    name: 'Cloud Oat Knit Cardigan',
    slug: 'cloud-oat-knit-cardigan',
    category: 'Girls',
    type: 'Layers',
    price: 44,
    originalPrice: 75,
    rating: 4.7,
    reviewsCount: 320,
    badge: 'Flipkart Top Pick',
    stock: 22,


    image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=900&q=85',
    description: 'Buttery lightweight knitwear for cool evenings. Elegant scalloped border trim and natural coconut shell buttons.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    active: true
  },
  {
    name: 'Golden Marigold Festive Lehenga',
    slug: 'golden-marigold-festive-lehenga',
    category: 'Girls',
    type: 'Occasion',
    price: 58,
    originalPrice: 110,
    rating: 5.0,
    reviewsCount: 950,
    badge: 'Festive Bestseller',
    stock: 14,


    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
    description: 'Exquisite banarasi brocade flared skirt with soft cotton lining, hand-embroidered crop choli blouse, and sheer organza dupatta.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-12Y'],
    active: true
  },
  {
    name: 'Pastel Buttercup Dungaree Set',
    slug: 'pastel-buttercup-dungaree-set',
    category: 'Girls',
    type: 'Sets',
    price: 40,
    originalPrice: 68,
    rating: 4.8,
    reviewsCount: 410,
    badge: 'Hot Deal',
    stock: 25,


    image: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=900&q=85',
    description: 'Cheerful lemon-yellow linen dungaree pinafore with a matching ruffled Peter Pan collar blouse. Roomy front pouch pocket.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    active: true
  },
  {
    name: 'Rosewood Velvet Party Gown',
    slug: 'rosewood-velvet-party-gown',
    category: 'Girls',
    type: 'Occasion',
    price: 65,
    originalPrice: 120,
    rating: 4.9,
    reviewsCount: 280,
    badge: 'Luxury Edit',
    stock: 10,


    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=85',
    description: 'Rich wine-red plush velvet gown with delicate pearl bead collar accent and bow sash waist tie. Satin lining for itch-free elegance.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y'],
    active: true
  },
  {
    name: 'Lilac Floral Cotton Jumpsuit',
    slug: 'lilac-floral-cotton-jumpsuit',
    category: 'Girls',
    type: 'Everyday',
    price: 35,
    originalPrice: 60,
    rating: 4.7,
    reviewsCount: 350,
    badge: 'Meesho Trending',
    stock: 28,


    image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=85',
    description: 'Chic one-piece playsuit with smocked elastic neckline and wide-leg crop cuffs. Easy on-and-off design for active playtime.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    active: true
  },
  {
    name: 'Starlight Silk Pajama Lounge Set',
    slug: 'starlight-silk-pajama-lounge-set',
    category: 'Girls',
    type: 'Everyday',
    price: 29,
    originalPrice: 50,
    rating: 4.8,
    reviewsCount: 510,
    badge: 'Top Rated',
    stock: 32,


    image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=900&q=85',
    description: 'Silky smooth modal-cotton sleep set with piping borders. Breathable fabric keeps skin cool and comfortable all through the night.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    active: true
  },
  {
    name: 'Cozy Teddy Bear Hooded Jacket',
    slug: 'cozy-teddy-bear-hooded-jacket',
    category: 'Girls',
    type: 'Layers',
    price: 49,
    originalPrice: 85,
    rating: 4.9,
    reviewsCount: 710,
    badge: 'Winter Bestseller',
    stock: 16,


    image: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=900&q=85',
    description: 'Plush sherpa fleece coat with cute 3D bear ears on hood. Lined with ultra-soft jersey cotton for maximum winter warmth.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    active: true
  },
  {
    name: 'Cherry Blossom Smocked Top & Skirt',
    slug: 'cherry-blossom-smocked-top-skirt',
    category: 'Girls',
    type: 'Sets',
    price: 42,
    originalPrice: 72,
    rating: 4.8,
    reviewsCount: 460,
    badge: 'Flipkart Choice',
    stock: 20,


    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=85',
    description: 'Coordinated two-piece set featuring an elasticated crop smock blouse and an ankle-length gathered skirt in soft blush tones.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y'],
    active: true
  },
  {
    name: 'Boho Peasant Embroidered Tunic',
    slug: 'boho-peasant-embroidered-tunic',
    category: 'Girls',
    type: 'Everyday',
    price: 34,
    originalPrice: 58,
    rating: 4.6,
    reviewsCount: 290,
    badge: 'Handcrafted',
    stock: 26,


    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85',
    description: 'Hand-loomed cotton tunic blouse with artisan threadwork across yolk and tassels on tie neck. Effortlessly pairs with leggings or denim.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    active: true
  }
];

// Seed initial catalog if count is less than 22
async function seedInitialProducts() {
  const count = await Product.countDocuments();
  if (count < initialProducts.length) {
    await Product.deleteMany({});
    await Product.insertMany(initialProducts);
    console.log(`[Seed] Seeded ${initialProducts.length} high-quality products for Boys and Girls.`);
  }
}

// Start server
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/little_loom';

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log(`[Database] Connected to MongoDB at ${MONGODB_URI}`);

    await seedAdmin();
    await seedInitialProducts();
    startProductExpiryJob();
    console.log('[Jobs] Product expiry cron job scheduled.');

    app.listen(PORT, '0.0.0.0', () => {
      // Detect local network IP
      const os = require('os');
      const nets = os.networkInterfaces();
      let localIP = 'YOUR_IP';
      for (const iface of Object.values(nets)) {
        for (const net of iface) {
          if (net.family === 'IPv4' && !net.internal) { localIP = net.address; break; }
        }
        if (localIP !== 'YOUR_IP') break;
      }

      console.log('\n===============================================');
      console.log(`  ✅ Server is LIVE — accessible on ALL devices`);
      console.log('===============================================');
      console.log(`  💻 On this laptop  : http://localhost:${PORT}`);
      console.log(`  📱 On mobile/tablet: http://${localIP}:${PORT}`);
      console.log(`  🛒 Customer Store  : http://${localIP}:${PORT}/customer/index.html`);
      console.log(`  ⚙️  Admin Portal   : http://${localIP}:${PORT}/admin/login.html`);
      console.log('===============================================\n');
    });
  } catch (error) {
    console.error('[Server] Startup error:', error);
    process.exit(1);
  }
}

startServer();

module.exports = app;
