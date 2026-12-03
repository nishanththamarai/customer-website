// Little Loom Customer Storefront - E-Commerce Engine (Meesho / Amazon / Flipkart Style)
const API_BASE = window.location.origin.includes('5000') ? window.location.origin : 'http://localhost:5000';

// 22 comprehensive initial products (11 Boys, 11 Girls)
const defaultProducts = [
  // 11 BOYS PRODUCTS
  {
    id: 'sunny-cotton-dungaree-tee',
    slug: 'sunny-cotton-dungaree-tee',
    name: 'Sunny Cotton Dungaree & Tee',
    category: 'Boys',
    type: 'Everyday',
    price: 36,
    originalPrice: 60,
    rating: 4.8,
    reviewsCount: 420,
    badge: 'Meesho Assured',
    stock: 24,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=900&q=85',
    description: 'Roomy, durable, and easy to layer. Cut from 100% breathable organic cotton twill with adjustable straps and soft inner lining.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y']
  },
  {
    id: 'harbor-relaxed-linen-shirt',
    slug: 'harbor-relaxed-linen-shirt',
    name: 'Harbor Relaxed Linen Shirt',
    category: 'Boys',
    type: 'Everyday',
    price: 32,
    originalPrice: 55,
    rating: 4.6,
    reviewsCount: 310,
    badge: 'Trending Deal',
    stock: 30,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=900&q=85',
    description: 'A relaxed button-up crafted with gentle slub-textured linen blend. Pre-washed for cloud-like softness that leaves room for adventure.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y']
  },
  {
    id: 'ridge-utility-cargo-set',
    slug: 'ridge-utility-cargo-set',
    name: 'Ridge Utility Cargo Set',
    category: 'Boys',
    type: 'Sets',
    price: 48,
    originalPrice: 80,
    rating: 4.9,
    reviewsCount: 560,
    badge: 'Amazon Choice',
    stock: 18,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=85',
    description: 'A practical, pocket-forward 2-piece set designed for playground days and muddy-knee missions with elasticated flex waistband.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
  },
  {
    id: 'royal-heritage-kurta-pajama',
    slug: 'royal-heritage-kurta-pajama',
    name: 'Royal Heritage Kurta Pajama',
    category: 'Boys',
    type: 'Occasion',
    price: 45,
    originalPrice: 90,
    rating: 4.9,
    reviewsCount: 780,
    badge: 'Festive Special',
    stock: 22,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1582233479366-6d38bc390a08?auto=format&fit=crop&w=900&q=85',
    description: 'Traditional jacquard woven cotton silk blend kurta paired with comfortable churidar pajama. Ideal for weddings and celebrations.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-12Y']
  },
  {
    id: 'urban-explorer-denim-jacket',
    slug: 'urban-explorer-denim-jacket',
    name: 'Urban Explorer Denim Jacket',
    category: 'Boys',
    type: 'Layers',
    price: 54,
    originalPrice: 95,
    rating: 4.7,
    reviewsCount: 290,
    badge: 'Flipkart Assured',
    stock: 15,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85',
    description: 'Classic stone-washed denim outerwear with snap metal buttons, warm flannel collar, and deep pockets for treasures.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y']
  },
  {
    id: 'campfire-fleece-hoodie-joggers',
    slug: 'campfire-fleece-hoodie-joggers',
    name: 'Campfire Fleece Hoodie & Joggers',
    category: 'Boys',
    type: 'Sets',
    price: 42,
    originalPrice: 70,
    rating: 4.8,
    reviewsCount: 410,
    badge: 'Best Seller',
    stock: 35,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=85',
    description: 'Super-soft brushed fleece pullover hoodie with matching jogger bottoms. Keeps little guys toasty during chilly outdoor walks.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
  },
  {
    id: 'nautical-striped-polo-set',
    slug: 'nautical-striped-polo-set',
    name: 'Nautical Striped Polo Set',
    category: 'Boys',
    type: 'Sets',
    price: 34,
    originalPrice: 58,
    rating: 4.5,
    reviewsCount: 195,
    badge: 'Hot Deal',
    stock: 25,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1471286174890-9c112ffca56a?auto=format&fit=crop&w=900&q=85',
    description: 'Premium pique cotton collar polo shirt matched with twill shorts. Clean preppy aesthetic with maximum comfort.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y']
  },
  {
    id: 'dino-adventure-cotton-pajamas',
    slug: 'dino-adventure-cotton-pajamas',
    name: 'Dino Adventure Cotton Pajamas',
    category: 'Boys',
    type: 'Everyday',
    price: 26,
    originalPrice: 45,
    rating: 4.9,
    reviewsCount: 630,
    badge: 'Meesho Top Pick',
    stock: 40,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=85',
    description: 'Playful dinosaur print sleepwear set woven with hypoallergenic combed organic cotton. Ribbed cuffs prevent riding up during sleep.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y']
  },
  {
    id: 'classic-gentleman-blazer-suit',
    slug: 'classic-gentleman-blazer-suit',
    name: 'Classic Gentleman Blazer Suit',
    category: 'Boys',
    type: 'Occasion',
    price: 62,
    originalPrice: 110,
    rating: 4.9,
    reviewsCount: 220,
    badge: 'Exclusive',
    stock: 12,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85',
    description: 'Three-piece formal suit featuring a tailored single-breasted blazer, coordinating vest, and pleated trousers.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y']
  },
  {
    id: 'safari-stretch-cargo-chinos',
    slug: 'safari-stretch-cargo-chinos',
    name: 'Safari Stretch Cargo Chinos',
    category: 'Boys',
    type: 'Everyday',
    price: 30,
    originalPrice: 50,
    rating: 4.7,
    reviewsCount: 380,
    badge: 'Super Value',
    stock: 28,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1503944547408-b6559a445e09?auto=format&fit=crop&w=900&q=85',
    description: 'Durable stretch cotton twill pants with reinforced knee stitching and dual cargo pockets. Easy adjustable pull-on waist.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y']
  },
  {
    id: 'woodland-plaid-flannel-shirt',
    slug: 'woodland-plaid-flannel-shirt',
    name: 'Woodland Plaid Flannel Shirt',
    category: 'Boys',
    type: 'Everyday',
    price: 28,
    originalPrice: 48,
    rating: 4.6,
    reviewsCount: 175,
    badge: 'Winter Ready',
    stock: 20,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&w=900&q=85',
    description: 'Cozy brushed cotton check shirt. Great for layering unbuttoned over graphic tees or paired with khakis for family dinners.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
  },

  // 11 GIRLS PRODUCTS
  {
    id: 'meadow-breeze-cotton-frock',
    slug: 'meadow-breeze-cotton-frock',
    name: 'Meadow Breeze Cotton Frock',
    category: 'Girls',
    type: 'Everyday',
    price: 38,
    originalPrice: 65,
    rating: 4.9,
    reviewsCount: 890,
    badge: 'Meesho Assured',
    stock: 30,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=900&q=85',
    description: 'A soft, airy cotton frock made for sunny afternoons and backyard adventures. Features delicate flutter sleeves and wooden button back.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y']
  },
  {
    id: 'wildflower-tiered-twirl-dress',
    slug: 'wildflower-tiered-twirl-dress',
    name: 'Wildflower Tiered Twirl Dress',
    category: 'Girls',
    type: 'Occasion',
    price: 52,
    originalPrice: 95,
    rating: 4.8,
    reviewsCount: 640,
    badge: 'Amazon Choice',
    stock: 18,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=85',
    description: 'A celebration in dress form! Three gathered tiers that swirl effortlessly, hand-painted floral meadow motifs on spun cambric cotton.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
  },
  {
    id: 'cloud-oat-knit-cardigan',
    slug: 'cloud-oat-knit-cardigan',
    name: 'Cloud Oat Knit Cardigan',
    category: 'Girls',
    type: 'Layers',
    price: 44,
    originalPrice: 75,
    rating: 4.7,
    reviewsCount: 320,
    badge: 'Flipkart Top Pick',
    stock: 22,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=900&q=85',
    description: 'Buttery lightweight knitwear for cool evenings. Elegant scalloped border trim and natural coconut shell buttons.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
  },
  {
    id: 'golden-marigold-festive-lehenga',
    slug: 'golden-marigold-festive-lehenga',
    name: 'Golden Marigold Festive Lehenga',
    category: 'Girls',
    type: 'Occasion',
    price: 58,
    originalPrice: 110,
    rating: 5.0,
    reviewsCount: 950,
    badge: 'Festive Bestseller',
    stock: 14,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
    description: 'Exquisite banarasi brocade flared skirt with soft cotton lining, hand-embroidered crop choli blouse, and sheer organza dupatta.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-12Y']
  },
  {
    id: 'pastel-buttercup-dungaree-set',
    slug: 'pastel-buttercup-dungaree-set',
    name: 'Pastel Buttercup Dungaree Set',
    category: 'Girls',
    type: 'Sets',
    price: 40,
    originalPrice: 68,
    rating: 4.8,
    reviewsCount: 410,
    badge: 'Hot Deal',
    stock: 25,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=900&q=85',
    description: 'Cheerful lemon-yellow linen dungaree pinafore with a matching ruffled Peter Pan collar blouse. Roomy front pouch pocket.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y']
  },
  {
    id: 'rosewood-velvet-party-gown',
    slug: 'rosewood-velvet-party-gown',
    name: 'Rosewood Velvet Party Gown',
    category: 'Girls',
    type: 'Occasion',
    price: 65,
    originalPrice: 120,
    rating: 4.9,
    reviewsCount: 280,
    badge: 'Luxury Edit',
    stock: 10,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=85',
    description: 'Rich wine-red plush velvet gown with delicate pearl bead collar accent and bow sash waist tie. Satin lining for itch-free elegance.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y']
  },
  {
    id: 'lilac-floral-cotton-jumpsuit',
    slug: 'lilac-floral-cotton-jumpsuit',
    name: 'Lilac Floral Cotton Jumpsuit',
    category: 'Girls',
    type: 'Everyday',
    price: 35,
    originalPrice: 60,
    rating: 4.7,
    reviewsCount: 350,
    badge: 'Meesho Trending',
    stock: 28,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=85',
    description: 'Chic one-piece playsuit with smocked elastic neckline and wide-leg crop cuffs. Easy on-and-off design for active playtime.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
  },
  {
    id: 'starlight-silk-pajama-lounge-set',
    slug: 'starlight-silk-pajama-lounge-set',
    name: 'Starlight Silk Pajama Lounge Set',
    category: 'Girls',
    type: 'Everyday',
    price: 29,
    originalPrice: 50,
    rating: 4.8,
    reviewsCount: 510,
    badge: 'Top Rated',
    stock: 32,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=900&q=85',
    description: 'Silky smooth modal-cotton sleep set with piping borders. Breathable fabric keeps skin cool and comfortable all through the night.',
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y']
  },
  {
    id: 'cozy-teddy-bear-hooded-jacket',
    slug: 'cozy-teddy-bear-hooded-jacket',
    name: 'Cozy Teddy Bear Hooded Jacket',
    category: 'Girls',
    type: 'Layers',
    price: 49,
    originalPrice: 85,
    rating: 4.9,
    reviewsCount: 710,
    badge: 'Winter Bestseller',
    stock: 16,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=900&q=85',
    description: 'Plush sherpa fleece coat with cute 3D bear ears on hood. Lined with ultra-soft jersey cotton for maximum winter warmth.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
  },
  {
    id: 'cherry-blossom-smocked-top-skirt',
    slug: 'cherry-blossom-smocked-top-skirt',
    name: 'Cherry Blossom Smocked Top & Skirt',
    category: 'Girls',
    type: 'Sets',
    price: 42,
    originalPrice: 72,
    rating: 4.8,
    reviewsCount: 460,
    badge: 'Flipkart Choice',
    stock: 20,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=85',
    description: 'Coordinated two-piece set featuring an elasticated crop smock blouse and an ankle-length gathered skirt in soft blush tones.',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y']
  },
  {
    id: 'boho-peasant-embroidered-tunic',
    slug: 'boho-peasant-embroidered-tunic',
    name: 'Boho Peasant Embroidered Tunic',
    category: 'Girls',
    type: 'Everyday',
    price: 34,
    originalPrice: 58,
    rating: 4.6,
    reviewsCount: 290,
    badge: 'Handcrafted',
    stock: 26,
    freeDelivery: true,
    codAvailable: true,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85',
    description: 'Hand-loomed cotton tunic blouse with artisan threadwork across yolk and tassels on tie neck. Effortlessly pairs with leggings or denim.',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y']
  }
];

