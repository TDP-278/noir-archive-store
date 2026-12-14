/**
 * ============================================================================
 * NOIR ARCHIVE — Cinematic Noir E-Commerce Frontend + Google Sheets API Client
 * ============================================================================
 * Runtime Modes (Auto-Detected):
 *   1. GAS_NATIVE : Inside Google Apps Script Web App (google.script.run)
 *   2. GAS_REST   : External HTML connected to deployed GAS Web App URL (fetch)
 *   3. LOCAL_DEMO : Local preview with localStorage persistence (zero setup)
 * ============================================================================
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * CONFIGURATION & DEMO SEED DATA
   * -------------------------------------------------------------------------- */
  var STORAGE_KEYS = {
    CART: 'noir_archive_cart_v1',
    API_URL: 'noir_archive_gas_api_url_v1',
    DEMO_DB: 'noir_archive_demo_db_v1'
  };

  // Optional: Hardcode your deployed Apps Script Web App URL here if hosting standalone:
  // e.g. 'https://script.google.com/macros/s/AKfycb.../exec'
  var DEFAULT_GAS_API_URL =
    'https://script.google.com/macros/s/AKfycbxfy2HrpVl8xkBysraabEorrANDw8x0OU1zOE1igeJ5-uUz01ib7ESyQOwGMRm1aQLZsw/exec';

  var FALLBACK_IMG_SVG =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Crect width='800' height='500' fill='%2318181b'/%3E%3Crect x='340' y='170' width='120' height='160' fill='none' stroke='%23444' stroke-width='2'/%3E%3Ctext x='400' y='380' fill='%23666' font-family='monospace' font-size='14' text-anchor='middle'%3ENOIR ARCHIVE OBJECT%3C/text%3E%3C/svg%3E";

  var DEFAULT_DEMO_SETTINGS = {
    storeName: 'NOIR ARCHIVE',
    currency: 'THB',
    currencySymbol: '฿',
    shippingFee: 150,
    freeShippingThreshold: 10000,
    contactEmail: 'studio@noirarchive.co',
    promptpayId: '081-234-5678',
    bankInfo: 'KBANK 012-3-45678-9 (NOIR ARCHIVE STUDIO)',
    heroImageUrl: 'assets/hero-noir.jpg',
    adminPin: '1234'
  };

  var DEFAULT_DEMO_PRODUCTS = [
    {
      id: 'PRD-001',
      sku: 'NR-TM-01',
      name: 'MONOLITH CHRONOGRAPH',
      category: 'TIMEPIECES',
      price: 24500,
      stock: 8,
      variants: ['Obsidian DLC', 'Brushed Titanium'],
      imageUrl: 'assets/prod-watch.jpg',
      description:
        'นาฬิกาข้อมือสถาปัตยกรรมตัวเรือนไทเทเนียมเคลือบ DLC สีดำด้าน ขอบตัวเรือนตัดเหลี่ยมคมกริบ หน้าปัดกระจกแซฟไฟร์เคลือบกันแสงสะท้อนระดับแกลเลอรี',
      specs: [
        'Case: 40mm Grade 5 Titanium',
        'Movement: Automatic 72h Reserve',
        'Water Resistance: 100M',
        'Finish: Bead-Blasted Noir DLC'
      ],
      featured: true,
      status: 'ACTIVE',
      createdAt: '2026-12-01T10:00:00+07:00'
    },
    {
      id: 'PRD-002',
      sku: 'NR-AU-02',
      name: 'PHANTOM PLANAR-01',
      category: 'AUDIO',
      price: 18900,
      stock: 12,
      variants: ['Matte Black', 'Anodized Slate'],
      imageUrl: 'assets/prod-headphones.jpg',
      description:
        'หูฟังออดิโอไฟล์ไดรเวอร์ Planar Magnetic โครงอะลูมิเนียม CNC สีดำด้าน มอบมิติเสียงเที่ยงตรงระดับสตูดิโอพร้อมความเงียบสงบดุจห้องแกลเลอรี',
      specs: [
        'Driver: 90mm Planar Magnetic',
        'Impedance: 32 Ohm',
        'Frame: CNC Anodized Aluminum',
        'Cable: Braided 4.4mm + 3.5mm'
      ],
      featured: true,
      status: 'ACTIVE',
      createdAt: '2026-12-02T10:00:00+07:00'
    },
    {
      id: 'PRD-003',
      sku: 'NR-LT-03',
      name: 'OBELISK STUDIO LAMP',
      category: 'LIGHTING',
      price: 12400,
      stock: 6,
      variants: ['Smoked Glass', 'Raw Aluminum'],
      imageUrl: 'assets/prod-lamp.jpg',
      description:
        'โคมไฟตั้งโต๊ะทรงโมโนลิธสไตล์ Brutalist ขึ้นรูปจากเหล็กชุบอโนไดซ์และกระจกรมดำ ให้ลำแสงอุ่นนุ่มนวลที่ช่วยขับเน้นเงาและพื้นผิวภายในห้อง',
      specs: [
        'Material: Machined Steel & Smoked Glass',
        'Light: 2700K High-CRI 97+ LED',
        'Dimmer: Touch-Stepless',
        'Height: 380mm'
      ],
      featured: true,
      status: 'ACTIVE',
      createdAt: '2026-12-03T10:00:00+07:00'
    },
    {
      id: 'PRD-004',
      sku: 'NR-OB-04',
      name: 'BASALT FLUTED VESSEL',
      category: 'OBJECTS',
      price: 6800,
      stock: 15,
      variants: ['Volcanic Matte', 'Ash Glaze'],
      imageUrl: 'assets/prod-vessel.jpg',
      description:
        'แจกันประติมากรรมเซรามิกดินภูเขาไฟเผาอุณหภูมิสูง พื้นผิวเซาะร่องแนวตั้งคมกริบ ผลิตจำนวนจำกัดทีละชิ้นโดยช่างฝีมือสตูดิโอ',
      specs: [
        'Material: High-Fired Volcanic Stoneware',
        'Height: 295mm',
        'Edition: Numbered Batch 01',
        'Origin: Handcrafted Studio Piece'
      ],
      featured: true,
      status: 'ACTIVE',
      createdAt: '2026-12-04T10:00:00+07:00'
    },
    {
      id: 'PRD-005',
      sku: 'NR-AP-05',
      name: 'ARCHITECTURAL OVERCOAT',
      category: 'APPAREL',
      price: 29000,
      stock: 4,
      variants: ['Size S', 'Size M', 'Size L'],
      imageUrl: 'assets/prod-coat.jpg',
      description:
        'เสื้อโค้ตวูลน้ำหนักแน่นตัดเย็บโครงไหล่คมเฉียบแบบสถาปัตยกรรม ซับในผ้าคิวโปรสีดำสนิท ดีไซน์ไร้กระดุมโชว์เพื่อเส้นสายที่เรียบนิ่งที่สุด',
      specs: [
        'Fabric: 100% 620gsm Virgin Wool',
        'Lining: Japanese Cupro',
        'Closure: Concealed Horn Buttons',
        'Fit: Structured Architectural'
      ],
      featured: true,
      status: 'ACTIVE',
      createdAt: '2026-12-05T10:00:00+07:00'
    },
    {
      id: 'PRD-006',
      sku: 'NR-OB-06',
      name: 'NOCTURNE CRYSTAL CARAFE',
      category: 'OBJECTS',
      price: 4900,
      stock: 19,
      variants: ['Smoked Charcoal', 'Clear Obsidian'],
      imageUrl: 'assets/prod-carafe.jpg',
      description:
        'เหยือกคริสตัลเป่ามือสีเทารมควันพร้อมแก้วทรงกระบอกฐานหนา เส้นสายเรขาคณิตคมชัด เล่นแสงเงาอย่างงดงามบนโต๊ะหินแกรนิต',
      specs: [
        'Material: Lead-Free Smoked Crystal',
        'Capacity: 950ml + 280ml Glass',
        'Technique: Mouth-Blown',
        'Care: Hand Wash Recommended'
      ],
      featured: true,
      status: 'ACTIVE',
      createdAt: '2026-12-06T10:00:00+07:00'
    }
  ];

  /* --------------------------------------------------------------------------
   * APPLICATION STATE
   * -------------------------------------------------------------------------- */
  var state = {
    mode: 'LOCAL_DEMO', // 'GAS_NATIVE' | 'GAS_REST' | 'LOCAL_DEMO'
    gasApiUrl: '',
    settings: cloneObj(DEFAULT_DEMO_SETTINGS),
    products: [],
    categories: [],
    activeCategory: 'ALL',
    searchQuery: '',
    sortBy: 'featured',
    cart: [],
    drawerStep: 'bag', // 'bag' | 'checkout' | 'receipt'
    lastReceipt: null,
    selectedProduct: null,
    selectedVariant: '',
    selectedQty: 1,
    activeModal: null, // 'product' | 'track' | 'inquiry' | 'admin' | null
    isCartOpen: false,
    adminTab: 'orders', // 'orders' | 'products' | 'inquiries' | 'api'
    adminPin: '',
    adminData: null,
    editingProductId: null
  };

  /* --------------------------------------------------------------------------
   * LOCAL DEMO DATABASE ENGINE (Mirrors Code.gs Logic 1:1)
   * -------------------------------------------------------------------------- */
  var DemoDB = {
    load: function () {
      try {
        var raw = localStorage.getItem(STORAGE_KEYS.DEMO_DB);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.products)) {
            return parsed;
          }
        }
      } catch (e) {
        // Ignore storage errors
      }
      var seed = {
        settings: cloneObj(DEFAULT_DEMO_SETTINGS),
        products: cloneObj(DEFAULT_DEMO_PRODUCTS),
        orders: [
          {
            orderId: 'NR-20261214-0001',
            createdAt: '2026-12-14T11:30:00+07:00',
            customerName: 'กิตติภพ วัฒนากูล',
            phone: '089-456-7890',
            email: 'kittiphop@example.com',
            address: '88/12 ถนนสุขุมวิท แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพฯ 10110',
            paymentMethod: 'PROMPTPAY',
            note: 'ส่งช่วงบ่ายหลัง 13:00 น.',
            subtotal: 24500,
            shipping: 0,
            total: 24500,
            status: 'PREPARING',
            items: [
              {
                productId: 'PRD-001',
                sku: 'NR-TM-01',
                name: 'MONOLITH CHRONOGRAPH',
                variant: 'Obsidian DLC',
                unitPrice: 24500,
                quantity: 1,
                lineTotal: 24500
              }
            ]
          }
        ],
        inquiries: []
      };
      this.save(seed);
      return seed;
    },
    save: function (db) {
      try {
        localStorage.setItem(STORAGE_KEYS.DEMO_DB, JSON.stringify(db));
      } catch (e) {
        // Ignore quota errors
      }
    },
    reset: function () {
      try {
        localStorage.removeItem(STORAGE_KEYS.DEMO_DB);
      } catch (e) {
        // Ignore
      }
      return this.load();
    }
  };

  /* --------------------------------------------------------------------------
   * UNIFIED GOOGLE SHEETS API CLIENT
   * -------------------------------------------------------------------------- */
  var ApiClient = {
    detectMode: function () {
      if (typeof window.google !== 'undefined' && window.google.script && window.google.script.run) {
        state.mode = 'GAS_NATIVE';
        state.gasApiUrl = '';
        return state.mode;
      }
      var savedUrl = '';
      try {
        savedUrl = localStorage.getItem(STORAGE_KEYS.API_URL) || '';
      } catch (e) {
        savedUrl = '';
      }
      state.gasApiUrl = (savedUrl || DEFAULT_GAS_API_URL || '').trim();
      state.mode = state.gasApiUrl ? 'GAS_REST' : 'LOCAL_DEMO';
      return state.mode;
    },

    callGasNative: function (fnName, args) {
      return new Promise(function (resolve, reject) {
        try {
          var runner = window.google.script.run
            .withSuccessHandler(function (res) {
              resolve(res);
            })
            .withFailureHandler(function (err) {
              reject(new Error(err && err.message ? err.message : String(err)));
            });
          runner[fnName].apply(runner, args || []);
        } catch (err) {
          reject(err);
        }
      });
    },

    fetchGasGet: function (action, params) {
      var qs = new URLSearchParams(Object.assign({ action: action }, params || {})).toString();
      var sep = state.gasApiUrl.indexOf('?') === -1 ? '?' : '&';
      return fetch(state.gasApiUrl + sep + qs, { method: 'GET', redirect: 'follow' })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        });
    },

    fetchGasPost: function (action, body) {
      // Uses text/plain so browsers skip CORS OPTIONS preflight against Apps Script
      return fetch(state.gasApiUrl, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(Object.assign({ action: action }, body || {}))
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      });
    },

    pingRemoteUrl: function (url) {
      var clean = String(url || '').trim();
      if (!clean) return Promise.reject(new Error('กรุณาระบุ Google Apps Script Web App URL'));
      var sep = clean.indexOf('?') === -1 ? '?' : '&';
      return fetch(clean + sep + 'action=ping', { method: 'GET', redirect: 'follow' }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      });
    },

    bootstrap: function () {
      this.detectMode();
      if (state.mode === 'GAS_NATIVE') {
        return this.callGasNative('apiBootstrap');
      }
      if (state.mode === 'GAS_REST') {
        return this.fetchGasGet('bootstrap');
      }
      var db = DemoDB.load();
      var activeProducts = db.products.filter(function (p) {
        return String(p.status || 'ACTIVE').toUpperCase() === 'ACTIVE';
      });
      var cats = uniqueCategories(activeProducts);
      return Promise.resolve({
        ok: true,
        mode: 'LOCAL_DEMO',
        settings: db.settings,
        products: activeProducts,
        categories: cats
      });
    },

    createOrder: function (payload) {
      if (state.mode === 'GAS_NATIVE') {
        return this.callGasNative('apiCreateOrder', [payload]);
      }
      if (state.mode === 'GAS_REST') {
        return this.fetchGasPost('createOrder', { payload: payload });
      }
      // Local Demo order processing
      var db = DemoDB.load();
      var validated = [];
      var subtotal = 0;

      for (var i = 0; i < payload.items.length; i++) {
        var reqItem = payload.items[i];
        var prod = db.products.find(function (p) { return p.id === reqItem.productId; });
        if (!prod) return Promise.resolve({ ok: false, error: 'ไม่พบสินค้าในระบบ' });
        if (prod.stock < reqItem.quantity) {
          return Promise.resolve({
            ok: false,
            error: 'สินค้า "' + prod.name + '" คงเหลือไม่เพียงพอ (เหลือ ' + prod.stock + ' ชิ้น)'
          });
        }
        var lineTotal = prod.price * reqItem.quantity;
        subtotal += lineTotal;
        validated.push({
          productId: prod.id,
          sku: prod.sku,
          name: prod.name,
          variant: reqItem.variant || 'Standard',
          unitPrice: prod.price,
          quantity: reqItem.quantity,
          lineTotal: lineTotal
        });
      }

      // Deduct stock
      validated.forEach(function (it) {
        var p = db.products.find(function (x) { return x.id === it.productId; });
        if (p) p.stock = Math.max(0, p.stock - it.quantity);
      });

      var shipping =
        db.settings.freeShippingThreshold > 0 && subtotal >= db.settings.freeShippingThreshold
          ? 0
          : db.settings.shippingFee;
      var total = subtotal + shipping;
      var now = new Date();
      var ymd =
        now.getFullYear() +
        String(now.getMonth() + 1).padStart(2, '0') +
        String(now.getDate()).padStart(2, '0');
      var orderId = 'NR-' + ymd + '-' + String(db.orders.length + 1).padStart(4, '0');

      var order = {
        orderId: orderId,
        createdAt: now.toISOString(),
        customerName: payload.customerName,
        phone: payload.phone,
        email: payload.email || '',
        address: payload.address,
        paymentMethod: payload.paymentMethod || 'PROMPTPAY',
        note: payload.note || '',
        subtotal: subtotal,
        shipping: shipping,
        total: total,
        status: 'PENDING',
        items: validated
      };
      db.orders.push(order);
      DemoDB.save(db);
      return Promise.resolve({
        ok: true,
        order: order,
        paymentInfo: {
          promptpayId: db.settings.promptpayId,
          bankInfo: db.settings.bankInfo
        }
      });
    },

    trackOrder: function (orderId, phone) {
      if (state.mode === 'GAS_NATIVE') {
        return this.callGasNative('apiTrackOrder', [orderId, phone]);
      }
      if (state.mode === 'GAS_REST') {
        return this.fetchGasGet('trackOrder', { orderId: orderId, phone: phone });
      }
      var db = DemoDB.load();
      var target = String(orderId || '').trim().toUpperCase();
      var cleanPhone = String(phone || '').replace(/\D/g, '');
      var match = db.orders.find(function (o) {
        return String(o.orderId).toUpperCase() === target;
      });
      if (!match) {
        return Promise.resolve({ ok: false, error: 'ไม่พบคำสั่งซื้อหมายเลข ' + target });
      }
      if (cleanPhone) {
        var rowPhone = String(match.phone || '').replace(/\D/g, '');
        var okPhone =
          rowPhone === cleanPhone || (cleanPhone.length >= 4 && rowPhone.slice(-4) === cleanPhone.slice(-4));
        if (!okPhone) {
          return Promise.resolve({ ok: false, error: 'เบอร์โทรศัพท์ไม่ตรงกับข้อมูลคำสั่งซื้อนี้' });
        }
      }
      return Promise.resolve({ ok: true, order: match });
    },

    submitInquiry: function (payload) {
      if (state.mode === 'GAS_NATIVE') {
        return this.callGasNative('apiSubmitInquiry', [payload]);
      }
      if (state.mode === 'GAS_REST') {
        return this.fetchGasPost('submitInquiry', { payload: payload });
      }
      var db = DemoDB.load();
      var inq = {
        inquiryId: 'INQ-' + Date.now().toString().slice(-6),
        createdAt: new Date().toISOString(),
        name: payload.name,
        email: payload.email,
        phone: payload.phone || '',
        subject: payload.subject || 'Bespoke Project',
        message: payload.message,
        status: 'NEW'
      };
      db.inquiries.push(inq);
      DemoDB.save(db);
      return Promise.resolve({ ok: true, inquiryId: inq.inquiryId });
    },

    adminDashboard: function (pin) {
      if (state.mode === 'GAS_NATIVE') {
        return this.callGasNative('apiAdminDashboard', [pin]);
      }
      if (state.mode === 'GAS_REST') {
        return this.fetchGasPost('adminDashboard', { pin: pin });
      }
      var db = DemoDB.load();
      if (String(pin || '').trim() !== String(db.settings.adminPin || '1234')) {
        return Promise.resolve({ ok: false, error: 'รหัส PIN ไม่ถูกต้อง (ค่าเริ่มต้น: 1234)' });
      }
      var orders = db.orders.slice().reverse();
      var totalRevenue = orders.reduce(function (acc, o) {
        return o.status !== 'CANCELLED' ? acc + (Number(o.total) || 0) : acc;
      }, 0);
      var pendingOrders = orders.filter(function (o) {
        return o.status === 'PENDING' || o.status === 'PAID';
      }).length;
      var lowStockCount = db.products.filter(function (p) {
        return p.status === 'ACTIVE' && p.stock <= 5;
      }).length;
      return Promise.resolve({
        ok: true,
        stats: {
          totalRevenue: totalRevenue,
          totalOrders: orders.length,
          pendingOrders: pendingOrders,
          totalProducts: db.products.length,
          lowStockCount: lowStockCount,
          totalInquiries: db.inquiries.length
        },
        orders: orders,
        products: db.products,
        inquiries: db.inquiries.slice().reverse(),
        settings: db.settings
      });
    },

    adminUpdateOrderStatus: function (pin, orderId, newStatus) {
      if (state.mode === 'GAS_NATIVE') {
        return this.callGasNative('apiAdminUpdateOrderStatus', [pin, orderId, newStatus]);
      }
      if (state.mode === 'GAS_REST') {
        return this.fetchGasPost('updateOrderStatus', { pin: pin, orderId: orderId, status: newStatus });
      }
      var db = DemoDB.load();
      var order = db.orders.find(function (o) { return o.orderId === orderId; });
      if (!order) return Promise.resolve({ ok: false, error: 'ไม่พบออเดอร์' });
      var prev = order.status;
      order.status = newStatus;
      if (prev !== 'CANCELLED' && newStatus === 'CANCELLED') {
        (order.items || []).forEach(function (it) {
          var p = db.products.find(function (x) { return x.id === it.productId; });
          if (p) p.stock += Number(it.quantity) || 0;
        });
      }
      DemoDB.save(db);
      return Promise.resolve({ ok: true, orderId: orderId, status: newStatus });
    },

    adminSaveProduct: function (pin, product) {
      if (state.mode === 'GAS_NATIVE') {
        return this.callGasNative('apiAdminSaveProduct', [pin, product]);
      }
      if (state.mode === 'GAS_REST') {
        return this.fetchGasPost('saveProduct', { pin: pin, product: product });
      }
      var db = DemoDB.load();
      var variants = Array.isArray(product.variants)
        ? product.variants
        : String(product.variants || 'Standard')
            .split('|')
            .map(function (v) { return v.trim(); })
            .filter(Boolean);
      var specs = Array.isArray(product.specs)
        ? product.specs
        : String(product.specs || '')
            .split('|')
            .map(function (v) { return v.trim(); })
            .filter(Boolean);

      var idx = product.id
        ? db.products.findIndex(function (p) { return p.id === product.id; })
        : -1;
      var saved = {
        id: product.id || 'PRD-' + String(db.products.length + 1).padStart(3, '0') + '-' + Math.floor(100 + Math.random() * 900),
        sku: String(product.sku || 'NR-NEW').toUpperCase(),
        name: String(product.name || '').trim(),
        category: String(product.category || 'OBJECTS').toUpperCase(),
        price: Math.max(0, Number(product.price) || 0),
        stock: Math.max(0, parseInt(product.stock, 10) || 0),
        variants: variants.length ? variants : ['Standard'],
        imageUrl: normalizeImageUrl(product.imageUrl || ''),
        description: String(product.description || '').trim(),
        specs: specs,
        featured: true,
        status: String(product.status || 'ACTIVE').toUpperCase(),
        createdAt: idx >= 0 ? db.products[idx].createdAt : new Date().toISOString()
      };
      if (idx >= 0) {
        db.products[idx] = saved;
      } else {
        db.products.push(saved);
      }
      DemoDB.save(db);
      return Promise.resolve({ ok: true, product: saved });
    },

    adminDeleteProduct: function (pin, productId) {
      if (state.mode === 'GAS_NATIVE') {
        return this.callGasNative('apiAdminDeleteProduct', [pin, productId]);
      }
      if (state.mode === 'GAS_REST') {
        return this.fetchGasPost('deleteProduct', { pin: pin, productId: productId });
      }
      var db = DemoDB.load();
      db.products = db.products.filter(function (p) { return p.id !== productId; });
      DemoDB.save(db);
      return Promise.resolve({ ok: true, deletedId: productId });
    }
  };

  /* --------------------------------------------------------------------------
   * SCROLL-LINKED DEPTH ENGINE (Replicates Framer Motion useScroll Transforms)
   * -------------------------------------------------------------------------- */
  function initScrollChoreography() {
    var heroSection = document.getElementById('heroSection');
    var heroBg = document.getElementById('heroBgImage');
    var heroZoomHeader = document.getElementById('heroZoomHeader');
    var heroSecondaryLabel = document.getElementById('heroSecondaryLabel');
    var manifestoSection = document.getElementById('manifesto');

    var ticking = false;

    function updateHeroParallax() {
      ticking = false;
      if (!heroSection) return;
      var scrollY = Math.max(
        window.scrollY || 0,
        window.pageYOffset || 0,
        (document.documentElement && document.documentElement.scrollTop) || 0,
        (document.body && document.body.scrollTop) || 0
      );
      var vh = window.innerHeight || 857;
      var heroH = heroSection.offsetHeight || vh;

      // Background image: scale 1.0 -> 1.27 over hero height
      var bgProgress = clamp(scrollY / heroH, 0, 1);
      var bgScale = 1 + bgProgress * 0.27;
      if (heroBg) {
        heroBg.style.transform = 'translate3d(0, 0, 0) scale(' + bgScale.toFixed(4) + ')';
      }

      // Main 12vw heading: map scroll 0-30% of viewport to scale 1.0 -> 0.89
      var headingProgress = clamp(scrollY / (vh * 0.3), 0, 1);
      var headingScale = 1 - headingProgress * 0.11;
      if (heroZoomHeader) {
        heroZoomHeader.style.transform = 'translate3d(0, 0, 0) scale(' + headingScale.toFixed(4) + ')';
      }

      // Layer 3 secondary label: fade out smoothly on scroll
      if (heroSecondaryLabel) {
        var labelOpacity = clamp(1 - scrollY / (vh * 0.24), 0, 1);
        heroSecondaryLabel.style.opacity = labelOpacity.toFixed(3);
      }
    }

    window.addEventListener(
      'scroll',
      function () {
        updateHeroParallax();
      },
      { passive: true }
    );
    window.addEventListener('resize', updateHeroParallax, { passive: true });
    updateHeroParallax();

    // Manifesto scroll-into-view observer
    if (manifestoSection && 'IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              manifestoSection.classList.add('is-visible');
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(manifestoSection);
    } else if (manifestoSection) {
      manifestoSection.classList.add('is-visible');
    }
  }

  /* --------------------------------------------------------------------------
   * BOOTSTRAP & CATALOG RENDERING
   * -------------------------------------------------------------------------- */
  function loadCatalog(showToastOnDone) {
    var syncBtn = document.getElementById('syncCatalogBtn');
    if (syncBtn) syncBtn.classList.add('is-loading');

    return ApiClient.bootstrap()
      .then(function (res) {
        if (!res || !res.ok) {
          throw new Error((res && res.error) || 'ไม่สามารถโหลดข้อมูลสินค้าได้');
        }
        state.settings = Object.assign({}, DEFAULT_DEMO_SETTINGS, res.settings || {});
        state.products = Array.isArray(res.products) ? res.products : [];
        state.categories = uniqueCategories(state.products);

        applySettingsToDOM();
        renderCategoryTabs();
        renderProductGrid();
        updateApiStatusUI();

        if (showToastOnDone) {
          showToast('ซิงก์ข้อมูลสินค้าล่าสุดเรียบร้อย (' + state.products.length + ' รายการ)');
        }
      })
      .catch(function (err) {
        showToast('เชื่อมต่อ API ไม่สำเร็จ: ' + err.message, true);
        updateApiStatusUI(true);
        // Keep demo fallback visible if products empty
        if (!state.products.length) {
          var db = DemoDB.load();
          state.products = db.products;
          state.categories = uniqueCategories(state.products);
          renderCategoryTabs();
          renderProductGrid();
        }
      })
      .finally(function () {
        if (syncBtn) syncBtn.classList.remove('is-loading');
      });
  }

  function applySettingsToDOM() {
    var emailEl = document.getElementById('footerEmailLink');
    if (emailEl && state.settings.contactEmail) {
      emailEl.textContent = state.settings.contactEmail;
      emailEl.href = 'mailto:' + state.settings.contactEmail;
    }
    var heroImg = document.getElementById('heroBgImage');
    if (heroImg && state.settings.heroImageUrl && state.mode !== 'LOCAL_DEMO') {
      heroImg.src = normalizeImageUrl(state.settings.heroImageUrl);
    }
  }

  function updateApiStatusUI(hasError) {
    var dot = document.getElementById('apiStatusDot');
    var label = document.getElementById('apiStatusLabel');
    var sourceText = document.getElementById('catalogSourceText');
    var mobileBadge = document.getElementById('mobileApiBadge');
    var footerMode = document.getElementById('footerModeInfo');

    if (hasError) {
      if (dot) dot.className = 'status-square is-alert';
      if (label) label.textContent = 'API ERROR / FALLBACK';
      return;
    }

    if (state.mode === 'GAS_NATIVE') {
      if (dot) dot.className = 'status-square is-live';
      if (label) label.textContent = 'GOOGLE SHEETS LIVE (APPS SCRIPT)';
      if (sourceText) sourceText.textContent = 'LIVE GAS SHEET';
      if (mobileBadge) mobileBadge.textContent = 'LIVE APPS SCRIPT';
      if (footerMode) footerMode.textContent = 'CONNECTED TO GOOGLE SHEETS (NATIVE GAS)';
    } else if (state.mode === 'GAS_REST') {
      if (dot) dot.className = 'status-square is-live';
      if (label) label.textContent = 'GOOGLE SHEETS LIVE (REST API)';
      if (sourceText) sourceText.textContent = 'REMOTE SHEET API';
      if (mobileBadge) mobileBadge.textContent = 'REMOTE SHEETS API';
      if (footerMode) footerMode.textContent = 'CONNECTED TO GOOGLE SHEETS (REST API)';
    } else {
      if (dot) dot.className = 'status-square is-demo';
      if (label) label.textContent = 'PREVIEW — SHEETS API READY';
      if (sourceText) sourceText.textContent = 'PREVIEW / READY FOR GAS';
      if (mobileBadge) mobileBadge.textContent = 'LOCAL PREVIEW';
      if (footerMode) footerMode.textContent = 'PREVIEW MODE — CONNECT APPS SCRIPT IN ADMIN';
    }
  }

  function renderCategoryTabs() {
    var container = document.getElementById('categoryTabs');
    if (!container) return;

    var tabs = ['ALL'].concat(state.categories);
    container.innerHTML = tabs
      .map(function (cat) {
        var active = state.activeCategory === cat ? ' is-active' : '';
        return (
          '<button type="button" class="category-tab' +
          active +
          '" data-category="' +
          escapeHtml(cat) +
          '">' +
          escapeHtml(cat) +
          '</button>'
        );
      })
      .join('');
  }

  function getFilteredProducts() {
    var q = state.searchQuery.trim().toLowerCase();
    var list = state.products.filter(function (p) {
      if (state.activeCategory !== 'ALL' && p.category !== state.activeCategory) return false;
      if (q) {
        var hay = (p.name + ' ' + p.sku + ' ' + p.category + ' ' + p.description).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (state.sortBy === 'price-asc') {
      list.sort(function (a, b) { return a.price - b.price; });
    } else if (state.sortBy === 'price-desc') {
      list.sort(function (a, b) { return b.price - a.price; });
    } else if (state.sortBy === 'stock-desc') {
      list.sort(function (a, b) { return b.stock - a.stock; });
    }
    return list;
  }

  function renderProductGrid() {
    var grid = document.getElementById('productGrid');
    var countEl = document.getElementById('catalogCountText');
    if (!grid) return;

    var items = getFilteredProducts();
    if (countEl) {
      countEl.textContent = String(items.length).padStart(2, '0') + ' OBJECTS';
    }

    if (!items.length) {
      grid.innerHTML =
        '<div class="catalog-empty">' +
        '<span class="mono-label">NO MATCHING OBJECTS</span>' +
        '<p style="color: var(--fg-muted); font-size: 1rem;">ไม่พบสินค้าที่ตรงกับคำค้นหาหรือหมวดหมู่ที่เลือก</p>' +
        '<button type="button" class="btn-noir-solid-dark" id="resetFiltersBtn">RESET FILTERS</button>' +
        '</div>';
      var resetBtn = document.getElementById('resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          state.activeCategory = 'ALL';
          state.searchQuery = '';
          var input = document.getElementById('searchInput');
          if (input) input.value = '';
          renderCategoryTabs();
          renderProductGrid();
        });
      }
      return;
    }

    grid.innerHTML = items
      .map(function (prod) {
        var outOfStock = prod.stock <= 0;
        var stockLabel = outOfStock
          ? 'SOLD OUT'
          : 'IN STOCK — ' + String(prod.stock).padStart(2, '0');
        var imgSrc = normalizeImageUrl(prod.imageUrl) || FALLBACK_IMG_SVG;

        return (
          '<article class="product-card" data-product-id="' +
          escapeHtml(prod.id) +
          '" tabindex="0" role="button" aria-label="View ' +
          escapeHtml(prod.name) +
          '">' +
          '<div class="product-card-img-wrap">' +
          '<img class="product-card-img" src="' +
          escapeHtml(imgSrc) +
          '" alt="' +
          escapeHtml(prod.name) +
          '" loading="lazy" onerror="this.onerror=null;this.src=\'' +
          FALLBACK_IMG_SVG +
          '\'" />' +
          '<div class="product-card-scrim"></div>' +
          '</div>' +
          '<div class="product-card-top">' +
          '<span class="card-tag">' +
          escapeHtml(prod.category) +
          '</span>' +
          '<span class="card-stock-tag' +
          (outOfStock ? ' is-out' : '') +
          '">' +
          stockLabel +
          '</span>' +
          '</div>' +
          '<div class="product-card-info">' +
          '<div class="product-card-text">' +
          '<div class="product-card-meta">' +
          '<span class="product-card-price">' +
          formatPrice(prod.price) +
          '</span>' +
          '<span class="product-card-sku">' +
          escapeHtml(prod.sku) +
          '</span>' +
          '</div>' +
          '<h3 class="product-card-title">' +
          escapeHtml(prod.name) +
          '</h3>' +
          (!outOfStock
            ? '<button type="button" class="card-quick-add" data-quick-add="' +
              escapeHtml(prod.id) +
              '">+ ADD TO BAG</button>'
            : '<span class="mono-label" style="color: var(--accent-red); font-size: 12px;">ARCHIVE EXHAUSTED</span>') +
          '</div>' +
          '<span class="product-card-circle-btn" aria-hidden="true">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">' +
          '<line x1="7" y1="17" x2="17" y2="7"></line>' +
          '<polyline points="7 7 17 7 17 17"></polyline>' +
          '</svg>' +
          '</span>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  /* --------------------------------------------------------------------------
   * PRODUCT DETAIL MODAL
   * -------------------------------------------------------------------------- */
  function openProductDetail(productId) {
    var prod = state.products.find(function (p) { return p.id === productId; });
    if (!prod) return;
    state.selectedProduct = prod;
    state.selectedVariant = (prod.variants && prod.variants[0]) || 'Standard';
    state.selectedQty = 1;

    renderProductDetailBody();
    openModal('product');
  }

  function renderProductDetailBody() {
    var prod = state.selectedProduct;
    if (!prod) return;
    var metaEl = document.getElementById('productModalMeta');
    var bodyEl = document.getElementById('productModalBody');
    if (metaEl) {
      metaEl.textContent = prod.category + ' / ' + prod.sku;
    }

    var out = prod.stock <= 0;
    var imgSrc = normalizeImageUrl(prod.imageUrl) || FALLBACK_IMG_SVG;
    var variantsHtml = (prod.variants || ['Standard'])
      .map(function (v) {
        var sel = v === state.selectedVariant ? ' is-selected' : '';
        return (
          '<button type="button" class="variant-btn' +
          sel +
          '" data-select-variant="' +
          escapeHtml(v) +
          '">' +
          escapeHtml(v) +
          '</button>'
        );
      })
      .join('');

    var specsHtml = (prod.specs || []).length
      ? '<ul class="spec-list">' +
        prod.specs.map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('') +
        '</ul>'
      : '';

    bodyEl.innerHTML =
      '<div class="product-detail-grid">' +
      '<div class="product-detail-media">' +
      '<img src="' +
      escapeHtml(imgSrc) +
      '" alt="' +
      escapeHtml(prod.name) +
      '" onerror="this.onerror=null;this.src=\'' +
      FALLBACK_IMG_SVG +
      '\'" />' +
      '</div>' +
      '<div class="product-detail-body">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; gap:1rem;">' +
      '<span class="mono-label" style="color:var(--fg-muted)">' +
      escapeHtml(prod.sku) +
      '</span>' +
      '<span class="mono-label" style="color:' +
      (out ? 'var(--accent-red)' : '#ffffff') +
      '">' +
      (out ? 'SOLD OUT' : 'AVAILABLE: ' + prod.stock + ' UNITS') +
      '</span>' +
      '</div>' +
      '<h3 class="detail-title">' +
      escapeHtml(prod.name) +
      '</h3>' +
      '<div class="detail-price">' +
      formatPrice(prod.price) +
      '</div>' +
      '<p class="detail-description">' +
      escapeHtml(prod.description || 'ไม่มีคำอธิบายเพิ่มเติม') +
      '</p>' +
      '<div class="form-group">' +
      '<span class="form-label">EDITION / VARIANT</span>' +
      '<div class="variant-list">' +
      variantsHtml +
      '</div>' +
      '</div>' +
      '<div class="form-group">' +
      '<span class="form-label">QUANTITY</span>' +
      '<div style="display:flex; align-items:center; gap:1rem;">' +
      '<div class="qty-stepper">' +
      '<button type="button" id="detailQtyMinus" aria-label="Decrease quantity">−</button>' +
      '<span id="detailQtyValue">' +
      state.selectedQty +
      '</span>' +
      '<button type="button" id="detailQtyPlus" aria-label="Increase quantity">+</button>' +
      '</div>' +
      '<span class="mono-label" style="color:var(--fg-muted); font-size:12px;">SUBTOTAL: ' +
      formatPrice(prod.price * state.selectedQty) +
      '</span>' +
      '</div>' +
      '</div>' +
      '<div class="detail-action-row">' +
      '<button type="button" class="btn-noir-outline" id="detailAddToBagBtn"' +
      (out ? ' disabled' : '') +
      '>ADD TO BAG</button>' +
      '<button type="button" class="btn-noir-solid-light" id="detailBuyNowBtn"' +
      (out ? ' disabled' : '') +
      '>ORDER NOW</button>' +
      '</div>' +
      specsHtml +
      '</div>' +
      '</div>';

    // Bind detail controls
    bodyEl.querySelectorAll('[data-select-variant]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedVariant = btn.getAttribute('data-select-variant');
        renderProductDetailBody();
      });
    });

    var minusBtn = document.getElementById('detailQtyMinus');
    var plusBtn = document.getElementById('detailQtyPlus');
    if (minusBtn) {
      minusBtn.addEventListener('click', function () {
        if (state.selectedQty > 1) {
          state.selectedQty--;
          renderProductDetailBody();
        }
      });
    }
    if (plusBtn) {
      plusBtn.addEventListener('click', function () {
        if (state.selectedQty < prod.stock) {
          state.selectedQty++;
          renderProductDetailBody();
        } else {
          showToast('ถึงจำนวนสินค้าคงเหลือสูงสุดแล้ว (' + prod.stock + ' ชิ้น)', true);
        }
      });
    }

    var addBtn = document.getElementById('detailAddToBagBtn');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        addToCart(prod.id, state.selectedVariant, state.selectedQty);
        closeAllModals();
        openCartDrawer('bag');
      });
    }

    var buyBtn = document.getElementById('detailBuyNowBtn');
    if (buyBtn) {
      buyBtn.addEventListener('click', function () {
        addToCart(prod.id, state.selectedVariant, state.selectedQty);
        closeAllModals();
        openCartDrawer('checkout');
      });
    }
  }

  /* --------------------------------------------------------------------------
   * SHOPPING BAG & 3-STEP CHECKOUT DRAWER
   * -------------------------------------------------------------------------- */
  function loadCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEYS.CART);
      state.cart = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(state.cart)) state.cart = [];
    } catch (e) {
      state.cart = [];
    }
    updateCartBadges();
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
    } catch (e) {
      // Ignore storage failures
    }
    updateCartBadges();
  }

  function updateCartBadges() {
    var count = state.cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
    var desktopCount = document.getElementById('navBagCount');
    var mobileCount = document.getElementById('mobileBagCount');
    if (desktopCount) desktopCount.textContent = '[' + count + ']';
    if (mobileCount) mobileCount.textContent = 'BAG [' + count + ']';
  }

  function addToCart(productId, variant, qty) {
    var prod = state.products.find(function (p) { return p.id === productId; });
    if (!prod || prod.stock <= 0) {
      showToast('สินค้าหมดชั่วคราว', true);
      return;
    }
    var chosenVariant = variant || (prod.variants && prod.variants[0]) || 'Standard';
    var addQty = Math.max(1, parseInt(qty, 10) || 1);

    var existing = state.cart.find(function (c) {
      return c.productId === productId && c.variant === chosenVariant;
    });
    var currentTotalForProduct = state.cart
      .filter(function (c) { return c.productId === productId; })
      .reduce(function (s, c) { return s + c.quantity; }, 0);

    if (currentTotalForProduct + addQty > prod.stock) {
      showToast('สินค้า "' + prod.name + '" มีคงเหลือในคลังเพียง ' + prod.stock + ' ชิ้น', true);
      return;
    }

    if (existing) {
      existing.quantity += addQty;
    } else {
      state.cart.push({
        productId: prod.id,
        sku: prod.sku,
        name: prod.name,
        variant: chosenVariant,
        price: prod.price,
        imageUrl: prod.imageUrl,
        quantity: addQty
      });
    }
    saveCart();
    showToast('เพิ่ม "' + prod.name + '" ลงตะกร้าแล้ว');
  }

  function updateCartQty(index, delta) {
    var item = state.cart[index];
    if (!item) return;
    var prod = state.products.find(function (p) { return p.id === item.productId; });
    var nextQty = item.quantity + delta;

    if (nextQty <= 0) {
      state.cart.splice(index, 1);
    } else if (prod && nextQty > prod.stock) {
      showToast('สินค้าคงเหลือสูงสุด ' + prod.stock + ' ชิ้น', true);
      return;
    } else {
      item.quantity = nextQty;
    }
    saveCart();
    renderCartDrawer();
  }

  function computeCartTotals() {
    var subtotal = state.cart.reduce(function (sum, item) {
      var liveProd = state.products.find(function (p) { return p.id === item.productId; });
      var unitPrice = liveProd ? liveProd.price : item.price;
      return sum + unitPrice * item.quantity;
    }, 0);

    var threshold = Number(state.settings.freeShippingThreshold) || 10000;
    var fee = Number(state.settings.shippingFee) || 150;
    var shipping = subtotal === 0 ? 0 : threshold > 0 && subtotal >= threshold ? 0 : fee;
    return {
      subtotal: subtotal,
      shipping: shipping,
      total: subtotal + shipping,
      remainingForFree: Math.max(0, threshold - subtotal)
    };
  }

  function openCartDrawer(step) {
    closeAllModals(true);
    state.drawerStep = step || 'bag';
    state.isCartOpen = true;
    var drawer = document.getElementById('cartDrawer');
    var backdrop = document.getElementById('overlayBackdrop');
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    if (backdrop) backdrop.classList.add('is-open');
    document.body.classList.add('modal-open');
    renderCartDrawer();
  }

  function closeCartDrawer() {
    state.isCartOpen = false;
    var drawer = document.getElementById('cartDrawer');
    var backdrop = document.getElementById('overlayBackdrop');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (!state.activeModal) {
      if (backdrop) backdrop.classList.remove('is-open');
      document.body.classList.remove('modal-open');
    }
  }

  function renderCartDrawer() {
    var body = document.getElementById('drawerBody');
    var footer = document.getElementById('drawerFooter');
    var titleEl = document.getElementById('drawerTitle');

    document.querySelectorAll('[data-drawer-step]').forEach(function (el) {
      el.classList.toggle('is-active', el.getAttribute('data-drawer-step') === state.drawerStep);
    });

    if (state.drawerStep === 'bag') {
      if (titleEl) titleEl.textContent = 'SHOPPING BAG';
      renderDrawerBagStep(body, footer);
    } else if (state.drawerStep === 'checkout') {
      if (titleEl) titleEl.textContent = 'CHECKOUT';
      renderDrawerCheckoutStep(body, footer);
    } else {
      if (titleEl) titleEl.textContent = 'ORDER CONFIRMED';
      renderDrawerReceiptStep(body, footer);
    }
  }

  function renderDrawerBagStep(body, footer) {
    if (!state.cart.length) {
      body.innerHTML =
        '<div style="padding: 4rem 1rem; text-align:center; display:flex; flex-direction:column; gap:1rem; align-items:center;">' +
        '<span class="mono-label" style="color:var(--fg-muted)">YOUR BAG IS EMPTY</span>' +
        '<p style="font-size:0.95rem; color:var(--fg-muted); max-width:280px;">ยังไม่มีสินค้าในตะกร้า เลือกชมคอลเลกชันเพื่อเพิ่มสินค้าลงในคำสั่งซื้อ</p>' +
        '</div>';
      footer.innerHTML =
        '<button type="button" class="btn-noir-outline" id="continueShopBtn" style="width:100%;">BROWSE COLLECTION</button>';
      var btn = document.getElementById('continueShopBtn');
      if (btn) btn.addEventListener('click', closeCartDrawer);
      return;
    }

    var totals = computeCartTotals();
    var freeNote =
      totals.remainingForFree === 0
        ? 'คุณได้รับสิทธิ์จัดส่งฟรี (COMPLIMENTARY SHIPPING)'
        : 'สั่งซื้อเพิ่มอีก ' + formatPrice(totals.remainingForFree) + ' เพื่อรับสิทธิ์จัดส่งฟรี';

    body.innerHTML =
      '<div class="free-ship-note">' +
      freeNote +
      '</div>' +
      state.cart
        .map(function (item, idx) {
          var imgSrc = normalizeImageUrl(item.imageUrl) || FALLBACK_IMG_SVG;
          return (
            '<div class="cart-item">' +
            '<img class="cart-item-thumb" src="' +
            escapeHtml(imgSrc) +
            '" alt="' +
            escapeHtml(item.name) +
            '" onerror="this.onerror=null;this.src=\'' +
            FALLBACK_IMG_SVG +
            '\'" />' +
            '<div class="cart-item-info">' +
            '<div class="cart-item-top">' +
            '<div>' +
            '<div class="cart-item-name">' +
            escapeHtml(item.name) +
            '</div>' +
            '<div class="cart-item-variant">' +
            escapeHtml(item.sku) +
            ' · ' +
            escapeHtml(item.variant) +
            '</div>' +
            '</div>' +
            '<button type="button" class="remove-item-btn" data-remove-cart="' +
            idx +
            '">REMOVE</button>' +
            '</div>' +
            '<div class="cart-item-bottom">' +
            '<div class="qty-stepper">' +
            '<button type="button" data-cart-dec="' +
            idx +
            '" aria-label="Decrease">−</button>' +
            '<span>' +
            item.quantity +
            '</span>' +
            '<button type="button" data-cart-inc="' +
            idx +
            '" aria-label="Increase">+</button>' +
            '</div>' +
            '<span class="mono-label">' +
            formatPrice(item.price * item.quantity) +
            '</span>' +
            '</div>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');

    footer.innerHTML =
      '<div class="summary-row"><span>Subtotal</span><span class="mono-label">' +
      formatPrice(totals.subtotal) +
      '</span></div>' +
      '<div class="summary-row"><span>Shipping</span><span class="mono-label">' +
      (totals.shipping === 0 ? 'FREE' : formatPrice(totals.shipping)) +
      '</span></div>' +
      '<div class="summary-row is-total"><span>Total</span><span class="mono-label" style="font-size:1.15rem;">' +
      formatPrice(totals.total) +
      '</span></div>' +
      '<button type="button" class="btn-noir-solid-light" id="proceedCheckoutBtn" style="width:100%; margin-top:0.4rem;">PROCEED TO CHECKOUT</button>';

    body.querySelectorAll('[data-cart-dec]').forEach(function (b) {
      b.addEventListener('click', function () { updateCartQty(Number(b.getAttribute('data-cart-dec')), -1); });
    });
    body.querySelectorAll('[data-cart-inc]').forEach(function (b) {
      b.addEventListener('click', function () { updateCartQty(Number(b.getAttribute('data-cart-inc')), 1); });
    });
    body.querySelectorAll('[data-remove-cart]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.cart.splice(Number(b.getAttribute('data-remove-cart')), 1);
        saveCart();
        renderCartDrawer();
      });
    });

    var proceedBtn = document.getElementById('proceedCheckoutBtn');
    if (proceedBtn) {
      proceedBtn.addEventListener('click', function () {
        state.drawerStep = 'checkout';
        renderCartDrawer();
      });
    }
  }

  function renderDrawerCheckoutStep(body, footer) {
    if (!state.cart.length) {
      state.drawerStep = 'bag';
      renderCartDrawer();
      return;
    }

    var totals = computeCartTotals();
    body.innerHTML =
      '<form id="checkoutForm" class="noir-form">' +
      '<div class="form-group">' +
      '<label class="form-label" for="coName">ชื่อ-นามสกุลผู้รับ *</label>' +
      '<input type="text" id="coName" class="form-input" required placeholder="สมชาย สถาปัตย์" />' +
      '</div>' +
      '<div class="form-grid-2">' +
      '<div class="form-group">' +
      '<label class="form-label" for="coPhone">เบอร์โทรศัพท์ *</label>' +
      '<input type="tel" id="coPhone" class="form-input" required placeholder="08X-XXX-XXXX" />' +
      '</div>' +
      '<div class="form-group">' +
      '<label class="form-label" for="coEmail">อีเมล</label>' +
      '<input type="email" id="coEmail" class="form-input" placeholder="you@domain.com" />' +
      '</div>' +
      '</div>' +
      '<div class="form-group">' +
      '<label class="form-label" for="coAddress">ที่อยู่จัดส่ง *</label>' +
      '<textarea id="coAddress" class="form-textarea" required placeholder="บ้านเลขที่ ถนน แขวง/ตำบล เขต/อำเภอ จังหวัด รหัสไปรษณีย์"></textarea>' +
      '</div>' +
      '<div class="form-group">' +
      '<span class="form-label">วิธีชำระเงิน (PAYMENT METHOD)</span>' +
      '<input type="hidden" id="coPaymentMethod" value="PROMPTPAY" />' +
      '<div class="payment-choice-grid">' +
      '<button type="button" class="payment-choice is-selected" data-pay-choice="PROMPTPAY">' +
      '<span class="mono-label" style="font-size:12px;">PROMPTPAY / TRANSFER</span>' +
      '<span style="font-size:0.8rem; color:var(--fg-muted);">โอนผ่านพร้อมเพย์ / บัญชีธนาคาร</span>' +
      '</button>' +
      '<button type="button" class="payment-choice" data-pay-choice="COD">' +
      '<span class="mono-label" style="font-size:12px;">CASH ON DELIVERY</span>' +
      '<span style="font-size:0.8rem; color:var(--fg-muted);">เก็บเงินปลายทาง</span>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div class="form-group">' +
      '<label class="form-label" for="coNote">หมายเหตุเพิ่มเติม</label>' +
      '<input type="text" id="coNote" class="form-input" placeholder="เช่น ฝากไว้ที่นิติบุคคล..." />' +
      '</div>' +
      '</form>';

    footer.innerHTML =
      '<div class="summary-row is-total" style="border-top:none; padding-top:0;">' +
      '<span>Order Total (' +
      state.cart.reduce(function (s, i) { return s + i.quantity; }, 0) +
      ' items)</span>' +
      '<span class="mono-label" style="font-size:1.15rem;">' +
      formatPrice(totals.total) +
      '</span>' +
      '</div>' +
      '<div style="display:grid; grid-template-columns:1fr 2fr; gap:0.75rem;">' +
      '<button type="button" class="btn-noir-outline" id="backToBagBtn">BACK</button>' +
      '<button type="submit" form="checkoutForm" class="btn-noir-solid-light" id="confirmOrderBtn">CONFIRM ORDER</button>' +
      '</div>';

    body.querySelectorAll('[data-pay-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-pay-choice');
        document.getElementById('coPaymentMethod').value = val;
        body.querySelectorAll('[data-pay-choice]').forEach(function (b) {
          b.classList.toggle('is-selected', b === btn);
        });
      });
    });

    var backBtn = document.getElementById('backToBagBtn');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        state.drawerStep = 'bag';
        renderCartDrawer();
      });
    }

    var form = document.getElementById('checkoutForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var submitBtn = document.getElementById('confirmOrderBtn');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'PROCESSING SHEET...';
        }

        var payload = {
          customerName: document.getElementById('coName').value.trim(),
          phone: document.getElementById('coPhone').value.trim(),
          email: document.getElementById('coEmail').value.trim(),
          address: document.getElementById('coAddress').value.trim(),
          paymentMethod: document.getElementById('coPaymentMethod').value,
          note: document.getElementById('coNote').value.trim(),
          items: state.cart.map(function (c) {
            return { productId: c.productId, variant: c.variant, quantity: c.quantity };
          })
        };

        ApiClient.createOrder(payload)
          .then(function (res) {
            if (!res || !res.ok) {
              throw new Error((res && res.error) || 'ไม่สามารถบันทึกคำสั่งซื้อได้');
            }
            state.lastReceipt = res;
            state.cart = [];
            saveCart();
            state.drawerStep = 'receipt';
            renderCartDrawer();
            showToast('ยืนยันคำสั่งซื้อ ' + res.order.orderId + ' สำเร็จ!');
            // Refresh live stock in catalog
            loadCatalog(false);
          })
          .catch(function (err) {
            showToast(err.message, true);
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = 'CONFIRM ORDER';
            }
          });
      });
    }
  }

  function renderDrawerReceiptStep(body, footer) {
    var data = state.lastReceipt;
    if (!data || !data.order) {
      state.drawerStep = 'bag';
      renderCartDrawer();
      return;
    }

    var order = data.order;
    var payInfo = data.paymentInfo || {
      promptpayId: state.settings.promptpayId,
      bankInfo: state.settings.bankInfo
    };

    var itemsHtml = (order.items || [])
      .map(function (it) {
        return (
          '<div class="summary-row" style="font-size:0.9rem; color:#e5e5e5;">' +
          '<span>' +
          escapeHtml(it.name) +
          ' (' +
          escapeHtml(it.variant) +
          ') × ' +
          it.quantity +
          '</span>' +
          '<span class="mono-label">' +
          formatPrice(it.lineTotal) +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    var paymentBlock =
      order.paymentMethod === 'PROMPTPAY'
        ? '<div class="receipt-box" style="margin-top:1rem;">' +
          '<span class="mono-label">PAYMENT INSTRUCTIONS</span>' +
          '<div style="font-size:0.9rem; color:#e5e5e5;">PromptPay: <strong>' +
          escapeHtml(payInfo.promptpayId) +
          '</strong></div>' +
          '<div style="font-size:0.85rem; color:var(--fg-muted);">' +
          escapeHtml(payInfo.bankInfo) +
          '</div>' +
          '<div style="font-size:0.8rem; color:var(--fg-muted);">กรุณาระบุหมายเลขออเดอร์ ' +
          escapeHtml(order.orderId) +
          ' ในบันทึกช่วยจำเมื่อโอนชำระ</div>' +
          '</div>'
        : '<div class="receipt-box" style="margin-top:1rem;">' +
          '<span class="mono-label">CASH ON DELIVERY</span>' +
          '<div style="font-size:0.9rem; color:var(--fg-muted);">ชำระเงินสด/โอนเมื่อรับสินค้าที่ปลายทาง จำนวน ' +
          formatPrice(order.total) +
          '</div>' +
          '</div>';

    body.innerHTML =
      '<div class="receipt-box">' +
      '<span class="mono-label" style="color:var(--fg-muted)">ORDER RECORDED IN GOOGLE SHEETS</span>' +
      '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">' +
      '<strong style="font-family:var(--font-mono); font-size:1.3rem; color:#fff;">' +
      escapeHtml(order.orderId) +
      '</strong>' +
      '<button type="button" class="btn-noir-outline" id="copyOrderIdBtn" style="padding:0.35rem 0.7rem; font-size:12px;">COPY ID</button>' +
      '</div>' +
      '<div style="font-size:0.9rem; color:var(--fg-muted);">ผู้รับ: ' +
      escapeHtml(order.customerName) +
      ' · ' +
      escapeHtml(order.phone) +
      '</div>' +
      '<div style="border-top:1px solid var(--line-dark); padding-top:0.85rem; display:flex; flex-direction:column; gap:0.45rem;">' +
      itemsHtml +
      '</div>' +
      '<div class="summary-row is-total"><span>Total</span><span class="mono-label">' +
      formatPrice(order.total) +
      '</span></div>' +
      '</div>' +
      paymentBlock;

    footer.innerHTML =
      '<div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem;">' +
      '<button type="button" class="btn-noir-outline" id="receiptTrackBtn">TRACK ORDER</button>' +
      '<button type="button" class="btn-noir-solid-light" id="receiptDoneBtn">DONE</button>' +
      '</div>';

    var copyBtn = document.getElementById('copyOrderIdBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(order.orderId);
        showToast('คัดลอกหมายเลขออเดอร์ ' + order.orderId + ' แล้ว');
      });
    }

    var trackBtn = document.getElementById('receiptTrackBtn');
    if (trackBtn) {
      trackBtn.addEventListener('click', function () {
        closeCartDrawer();
        openModal('track');
        var idInput = document.getElementById('trackOrderIdInput');
        if (idInput) idInput.value = order.orderId;
        runTrackOrder(order.orderId, '');
      });
    }

    var doneBtn = document.getElementById('receiptDoneBtn');
    if (doneBtn) {
      doneBtn.addEventListener('click', closeCartDrawer);
    }
  }

  /* --------------------------------------------------------------------------
   * ORDER TRACKING MODAL LOGIC
   * -------------------------------------------------------------------------- */
  function runTrackOrder(orderId, phone) {
    var resultEl = document.getElementById('trackResultArea');
    var submitBtn = document.getElementById('trackSubmitBtn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'QUERYING SHEETS...';
    }
    if (resultEl) {
      resultEl.innerHTML = '<div class="mono-label" style="color:var(--fg-muted);">LOADING...</div>';
    }

    ApiClient.trackOrder(orderId, phone)
      .then(function (res) {
        if (!res || !res.ok) {
          throw new Error((res && res.error) || 'ไม่พบข้อมูลคำสั่งซื้อ');
        }
        renderTrackedOrder(res.order);
      })
      .catch(function (err) {
        if (resultEl) {
          resultEl.innerHTML =
            '<div class="receipt-box" style="border-color: var(--accent-red);">' +
            '<span class="mono-label" style="color:var(--accent-red);">NOT FOUND</span>' +
            '<p style="font-size:0.95rem;">' +
            escapeHtml(err.message) +
            '</p>' +
            '</div>';
        }
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'CHECK ORDER STATUS';
        }
      });
  }

  function renderTrackedOrder(order) {
    var resultEl = document.getElementById('trackResultArea');
    if (!resultEl) return;

    var steps = ['PENDING', 'PAID', 'PREPARING', 'SHIPPED', 'DELIVERED'];
    var isCancelled = order.status === 'CANCELLED';
    var currentIdx = steps.indexOf(order.status);

    var timelineHtml = isCancelled
      ? '<div class="track-step is-cancelled" style="margin:1.25rem 0; padding:1rem;">ORDER CANCELLED — คำสั่งซื้อถูกยกเลิก</div>'
      : '<div class="track-timeline">' +
        steps
          .map(function (st, idx) {
            var cls = idx < currentIdx ? ' is-done' : idx === currentIdx ? ' is-current' : '';
            return '<div class="track-step' + cls + '">' + st + '</div>';
          })
          .join('') +
        '</div>';

    var itemsHtml = (order.items || [])
      .map(function (it) {
        return (
          '<div class="summary-row" style="color:#e5e5e5;">' +
          '<span>' +
          escapeHtml(it.name) +
          ' (' +
          escapeHtml(it.variant) +
          ') × ' +
          it.quantity +
          '</span>' +
          '<span class="mono-label">' +
          formatPrice(it.lineTotal) +
          '</span>' +
          '</div>'
        );
      })
      .join('');

    resultEl.innerHTML =
      '<div class="receipt-box">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">' +
      '<span class="mono-label" style="font-size:1rem; color:#fff;">' +
      escapeHtml(order.orderId) +
      '</span>' +
      '<span class="status-badge' +
      (isCancelled ? ' is-cancelled' : '') +
      '">' +
      escapeHtml(order.status) +
      '</span>' +
      '</div>' +
      '<div style="font-size:0.9rem; color:var(--fg-muted);">' +
      escapeHtml(order.customerName) +
      ' · ' +
      formatDateShort(order.createdAt) +
      '</div>' +
      timelineHtml +
      '<div style="display:flex; flex-direction:column; gap:0.45rem; border-top:1px solid var(--line-dark); padding-top:0.85rem;">' +
      itemsHtml +
      '</div>' +
      '<div class="summary-row is-total"><span>Total</span><span class="mono-label">' +
      formatPrice(order.total) +
      '</span></div>' +
      '</div>';
  }

  /* --------------------------------------------------------------------------
   * ADMIN & GOOGLE SHEETS API STUDIO MODAL
   * -------------------------------------------------------------------------- */
  function renderAdminModal() {
    var body = document.getElementById('adminBody');
    if (!body) return;

    document.querySelectorAll('[data-admin-tab]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-admin-tab') === state.adminTab);
    });

    // Tab 4 (API Config) is always directly accessible
    if (state.adminTab === 'api') {
      renderAdminApiTab(body);
      return;
    }

    // Tabs 1-3 require PIN
    if (!state.adminPin || !state.adminData) {
      body.innerHTML =
        '<div style="max-width:420px; margin:2rem auto;">' +
        '<span class="mono-label" style="color:var(--fg-muted);">SECURITY GATE</span>' +
        '<h3 style="font-size:1.75rem; font-weight:900; margin:0.4rem 0 0.75rem; text-transform:uppercase;">ADMIN PIN REQUIRED</h3>' +
        '<p style="font-size:0.9rem; color:var(--fg-muted); margin-bottom:1.25rem;">กรอกรหัส PIN เพื่อจัดการออเดอร์และสต็อกสินค้าใน Google Sheets (รหัสเริ่มต้นคือ <strong style="color:#fff">1234</strong> — แก้ไขได้ในแท็บ Settings ของชีต)</p>' +
        '<form id="adminPinForm" class="noir-form">' +
        '<div class="form-group">' +
        '<label class="form-label" for="adminPinInput">ADMIN PIN</label>' +
        '<input type="password" id="adminPinInput" class="form-input" required placeholder="••••" value="" autocomplete="off" />' +
        '</div>' +
        '<button type="submit" class="btn-noir-solid-light" id="adminPinSubmit">UNLOCK STUDIO PANEL</button>' +
        '</form>' +
        '</div>';

      var pinForm = document.getElementById('adminPinForm');
      if (pinForm) {
        pinForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var pin = document.getElementById('adminPinInput').value.trim();
          var btn = document.getElementById('adminPinSubmit');
          btn.disabled = true;
          btn.textContent = 'VERIFYING...';
          loadAdminDashboard(pin).catch(function () {
            btn.disabled = false;
            btn.textContent = 'UNLOCK STUDIO PANEL';
          });
        });
      }
      return;
    }

    if (state.adminTab === 'orders') {
      renderAdminOrdersTab(body);
    } else if (state.adminTab === 'products') {
      renderAdminProductsTab(body);
    } else if (state.adminTab === 'inquiries') {
      renderAdminInquiriesTab(body);
    }
  }

  function loadAdminDashboard(pin) {
    return ApiClient.adminDashboard(pin).then(function (res) {
      if (!res || !res.ok) {
        showToast((res && res.error) || 'รหัส PIN ไม่ถูกต้อง', true);
        throw new Error('Auth failed');
      }
      state.adminPin = pin;
      state.adminData = res;
      renderAdminModal();
      return res;
    });
  }

  function renderAdminOrdersTab(body) {
    var d = state.adminData;
    var s = d.stats || {};
    var statuses = ['PENDING', 'PAID', 'PREPARING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

    var rowsHtml = (d.orders || []).length
      ? d.orders
          .map(function (o) {
            var opts = statuses
              .map(function (st) {
                return '<option value="' + st + '"' + (o.status === st ? ' selected' : '') + '>' + st + '</option>';
              })
              .join('');
            var itemsSummary = (o.items || [])
              .map(function (it) { return escapeHtml(it.name) + ' ×' + it.quantity; })
              .join(', ');
            return (
              '<tr>' +
              '<td class="mono-label">' +
              escapeHtml(o.orderId) +
              '<div style="font-size:11px; color:var(--fg-muted);">' +
              formatDateShort(o.createdAt) +
              '</div></td>' +
              '<td><strong>' +
              escapeHtml(o.customerName) +
              '</strong><div style="font-size:12px; color:var(--fg-muted);">' +
              escapeHtml(o.phone) +
              '</div></td>' +
              '<td style="font-size:0.85rem; max-width:260px;">' +
              itemsSummary +
              '</td>' +
              '<td class="mono-label">' +
              formatPrice(o.total) +
              '<div style="font-size:11px; color:var(--fg-muted);">' +
              escapeHtml(o.paymentMethod) +
              '</div></td>' +
              '<td><select class="form-select" style="padding:0.4rem 0.6rem; font-family:var(--font-mono); font-size:12px;" data-order-status="' +
              escapeHtml(o.orderId) +
              '">' +
              opts +
              '</select></td>' +
              '</tr>'
            );
          })
          .join('')
      : '<tr><td colspan="5" style="text-align:center; padding:2rem; color:var(--fg-muted);">ยังไม่มีคำสั่งซื้อในระบบ</td></tr>';

    body.innerHTML =
      '<div class="kpi-grid">' +
      '<div class="kpi-card"><span class="mono-label" style="color:var(--fg-muted); font-size:12px;">REVENUE</span><span class="kpi-value">' +
      formatPrice(s.totalRevenue || 0) +
      '</span></div>' +
      '<div class="kpi-card"><span class="mono-label" style="color:var(--fg-muted); font-size:12px;">ORDERS</span><span class="kpi-value">' +
      (s.totalOrders || 0) +
      '</span></div>' +
      '<div class="kpi-card"><span class="mono-label" style="color:var(--fg-muted); font-size:12px;">PENDING / PAID</span><span class="kpi-value">' +
      (s.pendingOrders || 0) +
      '</span></div>' +
      '<div class="kpi-card"><span class="mono-label" style="color:var(--fg-muted); font-size:12px;">LOW STOCK (≤5)</span><span class="kpi-value" style="color:' +
      ((s.lowStockCount || 0) > 0 ? 'var(--accent-red)' : '#fff') +
      ';">' +
      (s.lowStockCount || 0) +
      '</span></div>' +
      '</div>' +
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">' +
      '<span class="mono-label">ORDERS SHEET (' +
      (d.orders || []).length +
      ')</span>' +
      '<button type="button" class="btn-noir-outline" id="adminRefreshBtn" style="padding:0.45rem 0.9rem; font-size:12px;">REFRESH SHEET</button>' +
      '</div>' +
      '<div class="noir-table-wrap"><table class="noir-table"><thead><tr>' +
      '<th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th>' +
      '</tr></thead><tbody>' +
      rowsHtml +
      '</tbody></table></div>';

    var refBtn = document.getElementById('adminRefreshBtn');
    if (refBtn) {
      refBtn.addEventListener('click', function () {
        loadAdminDashboard(state.adminPin).then(function () {
          showToast('รีเฟรชข้อมูลออเดอร์จาก Google Sheets แล้ว');
        });
      });
    }

    body.querySelectorAll('[data-order-status]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var orderId = sel.getAttribute('data-order-status');
        var newStatus = sel.value;
        sel.disabled = true;
        ApiClient.adminUpdateOrderStatus(state.adminPin, orderId, newStatus)
          .then(function (res) {
            if (!res || !res.ok) throw new Error((res && res.error) || 'อัปเดตสถานะไม่สำเร็จ');
            showToast('อัปเดตออเดอร์ ' + orderId + ' → ' + newStatus + ' แล้ว');
            return Promise.all([loadAdminDashboard(state.adminPin), loadCatalog(false)]);
          })
          .catch(function (err) {
            showToast(err.message, true);
            sel.disabled = false;
          });
      });
    });
  }

  function renderAdminProductsTab(body) {
    var d = state.adminData;
    var editing = state.editingProductId
      ? (d.products || []).find(function (p) { return p.id === state.editingProductId; })
      : null;

    var rowsHtml = (d.products || [])
      .map(function (p) {
        return (
          '<tr>' +
          '<td class="mono-label">' +
          escapeHtml(p.sku) +
          '</td>' +
          '<td><strong>' +
          escapeHtml(p.name) +
          '</strong><div style="font-size:12px; color:var(--fg-muted);">' +
          escapeHtml(p.category) +
          '</div></td>' +
          '<td class="mono-label">' +
          formatPrice(p.price) +
          '</td>' +
          '<td class="mono-label" style="color:' +
          (p.stock <= 5 ? 'var(--accent-red)' : '#fff') +
          ';">' +
          p.stock +
          '</td>' +
          '<td><span class="status-badge">' +
          escapeHtml(p.status) +
          '</span></td>' +
          '<td style="white-space:nowrap;">' +
          '<button type="button" class="btn-noir-outline" style="padding:0.3rem 0.65rem; font-size:11px; margin-right:0.4rem;" data-edit-prod="' +
          escapeHtml(p.id) +
          '">EDIT</button>' +
          '<button type="button" class="btn-noir-outline" style="padding:0.3rem 0.65rem; font-size:11px; border-color:var(--accent-red); color:var(--accent-red);" data-del-prod="' +
          escapeHtml(p.id) +
          '">DEL</button>' +
          '</td>' +
          '</tr>'
        );
      })
      .join('');

    body.innerHTML =
      '<div class="receipt-box" style="margin-bottom:1.75rem;">' +
      '<div style="display:flex; justify-content:space-between; align-items:center;">' +
      '<span class="mono-label">' +
      (editing ? 'EDIT PRODUCT: ' + escapeHtml(editing.id) : 'ADD NEW PRODUCT TO SHEETS') +
      '</span>' +
      (editing
        ? '<button type="button" class="remove-item-btn" id="cancelEditProdBtn">CANCEL EDIT</button>'
        : '') +
      '</div>' +
      '<form id="adminProductForm" class="noir-form">' +
      '<input type="hidden" id="apId" value="' +
      escapeHtml(editing ? editing.id : '') +
      '" />' +
      '<div class="form-grid-2">' +
      '<div class="form-group"><label class="form-label">Product Name *</label><input class="form-input" id="apName" required value="' +
      escapeHtml(editing ? editing.name : '') +
      '" placeholder="MONOLITH SPEAKER" /></div>' +
      '<div class="form-group"><label class="form-label">SKU *</label><input class="form-input" id="apSku" required value="' +
      escapeHtml(editing ? editing.sku : '') +
      '" placeholder="NR-AU-07" /></div>' +
      '</div>' +
      '<div class="form-grid-2">' +
      '<div class="form-group"><label class="form-label">Category *</label><input class="form-input" id="apCategory" required value="' +
      escapeHtml(editing ? editing.category : 'OBJECTS') +
      '" placeholder="TIMEPIECES / AUDIO / LIGHTING / OBJECTS" /></div>' +
      '<div class="form-grid-2">' +
      '<div class="form-group"><label class="form-label">Price (THB) *</label><input type="number" min="0" class="form-input" id="apPrice" required value="' +
      (editing ? editing.price : '') +
      '" placeholder="9500" /></div>' +
      '<div class="form-group"><label class="form-label">Stock *</label><input type="number" min="0" class="form-input" id="apStock" required value="' +
      (editing ? editing.stock : '10') +
      '" /></div>' +
      '</div>' +
      '</div>' +
      '<div class="form-grid-2">' +
      '<div class="form-group"><label class="form-label">Variants (คั่นด้วย | )</label><input class="form-input" id="apVariants" value="' +
      escapeHtml(editing ? (editing.variants || []).join('|') : 'Obsidian Black|Brushed Steel') +
      '" /></div>' +
      '<div class="form-group"><label class="form-label">Status</label><select class="form-select" id="apStatus">' +
      '<option value="ACTIVE"' +
      (!editing || editing.status === 'ACTIVE' ? ' selected' : '') +
      '>ACTIVE</option>' +
      '<option value="INACTIVE"' +
      (editing && editing.status === 'INACTIVE' ? ' selected' : '') +
      '>INACTIVE</option>' +
      '</select></div>' +
      '</div>' +
      '<div class="form-group"><label class="form-label">Image URL (รองรับลิงก์ Google Drive share link)</label><input class="form-input" id="apImage" value="' +
      escapeHtml(editing ? editing.imageUrl : '') +
      '" placeholder="https://... หรือ https://drive.google.com/file/d/..." /></div>' +
      '<div class="form-group"><label class="form-label">Description</label><textarea class="form-textarea" id="apDesc" style="min-height:70px;">' +
      escapeHtml(editing ? editing.description : '') +
      '</textarea></div>' +
      '<div class="form-group"><label class="form-label">Specifications (คั่นแต่ละข้อด้วย | )</label><input class="form-input" id="apSpecs" value="' +
      escapeHtml(editing ? (editing.specs || []).join('|') : '') +
      '" placeholder="Material: Anodized Aluminum|Weight: 420g" /></div>' +
      '<button type="submit" class="btn-noir-solid-light" id="apSaveBtn">' +
      (editing ? 'UPDATE PRODUCT IN SHEET' : 'ADD PRODUCT TO SHEET') +
      '</button>' +
      '</form>' +
      '</div>' +
      '<div class="noir-table-wrap"><table class="noir-table"><thead><tr>' +
      '<th>SKU</th><th>Product</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th>' +
      '</tr></thead><tbody>' +
      rowsHtml +
      '</tbody></table></div>';

    var cancelBtn = document.getElementById('cancelEditProdBtn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', function () {
        state.editingProductId = null;
        renderAdminModal();
      });
    }

    var form = document.getElementById('adminProductForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = document.getElementById('apSaveBtn');
        btn.disabled = true;
        btn.textContent = 'SAVING TO SHEET...';

        var prodPayload = {
          id: document.getElementById('apId').value.trim(),
          name: document.getElementById('apName').value.trim(),
          sku: document.getElementById('apSku').value.trim(),
          category: document.getElementById('apCategory').value.trim(),
          price: Number(document.getElementById('apPrice').value) || 0,
          stock: parseInt(document.getElementById('apStock').value, 10) || 0,
          variants: document.getElementById('apVariants').value.trim(),
          status: document.getElementById('apStatus').value,
          imageUrl: document.getElementById('apImage').value.trim(),
          description: document.getElementById('apDesc').value.trim(),
          specs: document.getElementById('apSpecs').value.trim()
        };

        ApiClient.adminSaveProduct(state.adminPin, prodPayload)
          .then(function (res) {
            if (!res || !res.ok) throw new Error((res && res.error) || 'บันทึกสินค้าไม่สำเร็จ');
            state.editingProductId = null;
            showToast('บันทึกข้อมูลสินค้าลง Google Sheets เรียบร้อย');
            return Promise.all([loadAdminDashboard(state.adminPin), loadCatalog(false)]);
          })
          .catch(function (err) {
            showToast(err.message, true);
            btn.disabled = false;
            btn.textContent = 'SAVE PRODUCT';
          });
      });
    }

    body.querySelectorAll('[data-edit-prod]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.editingProductId = btn.getAttribute('data-edit-prod');
        renderAdminModal();
      });
    });

    body.querySelectorAll('[data-del-prod]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-del-prod');
        if (!window.confirm('ยืนยันลบสินค้ารหัส ' + pid + ' ออกจาก Google Sheets?')) return;
        ApiClient.adminDeleteProduct(state.adminPin, pid)
          .then(function (res) {
            if (!res || !res.ok) throw new Error((res && res.error) || 'ลบสินค้าไม่สำเร็จ');
            showToast('ลบสินค้า ' + pid + ' เรียบร้อย');
            return Promise.all([loadAdminDashboard(state.adminPin), loadCatalog(false)]);
          })
          .catch(function (err) {
            showToast(err.message, true);
          });
      });
    });
  }

  function renderAdminInquiriesTab(body) {
    var list = (state.adminData && state.adminData.inquiries) || [];
    var rowsHtml = list.length
      ? list
          .map(function (inq) {
            return (
              '<tr>' +
              '<td class="mono-label">' +
              escapeHtml(inq.inquiryId) +
              '<div style="font-size:11px; color:var(--fg-muted);">' +
              formatDateShort(inq.createdAt) +
              '</div></td>' +
              '<td><strong>' +
              escapeHtml(inq.name) +
              '</strong><div style="font-size:12px; color:var(--fg-muted);">' +
              escapeHtml(inq.email) +
              (inq.phone ? ' · ' + escapeHtml(inq.phone) : '') +
              '</div></td>' +
              '<td>' +
              escapeHtml(inq.subject) +
              '</td>' +
              '<td style="font-size:0.88rem; max-width:360px;">' +
              escapeHtml(inq.message) +
              '</td>' +
              '</tr>'
            );
          })
          .join('')
      : '<tr><td colspan="4" style="text-align:center; padding:2rem; color:var(--fg-muted);">ยังไม่มีข้อความติดต่อจาก "START A PROJECT"</td></tr>';

    body.innerHTML =
      '<div class="noir-table-wrap"><table class="noir-table"><thead><tr>' +
      '<th>ID</th><th>Contact</th><th>Subject</th><th>Message</th>' +
      '</tr></thead><tbody>' +
      rowsHtml +
      '</tbody></table></div>';
  }

  function renderAdminApiTab(body) {
    var isNative = state.mode === 'GAS_NATIVE';
    var sampleUrl = state.gasApiUrl || 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';

    body.innerHTML =
      '<div class="noir-form" style="gap:1.5rem;">' +
      '<div class="receipt-box">' +
      '<span class="mono-label" style="color:var(--fg-muted);">ACTIVE RUNTIME MODE</span>' +
      '<div style="font-size:1.35rem; font-weight:900; letter-spacing:-0.02em;">' +
      (isNative
        ? 'GOOGLE APPS SCRIPT NATIVE (google.script.run)'
        : state.mode === 'GAS_REST'
        ? 'REMOTE GOOGLE SHEETS REST API (fetch)'
        : 'LOCAL DEMO PREVIEW (localStorage)') +
      '</div>' +
      '<p style="font-size:0.9rem; color:var(--fg-muted);">' +
      (isNative
        ? 'แอปกำลังทำงานอยู่บน Google Apps Script Web App โดยตรง เชื่อมต่อ Google Sheets อัตโนมัติแบบ Zero-CORS'
        : 'คุณสามารถเชื่อมต่อหน้าเว็บ HTML นี้เข้ากับ Google Apps Script Web App URL ที่ Deploy แล้ว หรือวางไฟล์ลงใน Apps Script Editor โดยตรง') +
      '</p>' +
      '</div>' +
      (!isNative
        ? '<div class="receipt-box">' +
          '<span class="mono-label">CONNECT TO GOOGLE APPS SCRIPT WEB APP URL</span>' +
          '<div class="form-group">' +
          '<label class="form-label" for="gasUrlInput">Deployed Web App URL (/exec)</label>' +
          '<input type="url" id="gasUrlInput" class="form-input" value="' +
          escapeHtml(state.gasApiUrl) +
          '" placeholder="https://script.google.com/macros/s/AKfycb.../exec" />' +
          '</div>' +
          '<div style="display:flex; flex-wrap:wrap; gap:0.75rem;">' +
          '<button type="button" class="btn-noir-outline" id="pingGasBtn">TEST PING API</button>' +
          '<button type="button" class="btn-noir-solid-light" id="saveGasUrlBtn">SAVE &amp; CONNECT SHEET</button>' +
          '<button type="button" class="btn-noir-outline" id="clearGasUrlBtn">USE LOCAL DEMO</button>' +
          '<button type="button" class="btn-noir-outline" id="resetDemoBtn">RESET DEMO DATA</button>' +
          '</div>' +
          '<div id="pingResultBox" class="mono-label" style="font-size:12px; color:var(--fg-muted);"></div>' +
          '</div>'
        : '') +
      '<div class="receipt-box">' +
      '<span class="mono-label">GOOGLE SHEETS JSON API ENDPOINTS (Code.gs)</span>' +
      '<pre class="code-block">GET  ' +
      escapeHtml(sampleUrl) +
      '?action=ping\n' +
      'GET  ' +
      escapeHtml(sampleUrl) +
      '?action=bootstrap\n' +
      'GET  ' +
      escapeHtml(sampleUrl) +
      '?action=products&amp;category=TIMEPIECES\n' +
      'GET  ' +
      escapeHtml(sampleUrl) +
      '?action=trackOrder&amp;orderId=NR-20261214-0001\n\n' +
      'POST ' +
      escapeHtml(sampleUrl) +
      '  (Content-Type: text/plain;charset=utf-8)\n' +
      'Body: { "action": "createOrder", "payload": { "customerName": "...", "phone": "...", "address": "...", "items": [...] } }\n' +
      'Body: { "action": "saveProduct", "pin": "1234", "product": { ... } }\n' +
      'Body: { "action": "updateOrderStatus", "pin": "1234", "orderId": "...", "status": "SHIPPED" }</pre>' +
      '</div>' +
      '</div>';

    var pingBtn = document.getElementById('pingGasBtn');
    var saveBtn = document.getElementById('saveGasUrlBtn');
    var clearBtn = document.getElementById('clearGasUrlBtn');
    var resetBtn = document.getElementById('resetDemoBtn');
    var urlInput = document.getElementById('gasUrlInput');
    var pingBox = document.getElementById('pingResultBox');

    if (pingBtn && urlInput) {
      pingBtn.addEventListener('click', function () {
        pingBox.textContent = 'PINGING GOOGLE APPS SCRIPT...';
        ApiClient.pingRemoteUrl(urlInput.value)
          .then(function (res) {
            if (res && res.ok) {
              pingBox.style.color = '#ffffff';
              pingBox.textContent =
                'OK — CONNECTED TO SHEET: ' + (res.spreadsheetName || res.spreadsheetId || 'READY');
              showToast('เชื่อมต่อ Google Apps Script API สำเร็จ!');
            } else {
              throw new Error((res && res.error) || 'Invalid response');
            }
          })
          .catch(function (err) {
            pingBox.style.color = 'var(--accent-red)';
            pingBox.textContent = 'FAILED: ' + err.message;
            showToast('Ping ไม่สำเร็จ: ' + err.message, true);
          });
      });
    }

    if (saveBtn && urlInput) {
      saveBtn.addEventListener('click', function () {
        var val = urlInput.value.trim();
        if (!val) {
          showToast('กรุณาวางลิงก์ Web App URL (/exec)', true);
          return;
        }
        localStorage.setItem(STORAGE_KEYS.API_URL, val);
        state.adminPin = '';
        state.adminData = null;
        loadCatalog(true).then(function () {
          renderAdminModal();
        });
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        localStorage.removeItem(STORAGE_KEYS.API_URL);
        state.adminPin = '';
        state.adminData = null;
        loadCatalog(true).then(function () {
          renderAdminModal();
        });
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        DemoDB.reset();
        state.adminData = null;
        loadCatalog(true);
      });
    }
  }

  /* --------------------------------------------------------------------------
   * MODAL & NAVIGATION CONTROLLERS
   * -------------------------------------------------------------------------- */
  function openModal(name) {
    closeCartDrawer();
    closeAllModals(true);

    var map = {
      product: 'productModal',
      track: 'trackModal',
      inquiry: 'inquiryModal',
      admin: 'adminModal'
    };
    var modalEl = document.getElementById(map[name]);
    var backdrop = document.getElementById('overlayBackdrop');
    if (!modalEl) return;

    state.activeModal = name;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.classList.add('is-open');
    document.body.classList.add('modal-open');

    if (name === 'admin') {
      renderAdminModal();
    }
  }

  function closeAllModals(keepBackdrop) {
    ['productModal', 'trackModal', 'inquiryModal', 'adminModal'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
      }
    });
    state.activeModal = null;
    if (!keepBackdrop && !state.isCartOpen) {
      var backdrop = document.getElementById('overlayBackdrop');
      if (backdrop) backdrop.classList.remove('is-open');
      document.body.classList.remove('modal-open');
    }
  }

  function toggleMobileMenu(open) {
    var menu = document.getElementById('mobileMenu');
    var trigger = document.getElementById('mobileMenuOpenBtn');
    if (!menu) return;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('modal-open', open || state.isCartOpen || Boolean(state.activeModal));
  }

  /* --------------------------------------------------------------------------
   * EVENT BINDINGS
   * -------------------------------------------------------------------------- */
  function bindEvents() {
    // Open modal buttons
    document.querySelectorAll('[data-open-modal]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        var target = el.getAttribute('data-open-modal');
        if (target) {
          e.preventDefault();
          openModal(target);
        }
      });
    });

    // Close modal buttons
    document.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', function () { closeAllModals(false); });
    });

    // Backdrop click closes open drawer or modal
    var backdrop = document.getElementById('overlayBackdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function () {
        closeCartDrawer();
        closeAllModals(false);
      });
    }

    // Escape key closes overlays
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        toggleMobileMenu(false);
        closeCartDrawer();
        closeAllModals(false);
      }
    });

    // Cart triggers
    ['desktopBagBtn', 'mobileBagBtn', 'mobileMenuBagBtn'].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', function () {
          toggleMobileMenu(false);
          openCartDrawer('bag');
        });
      }
    });

    var closeCartBtn = document.getElementById('closeCartBtn');
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);

    // Mobile menu triggers
    var openMob = document.getElementById('mobileMenuOpenBtn');
    var closeMob = document.getElementById('mobileMenuCloseBtn');
    if (openMob) openMob.addEventListener('click', function () { toggleMobileMenu(true); });
    if (closeMob) closeMob.addEventListener('click', function () { toggleMobileMenu(false); });
    document.querySelectorAll('[data-close-mobile]').forEach(function (el) {
      el.addEventListener('click', function () { toggleMobileMenu(false); });
    });

    // Category tabs delegation
    var catTabs = document.getElementById('categoryTabs');
    if (catTabs) {
      catTabs.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-category]');
        if (!btn) return;
        state.activeCategory = btn.getAttribute('data-category');
        renderCategoryTabs();
        renderProductGrid();
      });
    }

    // Search & Sort & Sync
    var searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.searchQuery = searchInput.value;
        renderProductGrid();
      });
    }

    var sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sortBy = sortSelect.value;
        renderProductGrid();
      });
    }

    var syncBtn = document.getElementById('syncCatalogBtn');
    if (syncBtn) {
      syncBtn.addEventListener('click', function () {
        loadCatalog(true);
      });
    }

    // Product Grid card & quick-add delegation
    var productGrid = document.getElementById('productGrid');
    if (productGrid) {
      productGrid.addEventListener('click', function (e) {
        var quickBtn = e.target.closest('[data-quick-add]');
        if (quickBtn) {
          e.stopPropagation();
          addToCart(quickBtn.getAttribute('data-quick-add'), '', 1);
          return;
        }
        var card = e.target.closest('[data-product-id]');
        if (card) {
          openProductDetail(card.getAttribute('data-product-id'));
        }
      });

      productGrid.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          var card = e.target.closest('[data-product-id]');
          if (card && !e.target.closest('button')) {
            e.preventDefault();
            openProductDetail(card.getAttribute('data-product-id'));
          }
        }
      });
    }

    // Track Order form
    var trackForm = document.getElementById('trackOrderForm');
    if (trackForm) {
      trackForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var id = document.getElementById('trackOrderIdInput').value.trim();
        var phone = document.getElementById('trackPhoneInput').value.trim();
        runTrackOrder(id, phone);
      });
    }

    // Bespoke Inquiry form
    var inqForm = document.getElementById('inquiryForm');
    if (inqForm) {
      inqForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = document.getElementById('inqSubmitBtn');
        btn.disabled = true;
        btn.textContent = 'SAVING TO SHEET...';

        var payload = {
          name: document.getElementById('inqName').value.trim(),
          email: document.getElementById('inqEmail').value.trim(),
          phone: document.getElementById('inqPhone').value.trim(),
          subject: document.getElementById('inqSubject').value,
          message: document.getElementById('inqMessage').value.trim()
        };

        ApiClient.submitInquiry(payload)
          .then(function (res) {
            if (!res || !res.ok) throw new Error((res && res.error) || 'ส่งข้อความไม่สำเร็จ');
            inqForm.reset();
            closeAllModals(false);
            showToast('บันทึกคำขอติดต่อ (' + res.inquiryId + ') ลง Google Sheets เรียบร้อย');
          })
          .catch(function (err) {
            showToast(err.message, true);
          })
          .finally(function () {
            btn.disabled = false;
            btn.textContent = 'SUBMIT TO STUDIO SHEET';
          });
      });
    }

    // Admin Tabs
    var adminTabs = document.getElementById('adminTabs');
    if (adminTabs) {
      adminTabs.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-admin-tab]');
        if (!btn) return;
        state.adminTab = btn.getAttribute('data-admin-tab');
        renderAdminModal();
      });
    }
  }

  /* --------------------------------------------------------------------------
   * HELPERS
   * -------------------------------------------------------------------------- */
  function showToast(message, isError) {
    var stack = document.getElementById('toastStack');
    if (!stack) return;
    var el = document.createElement('div');
    el.className = 'noir-toast' + (isError ? ' is-error' : '');
    el.textContent = message;
    stack.appendChild(el);
    window.setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 280);
    }, 3600);
  }

  function formatPrice(val) {
    var symbol = (state.settings && state.settings.currencySymbol) || '฿';
    return symbol + Number(val || 0).toLocaleString('th-TH');
  }

  function formatDateShort(iso) {
    if (!iso) return '-';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    return d.toLocaleString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function normalizeImageUrl(url) {
    var str = String(url || '').trim();
    if (!str) return '';
    var match = str.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || str.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (match && str.indexOf('drive.google.com') !== -1) {
      return 'https://lh3.googleusercontent.com/d/' + match[1];
    }
    return str;
  }

  function uniqueCategories(products) {
    var map = {};
    (products || []).forEach(function (p) {
      if (p.category) map[String(p.category).toUpperCase()] = true;
    });
    return Object.keys(map).sort();
  }

  function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function cloneObj(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    }
  }

  /* --------------------------------------------------------------------------
   * INITIALIZE APPLICATION
   * -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    loadCart();
    bindEvents();
    initScrollChoreography();
    loadCatalog(false);
  });
})();
