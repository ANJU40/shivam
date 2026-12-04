'use strict';

/*-----------------------------------*\
  #CATALOG DATA
\*-----------------------------------*/

const PRODUCTS = [
  {
    id: 'p-1',
    title: 'Mens Winter Leathers Jackets',
    category: 'jacket',
    categoryLabel: 'jacket',
    price: 48.00,
    oldPrice: 75.00,
    stars: 3,
    badge: '15%',
    badgeClass: '',
    imgDefault: './assets/images/products/jacket-3.svg',
    imgHover: './assets/images/products/jacket-4.svg',
    desc: 'Structured winter leather jacket with brushed storm collar, twin zip pockets, and insulated lining.'
  },
  {
    id: 'p-2',
    title: 'Pure Garment Dyed Cotton Shirt',
    category: 'shirt',
    categoryLabel: 'shirt',
    price: 45.00,
    oldPrice: 56.00,
    stars: 3,
    badge: 'sale',
    badgeClass: 'angle black',
    imgDefault: './assets/images/products/shirt-1.svg',
    imgHover: './assets/images/products/shirt-2.svg',
    desc: 'Soft garment-dyed 100% organic cotton button-down with a crisp tailored collar and chest pocket.'
  },
  {
    id: 'p-3',
    title: 'MEN Yarn Fleece Full-Zip Jacket',
    category: 'jacket',
    categoryLabel: 'Jacket',
    price: 58.00,
    oldPrice: 65.00,
    stars: 3,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/jacket-5.svg',
    imgHover: './assets/images/products/jacket-6.svg',
    desc: 'Warm yarn-dyed fleece outer layer with heavy-duty zipper and contoured cuffs for crisp mornings.'
  },
  {
    id: 'p-4',
    title: 'Black Floral Wrap Midi Skirt',
    category: 'skirt',
    categoryLabel: 'skirt',
    price: 25.00,
    oldPrice: 35.00,
    stars: 5,
    badge: 'new',
    badgeClass: 'angle pink',
    imgDefault: './assets/images/products/clothes-3.svg',
    imgHover: './assets/images/products/clothes-4.svg',
    desc: 'Flowing wrap midi skirt with delicate rose floral motifs and an adjustable high-rise waistband.'
  },
  {
    id: 'p-5',
    title: "Casual Men's Brown shoes",
    category: 'shoes',
    categoryLabel: 'casual',
    price: 99.00,
    oldPrice: 105.00,
    stars: 5,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/shoe-2.svg',
    imgHover: './assets/images/products/shoe-2.svg',
    desc: 'Everyday cushioned casual lace-up crafted with supple matte upper and flexible rubber outsole.'
  },
  {
    id: 'p-6',
    title: 'Pocket Watch Leather Pouch',
    category: 'watches',
    categoryLabel: 'watches',
    price: 150.00,
    oldPrice: 170.00,
    stars: 3,
    badge: 'sale',
    badgeClass: 'angle black',
    imgDefault: './assets/images/products/watch-3.svg',
    imgHover: './assets/images/products/watch-4.svg',
    desc: 'Heritage-inspired timepiece paired with full-grain leather strap and luminous dial markers.'
  },
  {
    id: 'p-7',
    title: 'Smart Watch Vital Plus',
    category: 'watches',
    categoryLabel: 'watches',
    price: 100.00,
    oldPrice: 120.00,
    stars: 4,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/watch-1.svg',
    imgHover: './assets/images/products/watch-2.svg',
    desc: 'All-day fitness tracking, AMOLED edge display, and rose-gold alloy bezel with 7-day battery life.'
  },
  {
    id: 'p-8',
    title: 'Womens Party Wear Shoes',
    category: 'party-wear',
    categoryLabel: 'party wear',
    price: 25.00,
    oldPrice: 30.00,
    stars: 3,
    badge: 'sale',
    badgeClass: 'angle black',
    imgDefault: './assets/images/products/party-wear-1.svg',
    imgHover: './assets/images/products/party-wear-2.svg',
    desc: 'Sculpted evening heel with cushioned footbed and satin-smooth finish for effortless occasion wear.'
  },
  {
    id: 'p-9',
    title: 'Mens Winter Leathers Jackets',
    category: 'jacket',
    categoryLabel: 'jacket',
    price: 32.00,
    oldPrice: 45.00,
    stars: 4,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/jacket-1.svg',
    imgHover: './assets/images/products/jacket-2.svg',
    desc: 'Camel-tan Moto leather jacket featuring brushed hardware and tailored shoulder paneling.'
  },
  {
    id: 'p-10',
    title: 'Trekking & Running Shoes - black',
    category: 'shoes',
    categoryLabel: 'sports',
    price: 58.00,
    oldPrice: 64.00,
    stars: 3,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/sports-2.svg',
    imgHover: './assets/images/products/sports-4.svg',
    desc: 'High-traction trail and road trainer engineered with breathable mesh and shock-absorbing sole.'
  },
  {
    id: 'p-11',
    title: "Men's Leather Formal Wear shoes",
    category: 'shoes',
    categoryLabel: 'formal',
    price: 50.00,
    oldPrice: 65.00,
    stars: 4,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/shoe-1.svg',
    imgHover: './assets/images/products/shoe-3.svg',
    desc: 'Polished cognac Oxford dress shoes built with stitched leather welt and sculpted toe cap.'
  },
  {
    id: 'p-12',
    title: 'Better Basics French Terry Sweatshirt',
    category: 'shorts',
    categoryLabel: 'shorts',
    price: 78.00,
    oldPrice: 85.00,
    stars: 3,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/shorts-1.svg',
    imgHover: './assets/images/products/shorts-2.svg',
    desc: 'Relaxed weekend essentials cut from heavyweight combed cotton with clean tonal stitching.'
  },
  {
    id: 'p-13',
    title: 'Relaxed Short full Sleeve T-Shirt',
    category: 'clothes',
    categoryLabel: 'clothes',
    price: 45.00,
    oldPrice: 12.00,
    stars: 4,
    badge: 'new',
    badgeClass: 'angle pink',
    imgDefault: './assets/images/products/clothes-1.svg',
    imgHover: './assets/images/products/clothes-2.svg',
    desc: 'Soft blush relaxed top spun from breathable cotton-modal jersey for effortless layering.'
  },
  {
    id: 'p-14',
    title: 'Rose Gold Peacock Earrings',
    category: 'jewelry',
    categoryLabel: 'jewelry',
    price: 20.00,
    oldPrice: 30.00,
    stars: 5,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/jewellery-2.svg',
    imgHover: './assets/images/products/jewellery-3.svg',
    desc: 'Rose gold plated drop earrings accented with luminous blush crystals.'
  },
  {
    id: 'p-15',
    title: 'Titan 100 Ml Womens Perfume',
    category: 'perfume',
    categoryLabel: 'perfume',
    price: 42.00,
    oldPrice: 10.00,
    stars: 5,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/perfume.svg',
    imgHover: './assets/images/products/perfume.svg',
    desc: 'Warm floral eau de parfum blending white jasmine, bergamot, and sandalwood notes.'
  },
  {
    id: 'p-16',
    title: "Men's 32mm Leather Belt",
    category: 'belt',
    categoryLabel: 'accessories',
    price: 24.00,
    oldPrice: 32.00,
    stars: 4,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/belt.svg',
    imgHover: './assets/images/products/belt.svg',
    desc: 'Full-grain chestnut leather dress belt finished with a brushed steel single-prong buckle.'
  },
  {
    id: 'p-17',
    title: 'Woolen Hat For Men',
    category: 'hat',
    categoryLabel: 'winter wear',
    price: 12.00,
    oldPrice: 15.00,
    stars: 5,
    badge: '',
    badgeClass: '',
    imgDefault: './assets/images/products/hat.svg',
    imgHover: './assets/images/products/hat.svg',
    desc: 'Ribbed merino wool knit beanie crafted for warmth without bulk.'
  }
];