// App State
let allProducts = [...defaultProducts];
let activeCategory = 'All';
let activeFilter = 'All';
let activeSort = 'featured';
let searchQuery = '';
let selectedProductForModal = null;

// Cart & Wishlist LocalStorage
let cart = JSON.parse(localStorage.getItem('littleloom_cart') || '[]');
let wishlist = new Set(JSON.parse(localStorage.getItem('littleloom_wishlist') || '[]'));
let orders = JSON.parse(localStorage.getItem('littleloom_orders') || '[]');

function saveCart() {
  localStorage.setItem('littleloom_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawer();
}

function saveWishlist() {
  localStorage.setItem('littleloom_wishlist', JSON.stringify([...wishlist]));
  updateWishlistBadge();
}

function saveOrders() {
  localStorage.setItem('littleloom_orders', JSON.stringify(orders));
  updateOrdersBadge();
}

// ---------------- TOAST NOTIFICATION ----------------
function showToast(msg, icon = '✓') {
  let toast = document.querySelector('.toast-msg');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span style="background:var(--coral);width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px;">${icon}</span> <span>${msg}</span>`;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

// ---------------- FETCH LIVE PRODUCTS ----------------
async function fetchProductsFromAPI() {
  try {
    const res = await fetch(`${API_BASE}/api/products`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        allProducts = data.map(p => ({
          ...p,
          id: p.slug || p._id,
          originalPrice: p.originalPrice || Math.round(p.price * 1.6),
          rating: p.rating || 4.8,
          reviewsCount: p.reviewsCount || 120,
          badge: p.badge || (p.category === 'Boys' ? 'Meesho Assured' : 'Amazon Choice'),
          sizes: p.sizes && p.sizes.length ? p.sizes : ['2-3Y', '3-4Y', '5-6Y', '7-8Y']
        }));
      }
    }
  } catch (err) {
    console.warn('API fetchProducts error, using rich local fallback:', err);
  }
  renderCatalog();
}

// ---------------- BADGES & COUNTERS ----------------
function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = count;
  });
}

function updateWishlistBadge() {
  document.querySelectorAll('[data-wishlist-count]').forEach(el => {
    el.textContent = wishlist.size;
  });
}

function updateOrdersBadge() {
  document.querySelectorAll('[data-orders-count]').forEach(el => {
    el.textContent = orders.length;
  });
}

// ---------------- PRODUCT CARD RENDERING (Meesho/Amazon Style) ----------------
function createProductCardHTML(p) {
  const mrp = p.originalPrice || Math.round(p.price * 1.6);
  const discountPercent = Math.round(((mrp - p.price) / mrp) * 100);
  const isWishlisted = wishlist.has(p.slug || p.id);

  return `
    <div class="product-card" data-slug="${p.slug || p.id}">
      <div class="card-image-wrap" onclick="openProductModal('${p.slug || p.id}')">
        <span class="discount-badge">${discountPercent}% OFF</span>
        <button class="wishlist-toggle ${isWishlisted ? 'active' : ''}" 
                onclick="event.stopPropagation(); toggleWishlist('${p.slug || p.id}')" 
                title="${isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}">
          ${isWishlisted ? '❤️' : '🤍'}
        </button>
        <span class="trust-badge-pill">🛡️ ${p.badge || 'Assured Quality'}</span>
        <img class="card-img" src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="card-content">
        <div class="card-rating-row">
          <span class="rating-chip">★ ${p.rating || 4.8}</span>
          <span class="reviews-text">(${p.reviewsCount || 340} reviews)</span>
        </div>
        <h3 class="card-title" onclick="openProductModal('${p.slug || p.id}')">${p.name}</h3>
        <p class="card-category">${p.category} · ${p.type || 'Everyday'}</p>
        <div class="price-row">
          <span class="deal-price">₹${p.price}</span>
          <span class="mrp-price">₹${mrp}</span>
          <span class="discount-text">${discountPercent}% off</span>
        </div>
        <div class="delivery-tag">
          <span style="color:#15803d;font-weight:700;">✓ Secure Checkout</span>
        </div>
        <div class="size-row">
          ${(p.sizes || ['2-3Y', '3-4Y', '5-6Y', '7-8Y']).map((s, idx) => `
            <span class="size-chip ${idx === 0 ? 'selected' : ''}" onclick="selectCardSize(this, event)">${s}</span>
          `).join('')}
        </div>
        <div class="card-actions">
          <button class="btn-cart" onclick="quickAddToCart('${p.slug || p.id}', event)">🛒 Add to Cart</button>
          <button class="btn-buy" onclick="quickBuyNow('${p.slug || p.id}', event)">⚡ Buy Now</button>
        </div>
      </div>
    </div>
  `;
}

function selectCardSize(chip, event) {
  event.stopPropagation();
  const parent = chip.parentElement;
  parent.querySelectorAll('.size-chip').forEach(c => c.classList.remove('selected'));
  chip.classList.add('selected');
}

// ---------------- CATALOG RENDERER ----------------
function renderCatalog() {
  const grid = document.querySelector('[data-products]');
  if (!grid) return;

  const defaultCat = grid.dataset.category || 'All';
  let filtered = allProducts;

  // Category filter
  if (defaultCat !== 'All') {
    filtered = filtered.filter(p => p.category.toLowerCase() === defaultCat.toLowerCase());
  } else if (activeCategory !== 'All') {
    filtered = filtered.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());
  }

  // Type filter
  if (activeFilter !== 'All') {
    filtered = filtered.filter(p => p.type.toLowerCase() === activeFilter.toLowerCase());
  }

  // Live search query
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.type && p.type.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q))
    );
  }

  // Sort
  if (activeSort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (activeSort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (activeSort === 'rating') {
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (activeSort === 'discount') {
    filtered.sort((a, b) => {
      const discA = ((a.originalPrice - a.price) / a.originalPrice) || 0;
      const discB = ((b.originalPrice - b.price) / b.originalPrice) || 0;
      return discB - discA;
    });
  }

  // Counter display
  const countEl = document.querySelector('[data-result-count]');
  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${allProducts.length} items`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; background: white; border-radius: 12px; border: 1px solid var(--line);">
        <div style="font-size: 42px; margin-bottom: 12px;">🔍</div>
        <h3 style="font-size: 18px; margin-bottom: 8px;">No matching outfits found</h3>
        <p style="color: var(--muted); font-size: 14px; margin-bottom: 16px;">Try adjusting your search terms or filter selection.</p>
        <button class="btn-primary" onclick="resetFilters()">View All Collections</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(createProductCardHTML).join('');
}

function resetFilters() {
  activeCategory = 'All';
  activeFilter = 'All';
  searchQuery = '';
  const searchInput = document.querySelector('.search-input');
  if (searchInput) searchInput.value = '';
  document.querySelectorAll('.cat-pill, .filter').forEach(p => p.classList.remove('active'));
  const allPill = document.querySelector('.cat-pill[data-cat="All"], .filter[data-filter="All"]');
  if (allPill) allPill.classList.add('active');
  renderCatalog();
}

// ---------------- WISHLIST TOGGLE ----------------
function toggleWishlist(slug) {
  if (wishlist.has(slug)) {
    wishlist.delete(slug);
    showToast('Removed from wishlist', '♡');
  } else {
    wishlist.add(slug);
    showToast('Saved to wishlist!', '❤️');
  }
  saveWishlist();
  renderCatalog();
}

// ---------------- CART MANAGEMENT ----------------
function quickAddToCart(slug, event) {
  if (event) event.stopPropagation();
  const card = document.querySelector(`.product-card[data-slug="${slug}"]`);
  let selectedSize = '3-4Y';
  if (card) {
    const chip = card.querySelector('.size-chip.selected');
    if (chip) selectedSize = chip.textContent.trim();
  }

  const prod = allProducts.find(p => (p.slug || p.id) === slug);
  if (!prod) return;

  const existingIdx = cart.findIndex(item => (item.slug || item.id) === slug && item.size === selectedSize);
  if (existingIdx >= 0) {
    cart[existingIdx].qty += 1;
  } else {
    cart.push({
      id: prod.slug || prod.id,
      slug: prod.slug || prod.id,
      name: prod.name,
      price: prod.price,
      originalPrice: prod.originalPrice || Math.round(prod.price * 1.6),
      size: selectedSize,
      image: prod.image,
      category: prod.category,
      qty: 1
    });
  }

  saveCart();
  showToast(`Added ${prod.name} (${selectedSize}) to cart!`, '🛒');
  openCartDrawer();
}

function quickBuyNow(slug, event) {
  if (event) event.stopPropagation();
  quickAddToCart(slug, null);
  closeCartDrawer();
  openCheckoutModal();
}

function updateCartQty(index, change) {
  if (cart[index]) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
      showToast('Item removed from cart');
    }
    saveCart();
  }
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
  showToast('Item removed from cart');
}

