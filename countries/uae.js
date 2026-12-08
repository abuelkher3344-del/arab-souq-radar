/* UAE Comprehensive Dataset — Arab Souq & Deals Radar */
window.SOUQ_COUNTRIES = window.SOUQ_COUNTRIES || {};
window.SOUQ_COUNTRIES.ae = {
  code: 'ae',
  flag: '🇦🇪',
  name: { ar: 'الإمارات', en: 'UAE' },
  currency: { code: 'AED', symbolAr: 'د.إ', symbolEn: 'AED' },
  cities: [
    { id: 'all', ar: 'كل الإمارات', en: 'All Emirates' },
    { id: 'dubai', ar: 'دبي', en: 'Dubai' },
    { id: 'abudhabi', ar: 'أبوظبي والعين', en: 'Abu Dhabi & Al Ain' },
    { id: 'sharjah', ar: 'الشارقة وعجمان', en: 'Sharjah & Ajman' },
    { id: 'northern', ar: 'رأس الخيمة والفجيرة', en: 'RAK & Fujairah' }
  ],
  deals: [
    {
      id: 'ae-d1',
      titleAr: 'عروض اللولو الكبرى على المقاضي والإلكترونيات واللحوم',
      titleEn: 'LuLu Super Saver Deals on Groceries, Meat & Electronics',
      storeAr: 'اللولو هايبر ماركت الإمارات', storeEn: 'LuLu Hypermarket UAE',
      category: 'malls_markets',
      oldPrice: 215, newPrice: 149, discountPct: 31,
      validUntilAr: 'محدّث أسبوعياً — كل الإمارات', validUntilEn: 'Updated Weekly — All Emirates',
      badgeAr: 'خصم 31%', badgeEn: '31% OFF',
      noteAr: 'سلة العائلة (أرز بسمتي + زيت + دجاج طازج + فواكه ومنظفات)',
      noteEn: 'Family Basket (Basmati Rice, Oil, Fresh Poultry, Fruits & Detergents)',
      mapQuery: 'LuLu Hypermarket Dubai'
    },
    {
      id: 'ae-d2',
      titleAr: 'تخفيضات كارفور الإمارات وتعاونية الاتحاد الأسبوعية',
      titleEn: 'Carrefour UAE & Union Coop Weekly Mega Promotions',
      storeAr: 'كارفور الإمارات / تعاونية الاتحاد', storeEn: 'Carrefour UAE / Union Coop',
      category: 'malls_markets',
      oldPrice: 320, newPrice: 229, discountPct: 28,
      validUntilAr: 'عروض نهاية الأسبوع', validUntilEn: 'Weekend Deals',
      badgeAr: 'وفر 91 د.إ', badgeEn: 'Save 91 AED',
      noteAr: 'عروض قوية على المواد الغذائية الطازجة وأدوات المطبخ',
      noteEn: 'Big savings on fresh produce, pantry staples & kitchenware',
      mapQuery: 'Carrefour Mall of the Emirates Dubai'
    },
    {
      id: 'ae-d3',
      titleAr: 'تخفيضات دراغون مارت (السوق الصيني) للأثاث والإنارة والإلكترونيات',
      titleEn: 'Dragon Mart Wholesale Discounts on Furniture, Lighting & Tech',
      storeAr: 'دراغون مارت 1 و 2 — دبي', storeEn: 'Dragon Mart 1 & 2 — Dubai',
      category: 'wholesale_factories',
      oldPrice: 1400, newPrice: 980, discountPct: 30,
      validUntilAr: 'أسعار الجملة والمفرق', validUntilEn: 'Wholesale & Retail Offers',
      badgeAr: 'خصم 30%', badgeEn: '30% OFF',
      noteAr: 'أطقم إنارة LED حديثة، ديكورات، وأدوات منزلية بسعر الجملة',
      noteEn: 'Modern LED lighting, home decor & appliances at factory prices',
      mapQuery: 'Dragon Mart Dubai'
    },
    {
      id: 'ae-d4',
      titleAr: 'عروض نستو هايبر ماركت (Nesto) اليومية الاقتصادية',
      titleEn: 'Nesto Hypermarket Everyday Budget Super Deals',
      storeAr: 'نستو هايبر ماركت (دبي والشارقة وعجمان)', storeEn: 'Nesto Hypermarket UAE',
      category: 'malls_markets',
      oldPrice: 135, newPrice: 95, discountPct: 30,
      validUntilAr: 'عروض الأربعاء والسبت', validUntilEn: 'Wed & Sat Specials',
      badgeAr: 'أقل سعر', badgeEn: 'Best Value',
      noteAr: 'أسعار اقتصادية جداً على الخضار والفاكهة والبقالة والملابس',
      noteEn: 'Ultra-budget deals on fresh produce, groceries & apparel',
      mapQuery: 'Nesto Hypermarket Sharjah'
    },
    {
      id: 'ae-d5',
      titleAr: 'وجبة مشاوي شامية عائلية (كيلو مشكل + مقبلات وحمص وتبولة)',
      titleEn: 'Family Levantine Mixed Grill (1kg + Hummus, Tabbouleh & Bread)',
      storeAr: 'مطعم الصفدي / العريش — دبي', storeEn: 'Al Safadi / Al Hallab — Dubai',
      category: 'food_koshary',
      oldPrice: 240, newPrice: 189, discountPct: 21,
      validUntilAr: 'متاح يومياً بالصالة والتوصيل', validUntilEn: 'Daily Dine-in & Delivery',
      badgeAr: 'عرض العائلة', badgeEn: 'Family Offer',
      noteAr: 'تكفي 4 أفراد شاملة المقبلات الباردة والخبز الساخن',
      noteEn: 'Serves 4 with cold mezze and freshly baked bread',
      mapQuery: 'Al Safadi Restaurant Sheikh Zayed Road Dubai'
    }
  ],
  places: [
    // ==================== 1. MALLS, HYPERMARKETS, SOUQS, HARAJ ====================
    {
      id: 'ae-mall-dubaimall-moe',
      pillar: 'malls_markets', sub: 'malls', city: 'dubai',
      nameAr: 'دبي مول، مول الإمارات، وابن بطوطة مول', nameEn: 'The Dubai Mall, Mall of the Emirates & Ibn Battuta Mall',
      areaAr: 'وسط دبي، البرشاء، وجبل علي', areaEn: 'Downtown Dubai, Al Barsha & Jebel Ali',
      descAr: 'أشهر مولات العالم: دبي مول (أكثر من 1,200 متجر وأكواريوم دبي)، مول الإمارات (سكي دبي الثلجي وكارفور)، وابن بطوطة مول بأقسامه التراثية العالمية.',
      descEn: 'World-renowned mega malls: The Dubai Mall (1,200+ stores & Aquarium), Mall of the Emirates (Ski Dubai & Carrefour), and themed Ibn Battuta Mall.',
      specialtiesAr: ['أكثر من 1,200 متجر عالمي', 'دبي أكواريوم وسكي دبي', 'مطاعم مطلة على نافورة دبي', 'سينما ريل وفوكس'],
      specialtiesEn: ['1,200+ Global Brands', 'Dubai Aquarium & Ski Dubai', 'Fountain-View Dining', 'Reel & VOX Cinemas'],
      hoursAr: 'يومياً 10:00 ص – 12:00 ص', hoursEn: 'Daily 10:00 AM – 12:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'دبي مول — وسط مدينة دبي (بجوار برج خليفة)', en: 'The Dubai Mall — Downtown Dubai', mapQuery: 'The Dubai Mall Dubai' },
        { ar: 'مول الإمارات — البرشاء، دبي', en: 'Mall of the Emirates — Dubai', mapQuery: 'Mall of the Emirates Dubai' },
        { ar: 'ابن بطوطة مول — شارع الشيخ زايد، دبي', en: 'Ibn Battuta Mall — Dubai', mapQuery: 'Ibn Battuta Mall Dubai' }
      ],
      mapQuery: 'The Dubai Mall Dubai'
    },
    {
      id: 'ae-mall-yas-galleria-citycentre',
      pillar: 'malls_markets', sub: 'malls', city: 'abudhabi',
      nameAr: 'ياس مول والغاليريا (أبوظبي) وسيتي سنتر مردف والشارقة', nameEn: 'Yas Mall & The Galleria (Abu Dhabi) + City Centre Mirdif & Sharjah',
      areaAr: 'جزيرة ياس وجزيرة المارية (أبوظبي) + مردف والشارقة', areaEn: 'Yas Island & Al Maryah (Abu Dhabi) + Mirdif & Sharjah',
      descAr: 'أكبر وجهات التسوق والترفيه في أبوظبي والشارقة وشرق دبي، متصلة مباشرة بمدن الترفيه والمطاعم الفاخرة وكارفور.',
      descEn: 'Flagship shopping hubs in Abu Dhabi, Sharjah, and East Dubai with direct access to theme parks, luxury dining, and Carrefour.',
      specialtiesAr: ['ياس مول (أكبر مول بأبوظبي)', 'الغاليريا جزيرة المارية', 'سيتي سنتر مردف والشارقة', 'أزياء ومطاعم وترفيه'],
      specialtiesEn: ['Yas Mall (Abu Dhabi’s Largest)', 'The Galleria Al Maryah', 'City Centre Mirdif & Sharjah', 'Retail & Dining'],
      hoursAr: 'يومياً 10:00 ص – 11:00 م (نهاية الأسبوع 12:00 ص)', hoursEn: 'Daily 10:00 AM – 11:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'ياس مول — جزيرة ياس، أبوظبي', en: 'Yas Mall — Abu Dhabi', mapQuery: 'Yas Mall Abu Dhabi' },
        { ar: 'الغاليريا — جزيرة المارية، أبوظبي', en: 'The Galleria — Abu Dhabi', mapQuery: 'The Galleria Al Maryah Island Abu Dhabi' },
        { ar: 'سيتي سنتر مردف — دبي', en: 'City Centre Mirdif — Dubai', mapQuery: 'City Centre Mirdif Dubai' },
        { ar: 'سيتي سنتر الشارقة والزاهية', en: 'City Centre Al Zahia & Sharjah', mapQuery: 'City Centre Al Zahia Sharjah' }
      ],
      mapQuery: 'Yas Mall Abu Dhabi'
    },
    {
      id: 'ae-hyper-lulu-carrefour-union',
      pillar: 'malls_markets', sub: 'hypermarkets', city: 'dubai',
      nameAr: 'اللولو هايبر ماركت، كارفور، تعاونية الاتحاد، ونستو', nameEn: 'LuLu Hypermarket, Carrefour UAE, Union Coop & Nesto',
      areaAr: 'فروع شاملة في دبي وأبوظبي والشارقة وعجمان وجميع الإمارات', areaEn: 'All 7 Emirates',
      descAr: 'أكبر سلاسل الهايبر ماركت في الإمارات مع عروض أسبوعية قوية جداً على الغذائيات واللحوم الطازجة والإلكترونيات والأجهزة المنزلية.',
      descEn: 'UAE’s leading hypermarket chains offering unbeatable weekly promotions on groceries, fresh produce, seafood, and electronics.',
      specialtiesAr: ['اللولو هايبر ماركت', 'كارفور الإمارات', 'تعاونية الاتحاد وجمعية أبوظبي', 'نستو الاقتصادي وسبينس'],
      specialtiesEn: ['LuLu Hypermarket', 'Carrefour UAE', 'Union & Abu Dhabi Coop', 'Nesto & Spinneys'],
      hoursAr: 'يومياً 8:00 ص – 12:00 ص', hoursEn: 'Daily 8:00 AM – 12:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'اللولو هايبر ماركت — البرشاء، القرهود، والخالدية أبوظبي', en: 'LuLu Hypermarket Dubai & Abu Dhabi', mapQuery: 'LuLu Hypermarket Al Barsha Dubai' },
        { ar: 'كارفور الإمارات — مول الإمارات وديرة وياس مول', en: 'Carrefour UAE Branches', mapQuery: 'Carrefour Deira City Centre Dubai' },
        { ar: 'تعاونية الاتحاد (دبي) وجمعية أبوظبي التعاونية', en: 'Union Coop & Abu Dhabi Coop', mapQuery: 'Union Coop Al Barsha Dubai' },
        { ar: 'نستو هايبر ماركت — الشارقة، عجمان، ودبي', en: 'Nesto Hypermarket UAE', mapQuery: 'Nesto Hypermarket Sharjah' }
      ],
      mapQuery: 'LuLu Hypermarket Dubai'
    },
    {
      id: 'ae-souq-naif-murshid-gold',
      pillar: 'malls_markets', sub: 'souqs', city: 'dubai',
      nameAr: 'سوق نايف، سوق مرشد، وسوق الذهب والتوابل (ديرة دبي)', nameEn: 'Naif Souq, Murshid Bazaar, Gold & Spice Souq (Deira Dubai)',
      areaAr: 'ديرة — دبي القديمة', areaEn: 'Deira — Old Dubai',
      descAr: 'أشهر الأسواق الشعبية والتجارية في الإمارات والخليج: سوق نايف (عبايات وملابس وجلود وإلكترونيات)، سوق مرشد (جملة الجملة للعطور والأقمشة والأدوات)، وسوق الذهب والتوابل العالمي.',
      descEn: 'Dubai’s iconic historic trading markets: Naif Souq (abayas, textiles, leather), Murshid Bazaar (wholesale perfumes, goods), and the world-famous Gold & Spice Souqs.',
      specialtiesAr: ['سوق نايف (ملابس وعبايات وإلكترونيات)', 'سوق مرشد (جملة الجملة لكل المنتجات)', 'سوق الذهب العالمي', 'سوق التوابل والعطور'],
      specialtiesEn: ['Naif Souq (Apparel & Tech)', 'Murshid Wholesale Bazaar', 'Dubai Gold Souq', 'Spice & Perfume Souq'],
      hoursAr: 'يومياً 9:30 ص – 10:30 م', hoursEn: 'Daily 9:30 AM – 10:30 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق نايف — ديرة، دبي', en: 'Naif Souq — Deira, Dubai', mapQuery: 'Naif Souq Deira Dubai' },
        { ar: 'سوق مرشد للجملة — ديرة، دبي', en: 'Souq Murshid — Deira, Dubai', mapQuery: 'Murshid Bazaar Deira Dubai' },
        { ar: 'سوق الذهب وسوق التوابل — ديرة، دبي', en: 'Dubai Gold & Spice Souq', mapQuery: 'Dubai Gold Souq Deira' }
      ],
      mapQuery: 'Naif Souq Deira Dubai'
    },
    {
      id: 'ae-souq-dragonmart-blue',
      pillar: 'malls_markets', sub: 'souqs', city: 'dubai',
      nameAr: 'دراغون مارت 1 و 2 (السوق الصيني بدبي) والسوق الأزرق بالشارقة', nameEn: 'Dragon Mart 1 & 2 (Dubai) & Blue Souq (Sharjah)',
      areaAr: 'المدينة العالمية (دبي) + بحيرة خالد (الشارقة)', areaEn: 'International City (Dubai) & Khalid Lagoon (Sharjah)',
      descAr: 'دراغون مارت أكبر مركز تجاري للمنتجات الصينية خارج الصين (أثاث، إنارة، إلكترونيات، مواد بناء، ملابس جملة ومفرق)، والسوق المركزي الأزرق بالشارقة للذهب والسجاد والهدايا.',
      descEn: 'Dragon Mart is the largest Chinese trading hub outside China (furniture, lighting, electronics, hardware); Sharjah’s Blue Souq is famed for carpets, gold, and crafts.',
      specialtiesAr: ['دراغون مارت 1 و 2 (جملة ومفرق)', 'إنارة وأثاث وإلكترونيات ومواد بناء', 'السوق الأزرق بالشارقة (سجاد وذهب وتراث)'],
      specialtiesEn: ['Dragon Mart 1 & 2', 'Lighting, Furniture & Hardware', 'Sharjah Central Blue Souq'],
      hoursAr: 'يومياً 10:00 ص – 10:00 م (نهاية الأسبوع 11:00 م)', hoursEn: 'Daily 10:00 AM – 10:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'دراغون مارت 1 و 2 — طريق العوير، دبي', en: 'Dragon Mart 1 & 2 — Dubai', mapQuery: 'Dragon Mart Dubai' },
        { ar: 'السوق المركزي (السوق الأزرق) — الشارقة', en: 'Central Souq (Blue Souq) — Sharjah', mapQuery: 'Central Souq Blue Souq Sharjah' }
      ],
      mapQuery: 'Dragon Mart Dubai'
    },
    {
      id: 'ae-haraj-sharjah-awir',
      pillar: 'malls_markets', sub: 'haraj', city: 'sharjah',
      nameAr: 'سوق الحراج بالشارقة، سوق العوير للسيارات (دبي)، وصناعية الشارقة للمستعمل', nameEn: 'Sharjah Souq Al Haraj, Al Aweer Auto Market & Sharjah Used Goods',
      areaAr: 'الشارقة (الرقعة الحمراء والصناعية) + العوير (دبي)', areaEn: 'Sharjah (Al Haraj & Industrial) + Al Aweer (Dubai)',
      descAr: 'أكبر أسواق الحراج والمستعمل والمزادات في الإمارات: سوق الحراج بالشارقة (أكثر من 400 معرض سيارات ومزادات)، سوق العوير بدبي، وصناعية الشارقة (أثاث وأجهزة وإلكترونيات مستعملة)، وسوق الجمعة بمسافي.',
      descEn: 'UAE’s top Haraj & used markets: Sharjah Souq Al Haraj (400+ car showrooms), Dubai’s Al Aweer Auto Market, Sharjah Industrial used furniture/appliances, and Masafi Friday Market.',
      specialtiesAr: ['حراج الشارقة للسيارات (400+ معرض)', 'سوق العوير للسيارات والمزادات (دبي)', 'أثاث وأجهزة مستعملة (صناعية الشارقة 6)', 'سوق الجمعة بمسافي (سجاد وفخار وفواكه)'],
      specialtiesEn: ['Sharjah Souq Al Haraj Cars', 'Al Aweer Auto Market Dubai', 'Used Furniture & Appliances (Sharjah Ind 6)', 'Masafi Friday Market'],
      hoursAr: 'يومياً 9:00 ص – 9:00 م', hoursEn: 'Daily 9:00 AM – 9:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق الحراج للسيارات — الشارقة', en: 'Souq Al Haraj — Sharjah', mapQuery: 'Souq Al Haraj Sharjah' },
        { ar: 'سوق العوير للسيارات — دبي', en: 'Al Aweer Auto Market — Dubai', mapQuery: 'Al Aweer Auto Market Dubai' },
        { ar: 'حراج الأثاث والأجهزة المستعملة — صناعية الشارقة 6', en: 'Sharjah Industrial Area 6 Used Market', mapQuery: 'Industrial Area 6 Sharjah' },
        { ar: 'سوق الجمعة — مسافي، الفجيرة', en: 'Masafi Friday Market — Fujairah', mapQuery: 'Masafi Friday Market UAE' }
      ],
      mapQuery: 'Souq Al Haraj Sharjah'
    },

    // ==================== 2. WHOLESALE, FACTORIES & INDUSTRIAL ZONES ====================
    {
      id: 'ae-fac-jafza-kezad-dic',
      pillar: 'wholesale_factories', sub: 'factories', city: 'dubai',
      nameAr: 'المناطق والمدن الصناعية الكبرى (جبل علي JAFZA، كيزاد أبوظبي، دبي الصناعية، ومصفح)', nameEn: 'UAE Mega Industrial Hubs (JAFZA, KEZAD, Dubai Industrial City & Mussafah)',
      areaAr: 'دبي (جبل علي، القوز)، أبوظبي (كيزاد، مصفح)، والشارقة (الصجعة)', areaEn: 'Dubai (JAFZA/Al Quoz), Abu Dhabi (KEZAD/Mussafah) & Sharjah (Sajaa)',
      descAr: 'أكبر قلاع الصناعة واللوجستيات وإعادة التصدير في العالم العربي: المنطقة الحرة بجبل علي (أكثر من 10,000 شركة ومصنع)، مدينة خليفة الصناعية بأبوظبي (كيزاد)، مدينة دبي الصناعية، منطقة مصفح، ومنطقة الصجعة الصناعية بالشارقة.',
      descEn: 'World-class manufacturing & re-export powerhouses: JAFZA (10,000+ companies), KEZAD Abu Dhabi, Dubai Industrial City, Mussafah Industrial, and Al Sajaa Sharjah.',
      specialtiesAr: ['المنطقة الحرة بجبل علي (JAFZA)', 'كيزاد (KEZAD) ومصفح بأبوظبي', 'مدينة دبي الصناعية والقوز', 'الصجعة والصناعية بالشارقة'],
      specialtiesEn: ['JAFZA Free Zone', 'KEZAD & Mussafah Abu Dhabi', 'Dubai Industrial City & Al Quoz', 'Al Sajaa Industrial Sharjah'],
      hoursAr: 'الاثنين – الجمعة: 8:00 ص – 5:00 م (المصانع 24 ساعة)', hoursEn: 'Mon – Fri: 8:00 AM – 5:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'المنطقة الحرة بجبل علي (JAFZA) — دبي', en: 'Jebel Ali Free Zone (JAFZA) — Dubai', mapQuery: 'Jebel Ali Free Zone JAFZA Dubai' },
        { ar: 'مدينة خليفة الصناعية (كيزاد KEZAD) — أبوظبي', en: 'KEZAD Industrial Zone — Abu Dhabi', mapQuery: 'KEZAD Abu Dhabi' },
        { ar: 'مدينة دبي الصناعية (DIC) — دبي', en: 'Dubai Industrial City', mapQuery: 'Dubai Industrial City' },
        { ar: 'منطقة مصفح الصناعية — أبوظبي', en: 'Mussafah Industrial Area — Abu Dhabi', mapQuery: 'Mussafah Industrial Area Abu Dhabi' },
        { ar: 'منطقة الصجعة الصناعية — الشارقة', en: 'Al Sajaa Industrial Oasis — Sharjah', mapQuery: 'Al Sajaa Industrial Sharjah' }
      ],
      mapQuery: 'Jebel Ali Free Zone Dubai'
    },
    {
      id: 'ae-wh-textiles',
      pillar: 'wholesale_factories', sub: 'textiles_bridal', city: 'dubai',
      nameAr: 'جملة الأقمشة والملابس والمفروشات (سوق الأقمشة ببر دبي، سوق مرشد، والغوير بالشارقة)', nameEn: 'Wholesale Fabrics, Apparel & Furnishings (Bur Dubai Textile Souq, Murshid & Al Ghuwair)',
      areaAr: 'بر دبي وديرة (دبي) + الرولة والغوير (الشارقة)', areaEn: 'Bur Dubai & Deira (Dubai) + Al Rolla (Sharjah)',
      descAr: 'المركز الإقليمي الأول لتجارة جملة الأقمشة الحريرية والقطنية والمفروشات والملابس الجاهزة وتجهيز العرائس وإعادة التصدير.',
      descEn: 'Regional hub for wholesale silk & cotton fabrics, bridal wear, ready-made garments, and home textiles.',
      specialtiesAr: ['سوق الأقمشة التاريخي (بر دبي)', 'جملة الملابس والعبايات (سوق نايف ومرشد)', 'سوق الغوير والرولة (الشارقة)', 'ستائر ومفروشات جملة'],
      specialtiesEn: ['Bur Dubai Textile Souq', 'Wholesale Garments (Naif/Murshid)', 'Al Ghuwair Market Sharjah', 'Curtains & Bedding'],
      hoursAr: '9:30 ص – 10:00 م', hoursEn: '9:30 AM – 10:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق الأقمشة — بر دبي', en: 'Textile Souq — Bur Dubai', mapQuery: 'Bur Dubai Textile Souq Dubai' },
        { ar: 'سوق مرشد ونايف — ديرة، دبي', en: 'Murshid & Naif — Deira', mapQuery: 'Murshid Bazaar Dubai' },
        { ar: 'سوق الغوير والرولة — الشارقة', en: 'Al Ghuwair & Rolla — Sharjah', mapQuery: 'Al Ghuwair Market Sharjah' }
      ],
      mapQuery: 'Bur Dubai Textile Souq Dubai'
    },
    {
      id: 'ae-wh-plastics',
      pillar: 'wholesale_factories', sub: 'plastics_home', city: 'dubai',
      nameAr: 'جملة البلاستيكات والعبوات والأواني والأدوات المنزلية (مرشد، دراغون مارت، وصناعية الشارقة)', nameEn: 'Wholesale Plastics, Packaging & Homeware (Murshid, Dragon Mart & Sharjah Ind)',
      areaAr: 'ديرة (دبي)، المدينة العالمية، والشارقة الصناعية', areaEn: 'Deira, International City & Sharjah Industrial',
      descAr: 'أشهر مناطق بيع الجملة للعبوات البلاستيكية والورقية للمطاعم، الأواني المنزلية، أدوات الفنادق والمطابخ، والمنتجات البلاستيكية مباشرة من المصانع والمستوردين.',
      descEn: 'Premier wholesale sources for food packaging, kitchenware, HoReCa supplies, and household plastics direct from manufacturers & importers.',
      specialtiesAr: ['عبوات التغليف للمطاعم والكافيهات', 'أواني منزلية وفندقية جملة (سوق مرشد)', 'مصانع البلاستيك (صناعية الشارقة والقوز)', 'دراغون مارت للأدوات المنزلية'],
      specialtiesEn: ['Restaurant & Cafe Packaging', 'HoReCa Kitchenware (Murshid)', 'Plastics Factories (Sharjah/Al Quoz)', 'Dragon Mart Homeware'],
      hoursAr: '9:00 ص – 9:30 م', hoursEn: '9:00 AM – 9:30 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق مرشد للأواني والمنزلية — ديرة، دبي', en: 'Murshid Homeware — Deira', mapQuery: 'Murshid Bazaar Deira Dubai' },
        { ar: 'منطقة القوز الصناعية (شركات التغليف والبلاستيك)', en: 'Al Quoz Packaging & Plastics', mapQuery: 'Al Quoz Industrial Area Dubai' },
        { ar: 'صناعية الشارقة 1-10 (جملة البلاستيك والأدوات)', en: 'Sharjah Industrial Plastics', mapQuery: 'Industrial Area Sharjah' }
      ],
      mapQuery: 'Al Quoz Industrial Area Dubai'
    },
    {
      id: 'ae-wh-tobacco',
      pillar: 'wholesale_factories', sub: 'tobacco', city: 'dubai',
      nameAr: 'مناطق توزيع وجملة التبغ والسجائر المرخصة (جبل علي الحرة، الراس/ديرة، ومصفح)', nameEn: 'Licensed Wholesale Tobacco & Cigarettes Hubs (JAFZA, Al Ras & Mussafah)',
      areaAr: 'ديرة (الراس)، المنطقة الحرة بجبل علي، ومصفح أبوظبي', areaEn: 'Al Ras (Deira), JAFZA & Mussafah',
      descAr: 'مراكز التوزيع الجملة المرخصة لتوريد السجائر ومنتجات التبغ والمعسل للأسواق الحرة والمتاجر والتموينات وفق نظام الطابع الضريبي الرقمي الإماراتي.',
      descEn: 'Licensed wholesale & free-zone distribution centers supplying tax-stamped cigarettes and tobacco products to authorized retailers.',
      specialtiesAr: ['موزعون مرخصون بطابع ضريبي رقمي', 'شركات إعادة التصدير بجبل علي (JAFZA)', 'تجار جملة ديرة والراس'],
      specialtiesEn: ['Digital Tax-Stamped Wholesale', 'JAFZA Re-Export Hubs', 'Al Ras Deira Traders'],
      hoursAr: '9:00 ص – 6:00 م', hoursEn: '9:00 AM – 6:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'منطقة الراس وديرة — دبي', en: 'Al Ras Trading District — Dubai', mapQuery: 'Al Ras Wholesale Market Deira Dubai' },
        { ar: 'المنطقة الحرة بجبل علي — دبي', en: 'JAFZA — Dubai', mapQuery: 'Jebel Ali Free Zone Dubai' }
      ],
      mapQuery: 'Al Ras Wholesale Market Deira Dubai'
    },
    {
      id: 'ae-wh-grains',
      pillar: 'wholesale_factories', sub: 'grains_food', city: 'dubai',
      nameAr: 'جملة الحبوب والغلال والمواد الغذائية (سوق الراس بديرة، سوق العوير، وميناء زايد)', nameEn: 'Wholesale Grains, Spices & Foodstuffs (Al Ras Deira, Al Aweer & Mina Zayed)',
      areaAr: 'الراس (ديرة دبي)، العوير (دبي)، وميناء زايد (أبوظبي)', areaEn: 'Al Ras (Deira), Al Aweer (Dubai) & Mina Zayed (Abu Dhabi)',
      descAr: 'أضخم بورصة لتجارة الجملة للأرز والحبوب والبهارات والزيوت والسكر والشاي والبن في الإمارات والمنطقة (سوق الراس بديرة) بجانب سوق العوير المركزي للخضار والفاكهة وسوق ميناء زايد.',
      descEn: 'The Gulf’s largest wholesale exchange for rice, grains, spices, oils, tea, and coffee (Al Ras Deira), plus Al Aweer Fresh Market and Mina Zayed.',
      specialtiesAr: ['سوق الراس (أكبر مركز جملة حبوب وأرز وتوابل)', 'سوق العوير المركزي للخضار والفاكهة', 'سوق الواجهة البحرية (ديرة للأسماك واللحوم)', 'سوق ميناء زايد (أبوظبي)'],
      specialtiesEn: ['Al Ras Grains & Spices Hub', 'Al Aweer Fruit & Veg Market', 'Waterfront Market Deira', 'Mina Zayed Abu Dhabi'],
      hoursAr: '5:00 ص – 9:00 م (سوق الواجهة 24 ساعة)', hoursEn: '5:00 AM – 9:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق الراس للجملة — ديرة، دبي', en: 'Al Ras Wholesale Market — Dubai', mapQuery: 'Al Ras Wholesale Market Deira Dubai' },
        { ar: 'سوق العوير المركزي — دبي', en: 'Al Aweer Central Fruit & Veg Market', mapQuery: 'Al Aweer Fruit and Vegetable Market Dubai' },
        { ar: 'سوق ميناء زايد — أبوظبي', en: 'Mina Zayed Markets — Abu Dhabi', mapQuery: 'Mina Zayed Market Abu Dhabi' }
      ],
      mapQuery: 'Al Ras Wholesale Market Deira Dubai'
    },
    {
      id: 'ae-wh-auto-agri',
      pillar: 'wholesale_factories', sub: 'auto_agri', city: 'sharjah',
      nameAr: 'معارض السيارات والمعدات الثقيلة والجرارات والآلات الزراعية (العوير، حراج الشارقة، ومصفح)', nameEn: 'Cars, Heavy Equipment, Tractors & Agricultural Machinery (Al Aweer, Sharjah & Mussafah)',
      areaAr: 'العوير (دبي)، صناعية وحراج الشارقة، ومصفح (أبوظبي)', areaEn: 'Al Aweer (Dubai), Sharjah Industrial & Mussafah (Abu Dhabi)',
      descAr: 'مركز إقليمي ضخم لبيع وتصدير السيارات الجديدة والمستعملة، الجرارات الزراعية، المعدات الثقيلة، المولدات، وقطع الغيار الأصلية والمستعملة.',
      descEn: 'Major regional trading & export hub for new/used cars, agricultural tractors, heavy machinery, generators, and spare parts.',
      specialtiesAr: ['سوق العوير للسيارات (دبي)', 'سوق الحراج وصناعية الشارقة (سيارات وقطع غيار)', 'المعدات الثقيلة والجرارات (جبل علي ومصفح والشارقة)', 'آلات زراعية وري (العين والذيد)'],
      specialtiesEn: ['Al Aweer Auto Market', 'Sharjah Haraj & Spare Parts', 'Heavy Equipment & Tractors (Jebel Ali/Mussafah)', 'Al Ain & Al Dhaid Agri-Machinery'],
      hoursAr: '8:30 ص – 9:00 م', hoursEn: '8:30 AM – 9:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق العوير للسيارات — دبي', en: 'Al Aweer Auto Market — Dubai', mapQuery: 'Al Aweer Auto Market Dubai' },
        { ar: 'صناعية الشارقة (قطع الغيار والمعدات الثقيلة)', en: 'Sharjah Industrial Machinery & Parts', mapQuery: 'Sharjah Industrial Area Spare Parts' },
        { ar: 'منطقة مصفح الصناعية — أبوظبي (سيارات ومعدات)', en: 'Mussafah Auto & Heavy Equipment', mapQuery: 'Mussafah Industrial Area Abu Dhabi' },
        { ar: 'معارض المعدات الزراعية — العين والذيد', en: 'Al Ain & Al Dhaid Agri-Equipment', mapQuery: 'Al Ain Industrial Area UAE' }
      ],
      mapQuery: 'Al Aweer Auto Market Dubai'
    },

    // ==================== 3. RESTAURANTS & PRICE MENUS ====================
    {
      id: 'ae-food-safadi-albaik',
      pillar: 'food_koshary', sub: 'restaurants', city: 'dubai',
      nameAr: 'مطعم الصفدي، مطعم الحلاب، ومطاعم البيك الإمارات', nameEn: 'Al Safadi, Al Hallab & AlBaik UAE',
      areaAr: 'شارع الشيخ زايد، دبي مول، ديرة، وأبوظبي والشارقة', areaEn: 'Sheikh Zayed Rd, Dubai Mall, Deira, Abu Dhabi & Sharjah',
      descAr: 'أشهر المطاعم العربية والعائلية في الإمارات: الصفدي والحلاب (مشاوي شامية ومقبلات فاخرة)، وفروع البيك الشهيرة في دبي مول ومول الإمارات وأبوظبي والشارقة.',
      descEn: 'UAE’s most beloved dining spots: Al Safadi & Al Hallab for Levantine grills and mezze, plus AlBaik UAE across Dubai, Abu Dhabi & Sharjah.',
      specialtiesAr: ['مشاوي شامية ومقبلات (الصفدي والحلاب)', 'بروستد ومسحب (البيك الإمارات)', 'فطور شامي وشاورما', 'حلويات عربية'],
      specialtiesEn: ['Levantine Grills (Al Safadi/Al Hallab)', 'Broasted & Nuggets (AlBaik UAE)', 'Shawarma & Mezze', 'Arabic Sweets'],
      hoursAr: 'يومياً 9:00 ص – 2:00 ص', hoursEn: 'Daily 9:00 AM – 2:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'مطعم الصفدي — شارع الشيخ زايد والرقة، دبي', en: 'Al Safadi — Sheikh Zayed Rd & Al Rigga', mapQuery: 'Al Safadi Restaurant Sheikh Zayed Road Dubai' },
        { ar: 'البيك الإمارات — دبي مول، مول الإمارات، والشارقة', en: 'AlBaik UAE — Dubai Mall & Sharjah', mapQuery: 'AlBaik Dubai Mall' },
        { ar: 'مطعم الحلاب — دبي مول والقرهود', en: 'Al Hallab — Dubai Mall & Garhoud', mapQuery: 'Al Hallab Restaurant Dubai Mall' }
      ],
      mapQuery: 'Al Safadi Restaurant Sheikh Zayed Road Dubai',
      menu: [
        { itemAr: 'وجبة بروستد 4 قطع أو مسحب 10 قطع (البيك الإمارات)', itemEn: '4pc Broasted / 10pc Nuggets (AlBaik UAE)', price: 22, unitAr: 'د.إ', unitEn: 'AED' },
        { itemAr: 'مشكل مشاوي فردي مع خبز وحمص (الصفدي)', itemEn: 'Individual Mixed Grill (Al Safadi)', price: 78, unitAr: 'د.إ', unitEn: 'AED' },
        { itemAr: 'كيلو مشكل مشاوي عائلي (الصفدي / الحلاب)', itemEn: '1 Kg Family Mixed Grill', price: 210, unitAr: 'د.إ', unitEn: 'AED' },
        { itemAr: 'صحن شاورما عربي مع بطاطس وثوم', itemEn: 'Arabic Shawarma Platter', price: 42, unitAr: 'د.إ', unitEn: 'AED' },
        { itemAr: 'حمص باللحمة / متبل / فتوش', itemEn: 'Hummus with Meat / Moutabal / Fattoush', price: 32, unitAr: 'د.إ', unitEn: 'AED' }
      ]
    },
    {
      id: 'ae-food-alfanar-arabian',
      pillar: 'food_koshary', sub: 'restaurants', city: 'dubai',
      nameAr: 'مطعم الفنر الإماراتي وأرابيان تي هاوس ومطعم الراوي', nameEn: 'Al Fanar Emirati Restaurant, Arabian Tea House & Al Rawi',
      areaAr: 'دبي فستيفال سيتي، الفهيدي التاريخي، ياس مول أبوظبي، والشارقة', areaEn: 'Dubai Festival City, Al Fahidi, Yas Mall & Sharjah',
      descAr: 'أشهر مطاعم المطبخ الإماراتي والخليجي الأصيل: مجبوس لحم ودجاج، برياني، سمك جشيد، لقيمات، وريوق إماراتي تقليدي بأجواء تراثية راقية.',
      descEn: 'Authentic Emirati heritage dining serving Machboos, Biryani, Jesheed, Luqaimat, and traditional Emirati breakfasts.',
      specialtiesAr: ['مجبوس لحم ودجاج إماراتي', 'سمك مشوي وبرياني روبيان', 'ريوق إماراتي ولقيمات وبلاليط', 'قهوة عربية وكرك'],
      specialtiesEn: ['Emirati Lamb & Chicken Machboos', 'Grilled Fish & Shrimp Biryani', 'Emirati Breakfast & Luqaimat', 'Arabic Coffee & Karak'],
      hoursAr: 'يومياً 9:00 ص – 11:00 م', hoursEn: 'Daily 9:00 AM – 11:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'مطعم الفنر — دبي فستيفال سيتي وياس مول أبوظبي', en: 'Al Fanar — Dubai & Abu Dhabi', mapQuery: 'Al Fanar Restaurant Dubai Festival City' },
        { ar: 'أرابيان تي هاوس — حي الفهيدي التاريخي، دبي', en: 'Arabian Tea House — Al Fahidi Dubai', mapQuery: 'Arabian Tea House Al Fahidi Dubai' }
      ],
      mapQuery: 'Al Fanar Restaurant Dubai Festival City',
      menu: [
        { itemAr: 'مجبوس دجاج إماراتي أصيل', itemEn: 'Authentic Emirati Chicken Machboos', price: 62, unitAr: 'د.إ', unitEn: 'AED' },
        { itemAr: 'مجبوس لحم غنم طازج', itemEn: 'Emirati Lamb Machboos', price: 78, unitAr: 'د.إ', unitEn: 'AED' },
        { itemAr: 'صينية ريوق إماراتي تقليدي (تكفي شخصين)', itemEn: 'Traditional Emirati Breakfast Tray (For 2)', price: 95, unitAr: 'د.إ', unitEn: 'AED' },
        { itemAr: 'لقيمات إماراتية بالدبس والسمسم', itemEn: 'Emirati Luqaimat with Date Syrup', price: 28, unitAr: 'د.إ', unitEn: 'AED' }
      ]
    },

    // ==================== 4. TOURISM, MOSQUES, CHURCHES, PARKS & OUTINGS ====================
    {
      id: 'ae-tour-burj-louvre-future',
      pillar: 'tourism_religion_parks', sub: 'landmarks', city: 'dubai',
      nameAr: 'برج خليفة، متحف المستقبل، متحف اللوفر أبوظبي، والقرية العالمية', nameEn: 'Burj Khalifa, Museum of the Future, Louvre Abu Dhabi & Global Village',
      areaAr: 'دبي وأبوظبي (جزيرة السعديات وجزيرة ياس)', areaEn: 'Dubai & Abu Dhabi (Saadiyat & Yas Islands)',
      descAr: 'أيقونات السياحة العالمية في الإمارات: برج خليفة (أطول مبنى بالعالم)، متحف المستقبل، برواز دبي، متحف اللوفر أبوظبي، القرية العالمية، وعالم فيراري بياس.',
      descEn: 'Global landmarks: Burj Khalifa, Museum of the Future, Dubai Frame, Louvre Abu Dhabi, Global Village, and Ferrari World Yas Island.',
      specialtiesAr: ['برج خليفة ونافورة دبي', 'متحف المستقبل وبرواز دبي', 'متحف اللوفر أبوظبي', 'القرية العالمية وعالم فيراري'],
      specialtiesEn: ['Burj Khalifa & Fountain', 'Museum of the Future & Frame', 'Louvre Abu Dhabi', 'Global Village & Ferrari World'],
      hoursAr: 'يومياً 9:00 ص – 11:00 م (القرية العالمية موسمية 4 م – 12 ص)', hoursEn: 'Daily 9:00 AM – 11:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'برج خليفة ونافورة دبي — وسط مدينة دبي', en: 'Burj Khalifa — Downtown Dubai', mapQuery: 'Burj Khalifa Dubai' },
        { ar: 'متحف المستقبل — شارع الشيخ زايد، دبي', en: 'Museum of the Future — Dubai', mapQuery: 'Museum of the Future Dubai' },
        { ar: 'متحف اللوفر أبوظبي — جزيرة السعديات', en: 'Louvre Abu Dhabi — Saadiyat Island', mapQuery: 'Louvre Abu Dhabi' },
        { ar: 'القرية العالمية — دبي', en: 'Global Village — Dubai', mapQuery: 'Global Village Dubai' }
      ],
      mapQuery: 'Burj Khalifa Dubai'
    },
    {
      id: 'ae-mosque-sheikhzayed',
      pillar: 'tourism_religion_parks', sub: 'mosques', city: 'abudhabi',
      nameAr: 'جامع الشيخ زايد الكبير، مسجد جميرا، ومسجد الشارقة والبدية', nameEn: 'Sheikh Zayed Grand Mosque, Jumeirah Mosque, Sharjah & Al Bidyah',
      areaAr: 'أبوظبي، دبي، الشارقة، والفجيرة', areaEn: 'Abu Dhabi, Dubai, Sharjah & Fujairah',
      descAr: 'تحف العمارة الإسلامية في الإمارات: جامع الشيخ زايد الكبير (أحد أجمل وأضخم مساجد العالم)، مسجد جميرا بدبي، مسجد الشارقة الكبير ومسجد النور، ومسجد البدية الأثري بالفجيرة (أقدم مسجد بالإمارات).',
      descEn: 'Architectural masterpieces: Sheikh Zayed Grand Mosque (Abu Dhabi), Jumeirah Mosque (Dubai), Sharjah Grand & Al Noor Mosques, and historic Al Bidyah Mosque (Fujairah).',
      specialtiesAr: ['جامع الشيخ زايد الكبير (أبوظبي)', 'مسجد جميرا (دبي)', 'مسجد الشارقة الكبير ومسجد النور', 'مسجد البدية التاريخي (الفجيرة)'],
      specialtiesEn: ['Sheikh Zayed Grand Mosque', 'Jumeirah Mosque Dubai', 'Sharjah Grand & Al Noor', 'Al Bidyah Historic Mosque'],
      hoursAr: 'مفتوح للصلوات والزوار يومياً (جامع الشيخ زايد 9:00 ص – 10:00 م)', hoursEn: 'Open daily for prayers & visitors',
      branchesType: 'multi',
      branches: [
        { ar: 'جامع الشيخ زايد الكبير — أبوظبي', en: 'Sheikh Zayed Grand Mosque — Abu Dhabi', mapQuery: 'Sheikh Zayed Grand Mosque Abu Dhabi' },
        { ar: 'مسجد جميرا — دبي', en: 'Jumeirah Mosque — Dubai', mapQuery: 'Jumeirah Mosque Dubai' },
        { ar: 'مسجد الشارقة الكبير ومسجد النور — الشارقة', en: 'Sharjah Mosque & Al Noor Mosque', mapQuery: 'Sharjah Mosque UAE' },
        { ar: 'مسجد البدية التاريخي — الفجيرة', en: 'Al Bidyah Mosque — Fujairah', mapQuery: 'Al Bidyah Mosque Fujairah' }
      ],
      mapQuery: 'Sheikh Zayed Grand Mosque Abu Dhabi'
    },
    {
      id: 'ae-church-abrahamic-stmary',
      pillar: 'tourism_religion_parks', sub: 'churches', city: 'abudhabi',
      nameAr: 'بيت العائلة الإبراهيمية، كنيسة القديسة مريم بدبي، وكاتدرائية القديس أنطونيوس', nameEn: 'Abrahamic Family House, St. Mary’s Church Dubai & St. Anthony’s Cathedral',
      areaAr: 'أبوظبي (السعديات والمصفح)، دبي (عود ميثاء وجبل علي)، والشارقة', areaEn: 'Abu Dhabi, Dubai (Oud Metha & Jebel Ali) & Sharjah',
      descAr: 'أبرز الكنائس ومعالم التعايش في الإمارات: بيت العائلة الإبراهيمية وكنيسة القديس فرنسيس بجزيرة السعديات، كنيسة القديسة مريم الكاثوليكية بعود ميثاء بدبي، كنيسة مار مينا للأقباط الأرثوذكس بدبي، وكاتدرائية الأنبا أنطونيوس بأبوظبي، وكنيسة القديس ميخائيل بالشارقة.',
      descEn: 'Prominent churches & coexistence landmarks: Abrahamic Family House & St. Francis Church (Abu Dhabi), St. Mary’s Catholic Church & St. Mina Coptic Orthodox Church (Dubai), St. Anthony Cathedral (Abu Dhabi), and St. Michael’s (Sharjah).',
      specialtiesAr: ['بيت العائلة الإبراهيمية (السعديات أبوظبي)', 'كنيسة القديسة مريم الكاثوليكية (عود ميثاء دبي)', 'كنيسة مار مينا والأنبا أنطونيوس للأقباط الأرثوذكس', 'كنيسة القديس ميخائيل (الشارقة)'],
      specialtiesEn: ['Abrahamic Family House', 'St. Mary’s Catholic Church Dubai', 'Coptic Orthodox Churches (Dubai/AD)', 'St. Michael’s Church Sharjah'],
      hoursAr: 'يومياً 7:00 ص – 9:00 م (بيت العائلة 10:00 ص – 6:00 م)', hoursEn: 'Daily 7:00 AM – 9:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'بيت العائلة الإبراهيمية وكنيسة القديس فرنسيس — السعديات، أبوظبي', en: 'Abrahamic Family House — Abu Dhabi', mapQuery: 'Abrahamic Family House Abu Dhabi' },
        { ar: 'كنيسة القديسة مريم الكاثوليكية — عود ميثاء، دبي', en: 'St. Mary’s Catholic Church — Dubai', mapQuery: 'St. Mary Catholic Church Oud Metha Dubai' },
        { ar: 'كنيسة مار مينا للأقباط الأرثوذكس — جبل علي، دبي', en: 'St. Mina Coptic Orthodox Church — Dubai', mapQuery: 'St Mina Coptic Orthodox Church Jebel Ali Dubai' },
        { ar: 'كاتدرائية القديس أنطونيوس للأقباط الأرثوذكس — أبوظبي', en: 'St. Anthony Coptic Cathedral — Abu Dhabi', mapQuery: 'St Anthony Coptic Orthodox Cathedral Abu Dhabi' },
        { ar: 'كنيسة القديس ميخائيل — اليرموك، الشارقة', en: 'St. Michael’s Church — Sharjah', mapQuery: 'St Michael Catholic Church Sharjah' }
      ],
      mapQuery: 'Abrahamic Family House Abu Dhabi'
    },
    {
      id: 'ae-park-zabeel-miracle-majaz',
      pillar: 'tourism_religion_parks', sub: 'parks_outings', city: 'dubai',
      nameAr: 'حديقة زعبيل، ميراكل جاردن، كورنيش أبوظبي، واجهة المجاز، وحتا', nameEn: 'Zabeel Park, Dubai Miracle Garden, Abu Dhabi Corniche, Al Majaz & Hatta',
      areaAr: 'دبي، أبوظبي، والشارقة', areaEn: 'Dubai, Abu Dhabi & Sharjah',
      descAr: 'أجمل الحدائق والمنتزهات والفسح العائلية: حديقة زعبيل (تضم برواز دبي)، ميراكل جاردن (أكبر حديقة زهور بالعالم)، كايت بيتش، حديقة أم الإمارات وكورنيش أبوظبي، واجهة المجاز بالشارقة، ومرتفعات حتا.',
      descEn: 'Top family outings: Zabeel Park (Dubai Frame), Dubai Miracle Garden, Kite Beach, Umm Al Emarat Park & Abu Dhabi Corniche, Al Majaz Waterfront, and Hatta Mountains.',
      specialtiesAr: ['حديقة زعبيل وبرواز دبي', 'دبي ميراكل جاردن (موسمية)', 'حديقة أم الإمارات وكورنيش أبوظبي', 'واجهة المجاز المائية (الشارقة) وسد حتا'],
      specialtiesEn: ['Zabeel Park & Dubai Frame', 'Dubai Miracle Garden', 'Umm Al Emarat & AD Corniche', 'Al Majaz Waterfront & Hatta'],
      hoursAr: 'يومياً 8:00 ص – 11:00 م', hoursEn: 'Daily 8:00 AM – 11:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'حديقة زعبيل وبرواز دبي — دبي', en: 'Zabeel Park — Dubai', mapQuery: 'Zabeel Park Dubai' },
        { ar: 'دبي ميراكل جاردن — دبي لاند', en: 'Dubai Miracle Garden', mapQuery: 'Dubai Miracle Garden' },
        { ar: 'حديقة أم الإمارات وكورنيش أبوظبي', en: 'Umm Al Emarat Park — Abu Dhabi', mapQuery: 'Umm Al Emarat Park Abu Dhabi' },
        { ar: 'واجهة المجاز المائية — الشارقة', en: 'Al Majaz Waterfront — Sharjah', mapQuery: 'Al Majaz Waterfront Sharjah' }
      ],
      mapQuery: 'Zabeel Park Dubai'
    },

    // ==================== 5. GOVERNMENT OFFICES & OFFICIAL SERVICES ====================
    {
      id: 'ae-gov-passports-icp',
      pillar: 'government', sub: 'passports', city: 'dubai',
      nameAr: 'الجوازات والإقامة (GDRFA دبي / مراكز آمر) والهيئة الاتحادية للهوية والجنسية (ICP)', nameEn: 'GDRFA Dubai (Amer Centers) & Federal Authority for Identity & Citizenship (ICP)',
      areaAr: 'الجافلية ومراكز آمر (دبي) + مراكز الهوية والجنسية بجميع الإمارات', areaEn: 'Al Jafiliya & Amer Centers (Dubai) + ICP Nationwide',
      descAr: 'الجهات الرسمية لإصدار وتجديد جوازات السفر الإماراتية، بطاقة الهوية الإماراتية، تأشيرات الإقامة والزيارة، والإقامة الذهبية عبر مراكز «آمر» بدبي ومنصة ICP بباقي الإمارات.',
      descEn: 'Official authorities for UAE passports, Emirates ID, residency/visit visas, and Golden Visas via Amer Centers (Dubai) and ICP Smart Services (other Emirates).',
      specialtiesAr: ['إصدار وتجديد الإقامة والزيارات', 'الإقامة الذهبية والعمل عن بُعد', 'بطاقة الهوية الإماراتية وجواز السفر', 'مراكز آمر للخدمات الفورية'],
      specialtiesEn: ['Residency & Visit Visas', 'Golden Visa', 'Emirates ID & Passports', 'Amer Express Centers'],
      hoursAr: 'الاثنين – الخميس 7:30 ص – 3:30 م (مراكز آمر حتى 8:00 م والسبت)', hoursEn: 'Mon – Thu 7:30 AM – 3:30 PM (Amer Centers until 8:00 PM)',
      branchesType: 'multi',
      branches: [
        { ar: 'الإدارة العامة للإقامة وشؤون الأجانب (GDRFA) — الجافلية، دبي', en: 'GDRFA HQ — Al Jafiliya, Dubai', mapQuery: 'GDRFA Al Jafiliya Dubai' },
        { ar: 'مراكز آمر للخدمات — دبي (الكرامة، البرشاء، القصيص، ديرة)', en: 'Amer Centers — Dubai', mapQuery: 'Amer Center Al Karama Dubai' },
        { ar: 'الهيئة الاتحادية للهوية والجنسية (ICP) — أبوظبي والشارقة', en: 'ICP Customer Happiness Centers — AD & Sharjah', mapQuery: 'ICP Customer Happiness Center Abu Dhabi' }
      ],
      mapQuery: 'GDRFA Al Jafiliya Dubai',
      docsGuide: {
        ar: [
          'أحضر أصل جواز السفر (صالح لمدة 6 أشهر على الأقل) + بطاقة الهوية الإماراتية (للتجديد).',
          'صورة شخصية حديثة بخلفية بيضاء + شهادة اللياقة الطبية والتأمين الصحي للإقامات.',
          'تُنجز معاملات دبي بسرعة فائقة عبر مراكز «آمر» أو تطبيق DubaiNow، وباقي الإمارات عبر تطبيق UAEICP.'
        ],
        en: [
          'Original passport (6+ months validity) & Emirates ID (for renewals).',
          'Recent white-background photo, medical fitness test & health insurance for residency.',
          'Process seamlessly via Amer Centers / DubaiNow (Dubai) or UAEICP app (all other Emirates).'
        ]
      }
    },
    {
      id: 'ae-gov-mohre',
      pillar: 'government', sub: 'labor', city: 'dubai',
      nameAr: 'وزارة الموارد البشرية والتوطين (مكاتب العمل ومراكز تسهيل وتدبير وتوجيه)', nameEn: 'Ministry of Human Resources & Emiratisation (MOHRE — Tasheel / Tadbeer)',
      areaAr: 'دبي، أبوظبي، الشارقة، وعجمان', areaEn: 'Dubai, Abu Dhabi, Sharjah & Ajman',
      descAr: 'مكاتب العمل الرسمية ومراكز الخدمة المعتمدة: «تسهيل» لتصاريح وعقود العمل، «توجيه» للتوعية والعمالة، و«تدبير» للعمالة المساعدة، إضافة لتسوية المنازعات العمالية.',
      descEn: 'Official UAE Labor Ministry & accredited centers: Tasheel (work permits & contracts), Tawjeeh (labor guidance), Tadbeer (domestic workers), and labor dispute resolution.',
      specialtiesAr: ['تصاريح وعقود العمل (تسهيل)', 'الشكاوى والمنازعات العمالية', 'مراكز تدبير للعمالة المساعدة', 'نظام حماية الأجور (WPS)'],
      specialtiesEn: ['Work Permits & Contracts (Tasheel)', 'Labor Complaints', 'Tadbeer Centers', 'Wage Protection System'],
      hoursAr: 'الاثنين – السبت: 8:00 ص – 8:00 م (مراكز تسهيل)', hoursEn: 'Mon – Sat: 8:00 AM – 8:00 PM (Tasheel)',
      branchesType: 'multi',
      branches: [
        { ar: 'وزارة الموارد البشرية والتوطين (MOHRE) — القصيص، دبي', en: 'MOHRE HQ — Al Qusais, Dubai', mapQuery: 'MOHRE Dubai Al Qusais' },
        { ar: 'مراكز تسهيل (Tasheel) — دبي وأبوظبي والشارقة', en: 'Tasheel Centers UAE', mapQuery: 'Tasheel Center Dubai' },
        { ar: 'وزارة الموارد البشرية والتوطين — أبوظبي', en: 'MOHRE — Abu Dhabi', mapQuery: 'MOHRE Abu Dhabi' }
      ],
      mapQuery: 'MOHRE Dubai Al Qusais',
      docsGuide: {
        ar: [
          'أحضر بطاقة الهوية الإماراتية وجواز السفر وعقد العمل المعتمد أو رقم بطاقة العمل.',
          'للشكاوى العمالية: يمكن التواصل الفوري عبر تطبيق MOHRE أو الرقم الموحد 80084.',
          'مراكز «تسهيل» منتشرة في جميع الإمارات وتعمل لساعات طويلة لتخليص تصاريح العمل فوراً.'
        ],
        en: [
          'Bring Emirates ID, passport, and labor contract or work permit number.',
          'For labor inquiries/complaints, use the MOHRE app or call 80084.',
          'Tasheel centers operate extended hours across all Emirates for instant processing.'
        ]
      }
    },
    {
      id: 'ae-gov-tamm-rta',
      pillar: 'government', sub: 'gov_services', city: 'abudhabi',
      nameAr: 'مراكز تم (TAMM أبوظبي)، هيئة الطرق والمواصلات (RTA دبي)، ودوائر التنمية الاقتصادية', nameEn: 'TAMM Centers (Abu Dhabi), RTA (Dubai) & Economic Development Depts',
      areaAr: 'أبوظبي، دبي، والشارقة', areaEn: 'Abu Dhabi, Dubai & Sharjah',
      descAr: 'أهم المراكز الحكومية الذكية في الإمارات: مراكز «تم» الموحدة بأبوظبي، مراكز إسعاد المتعاملين لـ RTA دبي (رخص القيادة والمركبات)، ودوائر التنمية الاقتصادية (التراخيص التجارية).',
      descEn: 'Smart government hubs: TAMM unified centers (Abu Dhabi), RTA Customer Happiness Centers (Dubai licensing), and Economic Development Departments (trade licenses).',
      specialtiesAr: ['منصة ومراكز تم (TAMM أبوظبي)', 'هيئة الطرق والمواصلات (RTA دبي)', 'التراخيص التجارية (DET / DED)', 'الهوية الرقمية (UAE PASS)'],
      specialtiesEn: ['TAMM Abu Dhabi', 'RTA Dubai Licensing', 'Trade Licenses (DET/DED)', 'UAE PASS Digital ID'],
      hoursAr: 'الاثنين – الجمعة: 8:00 ص – 4:00 م (الخدمات الرقمية 24/7)', hoursEn: 'Mon – Fri: 8:00 AM – 4:00 PM (Digital 24/7)',
      branchesType: 'multi',
      branches: [
        { ar: 'مركز تم (TAMM) للخدمات الحكومية — أبوظبي', en: 'TAMM Government Services — Abu Dhabi', mapQuery: 'TAMM Customer Happiness Center Abu Dhabi' },
        { ar: 'هيئة الطرق والمواصلات (RTA) — أم رمول والبرشاء، دبي', en: 'RTA Customer Happiness Center — Dubai', mapQuery: 'RTA Customer Happiness Center Umm Ramool Dubai' },
        { ar: 'دائرة الاقتصاد والسياحة (DET) — ديرة، دبي', en: 'Dubai Economy & Tourism (DET)', mapQuery: 'Department of Economy and Tourism Dubai' }
      ],
      mapQuery: 'TAMM Customer Happiness Center Abu Dhabi',
      docsGuide: {
        ar: [
          'تفعيل تطبيق «الهوية الرقمية — UAE PASS» يتيح لك إنجاز 90% من المعاملات الحكومية من جوالك بدون زيارة.',
          'أحضر بطاقة الهوية الإماراتية السارية ورخصة القيادة أو الرخصة التجارية عند الحضور الشخصي.'
        ],
        en: [
          'Activating UAE PASS unlocks 90% of UAE government services directly from your phone.',
          'Bring valid Emirates ID and relevant license documents for in-person visits.'
        ]
      }
    }
  ]
};
