/* =====================================================================
   Arab Souq & Deals Radar — Ultra-Fast Core Engine (ES2022)
   3 Countries ONLY: Egypt (eg), Saudi Arabia (sa), UAE (ae)
   On-demand country module loader • Zero nested dropdowns • Offline-First
   ===================================================================== */
(() => {
  'use strict';

  const COUNTRY_FILES = {
    eg: './countries/egypt.js',
    sa: './countries/saudi.js',
    ae: './countries/uae.js'
  };

  const PAGE_SIZE = 24;

  const PILLARS = [
    {
      id: 'malls_markets', emoji: '🏬',
      ar: 'المولات، البراندات، العاصمة والأسواق', en: 'Malls, Brands, New Cities & Souqs',
      subAr: 'مولات • العاصمة الجديدة • براندات • هايبر • أسواق', subEn: 'Malls • New Capital • Brands • Hyper • Souqs',
      subs: [
        { id: 'all', ar: 'الكل', en: 'All' },
        { id: 'malls', ar: '🏬 مولات كبرى', en: '🏬 Major Malls' },
        { id: 'new_capital_luxury', ar: '🏙️ العاصمة والمدن الجديدة', en: '🏙️ New Capital & Luxury' },
        { id: 'brands_fashion', ar: '👗 براندات وملابس وعطور وأحذية', en: '👗 Brands, Perfumes & Shoes' },
        { id: 'hypermarkets', ar: '🛒 هايبر ومتاجر كبرى', en: '🛒 Hypermarkets & Megastores' },
        { id: 'souqs', ar: '🏮 أسواق شعبية', en: '🏮 Popular Souqs' },
        { id: 'haraj', ar: '🔨 حراجات ومستعمل', en: '🔨 Haraj & Used' }
      ]
    },
    {
      id: 'wholesale_factories', emoji: '🏭',
      ar: 'الجملة، المصانع والمؤسسات الإنتاجية', en: 'Wholesale, Factories & State Plants',
      subAr: 'جملة أغذية • مصانع خاصة وحكومية • أقمشة', subEn: 'Food Wholesale • Private & State Factories',
      subs: [
        { id: 'all', ar: 'الكل', en: 'All' },
        { id: 'grains_food', ar: '🌾 كبار تجار جملة الأغذية', en: '🌾 Food & Grains Wholesale' },
        { id: 'factories', ar: '🏭 مصانع ومناطق صناعية', en: '🏭 Factories & Industrial Zones' },
        { id: 'gov_factories', ar: '🏗️ مصانع ومؤسسات حكومية', en: '🏗️ State & Gov Factories' },
        { id: 'textiles_bridal', ar: '🧵 أقمشة وملابس وعرائس', en: '🧵 Textiles & Bridal' },
        { id: 'plastics_home', ar: '🧺 بلاستيكات وأواني', en: '🧺 Plastics & Homeware' },
        { id: 'tobacco', ar: '📦 جملة السجائر والتبغ', en: '📦 Tobacco Wholesale' },
        { id: 'auto_agri', ar: '🚜 سيارات وجرارات ومعدات', en: '🚜 Cars, Tractors & Equip' }
      ]
    },
    {
      id: 'food_koshary', emoji: '🍲',
      ar: 'المطاعم، السلاسل، الحلويات وبلبن', en: 'Restaurants, Chains, Sweets & B.Laban',
      subAr: 'مطاعم • بروست وسلاسل • حلويات • بلبن • كشري', subEn: 'Restaurants • Chains • Sweets • B.Laban • Koshary',
      subs: [
        { id: 'all', ar: 'الكل', en: 'All' },
        { id: 'restaurants', ar: '🍖 أشهر المطاعم الكبرى', en: '🍖 Top Restaurants' },
        { id: 'fastfood_chains', ar: '🍗 سلاسل البروست والوجبات السريعة', en: '🍗 Broast & Fast Food Chains' },
        { id: 'sweets_blaban', ar: '🍮 الحلويات وبلبن وسلاسله', en: '🍮 Sweets & B.Laban Group' },
        { id: 'koshary', ar: '🍲 أشهر محلات الكشري', en: '🍲 Famous Koshary' }
      ]
    },
    {
      id: 'tourism_religion_parks', emoji: '🕌',
      ar: 'المعالم، المساجد، الكنائس، المصايف والفنادق', en: 'Landmarks, Worship, Resorts & Hotels',
      subAr: 'سياحة • مساجد • كنائس • حدائق • مصايف • فنادق', subEn: 'Tourism • Mosques • Churches • Resorts • Hotels',
      subs: [
        { id: 'all', ar: 'الكل', en: 'All' },
        { id: 'landmarks', ar: '🏛️ معالم سياحية وتاريخية', en: '🏛️ Tourism & Landmarks' },
        { id: 'riyadh_season', ar: '🎡 موسم الرياض والفعاليات', en: '🎡 Riyadh Season & Events' },
        { id: 'resorts_beaches', ar: '🏖️ المصايف والقرى السياحية', en: '🏖️ Resorts & Beaches' },
        { id: 'hotels', ar: '🏨 أشهر الفنادق والأوتيلات', en: '🏨 Top Hotels & Resorts' },
        { id: 'nile_cruises', ar: '⛵ مراكب النيل والرحلات النيلية', en: '⛵ Nile Cruises & Boats' },
        { id: 'mosques', ar: '🕌 أشهر المساجد', en: '🕌 Famous Mosques' },
        { id: 'churches', ar: '⛪ أشهر الكنائس والأديرة', en: '⛪ Churches & Monasteries' },
        { id: 'parks_outings', ar: '🌳 الحدائق العامة والمنتزهات', en: '🌳 Public Parks & Outings' }
      ]
    },
    {
      id: 'government', emoji: '🏛️',
      ar: 'الجهات الحكومية، الشرطة، الشهر العقاري والسفارات', en: 'Government, Police, Notary & Embassies',
      subAr: 'شرطة • شهر عقاري • وزارات • إعلام • سفارات', subEn: 'Police • Notary • Ministries • Media • Embassies',
      subs: [
        { id: 'all', ar: 'الكل', en: 'All' },
        { id: 'police', ar: '🚓 أقسام الشرطة والنجدة', en: '🚓 Police Stations & Emergency' },
        { id: 'notary', ar: '📜 مكاتب الشهر العقاري', en: '📜 Notary Public Offices' },
        { id: 'ministries_parliament', ar: '🏛️ الوزارات والبرلمان والشيوخ', en: '🏛️ Ministries & Parliament' },
        { id: 'media_tv', ar: '📺 ماسبيرو والإعلام والتلفزيون', en: '📺 Media & TV HQs' },
        { id: 'embassies', ar: '🌐 السفارات والقنصليات', en: '🌐 Embassies & Consulates' },
        { id: 'passports', ar: '🛂 الجوازات والإقامة', en: '🛂 Passports & Visas' },
        { id: 'labor', ar: '💼 مكاتب العمل', en: '💼 Labor Offices' },
        { id: 'gov_services', ar: '🪪 أحوال ومرور وخدمات', en: '🪪 Civil & Other Services' }
      ]
    }
  ];

  const I18N = {
    ar: {
      brandTitle: 'دليل الأسواق والعروض العربي',
      online: 'أونلاين + جاهز أوفلاين',
      offline: 'وضع الأوفلاين (يعمل بالكامل)',
      country_eg: 'مصر', country_sa: 'السعودية', country_ae: 'الإمارات',
      searchPlaceholder: 'ابحث بالاسم، المدينة، الحي، مطعم، بلبن، البيك، مصيف، فندق، قسم شرطة، شهر عقاري، سفارة...',
      allSections: 'جميع الأقسام',
      results: 'نتيجة',
      openMaps: 'افتح على خرائط جوجل',
      callNow: 'اتصال',
      loadMore: 'عرض المزيد',
      showAllNow: 'عرض الكل',
      remaining: 'متبقي',
      singleBranch: 'فرع واحد رئيسي',
      multiBranch: 'عدة فروع',
      keyBranches: 'أهم الفروع (اضغط على أي فرع للفتح على الخريطة):',
      mainLocation: 'الموقع الرئيسي:',
      menuTitle: '📋 قائمة الأسعار الاسترشادية (قابلة للتحديث)',
      addPriceItem: 'صنف جديد...',
      addPriceVal: 'السعر',
      addPriceBtn: 'إضافة / تحديث',
      docsTitle: '📄 المستندات وإرشادات التوجه المفيدة:',
      nav_directory: 'الدليل', nav_deals: 'العروض', nav_scanner: 'الكاشف', nav_trips: 'مشاويري', nav_settings: 'الإعدادات',
      deals_title: 'رادار العروض والتخفيضات المتجدد',
      refresh_deals: 'تحديث العروض',
      scanner_title: 'كاشف الأسعار بالكاميرا والمسح الضوئي',
      scanner_sub: 'صوّر ملصق سعر أو فاتورة أو قائمة أسعار بالكاميرا أو اختر صورة من جهازك لاستخراج الأرقام وإرسالها فوراً للحاسبة أو السلة.',
      camera_hint: 'اضغط «تشغيل الكاميرا» أو «اختيار صورة» لمسح ملصق السعر أو الفاتورة',
      open_camera: 'تشغيل الكاميرا', capture_photo: 'التقاط ومسح', stop_camera: 'إيقاف',
      choose_image: 'اختيار صورة من الجهاز', enhance_clarity: 'تحسين الوضوح',
      ocr_text_label: 'النص أو الأرقام المستخرجة (يدعم الأرقام العربية ٠١٢٣ والإنجليزية):',
      extract_btn: 'استخراج',
      calc_discount_title: 'حاسب الخصم والسعر النهائي والتوفير',
      orig_price: 'السعر الأصلي', discount_pct: 'نسبة الخصم %', qty_label: 'الكمية / العدد',
      final_total: 'السعر النهائي بعد الخصم', you_save: 'إجمالي التوفير', add_to_basket: 'أضف للسلة',
      compare_title: 'مقارن أسعار الجملة والقطاعي والعبوات',
      compare_sub: 'قارن بين عبوتين أو سعر الجملة والقطاعي لمعرفة الأوفر لكل وحدة (كجم / قطعة / لتر).',
      offer_a_price: 'سعر العرض (أ)', offer_a_qty: 'الكمية/الوزن (أ)',
      offer_b_price: 'سعر العرض (ب)', offer_b_qty: 'الكمية/الوزن (ب)',
      basket_title: 'سلة المشتريات وحاسب الإجمالي', clear_all: 'مسح الكل',
      item_name: 'اسم الصنف', unit_price: 'سعر الوحدة', add_item: 'إضافة للسلة', basket_total_label: 'إجمالي السلة',
      favs_title: 'الأماكن المفضلة ومشاويرك المحفوظة',
      favs_sub: 'جميع الأماكن المحفوظة تعمل أوفلاين مع زر فتح فوري على خرائط جوجل.',
      trip_notes_title: 'قائمة المشاوير والمشتريات الشخصية',
      settings_title: 'الإعدادات الشاملة والتخصيص',
      theme_label: 'المظهر (الوضع النهاري / الوضع الليلي)', theme_desc: 'ألوان هادئة مريحة للعين بدون توهج',
      light_mode: 'نهاري', dark_mode: 'ليلي',
      lang_label: 'اللغة واتجاه الواجهة', lang_desc: 'تبديل فوري بين العربية (RTL) والإنجليزية (LTR)',
      font_size_label: 'حجم الخط', font_size_desc: 'كبّر الخط لقراءة أوضح على الموبايل',
      default_country_label: 'الدولة الافتراضية عند الفتح', default_country_desc: 'يتم تحميلها لحظياً فور تشغيل التطبيق',
      backup_label: 'النسخ الاحتياطي وإدارة البيانات المحلية', backup_desc: 'حفظ المفضلة، السلة، وقوائم الأسعار المخصصة كملف JSON',
      export_json: 'تصدير', import_json: 'استيراد', privacy_link: 'سياسة الخصوصية', portal_link: 'بوابة أبو الخير للتقنية',
      noResults: 'لا توجد نتائج مطابقة لبحثك. جرّب كلمة أخرى أو اختر «الكل».',
      noFavs: 'لم تضف أي مكان للمفضلة بعد. اضغط على ⭐ في أي بطاقة لحفظها هنا.',
      savedFav: 'تم الحفظ في المفضلة ⭐',
      removedFav: 'تمت الإزالة من المفضلة',
      addedPrice: 'تم حفظ السعر في قائمة المطعم بنجاح ✅',
      addedBasket: 'تمت الإضافة إلى سلة المشتريات 🛒',
      sendToCalc: 'حساب السعر',
      sendToBasket: 'للسلة'
    },
    en: {
      brandTitle: 'Arab Souq & Deals Radar',
      online: 'Online + Offline Ready',
      offline: 'Offline Mode (100% Active)',
      country_eg: 'Egypt', country_sa: 'Saudi Arabia', country_ae: 'UAE',
      searchPlaceholder: 'Search name, city, area, restaurant, B.Laban, AlBaik, resort, hotel, police, embassy...',
      allSections: 'All Sections',
      results: 'results',
      openMaps: 'Open in Google Maps',
      callNow: 'Call',
      loadMore: 'Load More',
      showAllNow: 'Show All',
      remaining: 'more',
      singleBranch: 'Single Main Branch',
      multiBranch: 'Multiple Branches',
      keyBranches: 'Key Branches (Tap any branch to open on Google Maps):',
      mainLocation: 'Main Location:',
      menuTitle: '📋 Indicative Price Menu (Editable)',
      addPriceItem: 'New item...',
      addPriceVal: 'Price',
      addPriceBtn: 'Add / Update',
      docsTitle: '📄 Helpful Documents & Visit Guide:',
      nav_directory: 'Directory', nav_deals: 'Deals', nav_scanner: 'Scanner', nav_trips: 'My Trips', nav_settings: 'Settings',
      deals_title: 'Live Deals & Discounts Radar',
      refresh_deals: 'Refresh Deals',
      scanner_title: 'Camera Price Scanner & OCR',
      scanner_sub: 'Capture a price tag, receipt, or menu with your camera or upload an image to extract numbers directly into the calculator or basket.',
      camera_hint: 'Tap "Open Camera" or "Choose Image" to scan a price tag or receipt',
      open_camera: 'Open Camera', capture_photo: 'Capture & Scan', stop_camera: 'Stop',
      choose_image: 'Choose Image', enhance_clarity: 'Enhance Clarity',
      ocr_text_label: 'Extracted text or numbers (supports Arabic ٠١٢٣ & English digits):',
      extract_btn: 'Extract',
      calc_discount_title: 'Discount, Final Price & Savings Calculator',
      orig_price: 'Original Price', discount_pct: 'Discount %', qty_label: 'Quantity',
      final_total: 'Final Total After Discount', you_save: 'Total Savings', add_to_basket: 'Add to Basket',
      compare_title: 'Wholesale vs Retail / Pack Comparator',
      compare_sub: 'Compare two packs or wholesale vs retail unit cost to spot the best deal.',
      offer_a_price: 'Offer A Price', offer_a_qty: 'Offer A Qty/Weight',
      offer_b_price: 'Offer B Price', offer_b_qty: 'Offer B Qty/Weight',
      basket_title: 'Shopping Basket & Total Calculator', clear_all: 'Clear All',
      item_name: 'Item Name', unit_price: 'Unit Price', add_item: 'Add to Basket', basket_total_label: 'Basket Total',
      favs_title: 'Favorite Places & Saved Trips',
      favs_sub: 'All saved places work 100% offline with one-tap Google Maps navigation.',
      trip_notes_title: 'Personal Trips & Shopping Checklist',
      settings_title: 'Settings & Personalization',
      theme_label: 'Appearance (Light / Dark Mode)', theme_desc: 'Low-glare eye-comfortable color palette',
      light_mode: 'Light', dark_mode: 'Dark',
      lang_label: 'Language & Layout Direction', lang_desc: 'Instant switch between Arabic (RTL) and English (LTR)',
      font_size_label: 'Font Size', font_size_desc: 'Adjust text scale for effortless mobile reading',
      default_country_label: 'Default Startup Country', default_country_desc: 'Loads instantly on app launch',
      backup_label: 'Local Data Backup & Restore', backup_desc: 'Export/Import favorites, basket & custom menu prices as JSON',
      export_json: 'Export', import_json: 'Import', privacy_link: 'Privacy Policy', portal_link: 'Abuelkher Tech Portal',
      noResults: 'No matching places found. Try another keyword or tap "All".',
      noFavs: 'No favorite places yet. Tap ⭐ on any card to save it here.',
      savedFav: 'Saved to Favorites ⭐',
      removedFav: 'Removed from Favorites',
      addedPrice: 'Menu price updated locally ✅',
      addedBasket: 'Added to Shopping Basket 🛒',
      sendToCalc: 'Calculate',
      sendToBasket: 'To Basket'
    }
  };

  // ==================== PERSISTENT STATE ====================
  const STORAGE_KEY = 'arab_souq_radar_state_v1';
  const defaultState = {
    lang: 'ar',
    theme: 'light',
    fontScale: 1,
    defaultCountry: 'eg',
    country: 'eg',
    favorites: [],        // array of { country, placeId }
    customMenus: {},      // placeId -> [{ itemAr, itemEn, price, unitAr, unitEn }]
    basket: [],           // [{ id, name, price, qty }]
    tripTodos: []         // [{ id, text, done }]
  };

  let state = loadState();
  let activeView = 'directory';
  let activePillar = 'all';
  let activeSub = 'all';
  let activeCity = 'all';
  let searchQuery = '';
  let visibleCount = PAGE_SIZE;
  let searchDebounce = null;
  let dealsFilter = 'all';
  let liveFeedCache = null;
  let cameraStream = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      const merged = { ...defaultState, ...parsed };
      if (!['eg', 'sa', 'ae'].includes(merged.country)) merged.country = 'eg';
      if (!['eg', 'sa', 'ae'].includes(merged.defaultCountry)) merged.defaultCountry = 'eg';
      merged.country = merged.defaultCountry;
      return merged;
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ar[key] || key;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\u064B-\u0652]/g, '')
      .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  }

  function mapsUrl(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function indexCountryData(data) {
    if (!data || data._indexed) return;
    const cityMap = {};
    (data.cities || []).forEach((c) => { cityMap[c.id] = `${c.ar} ${c.en}`; });
    (data.places || []).forEach((pl) => {
      pl._searchIndex = normalizeText([
        pl.nameAr, pl.nameEn, pl.areaAr, pl.areaEn,
        cityMap[pl.city] || '',
        pl.descAr, pl.descEn, pl.phone || '',
        ...(pl.specialtiesAr || []), ...(pl.specialtiesEn || []),
        ...(pl.branches || []).map((b) => `${b.ar} ${b.en}`),
        ...(pl.menu || []).map((m) => `${m.itemAr} ${m.itemEn} ${m.price}`)
      ].join(' '));
    });
    data._indexed = true;
  }

  // ==================== ON-DEMAND COUNTRY LOADER ====================
  function loadCountryModule(code) {
    return new Promise((resolve, reject) => {
      if (window.SOUQ_COUNTRIES && window.SOUQ_COUNTRIES[code]) {
        indexCountryData(window.SOUQ_COUNTRIES[code]);
        return resolve(window.SOUQ_COUNTRIES[code]);
      }
      const script = document.createElement('script');
      script.src = COUNTRY_FILES[code];
      script.async = true;
      script.onload = () => {
        if (window.SOUQ_COUNTRIES && window.SOUQ_COUNTRIES[code]) {
          indexCountryData(window.SOUQ_COUNTRIES[code]);
          resolve(window.SOUQ_COUNTRIES[code]);
        } else {
          reject(new Error('Country module failed to register'));
        }
      };
      script.onerror = () => reject(new Error('Failed to load ' + code));
      document.head.appendChild(script);
    });
  }

  function getCountryData() {
    return (window.SOUQ_COUNTRIES && window.SOUQ_COUNTRIES[state.country]) || null;
  }

  function getCurrencySymbol() {
    const c = getCountryData();
    if (!c) return state.lang === 'ar' ? 'ج.م' : 'EGP';
    return state.lang === 'ar' ? c.currency.symbolAr : c.currency.symbolEn;
  }

  // ==================== THEME, LANG & FONT ====================
  function applyPreferences() {
    const isAr = state.lang === 'ar';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.style.setProperty('--font-scale', String(state.fontScale || 1));

    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) langBtn.textContent = isAr ? 'EN' : 'عربي';
    const themeBtn = document.getElementById('themeQuickBtn');
    if (themeBtn) themeBtn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    const brandTitle = document.getElementById('brandTitle');
    if (brandTitle) brandTitle.textContent = t('brandTitle');
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) searchInput.placeholder = t('searchPlaceholder');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(k);
    });

    const defSelect = document.getElementById('defaultCountrySelect');
    if (defSelect) defSelect.value = state.defaultCountry;

    updateOnlineStatus();
  }

  function updateOnlineStatus() {
    const dot = document.getElementById('onlineDot');
    const txt = document.getElementById('onlineStatusText');
    const online = navigator.onLine;
    if (dot) dot.classList.toggle('offline', !online);
    if (txt) txt.textContent = online ? t('online') : t('offline');
  }

  // ==================== SWITCH COUNTRY & VIEW ====================
  async function selectCountry(code) {
    if (!COUNTRY_FILES[code]) return;
    state.country = code;
    activeCity = 'all';
    activeSub = 'all';
    visibleCount = PAGE_SIZE;
    document.querySelectorAll('.country-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.country === code);
    });
    try {
      await loadCountryModule(code);
      renderDirectory();
      renderDeals();
      updateDiscountCalc();
      renderBasket();
    } catch {
      showToast(state.lang === 'ar' ? 'تعذر تحميل بيانات الدولة' : 'Could not load country data');
    }
  }

  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll('.view-panel').forEach((p) => {
      p.classList.toggle('active', p.id === 'view-' + viewName);
    });
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.view === viewName);
    });
    if (viewName === 'deals') renderDeals();
    if (viewName === 'trips') renderFavoritesAndTrips();
    if (viewName === 'scanner') { updateDiscountCalc(); updateComparator(); renderBasket(); }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== RENDER DIRECTORY ====================
  function renderDirectory() {
    const data = getCountryData();
    if (!data) return;
    const isAr = state.lang === 'ar';

    // 1. City Chips
    const cityWrap = document.getElementById('cityChips');
    cityWrap.innerHTML = data.cities.map((c) => `
      <button type="button" class="chip ${activeCity === c.id ? 'active' : ''}" data-city="${c.id}">
        ${esc(isAr ? c.ar : c.en)}
      </button>
    `).join('');

    // 2. Pillar Cards (Visual One-Tap, No Nested Dropdowns)
    const pillarsGrid = document.getElementById('pillarsGrid');
    pillarsGrid.innerHTML = PILLARS.map((p) => {
      const count = data.places.filter((pl) => pl.pillar === p.id && (activeCity === 'all' || pl.city === activeCity)).length;
      return `
        <button type="button" class="pillar-card ${activePillar === p.id ? 'active' : ''}" data-pillar="${p.id}">
          <div class="pillar-top">
            <span class="pillar-emoji">${p.emoji}</span>
            <span class="pillar-count">${count}</span>
          </div>
          <div class="pillar-title">${esc(isAr ? p.ar : p.en)}</div>
          <div class="pillar-sub">${esc(isAr ? p.subAr : p.subEn)}</div>
        </button>
      `;
    }).join('');

    // 3. Sub-Category Filter Chips
    const subWrap = document.getElementById('subCategoryChips');
    const heading = document.getElementById('activePillarHeading');
    if (activePillar === 'all') {
      heading.textContent = `${data.flag} ${isAr ? data.name.ar : data.name.en} — ${t('allSections')}`;
      subWrap.innerHTML = `
        <button type="button" class="chip active" data-sub="all">${isAr ? '✨ عرض الكل' : '✨ Show All'}</button>
        ${PILLARS.map((p) => `<button type="button" class="chip" data-jump-pillar="${p.id}">${p.emoji} ${esc(isAr ? p.ar.split('،')[0] : p.en.split(',')[0])}</button>`).join('')}
      `;
    } else {
      const pObj = PILLARS.find((p) => p.id === activePillar);
      heading.textContent = `${pObj.emoji} ${isAr ? pObj.ar : pObj.en}`;
      const pillarPlaces = data.places.filter((pl) => pl.pillar === activePillar && (activeCity === 'all' || pl.city === activeCity));
      const availableSubs = pObj.subs.filter((s) => {
        if (s.id === 'all') return true;
        return data.places.some((pl) => pl.pillar === activePillar && pl.sub === s.id);
      });
      if (activeSub !== 'all' && !availableSubs.some((s) => s.id === activeSub)) {
        activeSub = 'all';
      }
      subWrap.innerHTML = `
        <button type="button" class="chip" data-jump-pillar="all">${isAr ? '↩ كل الأقسام' : '↩ All Sections'}</button>
        ${availableSubs.map((s) => {
          const cnt = s.id === 'all' ? pillarPlaces.length : pillarPlaces.filter((pl) => pl.sub === s.id).length;
          return `
            <button type="button" class="chip ${activeSub === s.id ? 'active' : ''}" data-sub="${s.id}">
              ${esc(isAr ? s.ar : s.en)} <span class="sub-count">${cnt}</span>
            </button>
          `;
        }).join('')}
      `;
    }

    // 4. Filter Places (Ultra-Fast Pre-Indexed Search)
    const q = normalizeText(searchQuery.trim());
    const qTokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const filtered = data.places.filter((pl) => {
      if (activePillar !== 'all' && pl.pillar !== activePillar) return false;
      if (activeSub !== 'all' && pl.sub !== activeSub) return false;
      if (activeCity !== 'all' && pl.city !== activeCity) return false;
      if (!qTokens.length) return true;
      const customItems = state.customMenus[pl.id];
      const hay = customItems && customItems.length
        ? `${pl._searchIndex || ''} ${normalizeText(customItems.map((m) => `${m.itemAr} ${m.itemEn} ${m.price}`).join(' '))}`
        : (pl._searchIndex || '');
      return qTokens.every((tok) => hay.includes(tok));
    });

    document.getElementById('resultsCountBadge').textContent = `${filtered.length} ${t('results')}`;
    const grid = document.getElementById('placesGrid');
    if (!filtered.length) {
      grid.innerHTML = `<div class="tool-section" style="grid-column:1/-1;text-align:center;">${esc(t('noResults'))}</div>`;
      return;
    }

    const slice = filtered.slice(0, visibleCount);
    const remaining = filtered.length - slice.length;
    const loadMoreHtml = remaining > 0 ? `
      <div class="load-more-wrap">
        <button type="button" class="btn btn-primary" data-load-more="1">
          ⬇️ ${esc(t('loadMore'))} (${remaining} ${esc(t('remaining'))})
        </button>
        <button type="button" class="btn btn-outline btn-sm" data-show-all="1">
          ${esc(t('showAllNow'))} (${filtered.length})
        </button>
      </div>
    ` : '';

    grid.innerHTML = slice.map((pl) => renderPlaceCard(pl, data.code)).join('') + loadMoreHtml;
  }

  function renderPlaceCard(pl, countryCode) {
    const isAr = state.lang === 'ar';
    const pObj = PILLARS.find((p) => p.id === pl.pillar);
    const isFav = state.favorites.some((f) => f.country === countryCode && f.placeId === pl.id);
    const branchBadge = pl.branchesType === 'multi'
      ? `🏪 ${t('multiBranch')} (${(pl.branches || []).length}+)`
      : `📍 ${t('singleBranch')}`;

    const customItems = state.customMenus[pl.id] || [];
    const fullMenu = [...(pl.menu || []), ...customItems];

    let menuHtml = '';
    if (pl.pillar === 'food_koshary' || fullMenu.length > 0) {
      const sym = getCurrencySymbol();
      menuHtml = `
        <div class="menu-box">
          <div class="menu-header">
            <span class="menu-title">${esc(t('menuTitle'))}</span>
          </div>
          <table class="menu-table">
            <tbody>
              ${fullMenu.map((m) => `
                <tr>
                  <td>${esc(isAr ? m.itemAr : (m.itemEn || m.itemAr))}</td>
                  <td class="menu-price">${esc(m.price)} ${esc(isAr ? (m.unitAr || sym) : (m.unitEn || sym))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <form class="add-price-form" data-menu-form="${pl.id}">
            <input type="text" name="item" placeholder="${esc(t('addPriceItem'))}" required>
            <input type="number" name="price" placeholder="${esc(t('addPriceVal'))}" min="1" step="any" style="max-width:95px;" required>
            <button type="submit" class="btn btn-primary btn-sm">➕ ${esc(t('addPriceBtn'))}</button>
          </form>
        </div>
      `;
    }

    let docsHtml = '';
    if (pl.docsGuide) {
      const list = isAr ? pl.docsGuide.ar : pl.docsGuide.en;
      docsHtml = `
        <div class="docs-box">
          <div class="docs-title">${esc(t('docsTitle'))}</div>
          <ul class="docs-list">
            ${list.map((d) => `<li>${esc(d)}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    const branchesHtml = (pl.branches && pl.branches.length) ? `
      <div class="branches-box">
        <div class="branches-label">
          <span>${pl.branchesType === 'multi' ? esc(t('keyBranches')) : esc(t('mainLocation'))}</span>
        </div>
        <div class="branches-list">
          ${pl.branches.map((b) => `
            <a class="branch-link" href="${mapsUrl(b.mapQuery || pl.mapQuery)}" target="_blank" rel="noopener noreferrer">
              📍 ${esc(isAr ? b.ar : b.en)} ↗
            </a>
          `).join('')}
        </div>
      </div>
    ` : '';

    return `
      <article class="place-card">
        <div class="place-head">
          <div>
            <div class="place-badges">
              <span class="badge">${pObj ? pObj.emoji : ''} ${esc(pObj ? (isAr ? pObj.ar.split('،')[0] : pObj.en.split(',')[0]) : '')}</span>
              <span class="badge gold">${esc(branchBadge)}</span>
            </div>
            <h3 class="place-title">${esc(isAr ? pl.nameAr : pl.nameEn)}</h3>
            <div class="place-area">📌 ${esc(isAr ? pl.areaAr : pl.areaEn)}</div>
          </div>
          <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav="${pl.id}" data-fav-country="${countryCode}" aria-label="حفظ في المفضلة">
            ${isFav ? '⭐' : '☆'}
          </button>
        </div>

        <p class="place-desc">${esc(isAr ? pl.descAr : pl.descEn)}</p>

        <div class="tags-wrap">
          ${(isAr ? pl.specialtiesAr : pl.specialtiesEn).map((sp) => `<span class="tag-pill">${esc(sp)}</span>`).join('')}
        </div>

        <div style="font-size:0.82rem;color:var(--text-muted);font-weight:700;display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <span>🕒 ${esc(isAr ? pl.hoursAr : pl.hoursEn)}</span>
          ${pl.phone ? `<span class="phone-pill" dir="ltr">📞 ${esc(pl.phone)}</span>` : ''}
        </div>

        ${branchesHtml}
        ${menuHtml}
        ${docsHtml}

        <div class="card-actions">
          <a class="btn btn-primary btn-grow" href="${mapsUrl(pl.mapQuery)}" target="_blank" rel="noopener noreferrer">
            🗺️ ${esc(t('openMaps'))}
          </a>
          ${pl.phone ? `<a class="btn btn-outline btn-sm" href="tel:${esc(pl.phone.replace(/[^+\d]/g, ''))}">📞 ${esc(t('callNow'))}</a>` : ''}
        </div>
      </article>
    `;
  }

  // ==================== LIVE DEALS RADAR ====================
  async function fetchLiveDealsFeed() {
    if (!navigator.onLine) return;
    try {
      const res = await fetch('./deals-feed.json', { cache: 'no-cache' });
      if (res.ok) {
        liveFeedCache = await res.json();
      }
    } catch {}
  }

  function renderDeals() {
    const data = getCountryData();
    if (!data) return;
    const isAr = state.lang === 'ar';
    const sym = getCurrencySymbol();

    const filterWrap = document.getElementById('dealsFilterChips');
    const cats = [
      { id: 'all', ar: '🔥 كل العروض', en: '🔥 All Deals' },
      { id: 'malls_markets', ar: '🛒 هايبر ومولات', en: '🛒 Hyper & Malls' },
      { id: 'wholesale_factories', ar: '🏭 جملة ومصانع', en: '🏭 Wholesale' },
      { id: 'food_koshary', ar: '🍲 مطاعم وكشري', en: '🍲 Food & Koshary' }
    ];
    filterWrap.innerHTML = cats.map((c) => `
      <button type="button" class="chip ${dealsFilter === c.id ? 'active' : ''}" data-deal-cat="${c.id}">
        ${esc(isAr ? c.ar : c.en)}
      </button>
    `).join('');

    const liveExtra = (liveFeedCache && liveFeedCache.liveHighlights && liveFeedCache.liveHighlights[data.code]) || [];
    const allDeals = [...liveExtra, ...(data.deals || [])].filter((d) => dealsFilter === 'all' || d.category === dealsFilter);

    const grid = document.getElementById('dealsGrid');
    grid.innerHTML = allDeals.map((d) => `
      <article class="deal-card">
        <div class="place-badges">
          <span class="badge gold">🔥 ${esc(isAr ? d.badgeAr : d.badgeEn)}</span>
          <span class="badge soft">${esc(isAr ? d.storeAr : d.storeEn)}</span>
        </div>
        <h3 class="place-title">${esc(isAr ? d.titleAr : d.titleEn)}</h3>
        <p class="place-desc">${esc(isAr ? d.noteAr : d.noteEn)}</p>
        <div class="deal-prices">
          <span class="deal-new">${d.newPrice} ${esc(sym)}</span>
          <span class="deal-old">${d.oldPrice} ${esc(sym)}</span>
          <span class="badge">-${d.discountPct}%</span>
        </div>
        <div style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">⏱️ ${esc(isAr ? d.validUntilAr : d.validUntilEn)}</div>
        <div class="card-actions">
          <a class="btn btn-primary btn-grow" href="${mapsUrl(d.mapQuery)}" target="_blank" rel="noopener noreferrer">🗺️ ${esc(t('openMaps'))}</a>
          <button type="button" class="btn btn-outline btn-sm" data-deal-basket="${esc(isAr ? d.titleAr : d.titleEn)}" data-deal-price="${d.newPrice}">🛒 ${esc(t('add_to_basket'))}</button>
        </div>
      </article>
    `).join('');
  }

  // ==================== CAMERA PRICE SCANNER & OCR ====================
  async function startCamera() {
    const video = document.getElementById('cameraVideo');
    const preview = document.getElementById('scanPreviewImg');
    const placeholder = document.getElementById('cameraPlaceholder');
    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      video.srcObject = cameraStream;
      video.style.display = 'block';
      preview.style.display = 'none';
      placeholder.style.display = 'none';
      document.getElementById('capturePhotoBtn').style.display = 'inline-flex';
      document.getElementById('stopCameraBtn').style.display = 'inline-flex';
    } catch {
      showToast(state.lang === 'ar' ? 'تعذر فتح الكاميرا — يمكنك اختيار صورة من الجهاز' : 'Camera unavailable — please choose an image');
    }
  }

  function stopCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach((tr) => tr.stop());
      cameraStream = null;
    }
    document.getElementById('cameraVideo').style.display = 'none';
    document.getElementById('capturePhotoBtn').style.display = 'none';
    document.getElementById('stopCameraBtn').style.display = 'none';
  }

  function captureFromCamera() {
    const video = document.getElementById('cameraVideo');
    const canvas = document.getElementById('scanCanvas');
    const preview = document.getElementById('scanPreviewImg');
    if (!video.videoWidth) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    preview.src = dataUrl;
    preview.style.display = 'block';
    stopCamera();
    runSmartOcrOnImage(dataUrl);
  }

  function handleUploadedImage(file) {
    if (!file) return;
    stopCamera();
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const preview = document.getElementById('scanPreviewImg');
      preview.src = dataUrl;
      preview.style.display = 'block';
      document.getElementById('cameraPlaceholder').style.display = 'none';
      runSmartOcrOnImage(dataUrl);
    };
    reader.readAsDataURL(file);
  }

  async function runSmartOcrOnImage(dataUrl) {
    const statusBox = document.getElementById('ocrStatusBox');
    const statusText = document.getElementById('ocrStatusText');
    statusBox.style.display = 'flex';
    statusText.textContent = state.lang === 'ar' ? '⏳ جاري تحليل الصورة واستخراج الأرقام...' : '⏳ Scanning image for prices & numbers...';

    if (!navigator.onLine) {
      statusText.textContent = state.lang === 'ar'
        ? '✅ تم حفظ الصورة بوضع الأوفلاين. اكتب الرقم الظاهر في الحقل أدناه لحساب الخصم والمقارنة فوراً.'
        : '✅ Image loaded offline. Enter the visible price below for instant discount & comparison.';
      return;
    }

    try {
      if (!window.Tesseract) {
        await new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
          s.onload = resolve;
          s.onerror = reject;
          document.head.appendChild(s);
        });
      }
      const res = await window.Tesseract.recognize(dataUrl, 'eng+ara');
      const text = (res && res.data && res.data.text) ? res.data.text.trim() : '';
      document.getElementById('ocrTextInput').value = text;
      extractNumbersFromText(text);
      statusText.textContent = state.lang === 'ar'
        ? '✅ تم المسح الضوئي بنجاح! اضغط على أي رقم بالأسفل لإرساله للحاسبة أو السلة.'
        : '✅ Scan complete! Tap any detected number below to send to calculator or basket.';
    } catch {
      statusText.textContent = state.lang === 'ar'
        ? 'ℹ️ الصورة جاهزة وواضحة — يمكنك إدخال الأرقام الظاهرة في الخانة أدناه لاستخراجها وحسابها فوراً.'
        : 'ℹ️ Image ready — type visible numbers below to calculate instantly.';
    }
  }

  function extractNumbersFromText(raw) {
    const normalized = String(raw || '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    const matches = normalized.match(/\d+(?:[.,]\d{1,2})?/g) || [];
    const uniqueNums = [...new Set(matches.map((m) => parseFloat(m.replace(',', '.'))).filter((n) => !isNaN(n) && n > 0))];
    const wrap = document.getElementById('detectedNumbersWrap');
    const sym = getCurrencySymbol();

    if (!uniqueNums.length) {
      wrap.innerHTML = `<span style="font-size:0.84rem;color:var(--text-muted);">${state.lang === 'ar' ? 'لم يتم العثور على أرقام بعد.' : 'No numbers detected yet.'}</span>`;
      return;
    }

    wrap.innerHTML = uniqueNums.map((num) => `
      <button type="button" class="num-chip" data-use-num="${num}">
        💰 ${num} ${esc(sym)} ↗ ${esc(t('sendToCalc'))}
      </button>
    `).join('');
  }

  // ==================== CALCULATORS & SHOPPING BASKET ====================
  function updateDiscountCalc() {
    const price = parseFloat(document.getElementById('calcPrice').value) || 0;
    const pct = Math.min(100, Math.max(0, parseFloat(document.getElementById('calcDiscountPct').value) || 0));
    const qty = Math.max(1, parseInt(document.getElementById('calcQty').value, 10) || 1);
    const gross = price * qty;
    const saved = gross * (pct / 100);
    const finalTotal = gross - saved;
    const sym = getCurrencySymbol();
    document.getElementById('calcFinalOut').textContent = `${finalTotal.toFixed(2)} ${sym}`;
    document.getElementById('calcSavedOut').textContent = `${saved.toFixed(2)} ${sym}`;
  }

  function updateComparator() {
    const pA = parseFloat(document.getElementById('cmpPriceA').value) || 0;
    const qA = parseFloat(document.getElementById('cmpQtyA').value) || 0;
    const pB = parseFloat(document.getElementById('cmpPriceB').value) || 0;
    const qB = parseFloat(document.getElementById('cmpQtyB').value) || 0;
    const out = document.getElementById('compareResultText');
    const sym = getCurrencySymbol();
    if (pA <= 0 || qA <= 0 || pB <= 0 || qB <= 0) {
      out.textContent = state.lang === 'ar' ? 'أدخل أسعار وكميات العرضين للمقارنة الفورية' : 'Enter both offers to compare unit cost';
      return;
    }
    const unitA = pA / qA;
    const unitB = pB / qB;
    if (Math.abs(unitA - unitB) < 0.001) {
      out.textContent = state.lang === 'ar'
        ? `⚖️ السعر متساوي تماماً: ${unitA.toFixed(2)} ${sym} لكل وحدة`
        : `⚖️ Both offers cost the exact same: ${unitA.toFixed(2)} ${sym}/unit`;
    } else if (unitA < unitB) {
      const savePct = (((unitB - unitA) / unitB) * 100).toFixed(1);
      out.textContent = state.lang === 'ar'
        ? `🏆 العرض (أ) أوفر بنسبة ${savePct}%! (${unitA.toFixed(2)} مقابل ${unitB.toFixed(2)} ${sym} للوحدة)`
        : `🏆 Offer A is ${savePct}% cheaper! (${unitA.toFixed(2)} vs ${unitB.toFixed(2)} ${sym}/unit)`;
    } else {
      const savePct = (((unitA - unitB) / unitA) * 100).toFixed(1);
      out.textContent = state.lang === 'ar'
        ? `🏆 العرض (ب) أوفر بنسبة ${savePct}%! (${unitB.toFixed(2)} مقابل ${unitA.toFixed(2)} ${sym} للوحدة)`
        : `🏆 Offer B is ${savePct}% cheaper! (${unitB.toFixed(2)} vs ${unitA.toFixed(2)} ${sym}/unit)`;
    }
  }

  function renderBasket() {
    const list = document.getElementById('basketList');
    const sym = getCurrencySymbol();
    if (!state.basket.length) {
      list.innerHTML = `<div style="font-size:0.86rem;color:var(--text-muted);padding:8px 0;">${state.lang === 'ar' ? 'السلة فارغة حالياً.' : 'Your basket is empty.'}</div>`;
      document.getElementById('basketGrandTotal').textContent = `0 ${sym}`;
      return;
    }
    let total = 0;
    list.innerHTML = state.basket.map((item) => {
      const line = item.price * item.qty;
      total += line;
      return `
        <div class="list-item">
          <div>
            <strong>${esc(item.name)}</strong>
            <div style="font-size:0.8rem;color:var(--text-muted);">${item.qty} × ${item.price} ${esc(sym)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <strong style="color:var(--primary);">${line.toFixed(2)} ${esc(sym)}</strong>
            <button type="button" class="btn btn-outline btn-sm" data-del-basket="${item.id}">🗑️</button>
          </div>
        </div>
      `;
    }).join('');
    document.getElementById('basketGrandTotal').textContent = `${total.toFixed(2)} ${sym}`;
  }

  // ==================== FAVORITES & TRIPS ====================
  async function renderFavoritesAndTrips() {
    const favGrid = document.getElementById('favoritesGrid');
    if (!state.favorites.length) {
      favGrid.innerHTML = `<div style="grid-column:1/-1;color:var(--text-muted);font-size:0.9rem;">${esc(t('noFavs'))}</div>`;
    } else {
      const neededCountries = [...new Set(state.favorites.map((f) => f.country))];
      await Promise.all(neededCountries.map((c) => loadCountryModule(c).catch(() => null)));
      const cards = [];
      state.favorites.forEach((f) => {
        const cData = window.SOUQ_COUNTRIES && window.SOUQ_COUNTRIES[f.country];
        if (!cData) return;
        const pl = cData.places.find((p) => p.id === f.placeId);
        if (pl) cards.push(renderPlaceCard(pl, f.country));
      });
      favGrid.innerHTML = cards.length ? cards.join('') : `<div style="grid-column:1/-1;color:var(--text-muted);">${esc(t('noFavs'))}</div>`;
    }

    const todosWrap = document.getElementById('tripTodosList');
    if (!state.tripTodos.length) {
      todosWrap.innerHTML = `<div style="font-size:0.86rem;color:var(--text-muted);">${state.lang === 'ar' ? 'أضف مشاويرك ومشترياتك هنا لتتابعها أوفلاين.' : 'Add your trips & shopping checklist items here.'}</div>`;
      return;
    }
    todosWrap.innerHTML = state.tripTodos.map((td) => `
      <div class="list-item ${td.done ? 'checked' : ''}">
        <label style="display:flex;align-items:center;gap:10px;cursor:pointer;flex:1;">
          <input type="checkbox" data-toggle-todo="${td.id}" ${td.done ? 'checked' : ''}>
          <span>${esc(td.text)}</span>
        </label>
        <button type="button" class="btn btn-outline btn-sm" data-del-todo="${td.id}">✕</button>
      </div>
    `).join('');
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Country Switcher
    document.querySelectorAll('.country-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectCountry(btn.dataset.country));
    });

    // Bottom Navigation
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchView(tab.dataset.view));
    });

    // Header Quick Controls
    document.getElementById('langToggleBtn').addEventListener('click', () => {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      saveState();
      applyPreferences();
      renderDirectory();
      renderDeals();
      if (activeView === 'trips') renderFavoritesAndTrips();
      updateDiscountCalc();
      updateComparator();
      renderBasket();
    });

    document.getElementById('themeQuickBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyPreferences();
    });

    document.getElementById('settingsQuickBtn').addEventListener('click', () => switchView('settings'));

    // Global Search (Debounced for 60fps mobile typing)
    const searchInput = document.getElementById('globalSearch');
    const clearBtn = document.getElementById('clearSearchBtn');
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      visibleCount = PAGE_SIZE;
      clearBtn.classList.toggle('visible', searchQuery.length > 0);
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(renderDirectory, 75);
    });
    clearBtn.addEventListener('click', () => {
      searchQuery = '';
      visibleCount = PAGE_SIZE;
      searchInput.value = '';
      clearBtn.classList.remove('visible');
      renderDirectory();
    });

    // Delegated Clicks inside App Main
    document.querySelector('.app-main').addEventListener('click', (e) => {
      if (e.target.closest('[data-load-more]')) {
        visibleCount += PAGE_SIZE;
        renderDirectory();
        return;
      }
      if (e.target.closest('[data-show-all]')) {
        visibleCount = 9999;
        renderDirectory();
        return;
      }

      const cityBtn = e.target.closest('[data-city]');
      if (cityBtn) {
        activeCity = cityBtn.dataset.city;
        visibleCount = PAGE_SIZE;
        renderDirectory();
        return;
      }

      const pillarBtn = e.target.closest('[data-pillar]');
      if (pillarBtn) {
        const pid = pillarBtn.dataset.pillar;
        activePillar = activePillar === pid ? 'all' : pid;
        activeSub = 'all';
        visibleCount = PAGE_SIZE;
        renderDirectory();
        return;
      }

      const jumpBtn = e.target.closest('[data-jump-pillar]');
      if (jumpBtn) {
        activePillar = jumpBtn.dataset.jumpPillar;
        activeSub = 'all';
        visibleCount = PAGE_SIZE;
        renderDirectory();
        return;
      }

      const subBtn = e.target.closest('[data-sub]');
      if (subBtn) {
        activeSub = subBtn.dataset.sub;
        visibleCount = PAGE_SIZE;
        renderDirectory();
        return;
      }

      const favBtn = e.target.closest('[data-fav]');
      if (favBtn) {
        const placeId = favBtn.dataset.fav;
        const country = favBtn.dataset.favCountry || state.country;
        const idx = state.favorites.findIndex((f) => f.country === country && f.placeId === placeId);
        if (idx >= 0) {
          state.favorites.splice(idx, 1);
          showToast(t('removedFav'));
        } else {
          state.favorites.push({ country, placeId });
          showToast(t('savedFav'));
        }
        saveState();
        renderDirectory();
        if (activeView === 'trips') renderFavoritesAndTrips();
        return;
      }

      const dealCat = e.target.closest('[data-deal-cat]');
      if (dealCat) {
        dealsFilter = dealCat.dataset.dealCat;
        renderDeals();
        return;
      }

      const dealBasket = e.target.closest('[data-deal-basket]');
      if (dealBasket) {
        state.basket.push({
          id: Date.now() + Math.random(),
          name: dealBasket.dataset.dealBasket,
          price: parseFloat(dealBasket.dataset.dealPrice) || 0,
          qty: 1
        });
        saveState();
        showToast(t('addedBasket'));
        return;
      }

      const numChip = e.target.closest('[data-use-num]');
      if (numChip) {
        document.getElementById('calcPrice').value = numChip.dataset.useNum;
        updateDiscountCalc();
        document.getElementById('calcPrice').scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast(state.lang === 'ar' ? 'تم إرسال السعر للحاسبة 🧮' : 'Sent price to calculator 🧮');
        return;
      }

      const delBasket = e.target.closest('[data-del-basket]');
      if (delBasket) {
        state.basket = state.basket.filter((b) => String(b.id) !== delBasket.dataset.delBasket);
        saveState();
        renderBasket();
        return;
      }

      const delTodo = e.target.closest('[data-del-todo]');
      if (delTodo) {
        state.tripTodos = state.tripTodos.filter((td) => String(td.id) !== delTodo.dataset.delTodo);
        saveState();
        renderFavoritesAndTrips();
        return;
      }
    });

    // Delegated Form Submit (Custom Restaurant Menu Prices)
    document.querySelector('.app-main').addEventListener('submit', (e) => {
      const form = e.target.closest('[data-menu-form]');
      if (!form) return;
      e.preventDefault();
      const placeId = form.dataset.menuForm;
      const itemVal = form.elements.item.value.trim();
      const priceVal = parseFloat(form.elements.price.value);
      if (!itemVal || isNaN(priceVal)) return;
      const sym = getCurrencySymbol();
      state.customMenus[placeId] = state.customMenus[placeId] || [];
      state.customMenus[placeId].push({
        itemAr: itemVal, itemEn: itemVal, price: priceVal, unitAr: sym, unitEn: sym
      });
      saveState();
      showToast(t('addedPrice'));
      renderDirectory();
    });

    // Delegated Checkbox (Trip Todos)
    document.querySelector('.app-main').addEventListener('change', (e) => {
      const chk = e.target.closest('[data-toggle-todo]');
      if (!chk) return;
      const td = state.tripTodos.find((x) => String(x.id) === chk.dataset.toggleTodo);
      if (td) {
        td.done = chk.checked;
        saveState();
        renderFavoritesAndTrips();
      }
    });

    // Deals Refresh
    document.getElementById('refreshDealsBtn').addEventListener('click', async () => {
      await fetchLiveDealsFeed();
      renderDeals();
      showToast(state.lang === 'ar' ? 'تم تحديث رادار العروض ✅' : 'Deals radar refreshed ✅');
    });

    // Camera & Scanner Controls
    document.getElementById('startCameraBtn').addEventListener('click', startCamera);
    document.getElementById('capturePhotoBtn').addEventListener('click', captureFromCamera);
    document.getElementById('stopCameraBtn').addEventListener('click', stopCamera);
    document.getElementById('uploadPriceImg').addEventListener('change', (e) => handleUploadedImage(e.target.files[0]));
    document.getElementById('enhanceImgBtn').addEventListener('click', () => {
      document.getElementById('scanPreviewImg').classList.toggle('enhanced-img');
    });
    document.getElementById('extractNumbersBtn').addEventListener('click', () => {
      extractNumbersFromText(document.getElementById('ocrTextInput').value);
    });

    // Calculators & Basket Controls
    ['calcPrice', 'calcDiscountPct', 'calcQty'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateDiscountCalc);
    });
    ['cmpPriceA', 'cmpQtyA', 'cmpPriceB', 'cmpQtyB'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateComparator);
    });

    document.getElementById('addCalcToBasketBtn').addEventListener('click', () => {
      const price = parseFloat(document.getElementById('calcPrice').value) || 0;
      const pct = Math.min(100, Math.max(0, parseFloat(document.getElementById('calcDiscountPct').value) || 0));
      const qty = Math.max(1, parseInt(document.getElementById('calcQty').value, 10) || 1);
      if (price <= 0) return;
      const finalUnit = +(price * (1 - pct / 100)).toFixed(2);
      state.basket.push({
        id: Date.now() + Math.random(),
        name: state.lang === 'ar' ? `منتج بخصم ${pct}%` : `Discounted Item (${pct}%)`,
        price: finalUnit,
        qty
      });
      saveState();
      renderBasket();
      showToast(t('addedBasket'));
    });

    document.getElementById('addBasketItemBtn').addEventListener('click', () => {
      const name = document.getElementById('basketItemName').value.trim();
      const price = parseFloat(document.getElementById('basketItemPrice').value);
      const qty = Math.max(1, parseInt(document.getElementById('basketItemQty').value, 10) || 1);
      if (!name || isNaN(price) || price <= 0) return;
      state.basket.push({ id: Date.now() + Math.random(), name, price, qty });
      document.getElementById('basketItemName').value = '';
      document.getElementById('basketItemPrice').value = '';
      document.getElementById('basketItemQty').value = '1';
      saveState();
      renderBasket();
      showToast(t('addedBasket'));
    });

    document.getElementById('clearBasketBtn').addEventListener('click', () => {
      state.basket = [];
      saveState();
      renderBasket();
    });

    // Trip Todo Add
    document.getElementById('addTripTodoBtn').addEventListener('click', () => {
      const inp = document.getElementById('tripTodoInput');
      const txt = inp.value.trim();
      if (!txt) return;
      state.tripTodos.unshift({ id: Date.now(), text: txt, done: false });
      inp.value = '';
      saveState();
      renderFavoritesAndTrips();
    });

    // Settings Controls
    document.getElementById('setLightBtn').addEventListener('click', () => { state.theme = 'light'; saveState(); applyPreferences(); });
    document.getElementById('setDarkBtn').addEventListener('click', () => { state.theme = 'dark'; saveState(); applyPreferences(); });
    document.getElementById('setArBtn').addEventListener('click', () => {
      state.lang = 'ar'; saveState(); applyPreferences(); renderDirectory(); renderDeals();
    });
    document.getElementById('setEnBtn').addEventListener('click', () => {
      state.lang = 'en'; saveState(); applyPreferences(); renderDirectory(); renderDeals();
    });
    document.querySelectorAll('[data-font]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fontScale = parseFloat(btn.dataset.font) || 1;
        saveState();
        applyPreferences();
      });
    });
    document.getElementById('defaultCountrySelect').addEventListener('change', (e) => {
      state.defaultCountry = e.target.value;
      saveState();
      selectCountry(state.defaultCountry);
      showToast(state.lang === 'ar' ? 'تم حفظ الدولة الافتراضية ✅' : 'Default country saved ✅');
    });

    // Export / Import JSON Backup
    document.getElementById('exportDataBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'arab-souq-radar-backup.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('importDataInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = { ...defaultState, ...parsed };
          saveState();
          applyPreferences();
          selectCountry(state.country);
          showToast(state.lang === 'ar' ? 'تم استيراد البيانات بنجاح ✅' : 'Backup imported ✅');
        } catch {
          showToast(state.lang === 'ar' ? 'ملف غير صالح' : 'Invalid JSON file');
        }
      };
      reader.readAsText(file);
    });

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
  }

  // ==================== INIT ====================
  function applyHashRoute() {
    const h = (window.location.hash || '').replace('#', '').trim();
    if (['directory', 'deals', 'scanner', 'trips', 'settings'].includes(h)) {
      switchView(h);
    }
  }

  async function init() {
    applyPreferences();
    bindEvents();
    await selectCountry(state.defaultCountry || 'eg');
    applyHashRoute();
    window.addEventListener('hashchange', applyHashRoute);
    fetchLiveDealsFeed().then(() => { if (activeView === 'deals') renderDeals(); });

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