// ---------------- CART DRAWER ----------------
function openCartDrawer() {
  const overlay = document.getElementById('cart-drawer-overlay');
  if (overlay) overlay.classList.add('open');
  renderCartDrawer();
}

function closeCartDrawer() {
  const overlay = document.getElementById('cart-drawer-overlay');
  if (overlay) overlay.classList.remove('open');
}

function renderCartDrawer() {
  const container = document.getElementById('cart-drawer-items');
  const footer = document.getElementById('cart-drawer-footer');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-msg">
        <div>🛍️</div>
        <h3>Your shopping cart is empty</h3>
        <p>Explore our beautiful collections for boys and girls and find the perfect outfit!</p>
        <button class="btn-primary" onclick="closeCartDrawer()">Start Shopping</button>
      </div>
    `;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';

  let totalMRP = 0;
  let totalDeal = 0;

  container.innerHTML = cart.map((item, idx) => {
    const mrp = item.originalPrice || Math.round(item.price * 1.6);
    totalMRP += mrp * item.qty;
    totalDeal += item.price * item.qty;

    return `
      <div class="cart-item-card">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}">
        <div class="cart-item-details">
          <h4 class="cart-item-title">${item.name}</h4>
          <span class="cart-item-size">Size: <strong>${item.size}</strong> · ${item.category}</span>
          <div class="cart-item-bottom">
            <span class="cart-item-price">₹${item.price} <small style="font-size:11px;color:#94a3b8;text-decoration:line-through;">₹${mrp}</small></span>
            <div style="display:flex;align-items:center;">
              <div class="qty-ctrl">
                <button class="qty-btn" onclick="updateCartQty(${idx}, -1)">−</button>
                <span class="qty-num">${item.qty}</span>
                <button class="qty-btn" onclick="updateCartQty(${idx}, 1)">+</button>
              </div>
              <button class="item-remove" onclick="removeCartItem(${idx})">🗑️</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const discountSavings = totalMRP - totalDeal;

  if (footer) {
    footer.innerHTML = `
      <div class="bill-row">
        <span>Total M.R.P.</span>
        <span>₹${totalMRP.toFixed(2)}</span>
      </div>
      <div class="bill-row discount">
        <span>Discount on MRP</span>
        <span>−₹${discountSavings.toFixed(2)}</span>
      </div>
      <div class="bill-row">
        <span>Delivery Fee</span>
        <span style="color:var(--green);font-weight:700;"><del style="color:#94a3b8;font-size:11px;font-weight:400;">₹5.00</del> FREE</span>
      </div>
      <div class="bill-row total">
        <span>Total Payable</span>
        <span>₹${totalDeal.toFixed(2)}</span>
      </div>
      <button class="btn-checkout" onclick="closeCartDrawer(); openCheckoutModal();">
        Proceed to Checkout →
      </button>
      <div style="text-align:center;margin-top:10px;font-size:11px;color:var(--muted);">
        🔒 Safe & Secure Checkout · 7 Days Easy Returns
      </div>
    `;
  }
}