const FEATURED_DEALS = {
  'deal-1': {
    id: 'deal-1',
    title: 'Shampoo, Conditioner & Facewash Packs',
    category: 'cosmetics',
    price: 150.00,
    imgDefault: './assets/images/products/shampoo.jpg'
  },
  'deal-2': {
    id: 'deal-2',
    title: 'Rose Gold Diamonds Earring',
    category: 'jewelry',
    price: 1990.00,
    imgDefault: './assets/images/products/jewellery-1.svg'
  }
};

const BEST_SELLERS = [
  { id: 'p-5', title: 'baby fabric shoes', img: './assets/images/products/shoe-1.svg', stars: 5, oldPrice: 5.00, price: 4.00 },
  { id: 'p-9', title: "men's hoodies t-shirt", img: './assets/images/products/jacket-1.svg', stars: 4.5, oldPrice: 17.00, price: 7.00 },
  { id: 'p-13', title: 'girls t-shirt', img: './assets/images/products/clothes-2.svg', stars: 4.5, oldPrice: 5.00, price: 3.00 },
  { id: 'p-17', title: 'woolen hat for men', img: './assets/images/products/hat.svg', stars: 5, oldPrice: 15.00, price: 12.00 }
];

const NEW_ARRIVALS = [
  { id: 'p-13', title: 'Relaxed Short full Sleeve T-Shirt', cat: 'Clothes', img: './assets/images/products/clothes-1.svg', price: 45.00, oldPrice: 12.00 },
  { id: 'p-13', title: 'Girls pnk Embro design Top', cat: 'Clothes', img: './assets/images/products/clothes-2.svg', price: 61.00, oldPrice: 9.00 },
  { id: 'p-4', title: 'Black Floral Wrap Midi Skirt', cat: 'Clothes', img: './assets/images/products/clothes-3.svg', price: 76.00, oldPrice: 25.00 },
  { id: 'p-2', title: 'Pure Garment Dyed Cotton Shirt', cat: 'Mens Fashion', img: './assets/images/products/shirt-1.svg', price: 68.00, oldPrice: 31.00 },
  { id: 'p-3', title: 'MEN Yarn Fleece Full-Zip Jacket', cat: 'Winter wear', img: './assets/images/products/jacket-5.svg', price: 61.00, oldPrice: 11.00 },
  { id: 'p-9', title: 'Mens Winter Leathers Jackets', cat: 'Winter wear', img: './assets/images/products/jacket-1.svg', price: 32.00, oldPrice: 20.00 },
  { id: 'p-1', title: 'Mens Winter Leathers Jackets', cat: 'Jackets', img: './assets/images/products/jacket-3.svg', price: 50.00, oldPrice: 25.00 },
  { id: 'p-12', title: 'Better Basics French Terry Sweatshirt', cat: 'Shorts', img: './assets/images/products/shorts-1.svg', price: 20.00, oldPrice: 10.00 }
];

