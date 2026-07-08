// header scroll shadow
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  });

  // reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // product data
  const products = [
    { name: "Hijab Pashmina Ceruty", price: 92000, desc: "Pashmina ceruty premium dengan jatuhan lembut, adem dipakai seharian, dan tidak mudah kusut.", colors: ["Dusty Rose","Sage","Cream","Mocha"], rating: 4.9, reviews: 328, sold: 1200, image: "https://down-id.img.susercontent.com/file/id-11134207-822wq-mpqb1t2mjgg17d.webp" },
    { name: "Inner Ninja Premium", price: 85000, desc: "Inner ninja bahan rajut adem, menyerap keringat, pas untuk dipakai di bawah hijab segi empat maupun pashmina.", colors: ["Hitam","Cream","Coklat"], rating: 4.8, reviews: 512, sold: 2100, image: "https://down-id.img.susercontent.com/file/id-11134207-822wr-mlq3lc7imsjo6e.webp" },
    { name: "Hijab Segi Empat Voal", price: 98000, desc: "Voal premium anti transparan, ringan, dan mudah dibentuk untuk berbagai gaya hijab.", colors: ["Blush","Sage","Gold","Ivory"], rating: 5.0, reviews: 246, sold: 890, image: "https://down-id.img.susercontent.com/file/sg-11134201-824ga-mf83e0f0kyku2f.webp" },
    { name: "Bergo Instan Rabbani Style", price: 89000, desc: "Bergo instan praktis tanpa peniti, cocok untuk aktivitas harian maupun kerja.", colors: ["Hitam","Navy","Dusty Rose"], rating: 4.7, reviews: 189, sold: 760, image: "https://down-id.img.susercontent.com/file/id-11134207-7r98p-lvzorblyxc8eb0.webp" },
    { name: "Hijab Pashmina Diamond Italiano", price: 105000, desc: "Pashmina diamond italiano dengan tekstur mewah dan warna yang tidak mudah pudar.", colors: ["Coklat","Sage","Cream"], rating: 4.9, reviews: 401, sold: 1500, image: "https://down-id.img.susercontent.com/file/3acca2ca6f6d53188a3a98164c190741.webp" },
    { name: "Ciput Antem Rajut", price: 82000, desc: "Ciput rajut anti tembus, nyaman dipakai lama, cocok untuk menopang berbagai model hijab.", colors: ["Hitam","Cream"], rating: 4.8, reviews: 275, sold: 980, image: "https://down-id.img.susercontent.com/file/id-11134207-822wo-mot4bknpalfv12.webp" },
    { name: "Hijab Syar'i Jersey Premium", price: 110000, desc: "Hijab syar'i bahan jersey premium, lebar dan menutup sempurna dengan jatuhan rapi.", colors: ["Sage","Blush","Mocha","Ivory"], rating: 4.9, reviews: 163, sold: 540, image: "https://down-id.img.susercontent.com/file/id-11134207-7qul7-lisv5wxgkfwb3e.webp" },
    { name: "Manset Kaos Premium", price: 84000, desc: "Manset kaos lengan panjang, bahan adem dan stretch, pas untuk melengkapi outfit modest.", colors: ["Hitam","Cream","Coklat","Navy"], rating: 4.7, reviews: 220, sold: 690, image: "https://down-id.img.susercontent.com/file/id-11134207-8224o-mhrviero5y4i38.webp" }
  ];

  // ---------- OrderOnline embed configuration ----------
  // Akun OrderOnline kamu (sama untuk semua produk)
  const orderOnlineAccount = { username: 'rosa', accountId: '5f17ee268dcbdb1b55498d78' };

  // PENTING: productId & variantId di bawah ini masih memakai contoh embed yang kamu berikan
  // (semuanya sama). Ganti nilai productId/variantId tiap baris dengan ID embed produk
  // masing-masing dari dashboard OrderOnline kamu (Produk > Embed) supaya form pemesanan
  // yang muncul benar-benar sesuai dengan produk yang diklik.
  const orderOnlineIds = [
    { productId: '6a4ddb1470174a69a401cf9d', variantId: '6a4ddb1470174a69a401cf9e' }, // Hijab Pashmina Ceruty
    { productId: '6a4ddb1470174a69a401cf9d', variantId: '6a4ddb1470174a69a401cf9e' }, // Inner Ninja Premium
    { productId: '6a4ddb1470174a69a401cf9d', variantId: '6a4ddb1470174a69a401cf9e' }, // Hijab Segi Empat Voal
    { productId: '6a4ddb1470174a69a401cf9d', variantId: '6a4ddb1470174a69a401cf9e' }, // Bergo Instan Rabbani Style
    { productId: '6a4ddb1470174a69a401cf9d', variantId: '6a4ddb1470174a69a401cf9e' }, // Hijab Pashmina Diamond Italiano
    { productId: '6a4ddb1470174a69a401cf9d', variantId: '6a4ddb1470174a69a401cf9e' }, // Ciput Antem Rajut
    { productId: '6a4ddb1470174a69a401cf9d', variantId: '6a4ddb1470174a69a401cf9e' }, // Hijab Syar'i Jersey Premium
    { productId: '6a4ddb1470174a69a401cf9d', variantId: '6a4ddb1470174a69a401cf9e' }  // Manset Kaos Premium
  ];

  function xLogErrorSafe(error){
    try{
      const req = new XMLHttpRequest();
      const payload = JSON.stringify({ url: document.location.href, line: error.line, stack: error.stack });
      const params = 'message=' + encodeURIComponent(error.name) + '&payload=' + encodeURIComponent(payload) + '&type=embed&level=error';
      req.open('POST', 'https://api.orderonline.id/log', true);
      req.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
      req.send(params);
    }catch(e){ /* silent */ }
  }

  function loadOrderOnlineEmbedScript(){
    (function(w, d, e, v, id, t, s) {
      if (d.getElementById(id)) return;
      t = d.createElement(e); t.async = true; t.src = v; t.id = id;
      s = d.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://cdn.orderonline.id/js/embed-v2-slim.min.js?v=8.0.2', 'oo-embed-js');
  }

  function ensureOrderOnlineReady(callback){
    if (!window.ooe){
      window.ooe = function(){ window.ooe.callMethod ? window.ooe.callMethod.apply(window.ooe, arguments) : window.ooe.queue.push(arguments); };
      window._ooe = window.ooe;
      window.ooe.push = window.ooe;
      window.ooe.loaded = true;
      window.ooe.version = '8.0.2';
      window.ooe.queue = [];
    }
    if (!window.jQuery){
      (function(w, d, e, v, id, t, s) {
        if (d.getElementById(id)) { callback(); return; }
        t = d.createElement(e); t.async = true; t.src = v; t.id = id;
        t.addEventListener('load', function(){ loadOrderOnlineEmbedScript(); callback(); });
        s = d.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://cdn.orderonline.id/js/vendor/jquery.min.js', 'oo-embed-jquery');
    } else {
      loadOrderOnlineEmbedScript();
      callback();
    }
  }

  function renderOrderOnlineForm(container, product, index){
    const ids = orderOnlineIds[index];
    const formId = `oo-embed-form-${index}-${Date.now()}`;
    container.innerHTML = `<div class="ooef">
        <form class="orderonline-embed-form" data-username="${orderOnlineAccount.username}" data-product-slug="prod-${index}-embed" data-product-id="${ids.productId}" id="${formId}" data-origin="orderonline">
          <div class="ooef-loader"><div role="status" aria-live="polite"><div>Memuat form pemesanan...</div></div></div>
        </form>
      </div>`;
    try{
      ensureOrderOnlineReady(function(){
        window.ooe('setup', 'redirect', `https://${orderOnlineAccount.username}.orderonline.id`);
        window.ooe('init', orderOnlineAccount.accountId, ids.productId, ids.variantId, formId, {
          mode: 'page',
          action: 'Klik untuk pemesanan',
          title: product.name,
          triggerPixel: true,
          triggerGtm: false
        });
      });
    }catch(e){ xLogErrorSafe(e); }
  }

  function formatSold(n){
    return n >= 1000 ? (n/1000).toFixed(1).replace('.0','') + 'rb terjual' : n + ' terjual';
  }
  const starIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.2 6.6H21l-5.6 4 2.1 6.6L12 16.3l-5.5 3.9 2.1-6.6L3 9.6h6.8L12 3Z"/></svg>`;

  const grid = document.getElementById('productGrid');
  products.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card reveal';
    card.style.transitionDelay = (i % 4) * 0.06 + 's';
    card.innerHTML = `
      <div class="product-thumb"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
      <div class="product-body">
        <h4>${p.name}</h4>
        <div class="rating-row">
          <span class="rating-stars">${starIcon}${p.rating.toFixed(1)}</span>
          <span class="rating-dot">·</span>
          <span class="rating-reviews">${p.reviews} ulasan</span>
          <span class="rating-dot">·</span>
          <span class="rating-sold">${formatSold(p.sold)}</span>
        </div>
        <div class="price">Rp${p.price.toLocaleString('id-ID')}</div>
        <button type="button" class="product-cta" data-index="${i}">
          Lihat Produk
          <svg viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <span class="product-badge">Shopee Partner</span>
      </div>`;
    grid.appendChild(card);
  });
  document.querySelectorAll('#productGrid .reveal').forEach(el => io.observe(el));

  // ---------- PRODUCT ORDER MODAL ----------
  const overlay = document.getElementById('modalOverlay');
  const modalThumb = document.getElementById('modalThumb');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc = document.getElementById('modalDesc');
  const modalColors = document.getElementById('modalColors');
  const modalEmbedWrap = document.getElementById('modalEmbedWrap');

  let currentProduct = null;

  function formatRp(n){ return 'Rp' + n.toLocaleString('id-ID'); }

  function openProductModal(i){
    currentProduct = products[i];

    modalThumb.innerHTML = `<img src="${currentProduct.image}" alt="${currentProduct.name}">`;
    modalTitle.textContent = currentProduct.name;
    document.getElementById('modalRating').innerHTML =
      `<span class="rating-stars">${starIcon}${currentProduct.rating.toFixed(1)}</span><span class="rating-dot">·</span><span class="rating-reviews">${currentProduct.reviews} ulasan</span><span class="rating-dot">·</span><span class="rating-sold">${formatSold(currentProduct.sold)}</span>`;
    modalPrice.textContent = formatRp(currentProduct.price);
    modalDesc.textContent = currentProduct.desc;
    modalColors.innerHTML = currentProduct.colors.map(c => `<span class="variant-pill">${c}</span>`).join('');

    renderOrderOnlineForm(modalEmbedWrap, currentProduct, i);

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal(){
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.product-cta');
    if (!btn) return;
    openProductModal(Number(btn.dataset.index));
  });

  document.getElementById('modalClose').addEventListener('click', closeProductModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeProductModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeProductModal(); });

  // testimonials
  const testimonials = [
    { name: "Aisyah", city: "Surabaya", quote: "Bahannya adem dan jatuhnya bagus banget, jadi favorit dipakai kerja setiap hari." },
    { name: "Fathia", city: "Bandung", quote: "Pengiriman cepat, packing rapi, dan kualitas jauh di atas harga. Repeat order terus!" },
    { name: "Nabila", city: "Jakarta", quote: "Warnanya sesuai foto, adminnya juga ramah banget waktu tanya-tanya soal ukuran." }
  ];
  const stars = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.2 6.6H21l-5.6 4 2.1 6.6L12 16.3l-5.5 3.9 2.1-6.6L3 9.6h6.8L12 3Z"/></svg>`;
  const testiGrid = document.getElementById('testiGrid');
  testimonials.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'testi-card reveal';
    card.style.transitionDelay = (i * 0.08) + 's';
    card.innerHTML = `
      <div class="stars">${stars.repeat(5)}</div>
      <p class="quote">"${t.quote}"</p>
      <div class="testi-person">
        <div class="avatar">${t.name[0]}</div>
        <div>
          <div class="name">${t.name}</div>
          <div class="city">${t.city}</div>
        </div>
      </div>`;
    testiGrid.appendChild(card);
  });
  document.querySelectorAll('#testiGrid .reveal').forEach(el => io.observe(el));