// ---------------- PRODUCT DETAIL MODAL (Quick View) ----------------
function openProductModal(slug) {
  const prod = allProducts.find(p => (p.slug || p.id) === slug);
  if (!prod) return;
  selectedProductForModal = prod;

  let modal = document.getElementById('product-quickview-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'product-quickview-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  const mrp = prod.originalPrice || Math.round(prod.price * 1.6);
  const discountPercent = Math.round(((mrp - prod.price) / mrp) * 100);

  modal.innerHTML = `
    <div class="modal-box" style="max-width:760px;">
      <button class="modal-close" onclick="closeProductModal()">✕</button>
      <div class="quick-view-grid">
        <div>
          <img class="quick-view-img" src="${prod.image}" alt="${prod.name}">
          <div style="display:flex;gap:8px;margin-top:12px;">
            <div style="flex:1;background:#f5f7f2;border:1px solid var(--line);border-radius:6px;padding:8px;text-align:center;font-size:11px;">
              🌿 100% Breathable Cotton
            </div>
            <div style="flex:1;background:#f5f7f2;border:1px solid var(--line);border-radius:6px;padding:8px;text-align:center;font-size:11px;">
              🔄 7 Days Easy Returns
            </div>
          </div>
        </div>
        <div class="quick-view-info">
          <div class="card-rating-row" style="margin-bottom:8px;">
            <span class="rating-chip">★ ${prod.rating || 4.8}</span>
            <span class="reviews-text">(${prod.reviewsCount || 420} verified customer reviews)</span>
          </div>
          <h2>${prod.name}</h2>
          <p style="font-size:12px;color:var(--muted);">${prod.category} · ${prod.type || 'Collection'} · <strong>${prod.badge || 'Top Pick'}</strong></p>
          
          <div class="price-row" style="margin:16px 0 10px;">
            <span class="deal-price" style="font-size:26px;">₹${prod.price}</span>
            <span class="mrp-price" style="font-size:16px;">₹${mrp}</span>
            <span class="discount-text" style="font-size:14px;">${discountPercent}% OFF</span>
          </div>

          <p class="desc">${prod.description}</p>

          <label style="display:block;font-size:12px;font-weight:700;margin:14px 0 6px;">Select Size:</label>
          <div class="size-row" id="modal-size-row">
            ${(prod.sizes || ['2-3Y', '3-4Y', '5-6Y', '7-8Y']).map((s, idx) => `
              <span class="size-chip ${idx === 0 ? 'selected' : ''}" onclick="selectModalSize(this)">${s}</span>
            `).join('')}
          </div>

          <div style="margin:16px 0;background:#f7f9f5;border:1px dashed var(--line);padding:10px 14px;border-radius:6px;font-size:12px;">
            🚚 Estimated delivery: 2-3 business days
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px;">
            <button class="btn-cart" style="padding:12px;font-size:14px;" onclick="addModalItemToCart()">🛒 Add to Cart</button>
            <button class="btn-buy" style="padding:12px;font-size:14px;" onclick="buyModalItemNow()">⚡ Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');
}

function selectModalSize(chip) {
  const parent = chip.parentElement;
  parent.querySelectorAll('.size-chip').forEach(c => c.classList.remove('selected'));
  chip.classList.add('selected');
}

function closeProductModal() {
  const modal = document.getElementById('product-quickview-modal');
  if (modal) modal.classList.remove('open');
}

function addModalItemToCart() {
  if (!selectedProductForModal) return;
  const chip = document.querySelector('#modal-size-row .size-chip.selected');
  const size = chip ? chip.textContent.trim() : '3-4Y';

  const existing = cart.find(i => (i.slug || i.id) === (selectedProductForModal.slug || selectedProductForModal.id) && i.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: selectedProductForModal.slug || selectedProductForModal.id,
      slug: selectedProductForModal.slug || selectedProductForModal.id,
      name: selectedProductForModal.name,
      price: selectedProductForModal.price,
      originalPrice: selectedProductForModal.originalPrice || Math.round(selectedProductForModal.price * 1.6),
      size,
      image: selectedProductForModal.image,
      category: selectedProductForModal.category,
      qty: 1
    });
  }

  saveCart();
  closeProductModal();
  showToast(`Added ${selectedProductForModal.name} (${size}) to cart!`, '🛒');
  openCartDrawer();
}

function buyModalItemNow() {
  addModalItemToCart();
  closeCartDrawer();
  openCheckoutModal();
}

// ---------------- 1-CLICK CHECKOUT MODAL ----------------
function openCheckoutModal() {
  if (cart.length === 0) {
    showToast('Your cart is empty! Add items first.');
    return;
  }

  let modal = document.getElementById('checkout-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'checkout-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  modal.innerHTML = `
    <div class="modal-box" style="max-width:560px;">
      <button class="modal-close" onclick="closeCheckoutModal()">✕</button>
      <h2 style="font-family:var(--serif);font-size:22px;color:var(--forest);margin-bottom:4px;">Quick 1-Click Checkout</h2>
      <p style="font-size:12px;color:var(--muted);margin-bottom:18px;">Total: <strong>₹${total.toFixed(2)}</strong> for ${cart.length} item(s)</p>

      <form id="checkout-form" class="checkout-form" onsubmit="handlePlaceOrder(event)">
        <div class="form-row-2">
          <div class="form-group">
            <label>Full Name *</label>
            <input type="text" id="cust-name" required placeholder="e.g. Rachel Green" value="Rachel Green">
          </div>
          <div class="form-group">
            <label>Mobile Number *</label>
            <input type="tel" id="cust-phone" required placeholder="e.g. +1 555-0199" value="+1 555-0199">
          </div>
        </div>

        <div class="form-group">
          <label>Delivery Address *</label>
          <input type="text" id="cust-address" required placeholder="Flat / House No, Street name" value="42 Blossom Orchard Street">
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>City *</label>
            <input type="text" id="cust-city" required placeholder="City" value="New York">
          </div>
          <div class="form-group">
            <label>Postal / Pin Code *</label>
            <input type="text" id="cust-zip" required placeholder="e.g. 10001" value="10001">
          </div>
        </div>

        <div class="form-group">
          <label>Payment Method:</label>
          <div class="payment-selector">
            <label class="payment-option selected" onclick="selectPayment(this)"><input type="radio" name="payment" value="UPI" checked><div><strong>📱 UPI / QR Code (Google Pay, PhonePe, Paytm)</strong><small>Fast, zero-fee contactless payment</small></div></label>
            
            
          </div>
        </div>

        <button type="submit" class="btn-checkout" style="padding:15px;margin-top:10px;">
          ✓ Place Order (₹${total.toFixed(2)})
        </button>
      </form>
    </div>
  `;

  modal.classList.add('open');
}

function selectPayment(label) {
  const parent = label.parentElement;
  parent.querySelectorAll('.payment-option').forEach(l => l.classList.remove('selected'));
  label.classList.add('selected');
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  if (modal) modal.classList.remove('open');
}

function handlePlaceOrder(event) {
  event.preventDefault();

  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const address = document.getElementById('cust-address').value.trim();
  const city = document.getElementById('cust-city').value.trim();
  const zip = document.getElementById('cust-zip').value.trim();
  const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value || 'UPI';

  const orderId = 'LL-' + Math.floor(100000 + Math.random() * 900000);
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const newOrder = {
    orderId,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    items: [...cart],
    total,
    customer: { name, phone, address: `${address}, ${city} - ${zip}` },
    paymentMethod,
    status: 'Confirmed - Preparing for dispatch'
  };

  orders.unshift(newOrder);
  saveOrders();

  // Clear cart
  cart = [];
  saveCart();

  // Render Confirmation Screen
  const modal = document.getElementById('checkout-modal');
  if (modal) {
    modal.innerHTML = `
      <div class="modal-box" style="max-width:520px;text-align:center;">
        <button class="modal-close" onclick="closeCheckoutModal()">✕</button>
        <div class="success-screen">
          <div class="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you, <strong>${name}</strong>! Your little one's outfits are being prepared with love and care.</p>
          
          <div class="order-id-box">
            Order Reference: #${orderId}<br>
            <span style="font-size:11px;font-weight:400;color:var(--muted);">Estimated delivery: In 2-3 business days</span>
          </div>

          <div style="background:#fcfcfc;border:1px solid var(--line);border-radius:8px;padding:14px;text-align:left;font-size:12px;margin-bottom:20px;">
            <strong>Delivery to:</strong><br>
            ${address}, ${city} ${zip}<br>
            <strong>Payment Mode:</strong> ${paymentMethod === 'COD' ? 'Cash on Delivery (Pay upon arrival)' : paymentMethod}<br>
            <strong>Total Amount:</strong> ₹${total.toFixed(2)}
          </div>

          <div style="display:flex;gap:10px;justify-content:center;">
            <button class="btn-primary" onclick="closeCheckoutModal(); openOrdersModal();">📦 View My Orders</button>
            <button class="btn-secondary" style="background:#f1f4ee;color:var(--forest);" onclick="closeCheckoutModal()">Continue Shopping</button>
          </div>
        </div>
      </div>
    `;
  }
}

// ---------------- MY ORDERS MODAL ----------------
function openOrdersModal() {
  let modal = document.getElementById('orders-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'orders-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-box" style="max-width:620px;">
      <button class="modal-close" onclick="closeOrdersModal()">✕</button>
      <h2 style="font-family:var(--serif);font-size:22px;color:var(--forest);margin-bottom:16px;">📦 My Orders (${orders.length})</h2>

      ${orders.length === 0 ? `
        <div style="text-align:center;padding:40px 10px;color:var(--muted);">
          <div style="font-size:42px;margin-bottom:10px;">📦</div>
          <p>You haven't placed any orders yet.</p>
          <button class="btn-primary" style="margin-top:14px;" onclick="closeOrdersModal()">Explore Outfits</button>
        </div>
      ` : `
        <div style="display:flex;flex-direction:column;gap:16px;">
          ${orders.map(ord => `
            <div style="border:1px solid var(--line);border-radius:10px;padding:16px;background:#fafbfa;">
              <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--line);padding-bottom:10px;margin-bottom:12px;">
                <div>
                  <strong style="color:var(--forest);">#${ord.orderId}</strong>
                  <span style="font-size:12px;color:var(--muted);margin-left:8px;">${ord.date}</span>
                </div>
                <span class="rating-chip" style="background:var(--forest);font-size:11px;">${ord.status}</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:12px;">
                ${ord.items.map(it => `
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="${it.image}" style="width:40px;height:48px;border-radius:4px;object-fit:cover;">
                    <div style="flex:1;">
                      <div style="font-size:13px;font-weight:700;">${it.name}</div>
                      <div style="font-size:11px;color:var(--muted);">Size: ${it.size} · Qty: ${it.qty}</div>
                    </div>
                    <div style="font-weight:700;font-size:13px;">₹${(it.price * it.qty).toFixed(2)}</div>
                  </div>
                `).join('')}
              </div>
              <div style="display:flex;justify-content:space-between;font-size:13px;border-top:1px dashed var(--line);padding-top:10px;">
                <span style="color:var(--muted);">Payment: <strong>${ord.paymentMethod}</strong></span>
                <span style="font-weight:800;color:var(--forest);">Total: ₹${ord.total.toFixed(2)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;

  modal.classList.add('open');
}

function closeOrdersModal() {
  const modal = document.getElementById('orders-modal');
  if (modal) modal.classList.remove('open');
}

// ---------------- EVENT LISTENERS & INITIALIZATION ----------------
function setupEventListeners() {
  // Live Search
  const searchInput = document.querySelector('.search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });
  }

  // Category Pills
  document.querySelectorAll('.cat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.cat || 'All';
      renderCatalog();
    });
  });

  // Filter Buttons
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter || 'All';
      renderCatalog();
    });
  });

  // Sorting
  const sortSelect = document.querySelector('.sort-select, .sort');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      activeSort = e.target.value;
      renderCatalog();
    });
  }

  // Cart Drawer open/close
  document.querySelectorAll('[data-open-cart]').forEach(btn => {
    btn.addEventListener('click', openCartDrawer);
  });
  const drawerCloseBtn = document.getElementById('cart-drawer-close');
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeCartDrawer);

  const cartOverlay = document.getElementById('cart-drawer-overlay');
  if (cartOverlay) {
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) closeCartDrawer();
    });
  }

  // Orders Modal button
  document.querySelectorAll('[data-open-orders]').forEach(btn => {
    btn.addEventListener('click', openOrdersModal);
  });

  // Wishlist Modal button
  document.querySelectorAll('[data-open-wishlist]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (wishlist.size === 0) {
        showToast('Your wishlist is empty! Click the heart ♡ on any card.', '♡');
      } else {
        showToast(`You have ${wishlist.size} saved favorite(s)!`, '❤️');
      }
    });
  });

  // Booking Form Submission
  const bookingForm = document.querySelector('[data-form]');
  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name')?.value;
      const email = document.getElementById('email')?.value;
      const date = document.getElementById('date')?.value;
      const time = document.getElementById('time')?.value;
      const details = document.getElementById('details')?.value;

      try {
        await fetch(`${API_BASE}/api/bookings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, date: new Date(date), purpose: 'Studio Fitting', details: `Time: ${time}. ${details}` })
        });
      } catch (err) {
        console.warn('Booking API error, falling back locally:', err);
      }

      const msg = bookingForm.querySelector('.form-message');
      if (msg) msg.style.display = 'block';
      bookingForm.reset();
      showToast('Fitting appointment requested!', '📅');
    });
  }

  // Customer Chat Setup
  const chatForm = document.querySelector('[data-chat]');
  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = chatForm.querySelector('input');
      const val = input ? input.value.trim() : '';
      if (!val) return;

      const msgContainer = document.querySelector('[data-messages]');
      if (msgContainer) {
        msgContainer.insertAdjacentHTML('beforeend', `<div class="bubble mine">${val}</div>`);
        input.value = '';
        msgContainer.scrollTop = msgContainer.scrollHeight;

        setTimeout(() => {
          const autoReplies = [
            "Hi there! Thanks for reaching out. We have sizes from 2Y up to 10Y available in both Boys and Girls collections.",
            "Our pieces are cut from 100% breathable organic cotton. Would you like help choosing a size?",
            "All orders come with Free Delivery and 7-day hassle-free exchanges!",
            "You can also book a private fitting visit at our studio using the 'Book a visit' link above!"
          ];
          const chosen = autoReplies[Math.floor(Math.random() * autoReplies.length)];
          msgContainer.insertAdjacentHTML('beforeend', `<div class="bubble">${chosen}</div>`);
          msgContainer.scrollTop = msgContainer.scrollHeight;
        }, 1200);
      }
    });
  }
}