const TRENDING_ITEMS = [
  { id: 'p-10', title: 'Running & Trekking Shoes - White', cat: 'Sports', img: './assets/images/products/sports-1.svg', price: 49.00, oldPrice: 15.00 },
  { id: 'p-10', title: 'Trekking & Running Shoes - black', cat: 'Sports', img: './assets/images/products/sports-2.svg', price: 78.00, oldPrice: 36.00 },
  { id: 'p-8', title: 'Womens Party Wear Shoes', cat: 'Party wear', img: './assets/images/products/party-wear-1.svg', price: 94.00, oldPrice: 42.00 },
  { id: 'p-10', title: "Sports Claw Women's Shoes", cat: 'Sports', img: './assets/images/products/sports-3.svg', price: 54.00, oldPrice: 65.00 },
  { id: 'p-10', title: 'Air Trekking Shoes - white', cat: 'Sports', img: './assets/images/products/sports-6.svg', price: 52.00, oldPrice: 55.00 },
  { id: 'p-5', title: 'Boot With Suede Detail', cat: 'boots', img: './assets/images/products/shoe-3.svg', price: 20.00, oldPrice: 30.00 },
  { id: 'p-11', title: "Men's Leather Formal Wear shoes", cat: 'formal', img: './assets/images/products/shoe-1.svg', price: 56.00, oldPrice: 78.00 },
  { id: 'p-5', title: "Casual Men's Brown shoes", cat: 'Casual', img: './assets/images/products/shoe-2.svg', price: 50.00, oldPrice: 55.00 }
];

const TOP_RATED_ITEMS = [
  { id: 'p-6', title: 'Pocket Watch Leather Pouch', cat: 'Watches', img: './assets/images/products/watch-3.svg', price: 50.00, oldPrice: 34.00 },
  { id: 'p-14', title: 'Silver Deer Heart Necklace', cat: 'Jewellery', img: './assets/images/products/jewellery-3.svg', price: 84.00, oldPrice: 30.00 },
  { id: 'p-15', title: 'Titan 100 Ml Womens Perfume', cat: 'Perfume', img: './assets/images/products/perfume.svg', price: 42.00, oldPrice: 10.00 },
  { id: 'p-16', title: "Men's 32mm Leather Belt", cat: 'Belt', img: './assets/images/products/belt.svg', price: 24.00, oldPrice: 10.00 },
  { id: 'p-7', title: 'smart watche vital plus', cat: 'Watches', img: './assets/images/products/watch-1.svg', price: 56.00, oldPrice: 78.00 },
  { id: 'p-8', title: 'womens party wear shoes', cat: 'Party wear', img: './assets/images/products/party-wear-2.svg', price: 25.00, oldPrice: 30.00 },
  { id: 'p-11', title: "Men's Leather Formal Wear shoes", cat: 'formal', img: './assets/images/products/shoe-4.svg', price: 50.00, oldPrice: 65.00 },
  { id: 'p-14', title: 'Rose Gold Peacock Earrings', cat: 'Jewellery', img: './assets/images/products/jewellery-2.svg', price: 20.00, oldPrice: 30.00 }
];

const TOAST_EVENTS = [
  { title: 'Rose Gold Earrings', img: './assets/images/products/jewellery-1.svg', time: '2 Minutes' },
  { title: 'Smart Watch Vital Plus', img: './assets/images/products/watch-1.svg', time: '4 Minutes' },
  { title: 'Mens Winter Leather Jacket', img: './assets/images/products/jacket-3.svg', time: '6 Minutes' },
  { title: 'Black Floral Wrap Midi Skirt', img: './assets/images/products/clothes-3.svg', time: '9 Minutes' }
];

