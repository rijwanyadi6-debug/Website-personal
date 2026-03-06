// ─── Cursor ───────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animateCursor() {
  rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
  cursorRing.style.left = rx + 'px'; cursorRing.style.top = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();
document.querySelectorAll('button, a, .product-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(2)'; cursorRing.style.transform = 'translate(-50%,-50%) scale(1.5)'; });
  el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; cursorRing.style.transform = 'translate(-50%,-50%) scale(1)'; });
});

// ─── Marquee ──────────────────────────────────────────────
const items = ['Kulit Glowing Alami','✦','Bahan Premium','✦','Dermatologist Tested','✦','Bebas Paraben','✦','Cruelty Free','✦','BPOM Certified','✦','SPF Protection','✦'];
const track = document.getElementById('marqueeTrack');
const repeated = [...items, ...items, ...items].map(t => {
  const el = document.createElement('span');
  el.className = t === '✦' ? 'marquee-dot' : 'marquee-item';
  if (t !== '✦') el.textContent = t;
  return el;
});
repeated.forEach(el => track.appendChild(el));

// ─── Products Data ────────────────────────────────────────
const products = [
  { id: 1, name: 'Luminous Glow Serum', cat: 'Serum', desc: 'Vitamin C 20% + Niacinamide untuk kulit cerah bercahaya', price: 285000, img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80', badge: 'Best Seller', stars: 5 },
  { id: 2, name: 'Hydra-Bloom Moisturizer', cat: 'Moisturizer', desc: 'Hyaluronic Acid & Ceramide untuk hidrasi 24 jam', price: 320000, oldPrice: 395000, img: 'https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=400&q=80', badge: 'Sale', stars: 5 },
  { id: 3, name: 'Velvet Defense SPF50+', cat: 'Sunscreen', desc: 'Perlindungan PA++++ ringan tanpa white cast', price: 195000, img: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80', badge: 'New', stars: 4 },
  { id: 4, name: 'Rose Gold Eye Elixir', cat: 'Eye Care', desc: 'Retinol & Peptide untuk area mata lebih cerah', price: 245000, img: 'https://images.unsplash.com/photo-1583241800698-e8ab01830a15?w=400&q=80', stars: 5 },
  { id: 5, name: 'Petal Soft Cleanser', cat: 'Cleanser', desc: 'Double cleansing formula dengan ekstrak mawar', price: 165000, img: 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=400&q=80', badge: 'New', stars: 4 },
  { id: 6, name: 'Midnight Repair Mask', cat: 'Mask', desc: 'Overnight treatment dengan collagen & argan oil', price: 210000, oldPrice: 250000, img: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=400&q=80', badge: 'Sale', stars: 5 },
  { id: 7, name: 'Crystal Clear Toner', cat: 'Toner', desc: 'AHA/BHA gentle exfoliator untuk pori bersih', price: 155000, img: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80', stars: 4 },
  { id: 8, name: 'Satin Lip Therapy', cat: 'Lip Care', desc: 'Overnight lip mask dengan shea butter & collagen', price: 125000, img: 'https://images.unsplash.com/photo-1586495777744-4e6232bf4508?w=400&q=80', badge: 'Best Seller', stars: 5 },
];

// ─── Render Products ──────────────────────────────────────
const grid = document.getElementById('productsGrid');
products.forEach(p => {
  const badgeHTML = p.badge ? `<div class="product-badge ${p.badge==='New'?'new':p.badge==='Sale'?'sale':''}">${p.badge}</div>` : '';
  const starsHTML = '★'.repeat(p.stars) + '☆'.repeat(5-p.stars);
  const oldPriceHTML = p.oldPrice ? `<span class="product-price-old">Rp ${p.oldPrice.toLocaleString('id')}</span>` : '';
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    ${badgeHTML}
    <img src="${p.img}" class="product-image" alt="${p.name}" loading="lazy"/>
    <div class="product-info">
      <div class="product-category">${p.cat}</div>
      <div class="stars">${[...starsHTML].map(s=>`<span class="star">${s}</span>`).join('')}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-desc">${p.desc}</div>
      <div class="product-footer">
        <div><span class="product-price">Rp ${p.price.toLocaleString('id')}</span>${oldPriceHTML}</div>
        <button class="add-to-cart" onclick="addToCart(${p.id})" title="Tambah ke keranjang">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
        </button>
      </div>
    </div>
  `;
  grid.appendChild(card);
});

// ─── Cart Logic ───────────────────────────────────────────
let cart = {};
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  if (!cart[id]) cart[id] = { ...p, qty: 0 };
  cart[id].qty++;
  updateCart();
  showToast(`✓ ${p.name} ditambahkan ke bag`);
}
function updateCart() {
  const items = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const badge = document.getElementById('cartCountBadge');
  const totalEl = document.getElementById('cartTotal');
  const entries = Object.values(cart).filter(x => x.qty > 0);
  badge.textContent = entries.reduce((a, x) => a + x.qty, 0);
  if (entries.length === 0) {
    items.innerHTML = '<div class="cart-empty">Your bag is beautifully empty.</div>';
    footer.style.display = 'none';
    return;
  }
  footer.style.display = 'block';
  items.innerHTML = entries.map(item => `
    <div class="cart-item">
      <img src="${item.img}" class="cart-item-img" alt="${item.name}"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">Rp ${item.price.toLocaleString('id')}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    </div>
  `).join('');
  const total = entries.reduce((a, x) => a + x.price * x.qty, 0);
  totalEl.textContent = 'Rp ' + total.toLocaleString('id');
}
function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty = Math.max(0, cart[id].qty + delta);
  if (cart[id].qty === 0) delete cart[id];
  updateCart();
}
function openCart() {
  document.getElementById('cartPopup').classList.add('open');
  document.getElementById('overlay').classList.add('show');
}
function closeCart() {
  document.getElementById('cartPopup').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}

// ─── Video ────────────────────────────────────────────────
function toggleVideo(id, btn) {
  const vid = document.getElementById(id);
  if (vid.paused) {
    vid.play();
    btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
  } else {
    vid.pause();
    btn.innerHTML = '<svg width="14" height="16" viewBox="0 0 14 16" fill="white"><path d="M0 0l14 8L0 16V0z"/></svg>';
  }
}

// ─── Toast ────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ─── Newsletter ───────────────────────────────────────────
function subscribeNewsletter() {
  const email = document.getElementById('emailInput').value.trim();
  if (!email || !email.includes('@')) { showToast('Masukkan email yang valid'); return; }
  document.getElementById('emailInput').value = '';
  showToast('🌸 Terima kasih! Diskon 15% sudah dikirim ke email Anda');
}

// ─── Scroll Reveal ────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }});
}, { threshold: 0.1 });
document.querySelectorAll('.product-card, .testimonial-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.4s';
  observer.observe(el);
});