// ================================================================
// ---------------- USER AUTH SYSTEM ----------------
// ================================================================

let currentUser = null;

// Load session from localStorage on startup
function loadUserSession() {
  const token = localStorage.getItem('ll_token');
  const user  = localStorage.getItem('ll_user');
  if (token && user) {
    try {
      currentUser = JSON.parse(user);
      updateUserButton();
    } catch(e) {
      localStorage.removeItem('ll_token');
      localStorage.removeItem('ll_user');
    }
  }
}

function saveUserSession(token, user) {
  currentUser = user;
  localStorage.setItem('ll_token', token);
  localStorage.setItem('ll_user', JSON.stringify(user));
  updateUserButton();
}

function clearUserSession() {
  currentUser = null;
  localStorage.removeItem('ll_token');
  localStorage.removeItem('ll_user');
  updateUserButton();
}

function updateUserButton() {
  const icon  = document.getElementById('user-btn-icon');
  const label = document.getElementById('user-btn-label');
  const btn   = document.getElementById('user-account-btn');
  if (!icon || !label) return;
  if (currentUser) {
    const firstName = currentUser.name ? currentUser.name.split(' ')[0] : 'Account';
    icon.textContent  = '😊';
    label.textContent = firstName;
    if (btn) btn.classList.add('logged-in');
  } else {
    icon.textContent  = '👤';
    label.textContent = 'Login';
    if (btn) btn.classList.remove('logged-in');
  }
}