/*-----------------------------------*\
  #STATE
\*-----------------------------------*/

const CURRENCY_CONFIG = {
  usd: { rate: 1, symbol: '$', locale: 'en-US' },
  eur: { rate: 0.92, symbol: '€', locale: 'en-US' },
  inr: { rate: 84, symbol: '₹', locale: 'en-IN' }
};

const state = {
  currency: 'usd',
  rate: 1,
  symbol: '$',
  locale: 'en-US',
  activeFilter: 'all',
  searchQuery: '',
  cart: [],
  wishlist: [],
  drawerMode: 'cart'
};

/*-----------------------------------*\
  #HELPERS
\*-----------------------------------*/

function formatMoney(usdAmount) {
  const converted = usdAmount * state.rate;
  return `${state.symbol}${converted.toLocaleString(state.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function renderStarsHTML(count) {
  const full = Math.floor(count);
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= full) {
      html += `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    } else {
      html += `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    }
  }
  return html;
}

function findProductById(id) {
  return PRODUCTS.find((p) => p.id === id) || FEATURED_DEALS[id] || null;
}

/*-----------------------------------*\
  #RENDER SECTIONS
\*-----------------------------------*/

function renderBestSellers() {
  const container = document.getElementById('bestSellersContainer');
  if (!container) return;
  container.innerHTML = BEST_SELLERS.map((item) => `
    <div class="showcase">
      <a href="#products" class="showcase-img-box" data-quickview="${item.id}">
        <img src="${item.img}" alt="${item.title}" width="75" height="75" class="showcase-img">
      </a>
      <div class="showcase-content">
        <a href="#products" data-quickview="${item.id}">
          <h4 class="showcase-title">${item.title}</h4>
        </a>
        <div class="showcase-rating">${renderStarsHTML(item.stars)}</div>
        <div class="price-box">
          <del data-price="${item.oldPrice}">${formatMoney(item.oldPrice)}</del>
          <p class="price" data-price="${item.price}">${formatMoney(item.price)}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function renderMinimalColumn(wrapperId, items) {
  const wrapper = document.getElementById(wrapperId);
  if (!wrapper) return;
  const page1 = items.slice(0, 4);
  const page2 = items.slice(4, 8);

  const renderPage = (list) => `
    <div class="showcase-container">
      ${list.map((item) => `
        <div class="showcase">
          <a href="#products" class="showcase-img-box" data-quickview="${item.id}">
            <img src="${item.img}" alt="${item.title}" width="70" class="showcase-img">
          </a>
          <div class="showcase-content">
            <a href="#products" data-quickview="${item.id}">
              <h4 class="showcase-title">${item.title}</h4>
            </a>
            <a href="#products" class="showcase-category" data-filter="${findProductById(item.id)?.category || 'all'}">${item.cat}</a>
            <div class="price-box">
              <p class="price" data-price="${item.price}">${formatMoney(item.price)}</p>
              <del data-price="${item.oldPrice}">${formatMoney(item.oldPrice)}</del>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  wrapper.innerHTML = renderPage(page1) + renderPage(page2);
}

function renderProductGrid() {
  const grid = document.getElementById('productGrid');
  const filterBar = document.getElementById('activeFilterBar');
  const filterText = document.getElementById('activeFilterText');
  if (!grid) return;

  const query = state.searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.slice(0, 16).filter((p) => {
    const matchCat = state.activeFilter === 'all' || p.category === state.activeFilter;
    const matchSearch = !query || p.title.toLowerCase().includes(query) || p.categoryLabel.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  const displayList = (state.activeFilter === 'all' && !query) ? filtered.slice(0, 12) : filtered;

  if (state.activeFilter !== 'all' || query) {
    filterBar.hidden = false;
    const parts = [];
    if (state.activeFilter !== 'all') parts.push(`Category: ${state.activeFilter}`);
    if (query) parts.push(`Search: "${state.searchQuery}"`);
    filterText.textContent = `${parts.join(' • ')} (${displayList.length} item${displayList.length === 1 ? '' : 's'})`;
  } else {
    filterBar.hidden = true;
  }

  if (displayList.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--sonic-silver); padding: 40px 10px;">No products matched your filter. Click "Show All" to view the full collection.</p>`;
    return;
  }

  grid.innerHTML = displayList.map((p) => {
    const isWished = state.wishlist.includes(p.id);
    const badgeHTML = p.badge ? `<p class="showcase-badge ${p.badgeClass}">${p.badge}</p>` : '';
    return `
      <div class="showcase" data-product-id="${p.id}">
        <div class="showcase-banner">
          <img src="${p.imgDefault}" alt="${p.title}" width="300" class="product-img default">
          <img src="${p.imgHover}" alt="${p.title}" width="300" class="product-img hover">
          ${badgeHTML}
          <div class="showcase-actions">
            <button class="btn-action ${isWished ? 'active' : ''}" data-wish="${p.id}" aria-label="Add to wishlist">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <button class="btn-action" data-quickview="${p.id}" aria-label="Quick view">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
            <button class="btn-action" data-compare="${p.id}" aria-label="Compare product">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            </button>
            <button class="btn-action" data-add-cart="${p.id}" aria-label="Add to cart">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M12 11v6M9 14h6"/></svg>
            </button>
          </div>
        </div>
        <div class="showcase-content">
          <a href="#products" class="showcase-category" data-filter="${p.category}">${p.categoryLabel}</a>
          <a href="#products" data-quickview="${p.id}">
            <h3 class="showcase-title">${p.title}</h3>
          </a>
          <div class="showcase-rating">${renderStarsHTML(p.stars)}</div>
          <div class="price-box">
            <p class="price" data-price="${p.price}">${formatMoney(p.price)}</p>
            <del data-price="${p.oldPrice}">${formatMoney(p.oldPrice)}</del>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function hydrateStaticRatings() {
  document.querySelectorAll('[data-stars]').forEach((el) => {
    const count = parseFloat(el.dataset.stars || '5');
    el.innerHTML = renderStarsHTML(count);
  });
}

/*-----------------------------------*\
  #CART & WISHLIST
\*-----------------------------------*/

function updateBadges() {
  const totalCart = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalWish = state.wishlist.length;

  ['cartCount', 'mobileCartCount'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(totalCart);
  });
  ['wishlistCount', 'mobileWishCount'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(totalWish);
  });
}

function addToCart(productId) {
  const product = findProductById(productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  updateBadges();
  renderDrawer();
  openDrawer('cart');
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
  } else {
    state.wishlist.push(productId);
  }
  updateBadges();
  renderProductGrid();
  if (document.querySelector('[data-drawer]').classList.contains('active') && state.drawerMode === 'wishlist') {
    renderDrawer();
  }
}

function openDrawer(mode) {
  state.drawerMode = mode;
  renderDrawer();
  document.querySelector('[data-drawer]').classList.add('active');
  document.querySelector('[data-overlay]').classList.add('active');
}

function closeDrawer() {
  document.querySelector('[data-drawer]').classList.remove('active');
  document.querySelector('[data-overlay]').classList.remove('active');
}

function renderDrawer() {
  const titleEl = document.getElementById('drawerTitle');
  const bodyEl = document.getElementById('drawerBody');
  const footerEl = document.getElementById('drawerFooter');
  const subtotalEl = document.getElementById('drawerSubtotal');

  if (state.drawerMode === 'cart') {
    titleEl.textContent = 'Shopping Bag';
    footerEl.style.display = 'block';
    if (state.cart.length === 0) {
      bodyEl.innerHTML = `<p class="drawer-empty">Your shopping bag is currently empty. Add items from our store to begin.</p>`;
      subtotalEl.textContent = formatMoney(0);
      return;
    }
    let total = 0;
    bodyEl.innerHTML = state.cart.map((entry) => {
      const p = findProductById(entry.id);
      if (!p) return '';
      total += p.price * entry.qty;
      return `
        <div class="drawer-item">
          <img src="${p.imgDefault}" alt="${p.title}">
          <div class="drawer-item-info">
            <p class="drawer-item-title">${p.title}</p>
            <p class="drawer-item-price">${formatMoney(p.price)}</p>
            <div class="drawer-qty-controls">
              <button class="qty-btn" data-qty-dec="${p.id}" aria-label="Decrease quantity">−</button>
              <span>${entry.qty}</span>
              <button class="qty-btn" data-qty-inc="${p.id}" aria-label="Increase quantity">+</button>
              <button class="drawer-remove-btn" data-remove-cart="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
    subtotalEl.textContent = formatMoney(total);
  } else {
    titleEl.textContent = 'Wishlist';
    footerEl.style.display = 'none';
    if (state.wishlist.length === 0) {
      bodyEl.innerHTML = `<p class="drawer-empty">Your wishlist is empty. Tap the heart icon on any product to save it here.</p>`;
      return;
    }
    bodyEl.innerHTML = state.wishlist.map((id) => {
      const p = findProductById(id);
      if (!p) return '';
      return `
        <div class="drawer-item">
          <img src="${p.imgDefault}" alt="${p.title}">
          <div class="drawer-item-info">
            <p class="drawer-item-title">${p.title}</p>
            <p class="drawer-item-price">${formatMoney(p.price)}</p>
            <div class="drawer-qty-controls">
              <button class="add-cart-btn" style="padding:4px 10px;font-size:11px;" data-move-cart="${p.id}">Add to Bag</button>
              <button class="drawer-remove-btn" data-wish="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
}

/*-----------------------------------*\
  #QUICK VIEW MODAL
\*-----------------------------------*/

let currentQuickViewId = null;

function openQuickView(id) {
  const p = findProductById(id);
  if (!p) return;
  currentQuickViewId = id;
  document.getElementById('qvImage').src = p.imgDefault;
  document.getElementById('qvCategory').textContent = p.categoryLabel || p.category;
  document.getElementById('qvTitle').textContent = p.title;
  document.getElementById('qvRating').innerHTML = renderStarsHTML(p.stars || 5);
  document.getElementById('qvPrice').textContent = formatMoney(p.price);
  document.getElementById('qvOldPrice').textContent = p.oldPrice ? formatMoney(p.oldPrice) : '';
  document.getElementById('qvDesc').textContent = p.desc || 'Premium everyday fashion staple.';

  const wishBtn = document.getElementById('qvWishBtn');
  wishBtn.classList.toggle('active', state.wishlist.includes(id));

  document.querySelector('[data-quickview-modal]').classList.add('active');
}

function closeQuickView() {
  document.querySelector('[data-quickview-modal]').classList.remove('active');
}

/*-----------------------------------*\
  #CURRENCY CONVERSION
\*-----------------------------------*/

function setCurrency(currency) {
  const cfg = CURRENCY_CONFIG[currency] || CURRENCY_CONFIG.usd;
  state.currency = currency in CURRENCY_CONFIG ? currency : 'usd';
  state.rate = cfg.rate;
  state.symbol = cfg.symbol;
  state.locale = cfg.locale;

  const headerSel = document.getElementById('currencySelect');
  const drawerSel = document.getElementById('drawerCurrencySelect');
  if (headerSel) headerSel.value = state.currency;
  if (drawerSel) drawerSel.value = state.currency;

  document.querySelectorAll('[data-price]').forEach((el) => {
    const base = parseFloat(el.dataset.price);
    if (!Number.isNaN(base)) {
      el.textContent = formatMoney(base);
    }
  });

  if (currentQuickViewId && document.querySelector('[data-quickview-modal]')?.classList.contains('active')) {
    const p = findProductById(currentQuickViewId);
    if (p) {
      document.getElementById('qvPrice').textContent = formatMoney(p.price);
      document.getElementById('qvOldPrice').textContent = p.oldPrice ? formatMoney(p.oldPrice) : '';
    }
  }

  renderBestSellers();
  renderMinimalColumn('newArrivalsWrapper', NEW_ARRIVALS);
  renderMinimalColumn('trendingWrapper', TRENDING_ITEMS);
  renderMinimalColumn('topRatedWrapper', TOP_RATED_ITEMS);
  renderProductGrid();
  renderDrawer();
}

/*-----------------------------------*\
  #MODALS, TOAST, ACCORDION, SLIDER
\*-----------------------------------*/

function initUI() {
  // Newsletter modal
  const modal = document.querySelector('[data-modal]');
  const modalCloseBtn = document.querySelector('[data-modal-close]');
  const modalCloseOverlay = document.querySelector('[data-modal-overlay]');
  const closeModal = () => modal.classList.add('closed');

  setTimeout(() => {
    if (!sessionStorage.getItem('shivamMartModalDismissed')) {
      modal.classList.add('active');
    }
  }, 1500);

  modalCloseBtn?.addEventListener('click', () => {
    sessionStorage.setItem('shivamMartModalDismissed', '1');
    closeModal();
  });
  modalCloseOverlay?.addEventListener('click', () => {
    sessionStorage.setItem('shivamMartModalDismissed', '1');
    closeModal();
  });

  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const header = e.target.querySelector('.newsletter-desc');
    header.innerHTML = '<b>Thank you!</b> You are subscribed for exclusive Shivam Mart discounts.';
    e.target.reset();
    setTimeout(() => {
      sessionStorage.setItem('shivamMartModalDismissed', '1');
      closeModal();
    }, 1400);
  });

  // Notification toast
  const toast = document.querySelector('[data-toast]');
  const toastCloseBtn = document.querySelector('[data-toast-close]');
  toastCloseBtn?.addEventListener('click', () => toast.classList.add('closed'));

  let toastIndex = 0;
  setInterval(() => {
    if (toast.classList.contains('closed')) return;
    toastIndex = (toastIndex + 1) % TOAST_EVENTS.length;
    const evt = TOAST_EVENTS[toastIndex];
    document.getElementById('toastImg').src = evt.img;
    document.getElementById('toastTitle').textContent = evt.title;
    document.getElementById('toastTime').textContent = evt.time;
  }, 10000);

  // Mobile menus
  const mobileMenuOpenBtns = document.querySelectorAll('[data-mobile-menu-open-btn]');
  const mobileMenus = document.querySelectorAll('[data-mobile-menu]');
  const mobileMenuCloseBtns = document.querySelectorAll('[data-mobile-menu-close-btn]');
  const overlay = document.querySelector('[data-overlay]');

  const closeAllMenus = () => {
    mobileMenus.forEach((m) => m.classList.remove('active'));
    closeDrawer();
    overlay.classList.remove('active');
  };

  mobileMenuOpenBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const target = mobileMenus[idx] || mobileMenus[0];
      target.classList.add('active');
      overlay.classList.add('active');
    });
  });

  mobileMenuCloseBtns.forEach((btn) => btn.addEventListener('click', closeAllMenus));
  overlay.addEventListener('click', closeAllMenus);

  // Accordions
  const accordionBtns = document.querySelectorAll('[data-accordion-btn]');
  const accordions = document.querySelectorAll('[data-accordion]');

  accordionBtns.forEach((btn, i) => {
    btn.addEventListener('click', function () {
      const isOpen = this.nextElementSibling.classList.contains('active');
      accordions.forEach((acc, j) => {
        if (!isOpen && acc.classList.contains('active')) {
          acc.classList.remove('active');
          accordionBtns[j].classList.remove('active');
        }
      });
      this.nextElementSibling.classList.toggle('active');
      this.classList.toggle('active');
    });
  });

  // Hero slider dots & auto-advance
  const slider = document.getElementById('heroSlider');
  const dots = document.querySelectorAll('.slider-dot');
  let activeSlide = 0;

  const goToSlide = (idx) => {
    activeSlide = idx;
    if (slider) {
      slider.scrollTo({ left: slider.clientWidth * idx, behavior: 'smooth' });
    }
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.slide, 10)));
  });

  slider?.addEventListener('scroll', () => {
    const idx = Math.round(slider.scrollLeft / Math.max(slider.clientWidth, 1));
    if (idx !== activeSlide) {
      activeSlide = idx;
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }
  });

  // Live countdown timer
  let remainingSeconds = 360 * 86400 + 24 * 3600 + 59 * 60;
  const updateCountdowns = () => {
    remainingSeconds = Math.max(0, remainingSeconds - 1);
    const d = Math.floor(remainingSeconds / 86400);
    const h = Math.floor((remainingSeconds % 86400) / 3600);
    const m = Math.floor((remainingSeconds % 3600) / 60);
    const s = remainingSeconds % 60;
    document.querySelectorAll('[data-countdown]').forEach((cd) => {
      cd.querySelector('[data-cd="days"]').textContent = String(d);
      cd.querySelector('[data-cd="hours"]').textContent = String(h).padStart(2, '0');
      cd.querySelector('[data-cd="min"]').textContent = String(m).padStart(2, '0');
      cd.querySelector('[data-cd="sec"]').textContent = String(s).padStart(2, '0');
    });
  };
  setInterval(updateCountdowns, 1000);

  // Currency & language
  document.getElementById('currencySelect')?.addEventListener('change', (e) => setCurrency(e.target.value));
  document.getElementById('drawerCurrencySelect')?.addEventListener('change', (e) => setCurrency(e.target.value));
  document.querySelectorAll('[data-currency]').forEach((el) => {
    el.addEventListener('click', () => {
      setCurrency(el.dataset.currency);
    });
  });

  // Search input & dropdown
  const searchInput = document.getElementById('searchInput');
  const searchDropdown = document.getElementById('searchDropdown');

  const updateSearchDropdown = () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchDropdown.classList.remove('active');
      searchDropdown.innerHTML = '';
      return;
    }
    const matches = PRODUCTS.filter((p) => p.title.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q)).slice(0, 6);
    if (matches.length === 0) {
      searchDropdown.innerHTML = `<div class="search-result-item"><div class="search-result-info"><p class="search-result-title">No products found for "${searchInput.value}"</p></div></div>`;
    } else {
      searchDropdown.innerHTML = matches.map((p) => `
        <div class="search-result-item" data-search-pick="${p.id}">
          <img src="${p.imgDefault}" alt="${p.title}">
          <div class="search-result-info">
            <p class="search-result-title">${p.title}</p>
            <p class="search-result-price">${formatMoney(p.price)}</p>
          </div>
        </div>
      `).join('');
    }
    searchDropdown.classList.add('active');
  };

  searchInput?.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    updateSearchDropdown();
    renderProductGrid();
  });

  document.getElementById('searchBtn')?.addEventListener('click', () => {
    state.searchQuery = searchInput.value;
    renderProductGrid();
    searchDropdown.classList.remove('active');
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-search-container')) {
      searchDropdown?.classList.remove('active');
    }
  });

  // Drawer & Quick view bindings
  document.getElementById('cartOpenBtn')?.addEventListener('click', () => openDrawer('cart'));
  document.getElementById('mobileCartOpenBtn')?.addEventListener('click', () => openDrawer('cart'));
  document.getElementById('wishlistOpenBtn')?.addEventListener('click', () => openDrawer('wishlist'));
  document.getElementById('mobileWishOpenBtn')?.addEventListener('click', () => openDrawer('wishlist'));
  document.getElementById('mobileHomeBtn')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.querySelector('[data-drawer-close]')?.addEventListener('click', closeDrawer);
  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (state.cart.length === 0) return;
    const method = document.getElementById('paymentMethodSelect')?.value || 'Card';
    const totalText = document.getElementById('drawerSubtotal').textContent;
    alert(`Order placed!\nAmount Paid: ${totalText} (${state.currency.toUpperCase()})\nPayment Method: ${method}\nThank you for shopping with Shivam Mart.`);
    state.cart = [];
    updateBadges();
    renderDrawer();
    closeDrawer();
  });

  document.getElementById('accountBtn')?.addEventListener('click', () => {
    modal.classList.remove('closed');
    modal.classList.add('active');
  });

  document.querySelector('[data-quickview-close]')?.addEventListener('click', closeQuickView);
  document.querySelector('[data-quickview-overlay]')?.addEventListener('click', closeQuickView);
  document.getElementById('qvAddCartBtn')?.addEventListener('click', () => {
    if (currentQuickViewId) {
      closeQuickView();
      addToCart(currentQuickViewId);
    }
  });
  document.getElementById('qvWishBtn')?.addEventListener('click', () => {
    if (currentQuickViewId) {
      toggleWishlist(currentQuickViewId);
      document.getElementById('qvWishBtn').classList.toggle('active', state.wishlist.includes(currentQuickViewId));
    }
  });

  document.getElementById('clearFilterBtn')?.addEventListener('click', () => {
    state.activeFilter = 'all';
    state.searchQuery = '';
    if (searchInput) searchInput.value = '';
    renderProductGrid();
  });

  // Global event delegation for dynamic controls
  document.addEventListener('click', (e) => {
    const filterEl = e.target.closest('[data-filter]');
    if (filterEl) {
      state.activeFilter = filterEl.dataset.filter;
      renderProductGrid();
      closeAllMenus();
    }

    const addCartEl = e.target.closest('[data-add-cart]');
    if (addCartEl) {
      addToCart(addCartEl.dataset.addCart);
      return;
    }

    const addFeaturedEl = e.target.closest('[data-add-featured]');
    if (addFeaturedEl) {
      addToCart(addFeaturedEl.dataset.addFeatured);
      return;
    }

    const wishEl = e.target.closest('[data-wish]');
    if (wishEl) {
      toggleWishlist(wishEl.dataset.wish);
      return;
    }

    const qvEl = e.target.closest('[data-quickview]');
    if (qvEl) {
      e.preventDefault();
      openQuickView(qvEl.dataset.quickview);
      return;
    }

    const pickEl = e.target.closest('[data-search-pick]');
    if (pickEl) {
      searchDropdown.classList.remove('active');
      openQuickView(pickEl.dataset.searchPick);
      return;
    }

    const incEl = e.target.closest('[data-qty-inc]');
    if (incEl) {
      const item = state.cart.find((c) => c.id === incEl.dataset.qtyInc);
      if (item) item.qty += 1;
      updateBadges();
      renderDrawer();
      return;
    }

    const decEl = e.target.closest('[data-qty-dec]');
    if (decEl) {
      const idx = state.cart.findIndex((c) => c.id === decEl.dataset.qtyDec);
      if (idx >= 0) {
        if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
        else state.cart.splice(idx, 1);
      }
      updateBadges();
      renderDrawer();
      return;
    }

    const remEl = e.target.closest('[data-remove-cart]');
    if (remEl) {
      state.cart = state.cart.filter((c) => c.id !== remEl.dataset.removeCart);
      updateBadges();
      renderDrawer();
      return;
    }

    const moveEl = e.target.closest('[data-move-cart]');
    if (moveEl) {
      const id = moveEl.dataset.moveCart;
      state.wishlist = state.wishlist.filter((w) => w !== id);
      addToCart(id);
    }
  });
}

/*-----------------------------------*\
  #BOOTSTRAP
\*-----------------------------------*/

document.addEventListener('DOMContentLoaded', () => {
  hydrateStaticRatings();
  renderBestSellers();
  renderMinimalColumn('newArrivalsWrapper', NEW_ARRIVALS);
  renderMinimalColumn('trendingWrapper', TRENDING_ITEMS);
  renderMinimalColumn('topRatedWrapper', TOP_RATED_ITEMS);
  renderProductGrid();
  updateBadges();
  initUI();
});