// ---------------- AUTH MODAL ----------------
function openAuthModal() {
  // If already logged in → show profile/logout panel
  if (currentUser) {
    openProfileModal();
    return;
  }

  let modal = document.getElementById('auth-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'auth-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeAuthModal(); });
  }

  renderAuthModal('login');
  modal.classList.add('open');
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.remove('open');
}

function renderAuthModal(tab) {
  const modal = document.getElementById('auth-modal');
  if (!modal) return;

  modal.innerHTML = `
    <div class="modal-box" style="max-width:460px;">
      <button class="modal-close" onclick="closeAuthModal()">✕</button>

      <!-- Tabs -->
      <div style="display:flex;gap:0;border-bottom:2px solid var(--line);margin-bottom:22px;">
        <button onclick="renderAuthModal('login')"
          style="flex:1;padding:12px;font-weight:700;font-size:14px;border:none;border-bottom:3px solid ${tab==='login'?'var(--coral)':'transparent'};background:none;color:${tab==='login'?'var(--coral)':'var(--muted)'};cursor:pointer;">
          🔐 Login
        </button>
        <button onclick="renderAuthModal('register')"
          style="flex:1;padding:12px;font-weight:700;font-size:14px;border:none;border-bottom:3px solid ${tab==='register'?'var(--coral)':'transparent'};background:none;color:${tab==='register'?'var(--coral)':'var(--muted)'};cursor:pointer;">
          ✨ Create Account
        </button>
      </div>

      ${tab === 'login' ? `
        <h2 style="font-family:var(--serif);font-size:20px;color:var(--forest);margin-bottom:4px;">Welcome back!</h2>
        <p style="font-size:12px;color:var(--muted);margin-bottom:18px;">Sign in to access your orders and wishlist.</p>

        <form onsubmit="handleLogin(event)" style="display:flex;flex-direction:column;gap:14px;">
          <div class="form-group">
            <label>Email Address *</label>
            <input type="email" id="auth-email" required placeholder="you@example.com" autocomplete="email">
          </div>
          <div class="form-group">
            <label>Password *</label>
            <input type="password" id="auth-password" required placeholder="Min. 8 characters" autocomplete="current-password">
          </div>
          <div id="auth-error" style="display:none;color:#dc2626;font-size:12px;background:#fef2f2;padding:8px 12px;border-radius:6px;border:1px solid #fecaca;"></div>
          <button type="submit" class="btn-checkout" style="padding:13px;margin-top:4px;" id="auth-submit-btn">
            Sign In →
          </button>
        </form>

        <p style="text-align:center;font-size:12px;color:var(--muted);margin-top:14px;">
          New here? <a onclick="renderAuthModal('register')" style="color:var(--coral);font-weight:700;cursor:pointer;">Create a free account</a>
        </p>
      ` : `
        <h2 style="font-family:var(--serif);font-size:20px;color:var(--forest);margin-bottom:4px;">Join Nisant Tex</h2>
        <p style="font-size:12px;color:var(--muted);margin-bottom:18px;">Create your free account and start shopping!</p>

        <form onsubmit="handleRegister(event)" style="display:flex;flex-direction:column;gap:14px;">
          <div class="form-group">
            <label>Full Name *</label>
            <input type="text" id="auth-name" required placeholder="e.g. Priya Sharma" autocomplete="name">
          </div>
          <div class="form-group">
            <label>Email Address *</label>
            <input type="email" id="auth-email" required placeholder="you@example.com" autocomplete="email">
          </div>
          <div class="form-group">
            <label>Mobile Number</label>
            <input type="tel" id="auth-phone" placeholder="+91 9876543210" autocomplete="tel">
          </div>
          <div class="form-group">
            <label>Password *</label>
            <input type="password" id="auth-password" required placeholder="Min. 8 characters" autocomplete="new-password">
          </div>
          <div id="auth-error" style="display:none;color:#dc2626;font-size:12px;background:#fef2f2;padding:8px 12px;border-radius:6px;border:1px solid #fecaca;"></div>
          <button type="submit" class="btn-checkout" style="padding:13px;margin-top:4px;" id="auth-submit-btn">
            Create Account & Shop →
          </button>
        </form>

        <p style="text-align:center;font-size:12px;color:var(--muted);margin-top:14px;">
          Already have an account? <a onclick="renderAuthModal('login')" style="color:var(--coral);font-weight:700;cursor:pointer;">Sign in here</a>
        </p>
      `}
    </div>
  `;
}

function showAuthError(msg) {
  const el = document.getElementById('auth-error');
  if (el) { el.textContent = msg; el.style.display = 'block'; }
}

function setAuthLoading(loading) {
  const btn = document.getElementById('auth-submit-btn');
  if (btn) {
    btn.disabled = loading;
    btn.textContent = loading ? 'Please wait...' : btn.textContent.replace('Please wait...', '');
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const email    = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;
  const errEl    = document.getElementById('auth-error');
  if (errEl) errEl.style.display = 'none';
  setAuthLoading(true);

  try {
    const res  = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed.');
    saveUserSession(data.token, data.user);
    closeAuthModal();
    showToast(`Welcome back, ${data.user.name.split(' ')[0]}! 👋`, '😊');
  } catch (err) {
    showAuthError(err.message);
  } finally {
    setAuthLoading(false);
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const name     = document.getElementById('auth-name')?.value.trim();
  const email    = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;
  const phone    = document.getElementById('auth-phone')?.value.trim();
  const errEl    = document.getElementById('auth-error');
  if (errEl) errEl.style.display = 'none';
  setAuthLoading(true);

  try {
    const res  = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, phone })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed.');
    saveUserSession(data.token, data.user);
    closeAuthModal();
    showToast(`Account created! Welcome, ${data.user.name.split(' ')[0]}! 🎉`, '✓');
  } catch (err) {
    showAuthError(err.message);
  } finally {
    setAuthLoading(false);
  }
}

// ---------------- PROFILE / ACCOUNT MODAL ----------------
function openProfileModal() {
  let modal = document.getElementById('profile-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'profile-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeProfileModal(); });
  }

  modal.innerHTML = `
    <div class="modal-box" style="max-width:440px;">
      <button class="modal-close" onclick="closeProfileModal()">✕</button>

      <div style="text-align:center;margin-bottom:20px;">
        <div style="width:64px;height:64px;background:var(--forest);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 12px;">😊</div>
        <h2 style="font-family:var(--serif);font-size:20px;color:var(--forest);">${currentUser.name}</h2>
        <p style="font-size:12px;color:var(--muted);">${currentUser.email}</p>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <button class="btn-cart" style="padding:12px;font-size:14px;" onclick="closeProfileModal(); openOrdersModal();">
          📦 My Orders
        </button>
        <button class="btn-cart" style="padding:12px;font-size:14px;" onclick="closeProfileModal(); openCartDrawer();">
          🛒 View Cart
        </button>
        <button onclick="handleLogout()" style="padding:12px;border:1px solid #fecaca;background:#fef2f2;color:#dc2626;border-radius:8px;font-weight:700;font-size:14px;margin-top:4px;">
          🚪 Sign Out
        </button>
      </div>

      <p style="text-align:center;font-size:11px;color:var(--muted);margin-top:16px;">
        You are signed in · Nisant Tex
      </p>
    </div>
  `;

  modal.classList.add('open');
}

function closeProfileModal() {
  const modal = document.getElementById('profile-modal');
  if (modal) modal.classList.remove('open');
}

function handleLogout() {
  clearUserSession();
  closeProfileModal();
  showToast('You have been signed out.', '👋');
}

// Auto-fill checkout form with logged-in user's details
function prefillCheckoutFromUser() {
  if (!currentUser) return;
  const nameEl  = document.getElementById('cust-name');
  const phoneEl = document.getElementById('cust-phone');
  if (nameEl  && currentUser.name)  nameEl.value  = currentUser.name;
  if (phoneEl && currentUser.phone) phoneEl.value = currentUser.phone;
}

// Override openCheckoutModal to also prefill user data
const _origOpenCheckoutModal = openCheckoutModal;
// We'll call prefillCheckoutFromUser after modal renders by hooking into the existing function.
// Since openCheckoutModal uses innerHTML, we patch it post-render with a small timeout.
const _originalOpenCheckout = openCheckoutModal;

// ================================================================
// ---------------- STOREFRONT ADD PRODUCT MODAL ------------------
// ================================================================

let storeProductImageBase64 = '';

function getStoreAdminToken() {
  const adminToken = localStorage.getItem('littleloom_token');
  if (adminToken && !adminToken.startsWith('demo-token-')) return adminToken;
  const userToken = localStorage.getItem('ll_token');
  if (userToken && currentUser?.role === 'admin') return userToken;
  return '';
}

function openAddProductModal() {
  let modal = document.getElementById('add-product-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'add-product-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAddProductModal();
    });
  }

  storeProductImageBase64 = '';
  renderAddProductModal();
  modal.classList.add('open');
}

function closeAddProductModal() {
  const modal = document.getElementById('add-product-modal');
  if (modal) modal.classList.remove('open');
}

function renderAddProductModal(authErrorMsg = '') {
  const modal = document.getElementById('add-product-modal');
  if (!modal) return;

  const adminToken = getStoreAdminToken();

  if (!adminToken) {
    modal.innerHTML = `
      <div class="modal-box" style="max-width:440px;">
        <button class="modal-close" onclick="closeAddProductModal()">✕</button>
        <h2 style="font-family:var(--serif);font-size:22px;color:var(--forest);margin-bottom:6px;">Store Owner Sign In</h2>
        <p style="font-size:12px;color:var(--muted);margin-bottom:18px;">Sign in with your admin account to add products directly to the catalog.</p>

        <form onsubmit="handleStoreAdminLogin(event)" style="display:flex;flex-direction:column;gap:14px;">
          <div class="form-group">
            <label>Admin Email *</label>
            <input type="email" id="store-admin-email" required value="studio@littleloom.com" placeholder="studio@littleloom.com">
          </div>
          <div class="form-group">
            <label>Password *</label>
            <input type="password" id="store-admin-password" required placeholder="Enter admin password">
          </div>
          <div id="store-add-prod-error" style="display:${authErrorMsg ? 'block' : 'none'};color:#dc2626;font-size:12px;background:#fef2f2;padding:8px 12px;border-radius:6px;border:1px solid #fecaca;">${authErrorMsg}</div>
          <button type="submit" id="store-admin-login-btn" class="btn-checkout" style="padding:12px;">
            Sign In & Continue →
          </button>
        </form>
      </div>
    `;
    return;
  }

  modal.innerHTML = `
    <div class="modal-box" style="max-width:560px;">
      <button class="modal-close" onclick="closeAddProductModal()">✕</button>
      <h2 style="font-family:var(--serif);font-size:22px;color:var(--forest);margin-bottom:4px;">＋ Add New Product</h2>
      <p style="font-size:12px;color:var(--muted);margin-bottom:18px;">Saved straight to MongoDB and shown immediately in the store.</p>

      <form onsubmit="handleStoreAddProduct(event)" style="display:flex;flex-direction:column;gap:14px;">
        <div class="form-row-2">
          <div class="form-group">
            <label>Product Name *</label>
            <input type="text" id="store-prod-name" required placeholder="e.g. Festive Silk Kurta Set">
          </div>
          <div class="form-group">
            <label>Collection *</label>
            <select id="store-prod-category">
              <option value="Boys">Boys</option>
              <option value="Girls">Girls</option>
            </select>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>Style / Type *</label>
            <select id="store-prod-type">
              <option value="Everyday">Everyday</option>
              <option value="Sets">Sets</option>
              <option value="Occasion">Occasion</option>
              <option value="Layers">Layers</option>
            </select>
          </div>
          <div class="form-group">
            <label>Opening Stock *</label>
            <input type="number" id="store-prod-stock" min="0" value="20" required>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>Selling Price (₹) *</label>
            <input type="number" id="store-prod-price" min="1" step="0.01" required placeholder="e.g. 499">
          </div>
          <div class="form-group">
            <label>Original MRP (₹)</label>
            <input type="number" id="store-prod-mrp" min="1" step="0.01" placeholder="Optional (auto if blank)">
          </div>
        </div>

        <div class="form-group">
          <label>Upload Product Image *</label>
          <input type="file" id="store-prod-image" accept="image/*" required style="padding:8px;border:1px dashed var(--line);cursor:pointer;">
          <div id="store-prod-preview-wrap" style="display:none;margin-top:10px;padding:10px;background:#f7f9f5;border-radius:8px;border:1px solid var(--line);align-items:center;gap:12px;">
            <img id="store-prod-preview" src="" alt="Preview" style="width:64px;height:80px;object-fit:cover;border-radius:6px;">
            <div style="font-size:12px;color:var(--forest);font-weight:700;" id="store-prod-filename">Ready</div>
          </div>
        </div>

        <div class="form-group">
          <label>Description *</label>
          <textarea id="store-prod-desc" rows="3" required placeholder="Fabric details, fit, and styling notes..."></textarea>
        </div>

        <div id="store-add-prod-error" style="display:none;color:#dc2626;font-size:12px;background:#fef2f2;padding:8px 12px;border-radius:6px;border:1px solid #fecaca;"></div>

        <button type="submit" id="store-add-prod-submit" class="btn-checkout" style="padding:13px;">
          Save Product to Store
        </button>

        <div style="text-align:center;font-size:11px;color:var(--muted);">
          Signed in as Store Admin · <a href="#" onclick="localStorage.removeItem('littleloom_token'); localStorage.removeItem('littleloom_user'); renderAddProductModal(); return false;" style="color:var(--coral);font-weight:700;">Switch Admin Account</a>
        </div>
      </form>
    </div>
  `;

  const fileInput = document.getElementById('store-prod-image');
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        storeProductImageBase64 = ev.target.result;
        const previewImg = document.getElementById('store-prod-preview');
        const previewWrap = document.getElementById('store-prod-preview-wrap');
        const fileNameEl = document.getElementById('store-prod-filename');
        if (previewImg) previewImg.src = storeProductImageBase64;
        if (fileNameEl) fileNameEl.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
        if (previewWrap) previewWrap.style.display = 'flex';
      };
      reader.readAsDataURL(file);
    });
  }
}

async function handleStoreAdminLogin(e) {
  e.preventDefault();
  const email = document.getElementById('store-admin-email')?.value.trim();
  const password = document.getElementById('store-admin-password')?.value || '';
  const errEl = document.getElementById('store-add-prod-error');
  const btn = document.getElementById('store-admin-login-btn');
  if (errEl) errEl.style.display = 'none';
  if (btn) { btn.disabled = true; btn.textContent = 'Signing in...'; }

  try {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.token) {
      throw new Error(data.message || 'Invalid email or password.');
    }
    if (data.user?.role !== 'admin') {
      throw new Error('This account does not have admin permission to add products.');
    }
    localStorage.setItem('littleloom_token', data.token);
    localStorage.setItem('littleloom_user', JSON.stringify(data.user));
    renderAddProductModal();
  } catch (err) {
    if (errEl) {
      errEl.textContent = err.message;
      errEl.style.display = 'block';
    }
    if (btn) { btn.disabled = false; btn.textContent = 'Sign In & Continue →'; }
  }
}

async function handleStoreAddProduct(e) {
  e.preventDefault();
  const errEl = document.getElementById('store-add-prod-error');
  const btn = document.getElementById('store-add-prod-submit');
  if (errEl) errEl.style.display = 'none';

  const token = getStoreAdminToken();
  if (!token) {
    renderAddProductModal('Please sign in as admin first.');
    return;
  }

  const name = document.getElementById('store-prod-name')?.value.trim();
  const category = document.getElementById('store-prod-category')?.value;
  const type = document.getElementById('store-prod-type')?.value || 'Everyday';
  const price = parseFloat(document.getElementById('store-prod-price')?.value);
  const mrpRaw = document.getElementById('store-prod-mrp')?.value;
  const originalPrice = mrpRaw ? parseFloat(mrpRaw) : undefined;
  const stockParsed = parseInt(document.getElementById('store-prod-stock')?.value, 10);
  const stock = Number.isNaN(stockParsed) ? 20 : stockParsed;
  const description = document.getElementById('store-prod-desc')?.value.trim();

  if (!storeProductImageBase64) {
    if (errEl) { errEl.textContent = 'Please select an image file to upload.'; errEl.style.display = 'block'; }
    return;
  }

  if (btn) { btn.disabled = true; btn.textContent = 'Saving Product...'; }

  const payload = {
    name,
    category,
    type,
    price,
    ...(originalPrice && !Number.isNaN(originalPrice) ? { originalPrice } : {}),
    stock,
    image: storeProductImageBase64,
    description,
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y']
  };

  try {
    const res = await fetch(`${API_BASE}/api/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));

    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem('littleloom_token');
      renderAddProductModal(data.message || 'Admin session expired. Please sign in again.');
      return;
    }
    if (!res.ok) {
      throw new Error(data.message || `Failed to save product (HTTP ${res.status}).`);
    }

    if (activeCategory !== 'All' && activeCategory.toLowerCase() !== category.toLowerCase()) {
      activeCategory = 'All';
    }
    if (activeFilter !== 'All' && activeFilter.toLowerCase() !== type.toLowerCase()) {
      activeFilter = 'All';
    }
    await fetchProductsFromAPI();
    closeAddProductModal();
    showToast(`"${name}" added to store!`, '🛍️');
  } catch (err) {
    if (errEl) {
      errEl.textContent = err.message || 'Could not reach server.';
      errEl.style.display = 'block';
    }
    if (btn) { btn.disabled = false; btn.textContent = 'Save Product to Store'; }
  }
}

// ---------------- DOM READY ----------------
document.addEventListener('DOMContentLoaded', () => {
  loadUserSession();
  updateCartBadge();
  updateWishlistBadge();
  updateOrdersBadge();
  setupEventListeners();
  fetchProductsFromAPI();

  // Patch checkout modal to pre-fill user info after render
  const origOpen = openCheckoutModal;
  window.openCheckoutModal = function() {
    origOpen();
    setTimeout(prefillCheckoutFromUser, 50);
  };
});
