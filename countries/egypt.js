/* Egypt Comprehensive Dataset — Arab Souq & Deals Radar */
window.SOUQ_COUNTRIES = window.SOUQ_COUNTRIES || {};
window.SOUQ_COUNTRIES.eg = {
  code: 'eg',
  flag: '🇪🇬',
  name: { ar: 'مصر', en: 'Egypt' },
  currency: { code: 'EGP', symbolAr: 'ج.م', symbolEn: 'EGP' },
  cities: [
    { id: 'all', ar: 'كل المدن', en: 'All Cities' },
    { id: 'cairo', ar: 'القاهرة الكبرى', en: 'Greater Cairo' },
    { id: 'new_cities', ar: 'العاصمة الإدارية والمدن الجديدة', en: 'New Capital & New Cities' },
    { id: 'giza', ar: 'الجيزة و6 أكتوبر والشيخ زايد', en: 'Giza, 6th Oct & Zayed' },
    { id: 'alex', ar: 'الإسكندرية والساحل ومطروح', en: 'Alexandria, North Coast & Matrouh' },
    { id: 'redsea_sinai', ar: 'السخنة والغردقة والجونة وشرم', en: 'Sokhna, Hurghada, Gouna & Sharm' },
    { id: 'delta', ar: 'الدلتا ودمياط وجمصة وبلطيم', en: 'Delta, Damietta, Gamasa & Baltim' },
    { id: 'tenth', ar: 'العاشر من رمضان والشرقية والقناة', en: '10th of Ramadan & Canal' },
    { id: 'upper', ar: 'الأقصر وأسوان والصعيد', en: 'Luxor, Aswan & Upper Egypt' }
  ],
  deals: [
    {
      id: 'eg-d1',
      titleAr: 'عروض التوفير الكبرى على السلع الغذائية والزيوت والأرز',
      titleEn: 'Mega Grocery Savings on Oils, Rice & Pantry Staples',
      storeAr: 'كارفور مصر', storeEn: 'Carrefour Egypt',
      category: 'malls_markets',
      oldPrice: 680, newPrice: 495, discountPct: 27,
      validUntilAr: 'محدّث أسبوعياً — كل الفروع', validUntilEn: 'Updated Weekly — All Branches',
      badgeAr: 'خصم 27%', badgeEn: '27% OFF',
      noteAr: 'كرتونة العائلة الاقتصادية (زيت + سكر + أرز + مكرونة + صلصة)',
      noteEn: 'Family Economy Box (Oil, Sugar, Rice, Pasta, Tomato Paste)',
      mapQuery: 'Carrefour Egypt Cairo'
    },
    {
      id: 'eg-d2',
      titleAr: 'تخفيضات الجملة على المنظفات ومستلزمات البيت',
      titleEn: 'Wholesale Discounts on Detergents & Household Essentials',
      storeAr: 'فتح الله جملة ماركت', storeEn: 'Fathalla Gomla Market',
      category: 'malls_markets',
      oldPrice: 540, newPrice: 399, discountPct: 26,
      validUntilAr: 'عروض نهاية الأسبوع', validUntilEn: 'Weekend Deals',
      badgeAr: 'سعر الجملة', badgeEn: 'Wholesale Price',
      noteAr: 'باقة الغسيل والتنظيف العائلية بسعر الجملة للقطاعي',
      noteEn: 'Family Laundry & Cleaning Bundle at Wholesale Rates',
      mapQuery: 'Fathalla Market Alexandria Egypt'
    },
    {
      id: 'eg-d3',
      titleAr: 'عروض كازيون اليومية على الألبان والجبن والبقالة',
      titleEn: 'Kazyon Daily Offers on Dairy, Cheese & Groceries',
      storeAr: 'كازيون ماركت', storeEn: 'Kazyon Market',
      category: 'malls_markets',
      oldPrice: 310, newPrice: 235, discountPct: 24,
      validUntilAr: 'عروض الثلاث والجمعة', validUntilEn: 'Tue & Fri Specials',
      badgeAr: 'وفر 75 ج.م', badgeEn: 'Save 75 EGP',
      noteAr: 'متوفر في أكثر من 1000 فرع بجميع المحافظات',
      noteEn: 'Available across 1,000+ branches nationwide',
      mapQuery: 'Kazyon Market Egypt'
    },
    {
      id: 'eg-d4',
      titleAr: 'باقة جهاز العروسة للأواني والبلاستيكات بسعر المصنع',
      titleEn: 'Bridal Kitchen & Plastics Bundle at Factory Prices',
      storeAr: 'سوق حمام التلات — الموسكي', storeEn: 'Hamam El Talat — Mouski',
      category: 'wholesale_factories',
      oldPrice: 6500, newPrice: 4850, discountPct: 25,
      validUntilAr: 'أسعار الجملة المباشرة', validUntilEn: 'Direct Wholesale Rates',
      badgeAr: 'جملة مباشرة', badgeEn: 'Direct Wholesale',
      noteAr: 'طقم جرانيت + طقم بلاستيكات وطني + مستلزمات المطبخ الكاملة',
      noteEn: 'Granite Cookware Set + Full Domestic Plastics & Kitchen Kit',
      mapQuery: 'حمام التلات الموسكي القاهرة'
    },
    {
      id: 'eg-d5',
      titleAr: 'وجبة العائلة للكشري (4 أطباق كينج + طاجن + 4 أرز بلبن)',
      titleEn: 'Family Koshary Feast (4 King Bowls + Casserole + 4 Rice Pudding)',
      storeAr: 'كشري أبو طارق / التحرير', storeEn: 'Koshary Abou Tarek / El Tahrir',
      category: 'food_koshary',
      oldPrice: 380, newPrice: 310, discountPct: 18,
      validUntilAr: 'متاح يومياً بالصالة والتيك أواي', validUntilEn: 'Daily Dine-in & Takeaway',
      badgeAr: 'عرض العائلة', badgeEn: 'Family Combo',
      noteAr: 'شامل الدقة والشطة والصلصة الإضافية',
      noteEn: 'Includes extra garlic vinegar, chili & tomato sauce',
      mapQuery: 'كشري أبو طارق وسط البلد القاهرة'
    },
    {
      id: 'eg-d6',
      titleAr: 'تخفيضات الأجهزة الكهربائية والشاشات — هايبر وان',
      titleEn: 'Home Appliances & Smart TVs Discounts — Hyper One',
      storeAr: 'هايبر وان (الشيخ زايد والعاشر)', storeEn: 'Hyper One (Sheikh Zayed & 10th)',
      category: 'malls_markets',
      oldPrice: 14500, newPrice: 11999, discountPct: 17,
      validUntilAr: 'حتى نفاد الكمية', validUntilEn: 'While Supplies Last',
      badgeAr: 'وفر 2500 ج.م', badgeEn: 'Save 2,500 EGP',
      noteAr: 'شاشة 50 بوصة 4K + ضمان الوكيل المحلي',
      noteEn: '50-inch 4K Smart TV + Official Local Warranty',
      mapQuery: 'Hyper One Sheikh Zayed Egypt'
    }
  ],
  places: [
    // ==================== 1. MALLS, HYPERMARKETS, SOUQS, HARAJ ====================
    {
      id: 'eg-mall-citystars',
      pillar: 'malls_markets', sub: 'malls', city: 'cairo',
      nameAr: 'سيتي ستارز مول (Citystars Heliopolis)', nameEn: 'Citystars Mall Heliopolis',
      areaAr: 'مدينة نصر — مصر الجديدة، القاهرة', areaEn: 'Nasr City — Heliopolis, Cairo',
      descAr: 'أحد أضخم المولات التجارية والترفيهية في مصر والشرق الأوسط، يضم أكثر من 650 متجراً وعلامة عالمية، مجمع سينمات، مطاعم، ومناطق ألعاب أطفال.',
      descEn: 'One of Egypt’s largest shopping & entertainment malls with 650+ global and local brands, cinema complexes, food courts, and family entertainment.',
      specialtiesAr: ['ملابس عالمية', 'إلكترونيات', 'مطاعم وكافيهات', 'سينما وترفيه', 'سوبر ماركت سبينس'],
      specialtiesEn: ['Global Fashion', 'Electronics', 'Dining & Cafes', 'Cinema', 'Spinneys Supermarket'],
      hoursAr: 'يومياً 10:00 ص – 12:00 منتصف الليل', hoursEn: 'Daily 10:00 AM – 12:00 AM',
      branchesType: 'single',
      branches: [{ ar: 'مدينة نصر — شارع عمر بن الخطاب', en: 'Nasr City — Omar Ibn El Khattab St', mapQuery: 'Citystars Mall Nasr City Cairo' }],
      mapQuery: 'Citystars Mall Nasr City Cairo'
    },
    {
      id: 'eg-mall-of-egypt',
      pillar: 'malls_markets', sub: 'malls', city: 'giza',
      nameAr: 'مول مصر (Mall of Egypt)', nameEn: 'Mall of Egypt',
      areaAr: 'طريق الواحات — مدينة 6 أكتوبر', areaEn: 'Wahat Road — 6th of October City',
      descAr: 'مركز تسوق وترفيه عملاق يضم سكي مصر (أول مدينة ثلجية بأفريقيا)، فوكس سينما، كارفور هايبر ماركت، وأشهر البراندات العالمية.',
      descEn: 'Mega mall featuring Ski Egypt, VOX Cinemas, Carrefour Hypermarket, and hundreds of international fashion and dining brands.',
      specialtiesAr: ['سكي مصر الثلجية', 'كارفور هايبر', 'فوكس سينما', 'أزياء عالمية', 'أثاث ومفروشات'],
      specialtiesEn: ['Ski Egypt', 'Carrefour', 'VOX Cinemas', 'International Brands', 'Home Furnishings'],
      hoursAr: 'يومياً 10:00 ص – 12:00 ص', hoursEn: 'Daily 10:00 AM – 12:00 AM',
      branchesType: 'single',
      branches: [{ ar: 'طريق الواحات — 6 أكتوبر', en: 'Al Wahat Rd — 6th of October', mapQuery: 'Mall of Egypt 6th of October' }],
      mapQuery: 'Mall of Egypt 6th of October'
    },
    {
      id: 'eg-mall-cfc',
      pillar: 'malls_markets', sub: 'malls', city: 'cairo',
      nameAr: 'كايرو فيستيفال سيتي مول (CFC)', nameEn: 'Cairo Festival City Mall (CFC)',
      areaAr: 'التجمع الخامس — القاهرة الجديدة', areaEn: '5th Settlement — New Cairo',
      descAr: 'وجهة التسوق الأولى بالقاهرة الجديدة، يضم فرع أيكيا (IKEA) الرئيسي، كارفور، النافورة الراقصة، ومنطقة مطاعم مفتوحة.',
      descEn: 'Premier New Cairo shopping hub featuring IKEA Egypt, Carrefour, the Dancing Fountain, and open-air Village dining.',
      specialtiesAr: ['أيكيا للأثاث', 'النافورة الراقصة', 'كارفور', 'ماركات فاخرة', 'كافيهات ومطاعم'],
      specialtiesEn: ['IKEA Furniture', 'Dancing Fountain', 'Carrefour', 'Luxury Retail', 'Open-Air Dining'],
      hoursAr: 'يومياً 10:00 ص – 12:00 ص', hoursEn: 'Daily 10:00 AM – 12:00 AM',
      branchesType: 'single',
      branches: [{ ar: 'الطريق الدائري — التجمع الخامس', en: 'Ring Road — 5th Settlement', mapQuery: 'Cairo Festival City Mall New Cairo' }],
      mapQuery: 'Cairo Festival City Mall New Cairo'
    },
    {
      id: 'eg-mall-arab',
      pillar: 'malls_markets', sub: 'malls', city: 'giza',
      nameAr: 'مول العرب (Mall of Arabia)', nameEn: 'Mall of Arabia',
      areaAr: 'ميدان جهينة — مدينة 6 أكتوبر', areaEn: 'Juhayna Square — 6th of October',
      descAr: 'من أكبر المولات في غرب القاهرة بمساحات واسعة وممشى مطاعم مفتوح (The Park)، وفرع أيكيا، ومئات المتاجر.',
      descEn: 'Sprawling shopping complex in West Cairo with The Park outdoor dining, IKEA, cinemas, and vast retail galleries.',
      specialtiesAr: ['ذا بارك للمطاعم', 'أيكيا', 'ملابس وأحذية', 'مناطق ألعاب أطفال'],
      specialtiesEn: ['The Park Dining', 'IKEA', 'Fashion & Footwear', 'Kids Zones'],
      hoursAr: 'يومياً 10:00 ص – 12:00 ص', hoursEn: 'Daily 10:00 AM – 12:00 AM',
      branchesType: 'single',
      branches: [{ ar: 'ميدان جهينة — 6 أكتوبر', en: 'Juhayna Square — 6th of October', mapQuery: 'Mall of Arabia 6th of October' }],
      mapQuery: 'Mall of Arabia 6th of October'
    },
    {
      id: 'eg-mall-almaza',
      pillar: 'malls_markets', sub: 'malls', city: 'cairo',
      nameAr: 'سيتي سنتر ألماظة وسيتي سنتر الإسكندرية', nameEn: 'City Centre Almaza & Alexandria',
      areaAr: 'مصر الجديدة (القاهرة) ومحرم بك (الإسكندرية)', areaEn: 'Heliopolis (Cairo) & Moharam Bek (Alexandria)',
      descAr: 'سلسلة مراكز ماجد الفطيم الحديثة، تضم كارفور، فوكس سينما، ماجيك بلانيت، وأكبر العلامات التجارية.',
      descEn: 'Modern Majid Al Futtaim shopping destinations hosting Carrefour, VOX Cinemas, Magic Planet, and leading retail brands.',
      specialtiesAr: ['كارفور', 'فوكس سينما', 'ملابس وإلكترونيات', 'مطاعم'],
      specialtiesEn: ['Carrefour', 'VOX Cinemas', 'Fashion & Tech', 'Dining'],
      hoursAr: 'يومياً 10:00 ص – 12:00 ص', hoursEn: 'Daily 10:00 AM – 12:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'سيتي سنتر ألماظة — طريق السويس، القاهرة', en: 'City Centre Almaza — Cairo', mapQuery: 'City Centre Almaza Cairo' },
        { ar: 'سيتي سنتر الإسكندرية — الطريق الصحراوي', en: 'City Centre Alexandria', mapQuery: 'City Centre Alexandria Egypt' },
        { ar: 'سيتي سنتر المعادي — الطريق الدائري', en: 'City Centre Maadi Cairo', mapQuery: 'City Centre Maadi Cairo' }
      ],
      mapQuery: 'City Centre Almaza Cairo'
    },
    {
      id: 'eg-mall-sanstefano',
      pillar: 'malls_markets', sub: 'malls', city: 'alex',
      nameAr: 'سان ستيفانو جراند بلازا', nameEn: 'San Stefano Grand Plaza',
      areaAr: 'طريق الجيش (الكورنيش) — الإسكندرية', areaEn: 'Corniche Road — Alexandria',
      descAr: 'أشهر مول فاخر على كورنيش الإسكندرية، يضم فندق الفورسيزونز، سينما، مطاعم مطلة على البحر، ومحلات أزياء ومجوهرات.',
      descEn: 'Alexandria’s flagship beachfront luxury mall with Four Seasons Hotel, cinemas, sea-view restaurants, and designer boutiques.',
      specialtiesAr: ['أزياء ومجوهرات', 'سينما رينيسانس', 'مطاعم على الكورنيش', 'سوبر ماركت'],
      specialtiesEn: ['Fashion & Jewelry', 'Renaissance Cinema', 'Sea-View Dining', 'Supermarket'],
      hoursAr: 'يومياً 10:00 ص – 12:00 ص', hoursEn: 'Daily 10:00 AM – 12:00 AM',
      branchesType: 'single',
      branches: [{ ar: 'سان ستيفانو — كورنيش الإسكندرية', en: 'San Stefano — Alex Corniche', mapQuery: 'San Stefano Grand Plaza Alexandria' }],
      mapQuery: 'San Stefano Grand Plaza Alexandria'
    },
    {
      id: 'eg-hyper-carrefour',
      pillar: 'malls_markets', sub: 'hypermarkets', city: 'cairo',
      nameAr: 'كارفور مصر (Carrefour Egypt)', nameEn: 'Carrefour Egypt',
      areaAr: 'فروع متعددة بجميع محافظات مصر', areaEn: 'Multiple Branches Across Egypt',
      descAr: 'أكبر سلسلة هايبر ماركت في مصر، تقدم عروضاً أسبوعية ومجلات تخفيض قوية على السلع الغذائية، الأجهزة الكهربائية، والمنظفات.',
      descEn: 'Egypt’s largest hypermarket chain offering weekly discount catalogs on groceries, electronics, appliances, and home goods.',
      specialtiesAr: ['عروض أسبوعية', 'مواد غذائية وطازجة', 'أجهزة كهربائية', 'ملابس ومنظفات'],
      specialtiesEn: ['Weekly Flyers', 'Fresh Groceries', 'Electronics', 'Household Goods'],
      hoursAr: 'يومياً 9:00 ص – 12:00 ص', hoursEn: 'Daily 9:00 AM – 12:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'كارفور المعادي (سيتي سنتر)', en: 'Carrefour Maadi', mapQuery: 'Carrefour Maadi City Centre' },
        { ar: 'كارفور ألماظة والعبور', en: 'Carrefour Almaza & Obour', mapQuery: 'Carrefour City Centre Almaza' },
        { ar: 'كارفور مول مصر (6 أكتوبر)', en: 'Carrefour Mall of Egypt', mapQuery: 'Carrefour Mall of Egypt' },
        { ar: 'كارفور الإسكندرية (سيتي سنتر)', en: 'Carrefour Alexandria', mapQuery: 'Carrefour City Centre Alexandria' },
        { ar: 'كارفور طنطا والمنصورة وأسيوط', en: 'Carrefour Tanta, Mansoura & Assiut', mapQuery: 'Carrefour Tanta Mall Egypt' }
      ],
      mapQuery: 'Carrefour Egypt'
    },
    {
      id: 'eg-hyper-fathalla',
      pillar: 'malls_markets', sub: 'hypermarkets', city: 'alex',
      nameAr: 'فتح الله جملة ماركت (Fathalla Market)', nameEn: 'Fathalla Gomla Market',
      areaAr: 'الإسكندرية، القاهرة، الدلتا، والصعيد', areaEn: 'Alexandria, Cairo, Delta & Upper Egypt',
      descAr: 'أشهر سلسلة بيع بسعر الجملة للقطاعي في مصر، تتميز بأسعار تنافسية جداً في البقالة، العطارة، الجبن، اللحوم، والمنظفات.',
      descEn: 'Iconic Egyptian wholesale-price supermarket chain renowned for competitive prices on groceries, spices, dairy, meats, and detergents.',
      specialtiesAr: ['أسعار جملة للقطاعي', 'عطارة ومكسرات', 'جبن وألبان', 'منظفات وبلاستيكات'],
      specialtiesEn: ['Wholesale Prices', 'Spices & Nuts', 'Cheese & Dairy', 'Detergents'],
      hoursAr: 'يومياً 8:30 ص – 11:30 م', hoursEn: 'Daily 8:30 AM – 11:30 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'فتح الله سان ستيفانو والمنتزه (الإسكندرية)', en: 'Fathalla San Stefano & Montaza (Alex)', mapQuery: 'Fathalla Market Alexandria' },
        { ar: 'فتح الله مدينة نصر وفيصل والرحاب (القاهرة)', en: 'Fathalla Nasr City & Faisal (Cairo)', mapQuery: 'Fathalla Market Nasr City Cairo' },
        { ar: 'فتح الله طنطا والمنصورة والزقازيق', en: 'Fathalla Tanta, Mansoura & Zagazig', mapQuery: 'Fathalla Market Tanta' }
      ],
      mapQuery: 'Fathalla Gomla Market Egypt'
    },
    {
      id: 'eg-hyper-kazyon',
      pillar: 'malls_markets', sub: 'hypermarkets', city: 'cairo',
      nameAr: 'كازيون ماركت (Kazyon Market)', nameEn: 'Kazyon Market',
      areaAr: 'أكثر من 1000 فرع بجميع المحافظات', areaEn: '1,000+ Branches Nationwide',
      descAr: 'أكبر سلسلة متاجر تخفيضات (Discount Grocery) في مصر بانتشار واسع داخل الأحياء السكنية، مع مجلة عروض أسبوعية اقتصادية.',
      descEn: 'Egypt’s largest neighborhood discount grocery chain with aggressive weekly promotions on daily essentials.',
      specialtiesAr: ['سلع أساسية اقتصادية', 'عروض أسبوعية', 'انتشار في كل حي'],
      specialtiesEn: ['Budget Essentials', 'Weekly Deals', 'Neighborhood Access'],
      hoursAr: 'يومياً 8:00 ص – 12:00 ص', hoursEn: 'Daily 8:00 AM – 12:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'فروع القاهرة والجيزة', en: 'Cairo & Giza Branches', mapQuery: 'Kazyon Market Cairo' },
        { ar: 'فروع الإسكندرية والدلتا', en: 'Alexandria & Delta Branches', mapQuery: 'Kazyon Market Alexandria' },
        { ar: 'فروع الصعيد والقناة', en: 'Upper Egypt & Canal Branches', mapQuery: 'Kazyon Market Assiut' }
      ],
      mapQuery: 'Kazyon Market Egypt'
    },
    {
      id: 'eg-hyper-hyperone',
      pillar: 'malls_markets', sub: 'hypermarkets', city: 'giza',
      nameAr: 'هايبر وان (Hyper One)', nameEn: 'Hyper One',
      areaAr: 'الشيخ زايد، العاشر من رمضان، وطريق السويس', areaEn: 'Sheikh Zayed, 10th of Ramadan & Suez Rd',
      descAr: 'عملاق التسوق المصري الشامل: سلع غذائية، مخابز، جزارة، أسماك، أجهزة كهربائية، أدوات منزلية، وملابس بأسعار ممتازة.',
      descEn: 'Egyptian mega hypermarket offering fresh bakery, butcher, seafood, groceries, home appliances, and housewares.',
      specialtiesAr: ['مخابز وجزارة طازجة', 'أجهزة كهربائية', 'أدوات منزلية', 'عروض شهرية قوية'],
      specialtiesEn: ['Fresh Bakery & Butcher', 'Appliances', 'Housewares', 'Monthly Mega Deals'],
      hoursAr: 'يومياً 9:00 ص – 1:00 ص', hoursEn: 'Daily 9:00 AM – 1:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'هايبر وان الشيخ زايد (المحور)', en: 'Hyper One Sheikh Zayed', mapQuery: 'Hyper One Sheikh Zayed' },
        { ar: 'هايبر وان العاشر من رمضان', en: 'Hyper One 10th of Ramadan', mapQuery: 'Hyper One 10th of Ramadan' },
        { ar: 'هايبر وان طريق السويس (السليمانية/بدر)', en: 'Hyper One Suez Road', mapQuery: 'Hyper One Suez Road Cairo' }
      ],
      mapQuery: 'Hyper One Sheikh Zayed'
    },
    {
      id: 'eg-hyper-lulu-spinneys',
      pillar: 'malls_markets', sub: 'hypermarkets', city: 'cairo',
      nameAr: 'اللولو هايبر ماركت وسبينس وأسواق العثيم', nameEn: 'LuLu Hypermarket, Spinneys & Othaim Egypt',
      areaAr: 'القاهرة الجديدة، المعادي، 6 أكتوبر، والجيزة', areaEn: 'New Cairo, Maadi, 6th of October & Giza',
      descAr: 'سلاسل هايبر ماركت إقليمية وعالمية في مصر توفر منتجات مستوردة وطازجة وعروضاً تنافسية قوية.',
      descEn: 'Regional & international hypermarket chains in Egypt featuring imported products, fresh produce, and strong seasonal deals.',
      specialtiesAr: ['منتجات طازجة ومستوردة', 'عروض إلكترونيات', 'عروض اللحوم والأسماك'],
      specialtiesEn: ['Fresh & Imported Goods', 'Electronics Deals', 'Meat & Seafood'],
      hoursAr: 'يومياً 9:00 ص – 12:00 ص', hoursEn: 'Daily 9:00 AM – 12:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'اللولو هايبر ماركت — التجمع الأول والعبور', en: 'LuLu Hypermarket New Cairo & Obour', mapQuery: 'LuLu Hypermarket New Cairo' },
        { ar: 'سبينس — سيتي ستارز ومول العرب والمقطم', en: 'Spinneys Citystars & Mall of Arabia', mapQuery: 'Spinneys Egypt Cairo' },
        { ar: 'أسواق العثيم — فروع القاهرة والجيزة', en: 'Othaim Markets Egypt', mapQuery: 'Othaim Markets Cairo' }
      ],
      mapQuery: 'LuLu Hypermarket New Cairo'
    },
    {
      id: 'eg-souq-ataba-mouski',
      pillar: 'malls_markets', sub: 'souqs', city: 'cairo',
      nameAr: 'سوق العتبة والموسكي (قلب التجارة الشعبية والجملة)', nameEn: 'Ataba & El Mouski Historic Souq',
      areaAr: 'ميدان العتبة — وسط القاهرة', areaEn: 'Ataba Square — Downtown Cairo',
      descAr: 'أكبر وأشهر تجمع تجاري شعبي في مصر: ملابس، أحذية، شنط، إلكترونيات، مستحضرات تجميل، لعب أطفال، ومكتبات الفجالة بأسعار جملة وقطاعي لا تُنافس.',
      descEn: 'Egypt’s busiest traditional commercial hub for apparel, shoes, bags, electronics, cosmetics, toys, and stationery at unbeatable prices.',
      specialtiesAr: ['ملابس وأحذية وشنط', 'إلكترونيات وشارع عبد العزيز', 'مكتبات ولعب أطفال', 'جملة وقطاعي'],
      specialtiesEn: ['Apparel & Shoes', 'Electronics (Abdel Aziz St)', 'Toys & Stationery', 'Wholesale & Retail'],
      hoursAr: 'يومياً 10:00 ص – 10:00 م (الأحد عطلة لبعض المحلات)', hoursEn: 'Daily 10:00 AM – 10:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'ميدان العتبة وشارع الجيش', en: 'Ataba Square & El Geish St', mapQuery: 'ميدان العتبة القاهرة' },
        { ar: 'شارع الموسكي وحارة اليهود', en: 'El Mouski St', mapQuery: 'شارع الموسكي القاهرة' },
        { ar: 'شارع عبد العزيز (الأجهزة والموبايلات)', en: 'Abdel Aziz St (Appliances & Mobiles)', mapQuery: 'شارع عبد العزيز العتبة القاهرة' }
      ],
      mapQuery: 'سوق العتبة والموسكي القاهرة'
    },
    {
      id: 'eg-souq-wekala',
      pillar: 'malls_markets', sub: 'souqs', city: 'cairo',
      nameAr: 'وكالة البلح (سوق الوكالة)', nameEn: 'Wekalet El Balah Market',
      areaAr: 'بولاق أبو العلا — كورنيش النيل، القاهرة', areaEn: 'Bulaq Abu El Ela — Cairo',
      descAr: 'أشهر سوق للملابس الاستوك والبراندات والبالة والأقمشة والستائر والمفروشات بأسعار اقتصادية مذهلة.',
      descEn: 'Famous market for export-surplus apparel, branded stock, vintage wear, fabrics, curtains, and upholstery at bargain prices.',
      specialtiesAr: ['ملابس ستوك وبراندات', 'أقمشة وستائر', 'تنجيد ومفروشات', 'ملابس شتوي وصيفي'],
      specialtiesEn: ['Export Surplus Apparel', 'Curtains & Fabrics', 'Upholstery', 'Bargain Fashion'],
      hoursAr: 'يومياً 10:00 ص – 9:00 م (الأحد ذروة)', hoursEn: 'Daily 10:00 AM – 9:00 PM',
      branchesType: 'single',
      branches: [{ ar: 'وكالة البلح — شارع 26 يوليو، بولاق', en: 'Wekalet El Balah — 26th of July St', mapQuery: 'وكالة البلح القاهرة' }],
      mapQuery: 'وكالة البلح القاهرة'
    },
    {
      id: 'eg-souq-khan',
      pillar: 'malls_markets', sub: 'souqs', city: 'cairo',
      nameAr: 'خان الخليلي وشارع المعز', nameEn: 'Khan El Khalili & El Moez Street',
      areaAr: 'الحسين — القاهرة الفاطمية', areaEn: 'El Hussein — Historic Cairo',
      descAr: 'أعرق سوق تاريخي وسياحي في العالم العربي: تحف فرعونية وإسلامية، فضيات وذهب (الصاغة)، عطور، نحاسيات، ومقاهي تاريخية مثل الفيشاوي.',
      descEn: 'Iconic 14th-century historic bazaar for brassware, silver, gold (El Sagha), perfumes, spices, handicrafts, and El Fishawy Cafe.',
      specialtiesAr: ['الذهب والفضة (الصاغة)', 'تحف وهدايا تراثية', 'عطور وبخور', 'نحاسيات ومشغولات يدوية'],
      specialtiesEn: ['Gold & Silver (El Sagha)', 'Handicrafts & Souvenirs', 'Perfumes & Spices', 'Brassware'],
      hoursAr: 'يومياً 10:00 ص – 11:30 م', hoursEn: 'Daily 10:00 AM – 11:30 PM',
      branchesType: 'single',
      branches: [{ ar: 'خان الخليلي — بجوار مسجد الحسين', en: 'Khan El Khalili — Next to Al-Hussein Mosque', mapQuery: 'Khan El Khalili Cairo' }],
      mapQuery: 'Khan El Khalili Cairo'
    },
    {
      id: 'eg-souq-zanqa',
      pillar: 'malls_markets', sub: 'souqs', city: 'alex',
      nameAr: 'سوق زنقة الستات والمنشية (الإسكندرية)', nameEn: 'Zanqet El Setat & Mansheya Souq',
      areaAr: 'المنشية — وسط الإسكندرية', areaEn: 'El Mansheya — Downtown Alexandria',
      descAr: 'أشهر سوق تاريخي وشعبي في الإسكندرية لتجهيز العرائس، الأقمشة، الإكسسوارات، الخردوات، ومستلزمات الخياطة والتجميل.',
      descEn: 'Alexandria’s legendary bustling market for fabrics, bridal accessories, haberdashery, jewelry, cosmetics, and tailoring supplies.',
      specialtiesAr: ['أقمشة ومستلزمات خياطة', 'إكسسوارات وعطور', 'جهاز العروسة', 'خردوات جملة'],
      specialtiesEn: ['Fabrics & Tailoring', 'Accessories & Perfumes', 'Bridal Needs', 'Wholesale Notions'],
      hoursAr: 'يومياً 10:00 ص – 10:00 م', hoursEn: 'Daily 10:00 AM – 10:00 PM',
      branchesType: 'single',
      branches: [{ ar: 'زنقة الستات — ميدان المنشية، الإسكندرية', en: 'Zanqet El Setat — Mansheya, Alex', mapQuery: 'سوق زنقة الستات المنشية الإسكندرية' }],
      mapQuery: 'سوق زنقة الستات المنشية الإسكندرية'
    },
    {
      id: 'eg-haraj-tonsi',
      pillar: 'malls_markets', sub: 'haraj', city: 'cairo',
      nameAr: 'سوق التونسي الحضاري وسوق الجمعة (الحراج والمستعمل)', nameEn: 'El Tonsi Civilized Market & Friday Market (Used & Haraj)',
      areaAr: 'البساتين — الأوتوستراد، القاهرة', areaEn: 'El Basatin — Autostrad, Cairo',
      descAr: 'البديل الحضاري المنظم لسوق الجمعة: أضخم حراج ومزادات في مصر للأثاث المستعمل والجديد، الأجهزة الكهربائية، الأدوات، والمفروشات بأسعار مخفضة.',
      descEn: 'Egypt’s massive organized secondhand & auction hub for used/new furniture, appliances, tools, antiques, and household bargains.',
      specialtiesAr: ['أثاث مستعمل وجديد', 'أجهزة كهربائية مستعملة', 'سيراميك وأدوات صحية', 'مزادات وحراج يومي'],
      specialtiesEn: ['Used & New Furniture', 'Secondhand Appliances', 'Sanitary Ware', 'Daily Auctions'],
      hoursAr: 'يومياً 9:00 ص – 9:00 م (الجمعة والأحد ذروة)', hoursEn: 'Daily 9:00 AM – 9:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق التونسي الحضاري — البساتين', en: 'El Tonsi Market — Basatin', mapQuery: 'سوق التونسي الحضاري البساتين القاهرة' },
        { ar: 'سوق ديانا للأنتيكات والمستعمل — وسط البلد (السبت)', en: 'Souq Diana Antiques — Downtown (Sat)', mapQuery: 'سينما ديانا وسط البلد القاهرة' }
      ],
      mapQuery: 'سوق التونسي الحضاري البساتين القاهرة'
    },
    {
      id: 'eg-haraj-cars',
      pillar: 'malls_markets', sub: 'haraj', city: 'cairo',
      nameAr: 'سوق السيارات الجديد (طريق العين السخنة)', nameEn: 'New Cairo Used Cars Market (Sokhna Rd)',
      areaAr: 'طريق القطامية – العين السخنة، القاهرة الجديدة', areaEn: 'Kattameya – Ain Sokhna Rd, New Cairo',
      descAr: 'أكبر حراج وسوق مفتوح لبيع وشراء السيارات المستعملة في مصر على مساحة 57 فداناً، يضم مراكز فحص فني، شهر عقاري، وبنوك.',
      descEn: 'Egypt’s mega 57-feddan used car marketplace featuring inspection centers, notary offices, banks, and thousands of cars every Friday.',
      specialtiesAr: ['سيارات مستعملة ومزادات', 'فحص فني معتمد', 'شهر عقاري فوري', 'بنوك ومعارض'],
      specialtiesEn: ['Used Cars', 'Technical Inspection', 'On-Site Notary', 'Banks & Showrooms'],
      hoursAr: 'الجمعة ذروة كبرى (8:00 ص – 6:00 م) ومفتوح طوال الأسبوع', hoursEn: 'Peak Friday 8:00 AM – 6:00 PM (Open all week)',
      branchesType: 'single',
      branches: [{ ar: 'تقاطع طريق العين السخنة مع طريق المحاجر', en: 'Ain Sokhna Rd — New Cairo', mapQuery: 'سوق السيارات الجديد طريق العين السخنة' }],
      mapQuery: 'سوق السيارات الجديد طريق العين السخنة'
    },

    // ==================== 2. WHOLESALE, FACTORIES & INDUSTRIAL ZONES ====================
    {
      id: 'eg-fac-10th',
      pillar: 'wholesale_factories', sub: 'factories', city: 'tenth',
      nameAr: 'المنطقة الصناعية بمدينة العاشر من رمضان (أكبر قلعة صناعية)', nameEn: '10th of Ramadan Industrial City',
      areaAr: 'مدينة العاشر من رمضان — طريق مصر الإسماعيلية الصحراوي', areaEn: '10th of Ramadan City — Ismailia Desert Rd',
      descAr: 'أضخم تجمع صناعي في مصر يضم أكثر من 3,000 مصنع منتج في قطاعات الغزل والنسيج، الصناعات الغذائية، البلاستيك والكيماويات، السيراميك، الأجهزة الكهربائية (توشيبا العربي، فريش)، والأدوية.',
      descEn: 'Egypt’s largest industrial powerhouse with 3,000+ factories across textiles, food processing, plastics, ceramics, home appliances, and pharmaceuticals.',
      specialtiesAr: ['مصانع الغزل والنسيج والملابس', 'مصانع البلاستيك والعبوات', 'الأجهزة الكهربائية والهندسية', 'الصناعات الغذائية والسيراميك', 'المناطق الصناعية A1-A6 و B1-B4 و C'],
      specialtiesEn: ['Textiles & Garments', 'Plastics & Packaging', 'Home Appliances', 'Food & Ceramics', 'Zones A, B & C'],
      hoursAr: 'العمل الصناعي 24 ساعة — مكاتب المبيعات 8:30 ص – 5:00 م', hoursEn: '24/7 Operations — Sales Offices 8:30 AM – 5:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'المنطقة الصناعية الأولى والثانية (A1 - A2)', en: 'Industrial Zones A1 - A2', mapQuery: 'المنطقة الصناعية العاشر من رمضان' },
        { ar: 'المنطقة الصناعية الثالثة (A3 - B1) للنسيج والغذائية', en: 'Industrial Zones A3 - B1', mapQuery: 'المنطقة الصناعية الثالثة العاشر من رمضان' },
        { ar: 'مجمع المطورين الصناعيين (CPC / بولاريس)', en: 'Industrial Developers Park (CPC)', mapQuery: 'مجمع المطورين الصناعيين العاشر من رمضان' }
      ],
      mapQuery: 'المنطقة الصناعية مدينة العاشر من رمضان'
    },
    {
      id: 'eg-fac-6oct',
      pillar: 'wholesale_factories', sub: 'factories', city: 'giza',
      nameAr: 'المنطقة الصناعية بمدينة 6 أكتوبر (1 إلى 6 + أبو رواش)', nameEn: '6th of October & Abu Rawash Industrial Zones',
      areaAr: 'مدينة 6 أكتوبر وأبو رواش — الجيزة', areaEn: '6th of October City & Abu Rawash — Giza',
      descAr: 'ثاني أكبر قلعة صناعية بمصر (أكثر من 2,200 مصنع): تجميع السيارات وقطع الغيار، الصناعات الغذائية العملاقة (جهينة، إيديتا، دومتي)، الأدوية، الأجهزة المنزلية، والورق والتغليف.',
      descEn: 'Major industrial hub (2,200+ factories) for automotive assembly, major food brands, pharmaceuticals, electronics, and packaging.',
      specialtiesAr: ['تجميع السيارات والمعدات', 'الصناعات الغذائية والألبان', 'الأدوية والكيماويات', 'الورق والكرتون والتغليف', 'مصانع أبو رواش'],
      specialtiesEn: ['Automotive & Machinery', 'Food & Dairy', 'Pharma & Chemicals', 'Packaging & Carton', 'Abu Rawash Zone'],
      hoursAr: 'مكاتب المبيعات 8:30 ص – 5:00 م (السبت – الخميس)', hoursEn: 'Sales 8:30 AM – 5:00 PM (Sat – Thu)',
      branchesType: 'multi',
      branches: [
        { ar: 'المنطقة الصناعية الأولى إلى الرابعة — 6 أكتوبر', en: '6th of October Zones 1–4', mapQuery: 'المنطقة الصناعية مدينة 6 أكتوبر' },
        { ar: 'مجمع بولاريس الصناعي (Polaris Parks)', en: 'Polaris Industrial Park 6th October', mapQuery: 'Polaris Parks 6th of October' },
        { ar: 'المنطقة الصناعية بأبو رواش', en: 'Abu Rawash Industrial Zone', mapQuery: 'المنطقة الصناعية أبو رواش الجيزة' }
      ],
      mapQuery: 'المنطقة الصناعية مدينة 6 أكتوبر'
    },
    {
      id: 'eg-fac-alex',
      pillar: 'wholesale_factories', sub: 'factories', city: 'alex',
      nameAr: 'المناطق الصناعية بالإسكندرية (برج العرب، العامرية، ومرغم للبلاستيك)', nameEn: 'Alexandria Industrial Zones (Borg El Arab, Amreya & Merghem)',
      areaAr: 'برج العرب الجديدة والعامرية ومرغم — الإسكندرية', areaEn: 'New Borg El Arab, Amreya & Merghem — Alexandria',
      descAr: 'أكبر مركز صناعي بشمال مصر: مدينة برج العرب الصناعية (غذائية، أدوية، هندسية، نسيج)، ومجمع مرغم للصناعات البلاستيكية، والمنطقة الحرة بالعامرية.',
      descEn: 'Northern Egypt’s industrial backbone: Borg El Arab factories, Merghem Plastics City (200+ plastics plants), and Amreya Free Zone.',
      specialtiesAr: ['مجمع مرغم للصناعات البلاستيكية', 'مصانع برج العرب (غذائية ودوائية)', 'المنطقة الحرة بالعامرية', 'البتروكيماويات والغزل'],
      specialtiesEn: ['Merghem Plastics Complex', 'Borg El Arab Plants', 'Amreya Free Zone', 'Petrochemicals & Textiles'],
      hoursAr: '8:30 ص – 5:00 م (السبت – الخميس)', hoursEn: '8:30 AM – 5:00 PM (Sat – Thu)',
      branchesType: 'multi',
      branches: [
        { ar: 'المنطقة الصناعية ببرج العرب الجديدة', en: 'New Borg El Arab Industrial Zone', mapQuery: 'المنطقة الصناعية برج العرب الجديدة الإسكندرية' },
        { ar: 'مجمع مرغم للبلاستيك — الإسكندرية', en: 'Merghem Plastics Complex Alexandria', mapQuery: 'مجمع مرغم للصناعات البلاستيكية الإسكندرية' },
        { ar: 'المنطقة الحرة العامة بالعامرية', en: 'Alexandria Public Free Zone Amreya', mapQuery: 'المنطقة الحرة العامة بالعامرية الإسكندرية' }
      ],
      mapQuery: 'المنطقة الصناعية برج العرب الجديدة الإسكندرية'
    },
    {
      id: 'eg-fac-obour-badr-roubiki',
      pillar: 'wholesale_factories', sub: 'factories', city: 'cairo',
      nameAr: 'المدن الصناعية الكبرى (العبور، بدر، الروبيكي للجلود، دمياط للأثاث، والمحلة)', nameEn: 'Major Specialized Industrial Cities (Obour, Badr, Roubiki, Damietta & Mahalla)',
      areaAr: 'القليوبية، القاهرة الجديدة، دمياط، والغربية', areaEn: 'Qalyubia, New Cairo, Damietta & Gharbia',
      descAr: 'مدن صناعية متخصصة عالية الكفاءة: العبور وبدر (مواد غذائية، أدوية، ملابس، أثاث)، الروبيكي (أكبر مدينة دباغة وجلود بالشرق الأوسط)، مدينة دمياط للأثاث، والمحلة الكبرى للغزل والنسيج والمفروشات.',
      descEn: 'Specialized hubs: Obour & Badr Industrial Cities, Roubiki Leather City, Damietta Furniture City, and El-Mahalla Textile Capital.',
      specialtiesAr: ['العبور وبدر الصناعية', 'مدينة الروبيكي للجلود', 'مدينة دمياط للأثاث', 'المحلة الكبرى للنسيج والمفروشات', 'اقتصادية قناة السويس (السخنة)'],
      specialtiesEn: ['Obour & Badr Zones', 'Roubiki Leather City', 'Damietta Furniture City', 'El-Mahalla Textiles', 'SCZONE Sokhna'],
      hoursAr: '9:00 ص – 5:00 م', hoursEn: '9:00 AM – 5:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'المنطقة الصناعية بالعبور', en: 'Obour Industrial Zone', mapQuery: 'المنطقة الصناعية مدينة العبور' },
        { ar: 'المنطقة الصناعية بمدينة بدر والروبيكي', en: 'Badr & Roubiki Leather City', mapQuery: 'مدينة الروبيكي للجلود بدر' },
        { ar: 'مدينة دمياط للأثاث', en: 'Damietta Furniture City', mapQuery: 'مدينة دمياط للأثاث' },
        { ar: 'قلعة الغزل والمفروشات — المحلة الكبرى', en: 'El-Mahalla Textile Hub', mapQuery: 'شركة مصر للغزل والنسيج المحلة الكبرى' }
      ],
      mapQuery: 'المنطقة الصناعية مدينة العبور مصر'
    },
    {
      id: 'eg-wh-textiles',
      pillar: 'wholesale_factories', sub: 'textiles_bridal', city: 'cairo',
      nameAr: 'جملة الأقمشة والملابس والمفروشات وتجهيز العرائس (الأزهر، الغورية، وسط البلد، والمحلة)', nameEn: 'Wholesale Fabrics, Apparel & Bridal Furnishings (Al-Azhar, Ghuriya & Downtown)',
      areaAr: 'شارع الأزهر، الغورية، الحمزاوي، ووسط البلد — القاهرة', areaEn: 'Al-Azhar St, El Ghuriya & Downtown — Cairo',
      descAr: 'المرجع الأول في مصر لتجار الجملة وتجهيز العرائس: أطنان من أقمشة الملابس والستائر والتنجيد، مفروشات القطن المصري، الفوط، الملايات، والملابس الجاهزة بأسعار المصنع.',
      descEn: 'Egypt’s #1 hub for wholesale fabrics, curtains, Egyptian cotton bedding, towels, and bridal trousseau at direct factory rates.',
      specialtiesAr: ['أقمشة الأزهر والغورية', 'مفروشات وملايات وفوط العرائس', 'ستائر وتنجيد وكالة البلح', 'ملابس جاهزة جملة (الموسكي ووسط البلد)'],
      specialtiesEn: ['Al-Azhar & Ghuriya Fabrics', 'Bridal Bedding & Towels', 'Curtains & Upholstery', 'Wholesale Garments'],
      hoursAr: 'يومياً 10:00 ص – 9:30 م (الأحد إجازة ببعض الوكالات)', hoursEn: 'Daily 10:00 AM – 9:30 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'شارع الأزهر والغورية (الأقمشة والمفروشات)', en: 'Al-Azhar & El Ghuriya', mapQuery: 'سوق الغورية شارع الأزهر القاهرة' },
        { ar: 'وسط البلد وشارع 26 يوليو (الملابس الجاهزة)', en: 'Downtown & 26th July St', mapQuery: 'وسط البلد شارع طلعت حرب القاهرة' },
        { ar: 'سوق المفروشات بالمحلة الكبرى', en: 'El-Mahalla Bedding Wholesale', mapQuery: 'سوق المفروشات المحلة الكبرى' }
      ],
      mapQuery: 'سوق الغورية شارع الأزهر القاهرة'
    },
    {
      id: 'eg-wh-plastics',
      pillar: 'wholesale_factories', sub: 'plastics_home', city: 'cairo',
      nameAr: 'جملة البلاستيكات والأواني والأدوات المنزلية (حمام التلات ودرب البرابرة)', nameEn: 'Wholesale Plastics, Packaging & Kitchenware (Hamam El Talat & Darb El Barabra)',
      areaAr: 'الموسكي والعتبة — وسط القاهرة', areaEn: 'El Mouski & Ataba — Cairo',
      descAr: 'المقصد الأشهر في مصر لجملة الأدوات المنزلية، حلل الجرانيت والستانلس، البلاستيكات والعبوات، أطقم الصيني والأركوبال، النجف، والهدايا بأسعار الجملة الحقيقية.',
      descEn: 'Egypt’s top wholesale market for cookware, domestic plastics, food packaging, porcelain, tableware, chandeliers, and bridal kitchenware.',
      specialtiesAr: ['أواني الطهي وأطقم الصيني (حمام التلات)', 'النجف والهدايا والسبوع (درب البرابرة)', 'البلاستيكات وعبوات التغليف (شارع النزهة والعتبة)', 'تجهيز المطاعم والفنادق'],
      specialtiesEn: ['Cookware & Porcelain', 'Chandeliers & Gifts', 'Plastics & Packaging', 'HoReCa Supplies'],
      hoursAr: 'يومياً 10:00 ص – 9:00 م', hoursEn: 'Daily 10:00 AM – 9:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'حمام التلات — الموسكي (الأواني والأدوات المنزلية)', en: 'Hamam El Talat — Mouski', mapQuery: 'حمام التلات الموسكي القاهرة' },
        { ar: 'درب البرابرة — العتبة (النجف والهدايا والمطبخ)', en: 'Darb El Barabra — Ataba', mapQuery: 'درب البرابرة العتبة القاهرة' },
        { ar: 'وكالة البلاستيك والعبوات — باب الشعرية والعبور', en: 'Plastics & Packaging Wholesale — Bab El Shaariya', mapQuery: 'باب الشعرية القاهرة' }
      ],
      mapQuery: 'حمام التلات الموسكي القاهرة'
    },
    {
      id: 'eg-wh-tobacco',
      pillar: 'wholesale_factories', sub: 'tobacco', city: 'cairo',
      nameAr: 'تجار ومناطق جملة السجائر والتبغ ومستلزماتها (باب البحر، العتبة، وإيسترن كومباني)', nameEn: 'Wholesale Cigarettes & Tobacco Hubs (Bab El Bahr, Ataba & Eastern Co)',
      areaAr: 'باب البحر (رمسيس/العتبة)، الجيزة، والمنشية (الإسكندرية)', areaEn: 'Bab El Bahr (Cairo), Giza & Mansheya (Alex)',
      descAr: 'أشهر مناطق توزيع وجملة السجائر المحلية والمستوردة والمعسل ومستلزمات التبغ للمحلات والأكشاك، بجانب مقرات التوزيع الرسمية للشركة الشرقية للدخان.',
      descEn: 'Primary wholesale distribution hubs for local & imported cigarettes, molasses tobacco, and kiosk supplies, plus Eastern Company distribution centers.',
      specialtiesAr: ['جملة السجائر للمحلات والأكشاك', 'جملة المعسل والتبغ', 'مراكز توزيع الشرقية للدخان (إيسترن كومباني)', 'ولاعات ومستلزمات'],
      specialtiesEn: ['Wholesale Cigarettes', 'Molasses & Tobacco', 'Eastern Company Depots', 'Accessories'],
      hoursAr: '9:00 ص – 8:00 م (السبت – الخميس)', hoursEn: '9:00 AM – 8:00 PM (Sat – Thu)',
      branchesType: 'multi',
      branches: [
        { ar: 'شارع باب البحر — رمسيس/العتبة (جملة السجائر والحلويات)', en: 'Bab El Bahr St — Cairo', mapQuery: 'شارع باب البحر القاهرة' },
        { ar: 'الشركة الشرقية للدخان — المجمع الصناعي بـ 6 أكتوبر', en: 'Eastern Company — 6th of October', mapQuery: 'الشركة الشرقية للدخان 6 أكتوبر' },
        { ar: 'مناطق جملة التبغ — المنشية بالإسكندرية', en: 'Mansheya Tobacco Wholesale — Alex', mapQuery: 'المنشية الإسكندرية' }
      ],
      mapQuery: 'شارع باب البحر العتبة القاهرة'
    },
    {
      id: 'eg-wh-grains',
      pillar: 'wholesale_factories', sub: 'grains_food', city: 'cairo',
      nameAr: 'جملة الحبوب والغلال والمواد الغذائية (ساحل روض الفرج، سوق العبور، وسوق أكتوبر)', nameEn: 'Wholesale Grains, Cereals & Foodstuffs (Rod El Farag, Obour & October Markets)',
      areaAr: 'روض الفرج، مدينة العبور، و6 أكتوبر', areaEn: 'Rod El Farag, Obour City & 6th of October',
      descAr: 'البورصة الرئيسية للحبوب والغلال والبقوليات والتوابل والزيوت والخضار والفاكهة في مصر: ساحل روض الفرج (أكبر سوق حبوب وعطارة)، وسوق العبور وسوق 6 أكتوبر للجملة.',
      descEn: 'Egypt’s primary wholesale exchanges for grains, legumes, rice, spices, cooking oils, and fresh produce.',
      specialtiesAr: ['ساحل روض الفرج (الحبوب والبقوليات والأرز)', 'سوق العبور للجملة (خضار وفاكهة وأسماك)', 'سوق 6 أكتوبر للجملة', 'جملة البقالة بباب البحر وطنطا'],
      specialtiesEn: ['Rod El Farag Grains & Legumes', 'Obour Wholesale Market', '6th October Wholesale', 'Bulk Groceries & Spices'],
      hoursAr: 'فجراً 4:00 ص – 4:00 م (تجار الحبوب حتى 6:00 م)', hoursEn: '4:00 AM – 4:00 PM (Grains until 6:00 PM)',
      branchesType: 'multi',
      branches: [
        { ar: 'ساحل روض الفرج — القاهرة (الحبوب والغلال والعطارة)', en: 'Sahel Rod El Farag — Cairo', mapQuery: 'ساحل روض الفرج القاهرة' },
        { ar: 'سوق العبور للجملة — طريق الإسماعيلية', en: 'Obour Wholesale Market', mapQuery: 'سوق العبور للجملة' },
        { ar: 'سوق 6 أكتوبر للجملة — طريق الواحات', en: '6th of October Wholesale Market', mapQuery: 'سوق الجملة مدينة 6 أكتوبر' }
      ],
      mapQuery: 'ساحل روض الفرج القاهرة'
    },
    {
      id: 'eg-wh-auto-agri',
      pillar: 'wholesale_factories', sub: 'auto_agri', city: 'cairo',
      nameAr: 'معارض السيارات والجرارات والآلات الزراعية والمعدات (السبتية، الجمهورية، والأوتوستراد)', nameEn: 'Cars, Tractors, Agricultural Machinery & Equipment (Sabtia, Gomhouria & Autostrad)',
      areaAr: 'السبتية، شارع الجمهورية، الأوتوستراد، وقليوب الزراعي', areaEn: 'El Sabtia, El Gomhouria St, Autostrad & Qalyub',
      descAr: 'أكبر تجمعات بيع الجرارات الزراعية، مواتير المياه، المولدات، العدد الصناعية (شارع الجمهورية والسبتية)، ومعارض السيارات الجديدة والمستعملة (الأوتوستراد ومدينة نصر وأبو رواش) وطريق مصر إسكندرية الزراعي للمعدات الزراعية.',
      descEn: 'Major centers for agricultural tractors, water pumps, generators, industrial tools (Sabtia & Gomhouria), plus car showrooms (Autostrad) and Delta agri-equipment dealers.',
      specialtiesAr: ['جرارات زراعية وقطع غيارها (الزراعي وقليوب)', 'مواتير ومولدات وعدد (شارع الجمهورية والسبتية)', 'معارض السيارات الكبرى (الأوتوستراد ومدينة نصر)', 'قطع غيار السيارات (التوفيقية والحرفيين)'],
      specialtiesEn: ['Agricultural Tractors', 'Pumps & Industrial Tools', 'Car Showrooms (Autostrad)', 'Auto Spare Parts (Tawfikia)'],
      hoursAr: 'يومياً 9:30 ص – 9:00 م', hoursEn: 'Daily 9:30 AM – 9:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'شارع الجمهورية والسبتية (العدد والمعدات والمواتير)', en: 'Gomhouria & Sabtia St (Tools & Machinery)', mapQuery: 'شارع الجمهورية وسط البلد القاهرة' },
        { ar: 'طريق الأوتوستراد ومدينة نصر (معارض السيارات)', en: 'Autostrad Car Showrooms', mapQuery: 'معارض سيارات الأوتوستراد المعادي القاهرة' },
        { ar: 'طريق مصر إسكندرية الزراعي — قليوب وطنطا (الجرارات والآلات الزراعية)', en: 'Qalyub & Tanta Agri-Tractors Hub', mapQuery: 'معارض جرارات زراعية قليوب مصر' },
        { ar: 'سوق التوفيقية ومدينة الحرفيين (قطع الغيار)', en: 'Tawfikia & Herafyeen Spare Parts', mapQuery: 'سوق التوفيقية وسط البلد القاهرة' }
      ],
      mapQuery: 'شارع السبتية القاهرة'
    },

    // ==================== 3. RESTAURANTS, FAMOUS KOSHARY & PRICE MENUS ====================
    {
      id: 'eg-food-aboutarek',
      pillar: 'food_koshary', sub: 'koshary', city: 'cairo',
      nameAr: 'كشري أبو طارق (أشهر محل كشري في مصر والعالم)', nameEn: 'Koshary Abou Tarek',
      areaAr: 'شارع شامبليون — وسط البلد، القاهرة', areaEn: 'Champollion St — Downtown Cairo',
      descAr: 'الأيقونة الأشهر للكشري المصري منذ عام 1950، مبنى متعدد الطوابق يقصده المصريون والسياح من كل أنحاء العالم مع جودة ثابتة وخدمة فائقة السرعة.',
      descEn: 'Egypt’s most iconic Koshary landmark since 1950, a multi-story dining hall famous worldwide for authentic Koshary and lightning-fast service.',
      specialtiesAr: ['كشري مصري أصلي', 'دقة وشطة زيت', 'أرز بلبن ومهلبية', 'طواجن'],
      specialtiesEn: ['Authentic Koshary', 'Garlic Vinegar & Chili Oil', 'Rice Pudding', 'Casseroles'],
      hoursAr: 'يومياً 7:00 ص – 12:00 منتصف الليل', hoursEn: 'Daily 7:00 AM – 12:00 AM',
      branchesType: 'single',
      branches: [{ ar: 'الفرع الرئيسي — 16 شارع معروف مع شامبليون، وسط البلد', en: 'Main Flagship — 16 Marouf St, Downtown Cairo', mapQuery: 'كشري أبو طارق وسط البلد القاهرة' }],
      mapQuery: 'كشري أبو طارق وسط البلد القاهرة',
      menu: [
        { itemAr: 'طبق كشري وسط (عادي)', itemEn: 'Medium Koshary Bowl', price: 45, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'طبق كشري كبير (سوبر)', itemEn: 'Large Super Koshary', price: 60, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'طبق كشري ميجا (عائلي)', itemEn: 'Mega Family Koshary', price: 75, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'إضافة تقلية (بصل محمر) أو حمص', itemEn: 'Extra Crispy Onion or Chickpeas', price: 15, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'أرز بلبن أو مهلبية أو كريم كراميل', itemEn: 'Rice Pudding / Mahalabia / Creme Caramel', price: 30, unitAr: 'ج.م', unitEn: 'EGP' }
      ]
    },
    {
      id: 'eg-food-tahrir',
      pillar: 'food_koshary', sub: 'koshary', city: 'cairo',
      nameAr: 'كشري التحرير (سلسلة فروع مصر الأولى)', nameEn: 'Koshary El Tahrir',
      areaAr: 'وسط البلد، مدينة نصر، المعادي، الدقي، 6 أكتوبر، والإسكندرية', areaEn: 'Downtown, Nasr City, Maadi, Dokki, 6th Oct & Alex',
      descAr: 'أشهر سلسلة كشري عصرية في مصر منذ 1963 بمعايير نظافة فائقة، أحجام متعددة (توب، لارج، كينج، عائلي)، وتوصيل سريع.',
      descEn: 'Egypt’s largest modern Koshary chain since 1963, celebrated for top hygiene, consistent flavor, and nationwide branches.',
      specialtiesAr: ['كشري توب ولارج وكينج', 'عبوات عائلية', 'أرز بلبن فرن', 'دليفري سريع'],
      specialtiesEn: ['Top/Large/King Bowls', 'Family Packs', 'Baked Rice Pudding', 'Fast Delivery'],
      hoursAr: 'يومياً 9:00 ص – 2:00 ص', hoursEn: 'Daily 9:00 AM – 2:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'فرع وسط البلد — شارع عبد الخالق ثروت', en: 'Downtown Cairo Branch', mapQuery: 'كشري التحرير وسط البلد القاهرة' },
        { ar: 'فرع مدينة نصر — عباس العقاد', en: 'Nasr City — Abbas El Akkad', mapQuery: 'كشري التحرير عباس العقاد' },
        { ar: 'فرع المعادي والمهندسين والشيخ زايد', en: 'Maadi, Mohandessin & Sheikh Zayed', mapQuery: 'كشري التحرير المهندسين' },
        { ar: 'فرع الإسكندرية — سموحة وسان ستيفانو', en: 'Alexandria — Smouha & San Stefano', mapQuery: 'كشري التحرير الإسكندرية' }
      ],
      mapQuery: 'كشري التحرير القاهرة',
      menu: [
        { itemAr: 'كشري توب (صغير)', itemEn: 'Top Koshary (Small)', price: 38, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'كشري لارج (وسط)', itemEn: 'Large Koshary', price: 48, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'كشري كينج (كبير)', itemEn: 'King Koshary', price: 62, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'علبة كشري عائلي (تكفي 3-4 أفراد)', itemEn: 'Family Box (Serves 3-4)', price: 155, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'أرز بلبن سادة / فرن', itemEn: 'Plain / Baked Rice Pudding', price: 28, unitAr: 'ج.م', unitEn: 'EGP' }
      ]
    },
    {
      id: 'eg-food-sayedhanafy',
      pillar: 'food_koshary', sub: 'koshary', city: 'cairo',
      nameAr: 'كشري سيد حنفي وكشري هند', nameEn: 'Koshary Sayed Hanafy & Koshary Hend',
      areaAr: 'حدائق القبة، شبرا، مدينة نصر، الهرم، والتجمع', areaEn: 'Hadayek El Kobba, Shoubra, Nasr City & Haram',
      descAr: 'من أعرق وأضخم أسماء الكشري والطواجن في مصر، مشهوران بطواجن المكرونة باللحمة المفرومة والفراخ والكشري السخي.',
      descEn: 'Beloved Egyptian Koshary institutions famous for generous portions and sizzling beef & chicken pasta casseroles.',
      specialtiesAr: ['كشري سوبر وجامبو', 'طاجن مكرونة باللحمة المفرومة', 'طاجن مكرونة بالفراخ', 'فطير وأرز بلبن'],
      specialtiesEn: ['Super & Jumbo Koshary', 'Minced Beef Pasta Casserole', 'Chicken Casserole', 'Desserts'],
      hoursAr: 'يومياً 9:00 ص – 3:00 ص', hoursEn: 'Daily 9:00 AM – 3:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'كشري سيد حنفي — حدائق القبة ومدينة نصر والهرم', en: 'Sayed Hanafy — Hadayek & Nasr City', mapQuery: 'كشري سيد حنفي القاهرة' },
        { ar: 'كشري هند — شبرا مصر ووسط البلد', en: 'Koshary Hend — Shoubra Cairo', mapQuery: 'كشري هند شبرا القاهرة' }
      ],
      mapQuery: 'كشري سيد حنفي القاهرة',
      menu: [
        { itemAr: 'كشري وسط', itemEn: 'Medium Koshary', price: 40, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'كشري جامبو / سوبر', itemEn: 'Jumbo / Super Koshary', price: 55, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'طاجن مكرونة باللحمة المفرومة', itemEn: 'Minced Beef Pasta Casserole', price: 65, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'طاجن مكرونة بالفراخ', itemEn: 'Chicken Pasta Casserole', price: 75, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'طاجن بالسجق / كبدة', itemEn: 'Sausage / Liver Casserole', price: 70, unitAr: 'ج.م', unitEn: 'EGP' }
      ]
    },
    {
      id: 'eg-food-sobhykaber',
      pillar: 'food_koshary', sub: 'restaurants', city: 'cairo',
      nameAr: 'مطعم صبحي كابر (أشهر مطعم مشويات وطواجن)', nameEn: 'Sobhy Kaber Restaurant',
      areaAr: 'روض الفرج — شبرا، القاهرة', areaEn: 'Rod El Farag — Shoubra, Cairo',
      descAr: 'أشهر مطعم مشويات وطواجن مصرية أصيلة في القاهرة، يشتهر بالملوخية بالطشة، المحشي، الكفتة والكباب، والموزة الضاني.',
      descEn: 'Cairo’s most famous traditional Egyptian grill & casserole restaurant, renowned for Molokhia, Mahshi, grilled Kofta, and lamb shank.',
      specialtiesAr: ['كباب وكفتة ضاني', 'ملوخية بالطشة', 'طاجن عكاوي وبامية', 'محشي ورق عنب وممبار'],
      specialtiesEn: ['Lamb Kebab & Kofta', 'Signature Molokhia', 'Oxtail Casserole', 'Stuffed Vine Leaves'],
      hoursAr: 'يومياً 12:00 ظ – 2:00 ص', hoursEn: 'Daily 12:00 PM – 2:00 AM',
      branchesType: 'single',
      branches: [{ ar: 'روض الفرج — 151 شارع عبيد، شبرا', en: '151 Ebeid St — Rod El Farag', mapQuery: 'مطعم صبحي كابر روض الفرج القاهرة' }],
      mapQuery: 'مطعم صبحي كابر روض الفرج القاهرة',
      menu: [
        { itemAr: 'كيلو مشكل مشويات (كباب + كفتة + شيش)', itemEn: '1 Kg Mixed Grill (Kebab, Kofta, Shish)', price: 980, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'ربع كيلو كفتة ضاني مع أرز وسلطات', itemEn: '1/4 Kg Kofta Meal with Rice & Salads', price: 240, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'طاجن ملوخية بالطشة الشهير', itemEn: 'Signature Molokhia Casserole', price: 95, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'طاجن عكاوي بالبصل / بامية باللحمة', itemEn: 'Oxtail / Okra Lamb Casserole', price: 320, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'حمام محشي أرز أو فريك (جوز)', itemEn: 'Stuffed Pigeon (Pair)', price: 290, unitAr: 'ج.م', unitEn: 'EGP' }
      ]
    },
    {
      id: 'eg-food-qasrelkababgy',
      pillar: 'food_koshary', sub: 'restaurants', city: 'cairo',
      nameAr: 'قصر الكبابجي والدهان (المشويات الفاخرة)', nameEn: 'Qasr El Kababgy & El Dahan Grills',
      areaAr: 'التجمع الخامس، الشيخ زايد، الحسين، والرحاب', areaEn: '5th Settlement, Sheikh Zayed, El Hussein & Rehab',
      descAr: 'أشهر مطاعم المشويات الفاخرة والعائلية في مصر بصالات واسعة وخدمة متميزة للولائم والمناسبات.',
      descEn: 'Premier upscale Egyptian grill houses ideal for family feasts, featuring charcoal grills, stuffed pigeon, and traditional appetizers.',
      specialtiesAr: ['مشويات على الفحم', 'صواني العزومات', 'حمام محشي وممبار', 'فتة موزة ضاني'],
      specialtiesEn: ['Charcoal Grills', 'Family Feast Trays', 'Stuffed Pigeon', 'Lamb Shank Fattah'],
      hoursAr: 'يومياً 12:00 ظ – 2:00 ص', hoursEn: 'Daily 12:00 PM – 2:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'قصر الكبابجي — التجمع الخامس والشيخ زايد', en: 'Qasr El Kababgy — New Cairo & Zayed', mapQuery: 'قصر الكبابجي التجمع الخامس' },
        { ar: 'الدهان — الحسين والرحاب ومصر الجديدة', en: 'El Dahan — Hussein & Rehab', mapQuery: 'مطعم الدهان الحسين القاهرة' }
      ],
      mapQuery: 'قصر الكبابجي التجمع الخامس القاهرة',
      menu: [
        { itemAr: 'صينية العيلة (تكفي 4 أفراد مشكل مشويات ومحاشي)', itemEn: 'Family Feast Tray (Serves 4)', price: 1450, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'وجبة مشكل مشويات فردي', itemEn: 'Individual Mixed Grill Meal', price: 310, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'فتة موزة ضاني', itemEn: 'Lamb Shank Fattah', price: 420, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'طاجن ورق عنب بالكوارع / اللحمة', itemEn: 'Vine Leaves Casserole with Meat', price: 295, unitAr: 'ج.م', unitEn: 'EGP' }
      ]
    },
    {
      id: 'eg-food-gad-blaban',
      pillar: 'food_koshary', sub: 'restaurants', city: 'alex',
      nameAr: 'مطاعم جاد وأسماك قدورة وحلويات بلبن والعبد', nameEn: 'Gad Restaurants, Kadoura Seafood & B.Laban / El Abd',
      areaAr: 'الإسكندرية والقاهرة الكبرى والمحافظات', areaEn: 'Alexandria, Greater Cairo & Nationwide',
      descAr: 'أشهر علامات الطعام اليومي والمأكولات البحرية والحلويات المصرية: جاد (فول وفلافل وشاورما وفطير)، قدورة (أسماك إسكندراني)، وبلبن والعبد للحلويات.',
      descEn: 'Household names for daily Egyptian dining, Alexandria seafood, and viral desserts: Gad, Kadoura Seafood, B.Laban, and El Abd.',
      specialtiesAr: ['سندوتشات وفطير وشاورما (جاد)', 'أسماك ومأكولات بحرية (قدورة)', 'قشطوطة وكشري حلو (بلبن)', 'حلويات شرقية (العبد)'],
      specialtiesEn: ['Sandwiches & Feteer (Gad)', 'Alexandria Seafood (Kadoura)', 'Kashtota & Sweets (B.Laban)', 'Oriental Sweets (El Abd)'],
      hoursAr: 'يومياً 7:00 ص – 3:00 ص', hoursEn: 'Daily 7:00 AM – 3:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'جاد — الإسكندرية (محطة الرمل) والقاهرة (وسط البلد ومدينة نصر)', en: 'Gad — Alex & Cairo', mapQuery: 'مطعم جاد وسط البلد القاهرة' },
        { ar: 'أسماك قدورة — الإسكندرية (بحري) والمهندسين', en: 'Kadoura Seafood — Alex & Mohandessin', mapQuery: 'أسماك قدورة الإسكندرية' },
        { ar: 'بلبن والعبد — فروع القاهرة والإسكندرية', en: 'B.Laban & El Abd Patisserie', mapQuery: 'حلواني العبد وسط البلد القاهرة' }
      ],
      mapQuery: 'مطعم جاد محطة الرمل الإسكندرية',
      menu: [
        { itemAr: 'سندوتش فول / طعمية سبيشيال (جاد)', itemEn: 'Special Foul / Falafel Sandwich (Gad)', price: 22, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'سندوتش شاورما لحم أو فراخ (جاد)', itemEn: 'Beef / Chicken Shawarma (Gad)', price: 75, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'كيلو سمك بوري / دنيس مشوي مع أرز (قدورة)', itemEn: '1 Kg Grilled Sea Bream Meal (Kadoura)', price: 480, unitAr: 'ج.م', unitEn: 'EGP' },
        { itemAr: 'قشطوطة مانجو / لوتس (بلبن)', itemEn: 'Mango / Lotus Kashtota (B.Laban)', price: 70, unitAr: 'ج.م', unitEn: 'EGP' }
      ]
    },

    // ==================== 4. TOURISM, MOSQUES, CHURCHES, PARKS & OUTINGS ====================
    {
      id: 'eg-tour-pyramids-gem',
      pillar: 'tourism_religion_parks', sub: 'landmarks', city: 'giza',
      nameAr: 'أهرامات الجيزة وأبو الهول والمتحف المصري الكبير (GEM)', nameEn: 'Giza Pyramids, Sphinx & Grand Egyptian Museum (GEM)',
      areaAr: 'هضبة الهرم وميدان الرماية — الجيزة', areaEn: 'Giza Plateau & Remaya Square — Giza',
      descAr: 'أعظم معلم أثري في العالم وإحدى عجائب الدنيا السبع، وبجواره المتحف المصري الكبير أضخم متحف أثري لحضارة واحدة في العالم.',
      descEn: 'The world’s most iconic ancient wonder alongside the Grand Egyptian Museum (GEM), the largest archaeological museum dedicated to a single civilization.',
      specialtiesAr: ['الهرم الأكبر خوفو', 'أبو الهول', 'المتحف المصري الكبير GEM', 'عروض الصوت والضوء'],
      specialtiesEn: ['Great Pyramid of Khufu', 'Great Sphinx', 'Grand Egyptian Museum', 'Sound & Light Show'],
      hoursAr: 'يومياً 8:00 ص – 5:00 م (المتحف حتى 6:00 م)', hoursEn: 'Daily 8:00 AM – 5:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'منطقة أهرامات الجيزة وأبو الهول', en: 'Giza Pyramids & Sphinx', mapQuery: 'Giza Pyramids Egypt' },
        { ar: 'المتحف المصري الكبير (GEM)', en: 'Grand Egyptian Museum GEM', mapQuery: 'Grand Egyptian Museum Giza' }
      ],
      mapQuery: 'Pyramids of Giza Egypt'
    },
    {
      id: 'eg-tour-citadel-alex-luxor',
      pillar: 'tourism_religion_parks', sub: 'landmarks', city: 'upper',
      nameAr: 'قلعة صلاح الدين، مكتبة الإسكندرية وقايتباي، ومعابد الأقصر وأسوان', nameEn: 'Saladin Citadel, Bibliotheca Alexandrina, Qaitbay & Luxor/Aswan Temples',
      areaAr: 'القاهرة، الإسكندرية، الأقصر، وأسوان', areaEn: 'Cairo, Alexandria, Luxor & Aswan',
      descAr: 'أبرز المعالم التاريخية والسياحية في مصر: قلعة صلاح الدين بالقاهرة، مكتبة الإسكندرية وقلعة قايتباي على المتوسط، ومعبد الكرنك ووادي الملوك وأبو سمبل في الصعيد.',
      descEn: 'Egypt’s premier cultural treasures: Cairo’s Saladin Citadel, Alexandria’s Library & Qaitbay Citadel, and the monumental Karnak & Abu Simbel temples.',
      specialtiesAr: ['قلعة صلاح الدين الأيوبي', 'مكتبة الإسكندرية وقلعة قايتباي', 'معبد الكرنك ووادي الملوك', 'معبد أبو سمبل وفيلة'],
      specialtiesEn: ['Saladin Citadel', 'Bibliotheca Alexandrina', 'Karnak & Valley of the Kings', 'Abu Simbel & Philae'],
      hoursAr: 'يومياً 8:00 ص – 5:00 م', hoursEn: 'Daily 8:00 AM – 5:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'قلعة صلاح الدين — القاهرة', en: 'Saladin Citadel — Cairo', mapQuery: 'Citadel of Saladin Cairo' },
        { ar: 'مكتبة الإسكندرية وقلعة قايتباي', en: 'Bibliotheca Alexandrina & Qaitbay', mapQuery: 'Bibliotheca Alexandrina Egypt' },
        { ar: 'معبد الكرنك — الأقصر', en: 'Karnak Temple — Luxor', mapQuery: 'Karnak Temple Luxor Egypt' },
        { ar: 'معبد أبو سمبل — أسوان', en: 'Abu Simbel — Aswan', mapQuery: 'Abu Simbel Temples Aswan Egypt' }
      ],
      mapQuery: 'Citadel of Saladin Cairo'
    },
    {
      id: 'eg-mosque-azhar-hussein',
      pillar: 'tourism_religion_parks', sub: 'mosques', city: 'cairo',
      nameAr: 'الجامع الأزهر الشريف، مسجد الحسين، وعمرو بن العاص، ومحمد علي', nameEn: 'Al-Azhar Mosque, Al-Hussein, Amr Ibn Al-As & Mohamed Ali Mosques',
      areaAr: 'القاهرة التاريخية ومصر القديمة والقلعة', areaEn: 'Historic Cairo, Old Cairo & Citadel',
      descAr: 'أعظم المساجد التاريخية في مصر والعالم الإسلامي: الجامع الأزهر (منارة العلم منذ أكثر من 1000 عام)، مسجد الحسين، مسجد عمرو بن العاص (أول مسجد بأفريقيا)، مسجد السلطان حسن، ومسجد محمد علي بالقلعة، والمرسي أبو العباس بالإسكندرية.',
      descEn: 'Egypt’s most revered historic mosques: Al-Azhar (1,000+ years of scholarship), Al-Hussein, Amr Ibn Al-As (Africa’s first mosque), Sultan Hassan, Mohamed Ali, and Abu al-Abbas al-Mursi in Alexandria.',
      specialtiesAr: ['الجامع الأزهر الشريف', 'مسجد الحسين', 'مسجد عمرو بن العاص', 'مسجد السلطان حسن ومحمد علي', 'المرسي أبو العباس بالإسكندرية'],
      specialtiesEn: ['Al-Azhar Mosque', 'Al-Hussein Mosque', 'Amr Ibn Al-As', 'Sultan Hassan & Mohamed Ali', 'Abu al-Abbas (Alex)'],
      hoursAr: 'مفتوح يومياً للصلوات والزيارة', hoursEn: 'Open daily for prayers & visits',
      branchesType: 'multi',
      branches: [
        { ar: 'الجامع الأزهر الشريف — الدراسة', en: 'Al-Azhar Mosque — Cairo', mapQuery: 'Al-Azhar Mosque Cairo' },
        { ar: 'مسجد الإمام الحسين — القاهرة', en: 'Al-Hussein Mosque — Cairo', mapQuery: 'Al-Hussein Mosque Cairo' },
        { ar: 'مسجد عمرو بن العاص — مصر القديمة', en: 'Amr Ibn Al-As Mosque — Old Cairo', mapQuery: 'Amr Ibn Al-As Mosque Cairo' },
        { ar: 'مسجد السلطان حسن والرفاعي ومحمد علي', en: 'Sultan Hassan & Mohamed Ali Mosques', mapQuery: 'Mosque of Muhammad Ali Cairo' },
        { ar: 'مسجد المرسي أبو العباس — الإسكندرية', en: 'Abu al-Abbas al-Mursi — Alexandria', mapQuery: 'Abu al-Abbas al-Mursi Mosque Alexandria' }
      ],
      mapQuery: 'Al-Azhar Mosque Cairo'
    },
    {
      id: 'eg-church-hanging-cathedral',
      pillar: 'tourism_religion_parks', sub: 'churches', city: 'cairo',
      nameAr: 'الكنيسة المعلقة، الكاتدرائية المرقسية، وكاتدرائية ميلاد المسيح', nameEn: 'The Hanging Church, St. Mark’s Cathedral & Nativity Cathedral',
      areaAr: 'مصر القديمة (مجمع الأديان)، العباسية، الإسكندرية، والعاصمة الإدارية', areaEn: 'Old Cairo, Abbassia, Alexandria & New Capital',
      descAr: 'أشهر الكنائس والمعالم المسيحية التاريخية في مصر: الكنيسة المعلقة وكنيسة أبي سرجة (مسار العائلة المقدسة بمصر القديمة)، الكاتدرائية المرقسية بالعباسية والإسكندرية، ودير سمعان الخراز، وكاتدرائية ميلاد المسيح (الأكبر بالشرق الأوسط).',
      descEn: 'Egypt’s historic churches: The Hanging Church & Abu Serga (Holy Family route in Old Cairo), St. Mark’s Cathedrals (Cairo & Alexandria), St. Simon Cave Church, and the Nativity Cathedral.',
      specialtiesAr: ['الكنيسة المعلقة بمصر القديمة', 'كنيسة أبي سرجة (مجمع الأديان)', 'الكاتدرائية المرقسية بالعباسية والإسكندرية', 'كاتدرائية ميلاد المسيح'],
      specialtiesEn: ['Hanging Church', 'Abu Serga Church', 'St. Mark’s Cathedrals', 'Nativity Cathedral'],
      hoursAr: 'يومياً 9:00 ص – 5:00 م', hoursEn: 'Daily 9:00 AM – 5:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'الكنيسة المعلقة ومجمع الأديان — مصر القديمة', en: 'Hanging Church — Old Cairo', mapQuery: 'The Hanging Church Old Cairo' },
        { ar: 'الكاتدرائية المرقسية بالعباسية — القاهرة', en: 'St. Mark’s Cathedral Abbassia', mapQuery: 'Saint Mark Coptic Orthodox Cathedral Abbassia' },
        { ar: 'الكاتدرائية المرقسية — محطة الرمل، الإسكندرية', en: 'St. Mark’s Cathedral Alexandria', mapQuery: 'Saint Mark Coptic Orthodox Cathedral Alexandria' },
        { ar: 'كاتدرائية ميلاد المسيح — العاصمة الإدارية', en: 'Cathedral of the Nativity New Capital', mapQuery: 'Cathedral of the Nativity of Christ Egypt' }
      ],
      mapQuery: 'The Hanging Church Old Cairo'
    },
    {
      id: 'eg-park-azhar-outings',
      pillar: 'tourism_religion_parks', sub: 'parks_outings', city: 'cairo',
      nameAr: 'حديقة الأزهر، ممشى أهل مصر، حديقة الأسرة، وحدائق المنتزه', nameEn: 'Al-Azhar Park, Mamsha Ahl Misr, Family Park & Montaza Gardens',
      areaAr: 'القاهرة، الرحاب، الشيخ زايد، والإسكندرية', areaEn: 'Cairo, Rehab, Sheikh Zayed & Alexandria',
      descAr: 'أفضل أماكن الفسح العائلية والرحلات والحدائق في مصر: حديقة الأزهر بإطلالتها الساحرة على القلعة، ممشى أهل مصر على النيل، حديقة الأسرة بالرحاب، زيد بارك ودريم بارك، وحدائق المنتزه الملكية بالإسكندرية.',
      descEn: 'Top family parks & outings: Al-Azhar Park overlooking Historic Cairo, Mamsha Ahl Misr Nile promenade, Family Park Rehab, Zed Park, Dream Park, and Montaza Royal Gardens in Alexandria.',
      specialtiesAr: ['حديقة الأزهر', 'ممشى أهل مصر على النيل', 'حديقة الأسرة (الرحاب)', 'زيد بارك ودريم بارك', 'حدائق المنتزه بالإسكندرية والقناطر الخيرية'],
      specialtiesEn: ['Al-Azhar Park', 'Mamsha Ahl Misr', 'Family Park Rehab', 'Zed Park & Dream Park', 'Montaza Gardens'],
      hoursAr: 'يومياً 9:00 ص – 11:00 م', hoursEn: 'Daily 9:00 AM – 11:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'حديقة الأزهر — صلاح سالم، القاهرة', en: 'Al-Azhar Park — Cairo', mapQuery: 'Al-Azhar Park Cairo' },
        { ar: 'ممشى أهل مصر — كورنيش النيل، القاهرة', en: 'Mamsha Ahl Misr — Nile Corniche', mapQuery: 'Mamsha Ahl Misr Cairo' },
        { ar: 'حديقة الأسرة (Family Park) — الرحاب', en: 'Family Park — New Cairo', mapQuery: 'Family Park New Cairo' },
        { ar: 'حدائق المنتزه الملكية — الإسكندرية', en: 'Montaza Palace Gardens — Alexandria', mapQuery: 'Montaza Palace Gardens Alexandria' },
        { ar: 'زيد بارك ودريم بارك — الشيخ زايد و6 أكتوبر', en: 'Zed Park & Dream Park', mapQuery: 'ZED Park Sheikh Zayed' }
      ],
      mapQuery: 'Al-Azhar Park Cairo'
    },

    // ==================== 5. GOVERNMENT OFFICES & OFFICIAL SERVICES ====================
    {
      id: 'eg-gov-passports',
      pillar: 'government', sub: 'passports', city: 'cairo',
      nameAr: 'الإدارة العامة للجوازات والهجرة والجنسية (العباسية والفروع)', nameEn: 'Passports, Immigration & Nationality Administration',
      areaAr: 'العباسية (المقر الرئيسي) + فروع الجوازات بالمحافظات', areaEn: 'Abbassia HQ & Regional Passport Offices',
      descAr: 'الجهة الرسمية لاستخراج وتجديد جوازات السفر المصرية (عادي ومستعجل وفوري)، تحركات السفر، وتصاريح الإقامة للأجانب.',
      descEn: 'Official authority for issuing/renewing Egyptian passports (standard & express), travel movement certificates, and residency permits.',
      specialtiesAr: ['استخراج وتجديد جواز السفر', 'شهادة التحركات', 'إقامة الأجانب', 'فروع مولات ومراكز نموذجية'],
      specialtiesEn: ['Passport Issuance/Renewal', 'Movement Certificates', 'Foreign Residency', 'Express Mall Branches'],
      hoursAr: 'السبت – الخميس: 8:00 ص – 2:30 م (بعض المراكز النموذجية حتى 8:00 م)', hoursEn: 'Sat – Thu: 8:00 AM – 2:30 PM (Express until 8:00 PM)',
      branchesType: 'multi',
      branches: [
        { ar: 'المقر الرئيسي للجوازات — العباسية، القاهرة', en: 'Passports HQ — Abbassia, Cairo', mapQuery: 'الإدارة العامة للجوازات والهجرة العباسية القاهرة' },
        { ar: 'جوازات مدينة نصر ومصر الجديدة والمعادي', en: 'Nasr City, Heliopolis & Maadi Passports', mapQuery: 'مكتب جوازات مدينة نصر القاهرة' },
        { ar: 'جوازات 6 أكتوبر والجيزة (سيتي ستارز / مول العرب)', en: '6th of October & Giza Passports', mapQuery: 'مكتب جوازات 6 أكتوبر' },
        { ar: 'جوازات الإسكندرية (محطة الرمل والمنتزه)', en: 'Alexandria Passports Office', mapQuery: 'إدارة الجوازات والهجرة الإسكندرية' }
      ],
      mapQuery: 'الإدارة العامة للجوازات والهجرة والجنسية العباسية القاهرة',
      docsGuide: {
        ar: [
          'بطاقة الرقم القومي سارية (أو شهادة ميلاد مميكنة لمن هم دون 16 عاماً).',
          '3 صور شخصية حديثة بخلفية بيضاء مقاس 4×6.',
          'الموقف من التجنيد للذكور (شهادة أداء الخدمة أو الإعفاء أو التأجيل).',
          'أصل المؤهل الدراسي (في حالة عدم إثبات المهنة أو المؤهل بالبطاقة).',
          'جواز السفر القديم في حالة التجديد، وقسيمة الزواج للسيدات عند تغيير الاسم.'
        ],
        en: [
          'Valid National ID card (or computerized birth certificate for under 16).',
          '3 recent 4×6 white-background personal photos.',
          'Military service status certificate (for males).',
          'Original graduation certificate if not listed on National ID.',
          'Previous passport for renewals.'
        ]
      }
    },
    {
      id: 'eg-gov-labor',
      pillar: 'government', sub: 'labor', city: 'cairo',
      nameAr: 'مكاتب العمل ومديريات القوى العاملة (كعب العمل وتصاريح العمل)', nameEn: 'Ministry of Labor & Regional Labor Offices',
      areaAr: 'مدينة نصر (ديوان الوزارة) ومكاتب العمل بكل حي ومركز', areaEn: 'Nasr City (Ministry HQ) & District Labor Offices',
      descAr: 'مكاتب العمل المختصة باستخراج شهادة القيد (كعب العمل)، عقود العمل بالخارج، الشكاوى العمالية، وتراخيص عمل الأجانب.',
      descEn: 'Official labor offices for employment registration certificates (Kaab El Amal), overseas contracts, labor disputes, and work permits.',
      specialtiesAr: ['استخراج كعب العمل (شهادة القيد)', 'توثيق عقود العمل بالخارج', 'الشكاوى العمالية', 'مكتب تصاريح العمل للسفر'],
      specialtiesEn: ['Employment Registration (Kaab El Amal)', 'Overseas Work Contracts', 'Labor Complaints', 'Work Permits'],
      hoursAr: 'الأحد – الخميس: 8:30 ص – 2:30 م', hoursEn: 'Sun – Thu: 8:30 AM – 2:30 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'وزارة العمل المصرية — شارع يوسف عباس، مدينة نصر', en: 'Ministry of Labor — Nasr City, Cairo', mapQuery: 'وزارة القوى العاملة والهجرة مدينة نصر القاهرة' },
        { ar: 'مديرية القوى العاملة بالقاهرة — مجمع التحرير/العتبة', en: 'Cairo Manpower Directorate', mapQuery: 'مديرية القوى العاملة بالقاهرة' },
        { ar: 'إدارة تصاريح العمل — الدراسة، القاهرة', en: 'Work Permits Dept — El Darrasa, Cairo', mapQuery: 'الإدارة العامة لتصاريح العمل الدراسة القاهرة' },
        { ar: 'مديرية القوى العاملة بالإسكندرية والجيزة', en: 'Alexandria & Giza Labor Directorates', mapQuery: 'مديرية القوى العاملة بالإسكندرية' }
      ],
      mapQuery: 'وزارة العمل مدينة نصر القاهرة',
      docsGuide: {
        ar: [
          'لاستخراج كعب العمل: صورة البطاقة الشخصية (والأصل للاطلاع) + صورة المؤهل الدراسي.',
          'الرقم التأميني (برنت تأميني من أقرب مكتب تأمينات أو عبر موقع التأمينات).',
          'شهادة الموقف من التجنيد للذكور + شهادة قياس مستوى المهارة (للحرفيين).',
          'يُستخرج كعب العمل مجاناً من مكتب العمل التابع لمحل الإقامة بالبطاقة.'
        ],
        en: [
          'National ID (original + copy) & educational qualification copy.',
          'Social Insurance number printout.',
          'Military status certificate (males) & skill certificate (for trades).',
          'Issued free of charge at the labor office matching your National ID address.'
        ]
      }
    },
    {
      id: 'eg-gov-civil-notary',
      pillar: 'government', sub: 'gov_services', city: 'cairo',
      nameAr: 'الأحوال المدنية، الشهر العقاري، المرور، والسجل التجاري', nameEn: 'Civil Status, Real Estate Notary, Traffic & Commercial Registry',
      areaAr: 'العباسية + المراكز التكنولوجية والمولات التجارية بالمحافظات', areaEn: 'Abbassia HQ + Tech Service Centers & Mall Branches',
      descAr: 'أهم المصالح والخدمات الحكومية اليومية في مصر: استخراج البطاقة والشهادات المميكنة (الأحوال المدنية)، التوكيلات ونقل الملكية (الشهر العقاري)، تراخيص السيارات (المرور)، والسجل التجاري والضرائب.',
      descEn: 'Core daily government services: National ID & civil certificates, powers of attorney & property notarization, vehicle licensing, and commercial registry.',
      specialtiesAr: ['الأحوال المدنية (بطاقة رقم قومي وشهادات)', 'الشهر العقاري والتوثيق', 'وحدات المرور والتراخيص', 'السجل التجاري والغرفة التجارية'],
      specialtiesEn: ['Civil Status & National ID', 'Notary & Real Estate', 'Traffic & Licensing', 'Commercial Registry'],
      hoursAr: '8:30 ص – 2:30 م (فروع المولات والماكينات الذكية حتى 9:00 م)', hoursEn: '8:30 AM – 2:30 PM (Mall Centers until 9:00 PM)',
      branchesType: 'multi',
      branches: [
        { ar: 'مصلحة الأحوال المدنية — العباسية + سيتي ستارز ومول العرب', en: 'Civil Status — Abbassia & Malls', mapQuery: 'مصلحة الأحوال المدنية العباسية القاهرة' },
        { ar: 'مصلحة الشهر العقاري والتوثيق — رمسيس والفروع المميكنة', en: 'Notary Office — Ramses & Branches', mapQuery: 'مصلحة الشهر العقاري والتوثيق القاهرة' },
        { ar: 'الإدارة العامة للمرور ووحدات التراخيص', en: 'Traffic Department Egypt', mapQuery: 'الإدارة العامة للمرور القاهرة' },
        { ar: 'السجل التجاري والهيئة العامة للاستثمار (GAFI)', en: 'Commercial Registry & GAFI Cairo', mapQuery: 'الهيئة العامة للاستثمار مدينة نصر القاهرة' }
      ],
      mapQuery: 'مصلحة الأحوال المدنية العباسية القاهرة',
      docsGuide: {
        ar: [
          'أحضر دائماً أصل بطاقة الرقم القومي سارية ونسختين ضوئيتين منها.',
          'يمكن حجز موعد مسبق للشهر العقاري والمرور والتموين عبر بوابة «مصر الرقمية» (digital.gov.eg).',
          'تتوفر فروع مسائية سريعة للأحوال المدنية والشهر العقاري داخل المولات الكبرى (سيتي ستارز، مول مصر، مول العرب، سيتي سنتر).'
        ],
        en: [
          'Always bring your valid original National ID plus two photocopies.',
          'Pre-book Notary, Traffic, and Supply appointments via Digital Egypt (digital.gov.eg).',
          'Evening express kiosks for Civil Status & Notary operate inside major malls.'
        ]
      }
    },
    // ==================== V2.0 COMPREHENSIVE EGYPT EXPANSION ====================
    {
      "id": "eg-mosque-sultan-hassan-rifai",
      "pillar": "tourism_religion_parks",
      "sub": "mosques",
      "city": "cairo",
      "nameAr": "مسجد السلطان حسن ومسجد الرفاعي",
      "nameEn": "Sultan Hassan & Al-Rifa'i Mosques",
      "areaAr": "ميدان القلعة — السيدة عائشة، القاهرة التاريخية",
      "areaEn": "Citadel Square — Historic Cairo",
      "descAr": "أعظم تحفتين معماريتين إسلاميتين في القاهرة التاريخية؛ يتميز مسجد السلطان حسن (1356م) بضخامته ومدارسه الأربع، وبجواره مسجد الرفاعي الذي يضم أضرحة الأسرة الملكية.",
      "descEn": "Two of Historic Cairo's grandest architectural masterpieces side by side near the Citadel, showcasing Mamluk and royal heritage.",
      "specialtiesAr": [
        "عمارة مملوكية",
        "ميدان القلعة",
        "مساجد تاريخية",
        "زيارة سياحية ودينية"
      ],
      "specialtiesEn": [
        "Mamluk Architecture",
        "Citadel Square",
        "Historic Mosques",
        "Heritage Visit"
      ],
      "hoursAr": "يومياً 8:00 ص – 5:00 م (والصلوات الخمس)",
      "hoursEn": "Daily 8:00 AM – 5:00 PM (and daily prayers)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مسجد ومدرسة السلطان حسن — ميدان القلعة",
          "en": "Mosque-Madrasa of Sultan Hassan",
          "mapQuery": "مسجد السلطان حسن القاهرة"
        },
        {
          "ar": "مسجد الرفاعي — ميدان القلعة",
          "en": "Al-Rifa'i Mosque Cairo",
          "mapQuery": "مسجد الرفاعي القاهرة"
        }
      ],
      "mapQuery": "مسجد السلطان حسن القاهرة"
    },
    {
      "id": "eg-mosque-mohamed-ali-amr-tulun",
      "pillar": "tourism_religion_parks",
      "sub": "mosques",
      "city": "cairo",
      "nameAr": "مسجد محمد علي، مسجد عمرو بن العاص، ومسجد أحمد بن طولون",
      "nameEn": "Muhammad Ali, Amr ibn al-As & Ibn Tulun Mosques",
      "areaAr": "القلعة • مصر القديمة • السيدة زينب، القاهرة",
      "areaEn": "Citadel • Old Cairo • Sayeda Zeinab, Cairo",
      "descAr": "أشهر المساجد التاريخية الخالدة في مصر: مسجد المرمر (محمد علي) بالقلعة، مسجد عمرو بن العاص (أول مسجد في مصر وأفريقيا)، ومسجد أحمد بن طولون بمئذنته الملوية الفريدة.",
      "descEn": "Egypt's most iconic historic mosques: the Alabaster Mosque at the Citadel, Amr ibn al-As (first mosque in Africa), and Ibn Tulun with its spiral minaret.",
      "specialtiesAr": [
        "أول مسجد في أفريقيا",
        "مسجد المرمر بالقلعة",
        "مئذنة ابن طولون الملوية",
        "سياحة دينية"
      ],
      "specialtiesEn": [
        "First Mosque in Africa",
        "Alabaster Mosque",
        "Spiral Minaret",
        "Islamic Heritage"
      ],
      "hoursAr": "مفتوح للصلوات والزيارة اليومية",
      "hoursEn": "Open daily for prayers & visits",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مسجد محمد علي — قلعة صلاح الدين",
          "en": "Mosque of Muhammad Ali — Citadel",
          "mapQuery": "مسجد محمد علي قلعة صلاح الدين القاهرة"
        },
        {
          "ar": "مسجد عمرو بن العاص — مصر القديمة",
          "en": "Mosque of Amr ibn al-As — Old Cairo",
          "mapQuery": "مسجد عمرو بن العاص مصر القديمة القاهرة"
        },
        {
          "ar": "مسجد أحمد بن طولون — السيدة زينب",
          "en": "Mosque of Ibn Tulun — Cairo",
          "mapQuery": "مسجد أحمد بن طولون القاهرة"
        }
      ],
      "mapQuery": "مسجد عمرو بن العاص مصر القديمة القاهرة"
    },
    {
      "id": "eg-mosque-sayeda-zeinab-nafisa",
      "pillar": "tourism_religion_parks",
      "sub": "mosques",
      "city": "cairo",
      "nameAr": "مسجد السيدة زينب ومسجد السيدة نفيسة ومسجد النور",
      "nameEn": "Al-Sayeda Zeinab, Al-Sayeda Nafisa & Al-Nour Mosques",
      "areaAr": "السيدة زينب • الخليفة • ميدان العباسية، القاهرة",
      "areaEn": "Sayeda Zeinab • El Khalifa • Abbassia, Cairo",
      "descAr": "من أعرق وأشهر مساجد آل البيت والمساجد الجامعة الكبرى في القاهرة، تشهد إقبالاً كبيراً للصلوات والزيارات وتجاورها أشهر الأسواق الشعبية والتراثية.",
      "descEn": "Revered historic Cairo mosques of Ahl al-Bayt alongside the grand Al-Nour Mosque in Abbassia Square.",
      "specialtiesAr": [
        "مساجد آل البيت",
        "الصلوات الجامعة",
        "تراث إسلامي",
        "القاهرة التاريخية"
      ],
      "specialtiesEn": [
        "Historic Mosques",
        "Congregational Prayers",
        "Islamic Heritage",
        "Central Cairo"
      ],
      "hoursAr": "يومياً من الفجر حتى بعد العشاء",
      "hoursEn": "Daily from Fajr until after Isha",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مسجد السيدة زينب — ميدان السيدة زينب",
          "en": "Al-Sayeda Zeinab Mosque",
          "mapQuery": "مسجد السيدة زينب القاهرة"
        },
        {
          "ar": "مسجد السيدة نفيسة — حي الخليفة",
          "en": "Al-Sayeda Nafisa Mosque",
          "mapQuery": "مسجد السيدة نفيسة القاهرة"
        },
        {
          "ar": "مسجد النور — ميدان العباسية",
          "en": "Al-Nour Mosque Abbassia",
          "mapQuery": "مسجد النور العباسية القاهرة"
        }
      ],
      "mapQuery": "مسجد السيدة زينب القاهرة"
    },
    {
      "id": "eg-mosque-new-capital-police",
      "pillar": "tourism_religion_parks",
      "sub": "mosques",
      "city": "new_cities",
      "nameAr": "مركز مصر الثقافي الإسلامي (المسجد الكبير) ومسجد الفتاح العليم",
      "nameEn": "Egypt Islamic Cultural Center (Grand Mosque) & Al-Fattah Al-Aleem",
      "areaAr": "العاصمة الإدارية الجديدة • التجمع الخامس • الشيخ زايد",
      "areaEn": "New Administrative Capital • 5th Settlement • Sheikh Zayed",
      "descAr": "أكبر المساجد الحديثة في مصر والشرق الأوسط: المسجد الكبير (مركز مصر الثقافي الإسلامي) ومسجد الفتاح العليم بالعاصمة الإدارية، بالإضافة إلى مساجد الشرطة الكبرى بالتجمع والشيخ زايد.",
      "descEn": "Egypt's largest modern architectural mosques in the New Administrative Capital alongside the major Police Mosques in New Cairo & Sheikh Zayed.",
      "specialtiesAr": [
        "العاصمة الإدارية الجديدة",
        "أضخم مساجد الشرق الأوسط",
        "قاعات مناسبات وعقد قران",
        "مواقف واسعة"
      ],
      "specialtiesEn": [
        "New Administrative Capital",
        "Mega Mosques",
        "Event Halls",
        "Spacious Parking"
      ],
      "hoursAr": "مفتوح يومياً للصلوات الخمس والزيارات",
      "hoursEn": "Open daily for prayers & visits",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مركز مصر الثقافي الإسلامي (المسجد الكبير) — العاصمة الإدارية",
          "en": "Egypt Islamic Cultural Center — New Capital",
          "mapQuery": "مركز مصر الثقافي الإسلامي العاصمة الإدارية"
        },
        {
          "ar": "مسجد الفتاح العليم — العاصمة الإدارية",
          "en": "Al-Fattah Al-Aleem Mosque — New Capital",
          "mapQuery": "مسجد الفتاح العليم العاصمة الإدارية"
        },
        {
          "ar": "مسجد الشرطة — التجمع الخامس",
          "en": "El Shorta Mosque — New Cairo",
          "mapQuery": "مسجد الشرطة التجمع الخامس"
        },
        {
          "ar": "مسجد الشرطة — الشيخ زايد",
          "en": "El Shorta Mosque — Sheikh Zayed",
          "mapQuery": "مسجد الشرطة الشيخ زايد"
        }
      ],
      "mapQuery": "مسجد الفتاح العليم العاصمة الإدارية الجديدة"
    },
    {
      "id": "eg-mosque-alex-morsi-qaed",
      "pillar": "tourism_religion_parks",
      "sub": "mosques",
      "city": "alex",
      "nameAr": "مسجد المرسي أبو العباس ومسجد القائد إبراهيم (الإسكندرية)",
      "nameEn": "Abu al-Abbas al-Mursi & Qaed Ibrahim Mosques (Alexandria)",
      "areaAr": "بحري والأنفوشي • محطة الرمل، الإسكندرية",
      "areaEn": "Bahary & Anfoushi • Raml Station, Alexandria",
      "descAr": "أشهر معلمين إسلاميين في عروس البحر المتوسط: مسجد المرسي أبو العباس بقبابه الأربع الأندلسية في بحري، ومسجد القائد إبراهيم الشهير بصلوات التراويح في محطة الرمل.",
      "descEn": "Alexandria's two most famous landmark mosques: the Andalusian-domed Al-Mursi Mosque in Bahary and Qaed Ibrahim Mosque at Raml Station.",
      "specialtiesAr": [
        "بحري والأنفوشي",
        "محطة الرمل",
        "قباب أندلسية",
        "معالم الإسكندرية"
      ],
      "specialtiesEn": [
        "Bahary",
        "Raml Station",
        "Andalusian Domes",
        "Alexandria Landmarks"
      ],
      "hoursAr": "مفتوح يومياً للصلوات والزيارة",
      "hoursEn": "Open daily for prayers & visits",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مسجد المرسي أبو العباس — ميدان المساجد، بحري",
          "en": "Abu al-Abbas al-Mursi Mosque — Bahary",
          "mapQuery": "مسجد المرسي أبو العباس الإسكندرية"
        },
        {
          "ar": "مسجد القائد إبراهيم — محطة الرمل",
          "en": "Qaed Ibrahim Mosque — Raml Station",
          "mapQuery": "مسجد القائد إبراهيم الإسكندرية"
        },
        {
          "ar": "مسجد سيدي بشر — كورنيش الإسكندرية",
          "en": "Sidi Bishr Mosque — Alexandria",
          "mapQuery": "مسجد سيدي بشر الإسكندرية"
        }
      ],
      "mapQuery": "مسجد المرسي أبو العباس الإسكندرية"
    },
    {
      "id": "eg-mosque-delta-upper",
      "pillar": "tourism_religion_parks",
      "sub": "mosques",
      "city": "delta",
      "nameAr": "المسجد الأحمدي (السيد البدوي) بطنطا ومساجد دسوق والأقصر",
      "nameEn": "Al-Ahmadi (Al-Badawi) Tanta, Desouk & Abu El-Haggag Luxor Mosques",
      "areaAr": "طنطا • دسوق • الأقصر • أسوان",
      "areaEn": "Tanta • Desouk • Luxor • Aswan",
      "descAr": "أشهر المساجد التاريخية الكبرى في المحافظات: المسجد الأحمدي بطنطا، مسجد سيدي إبراهيم الدسوقي بكفر الشيخ، مسجد أبو الحجاج الأقصري المقام فوق معبد الأقصر، ومسجد الطابية بأسوان.",
      "descEn": "Major historic governorate mosques: Al-Ahmadi in Tanta, Ibrahim El-Desouki in Kafr El-Sheikh, Abu El-Haggag atop Luxor Temple, and El-Tabia in Aswan.",
      "specialtiesAr": [
        "المسجد الأحمدي طنطا",
        "مسجد إبراهيم الدسوقي",
        "أبو الحجاج الأقصري",
        "مسجد الطابية أسوان"
      ],
      "specialtiesEn": [
        "Tanta Ahmadi Mosque",
        "Desouk Mosque",
        "Luxor Abu El-Haggag",
        "Aswan Tabia Mosque"
      ],
      "hoursAr": "مفتوح يومياً للصلوات والزيارة",
      "hoursEn": "Open daily for prayers & visits",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "المسجد الأحمدي (السيد البدوي) — طنطا",
          "en": "Al-Sayed Al-Badawi Mosque — Tanta",
          "mapQuery": "مسجد السيد البدوي طنطا"
        },
        {
          "ar": "مسجد سيدي إبراهيم الدسوقي — دسوق",
          "en": "Ibrahim El-Desouki Mosque — Desouk",
          "mapQuery": "مسجد سيدي إبراهيم الدسوقي"
        },
        {
          "ar": "مسجد أبو الحجاج الأقصري — الأقصر",
          "en": "Abu El-Haggag Mosque — Luxor",
          "mapQuery": "مسجد أبو الحجاج الأقصري"
        },
        {
          "ar": "مسجد الطابية — أسوان",
          "en": "El-Tabia Mosque — Aswan",
          "mapQuery": "مسجد الطابية أسوان"
        }
      ],
      "mapQuery": "مسجد السيد البدوي طنطا"
    },
    {
      "id": "eg-church-nativity-new-capital",
      "pillar": "tourism_religion_parks",
      "sub": "churches",
      "city": "new_cities",
      "nameAr": "كاتدرائية ميلاد المسيح (العاصمة الإدارية الجديدة)",
      "nameEn": "Cathedral of the Nativity of Christ (New Administrative Capital)",
      "areaAr": "العاصمة الإدارية الجديدة — شرق القاهرة",
      "areaEn": "New Administrative Capital — East Cairo",
      "descAr": "أكبر كاتدرائية في الشرق الأوسط بتصميم قبطي معماري فريد وقباب ضخمة وساحة احتفالات كبرى، وتُعد من أبرز المعالم الحديثة في العاصمة الإدارية الجديدة.",
      "descEn": "The largest cathedral in the Middle East, featuring monumental Coptic architecture and a grand courtyard in the New Administrative Capital.",
      "specialtiesAr": [
        "أكبر كاتدرائية بالشرق الأوسط",
        "العاصمة الإدارية",
        "عمارة قبطية حديثة",
        "مزار ديني وسياحي"
      ],
      "specialtiesEn": [
        "Largest Cathedral in Middle East",
        "New Capital",
        "Modern Coptic Architecture",
        "Landmark"
      ],
      "hoursAr": "يومياً حسب مواعيد القداسات والزيارات الرسمية",
      "hoursEn": "Daily per liturgy & visitor schedules",
      "branchesType": "single",
      "branches": [
        {
          "ar": "كاتدرائية ميلاد المسيح — العاصمة الإدارية",
          "en": "Cathedral of the Nativity — New Capital",
          "mapQuery": "كاتدرائية ميلاد المسيح العاصمة الإدارية الجديدة"
        }
      ],
      "mapQuery": "كاتدرائية ميلاد المسيح العاصمة الإدارية الجديدة"
    },
    {
      "id": "eg-church-old-cairo-holy-family",
      "pillar": "tourism_religion_parks",
      "sub": "churches",
      "city": "cairo",
      "nameAr": "كنيسة أبي سرجة، كنيسة مار جرجس، ودير سمعان الخراز",
      "nameEn": "Abu Serga, St. George & St. Simon the Tanner Monastery",
      "areaAr": "مجمع الأديان بمصر القديمة • المقطم • الزيتون • المعادي، القاهرة",
      "areaEn": "Old Cairo Religious Complex • Mokattam • Zeitoun • Maadi, Cairo",
      "descAr": "أهم كنائس مسار العائلة المقدسة والمعالم القبطية بالقاهرة: كنيسة أبي سرجة (مغارة العائلة المقدسة)، كنيسة مار جرجس الدائرية، كنيسة العذراء بالزيتون والمعادي، وكنيسة الكهف بدير سمعان الخراز بالمقطم.",
      "descEn": "Key Holy Family Trail churches in Cairo: Abu Serga Cavern Church, St. George Rotunda, Virgin Mary Zeitoun & Maadi, and the Cave Church in Mokattam.",
      "specialtiesAr": [
        "مسار العائلة المقدسة",
        "مجمع الأديان",
        "كنيسة الكهف بالمقطم",
        "تراث قبطي عريق"
      ],
      "specialtiesEn": [
        "Holy Family Trail",
        "Religious Complex",
        "Cave Church Mokattam",
        "Coptic Heritage"
      ],
      "hoursAr": "يومياً 8:00 ص – 6:00 م",
      "hoursEn": "Daily 8:00 AM – 6:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "كنيسة أبي سرجة — مجمع الأديان، مصر القديمة",
          "en": "Saints Sergius & Bacchus (Abu Serga)",
          "mapQuery": "كنيسة أبي سرجة مصر القديمة القاهرة"
        },
        {
          "ar": "كنيسة ودير مار جرجس — مصر القديمة",
          "en": "Church of St. George — Old Cairo",
          "mapQuery": "كنيسة مار جرجس مصر القديمة القاهرة"
        },
        {
          "ar": "دير القديس سمعان الخراز (كنيسة الكهف) — المقطم",
          "en": "Monastery of St. Simon — Mokattam",
          "mapQuery": "دير سمعان الخراز المقطم القاهرة"
        },
        {
          "ar": "كنيسة السيدة العذراء — الزيتون",
          "en": "Church of the Virgin Mary — Zeitoun",
          "mapQuery": "كنيسة العذراء الزيتون القاهرة"
        },
        {
          "ar": "كنيسة السيدة العذراء — كورنيش المعادي",
          "en": "Virgin Mary Church — Maadi",
          "mapQuery": "كنيسة العذراء المعادي القاهرة"
        }
      ],
      "mapQuery": "كنيسة أبي سرجة مصر القديمة القاهرة"
    },
    {
      "id": "eg-church-alex-wadinatrun",
      "pillar": "tourism_religion_parks",
      "sub": "churches",
      "city": "alex",
      "nameAr": "الكاتدرائية المرقسية بالإسكندرية وأديرة وادي النطرون",
      "nameEn": "St. Mark's Cathedral Alexandria & Wadi El Natrun Monasteries",
      "areaAr": "محطة الرمل (الإسكندرية) • طريق القاهرة-الإسكندرية الصحراوي (وادي النطرون)",
      "areaEn": "Raml Station (Alexandria) • Wadi El Natrun",
      "descAr": "أقدم كرسي رسولي في أفريقيا (الكاتدرائية المرقسية بالإسكندرية)، وأشهر الأديرة التاريخية العالمية في وادي النطرون: الأنبا بيشوي، السريان، البراموس، والأنبا مقار.",
      "descEn": "Africa's oldest apostolic cathedral in Alexandria alongside the world-famous 4th-century monasteries of Wadi El Natrun.",
      "specialtiesAr": [
        "الكاتدرائية المرقسية الإسكندرية",
        "دير الأنبا بيشوي",
        "دير السريان والبراموس",
        "سياحة دينية"
      ],
      "specialtiesEn": [
        "Alexandria Cathedral",
        "St. Bishoy Monastery",
        "Syrian & Paromeos Monasteries",
        "Pilgrimage"
      ],
      "hoursAr": "يومياً 7:00 ص – 6:00 م",
      "hoursEn": "Daily 7:00 AM – 6:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "الكاتدرائية المرقسية — محطة الرمل، الإسكندرية",
          "en": "St. Mark's Coptic Cathedral — Alexandria",
          "mapQuery": "الكاتدرائية المرقسية محطة الرمل الإسكندرية"
        },
        {
          "ar": "دير الأنبا بيشوي — وادي النطرون",
          "en": "Monastery of Saint Pishoy — Wadi El Natrun",
          "mapQuery": "دير الأنبا بيشوي وادي النطرون"
        },
        {
          "ar": "دير السريان — وادي النطرون",
          "en": "Syrian Monastery — Wadi El Natrun",
          "mapQuery": "دير السريان وادي النطرون"
        },
        {
          "ar": "دير البراموس — وادي النطرون",
          "en": "Paromeos Monastery — Wadi El Natrun",
          "mapQuery": "دير البراموس وادي النطرون"
        }
      ],
      "mapQuery": "الكاتدرائية المرقسية محطة الرمل الإسكندرية"
    },
    {
      "id": "eg-church-sinai-upper",
      "pillar": "tourism_religion_parks",
      "sub": "churches",
      "city": "upper",
      "nameAr": "دير سانت كاترين (سيناء) ودير السيدة العذراء بدرنكة والمحرق (أسيوط)",
      "nameEn": "St. Catherine's Monastery (Sinai) & Assiut Monasteries (Drunka & Muharraq)",
      "areaAr": "جنوب سيناء • أسيوط • البحر الأحمر",
      "areaEn": "South Sinai • Assiut • Red Sea",
      "descAr": "أشهر الأديرة التاريخية في سيناء وصعيد مصر والبحر الأحمر: دير سانت كاترين (تراث عالمي)، دير العذراء بدرنكة ودير المحرق بأسيوط، ودير الأنبا أنطونيوس والأنبا بولا بالبحر الأحمر.",
      "descEn": "UNESCO-listed St. Catherine's Monastery in Sinai, Assiut's Drunka and Al-Muharraq monasteries, and the Red Sea's St. Anthony Monastery.",
      "specialtiesAr": [
        "دير سانت كاترين",
        "دير درنكة أسيوط",
        "دير المحرق",
        "دير الأنبا أنطونيوس"
      ],
      "specialtiesEn": [
        "St. Catherine UNESCO",
        "Drunka Assiut",
        "Al-Muharraq Monastery",
        "St. Anthony Red Sea"
      ],
      "hoursAr": "يومياً حسب مواعيد الزيارات (سانت كاترين 9 ص – 12 ظ ما عدا الجمعة والأحد)",
      "hoursEn": "Daily per visiting hours (St. Catherine 9 AM – 12 PM exc. Fri/Sun)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "دير سانت كاترين — جنوب سيناء",
          "en": "Saint Catherine's Monastery — South Sinai",
          "mapQuery": "دير سانت كاترين جنوب سيناء"
        },
        {
          "ar": "دير السيدة العذراء بدرنكة — أسيوط",
          "en": "Virgin Mary Monastery Drunka — Assiut",
          "mapQuery": "دير السيدة العذراء درنكة أسيوط"
        },
        {
          "ar": "الدير المحرق — القوصية، أسيوط",
          "en": "Al-Muharraq Monastery — Assiut",
          "mapQuery": "الدير المحرق أسيوط"
        },
        {
          "ar": "دير الأنبا أنطونيوس — الزعفرانة، البحر الأحمر",
          "en": "Monastery of Saint Anthony — Red Sea",
          "mapQuery": "دير الأنبا أنطونيوس البحر الأحمر"
        }
      ],
      "mapQuery": "دير سانت كاترين جنوب سيناء"
    },
    {
      "id": "eg-food-blaban-official",
      "pillar": "food_koshary",
      "sub": "sweets_blaban",
      "city": "cairo",
      "nameAr": "بلبن (B.Laban) — السلسلة الأم للحلويات والألبان",
      "nameEn": "B.Laban — Flagship Dairy & Oriental Desserts Chain",
      "areaAr": "فروع منتشرة في القاهرة، الجيزة، الإسكندرية، الدلتا، والصعيد",
      "areaEn": "Branches across Cairo, Giza, Alexandria, Delta & Upper Egypt",
      "descAr": "أشهر سلسلة حلويات وألبان مصرية حديثة انطلقت من الإسكندرية وانتشرت في كل محافظات مصر والعالم العربي؛ تشتهر بالقشطوطة، الكشري الحلو، أم علي، الأرز بلبن بالآيس كريم والمكسرات، ولهاليبو يحوح.",
      "descEn": "Egypt's viral dairy and dessert phenomenon founded in Alexandria, famous for Qashtouta, Sweet Koshary, Om Ali, and creamy Rice Pudding.",
      "specialtiesAr": [
        "قشطوطة بلبن",
        "كشري حلو",
        "أرز بلبن نوتيلا ولوتس",
        "أم علي",
        "المجموعة الأم"
      ],
      "specialtiesEn": [
        "Qashtouta",
        "Sweet Koshary",
        "Rice Pudding",
        "Om Ali",
        "Flagship Chain"
      ],
      "hoursAr": "يومياً 10:00 ص – 3:00 ص",
      "hoursEn": "Daily 10:00 AM – 3:00 AM",
      "phone": "15761",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "بلبن — عباس العقاد، مدينة نصر",
          "en": "B.Laban — Abbas El Akkad, Nasr City",
          "mapQuery": "بلبن عباس العقاد مدينة نصر"
        },
        {
          "ar": "بلبن — المهندسين وشارع جامعة الدول",
          "en": "B.Laban — Mohandessin, Giza",
          "mapQuery": "بلبن المهندسين الجيزة"
        },
        {
          "ar": "بلبن — وسط البلد ومصر الجديدة والمعادي",
          "en": "B.Laban — Downtown, Heliopolis & Maadi",
          "mapQuery": "بلبن مصر الجديدة القاهرة"
        },
        {
          "ar": "بلبن — التجمع الخامس والشيخ زايد و6 أكتوبر",
          "en": "B.Laban — New Cairo, Zayed & 6th Oct",
          "mapQuery": "بلبن التجمع الخامس القاهرة"
        },
        {
          "ar": "بلبن — محطة الرمل وسيدي جابر وميامي (الإسكندرية)",
          "en": "B.Laban — Alexandria Branches",
          "mapQuery": "بلبن محطة الرمل الإسكندرية"
        },
        {
          "ar": "بلبن — طنطا والمنصورة والزقازيق وأسيوط",
          "en": "B.Laban — Delta & Upper Egypt",
          "mapQuery": "بلبن طنطا"
        }
      ],
      "mapQuery": "بلبن B.Laban القاهرة",
      "menu": [
        {
          "itemAr": "أرز بلبن سادة / قشطة",
          "itemEn": "Classic / Cream Rice Pudding",
          "price": 35,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "قشطوطة (مانجو / لوتس / نوتيلا / فستق)",
          "itemEn": "Qashtouta (Mango/Lotus/Nutella/Pistachio)",
          "price": 75,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "كشري بلبن الحلو",
          "itemEn": "B.Laban Sweet Koshary",
          "price": 85,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "طاجن أم علي بالمكسرات والقشطة",
          "itemEn": "Om Ali with Nuts & Cream",
          "price": 65,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        }
      ]
    },
    {
      "id": "eg-food-blaban-karam-elsham",
      "pillar": "food_koshary",
      "sub": "sweets_blaban",
      "city": "cairo",
      "nameAr": "كرم الشام (مجموعة وسلاسل مرتبطة بـ بلبن)",
      "nameEn": "Karam El Sham (B.Laban Affiliated Group)",
      "areaAr": "القاهرة • الجيزة • الإسكندرية • المحافظات",
      "areaEn": "Cairo • Giza • Alexandria • Nationwide",
      "descAr": "من أبرز السلاسل الشامية المرتبطة بمجموعة مؤسسي بلبن؛ متخصص في الشاورما السوري، الفراخ البروست، الفتة الشامية، والوجبات العائلية السريعة بأسعار اقتصادية.",
      "descEn": "Major Levantine shawarma & broast chain associated with the B.Laban group, known for Syrian shawarma, crispy broast, and fatteh boxes.",
      "specialtiesAr": [
        "شاورما سوري",
        "فراخ بروست",
        "فتة شاورما",
        "سلاسل مجموعة بلبن"
      ],
      "specialtiesEn": [
        "Syrian Shawarma",
        "Crispy Broast",
        "Shawarma Fatteh",
        "B.Laban Group"
      ],
      "hoursAr": "يومياً 11:00 ص – 3:00 ص",
      "hoursEn": "Daily 11:00 AM – 3:00 AM",
      "phone": "19509",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "كرم الشام — مدينة نصر ومصر الجديدة",
          "en": "Karam El Sham — Nasr City & Heliopolis",
          "mapQuery": "كرم الشام مدينة نصر القاهرة"
        },
        {
          "ar": "كرم الشام — الدقي وفيصل و6 أكتوبر",
          "en": "Karam El Sham — Dokki, Faisal & 6th Oct",
          "mapQuery": "كرم الشام الدقي الجيزة"
        },
        {
          "ar": "كرم الشام — سموحة ومحطة الرمل (الإسكندرية)",
          "en": "Karam El Sham — Alexandria",
          "mapQuery": "كرم الشام الإسكندرية"
        }
      ],
      "mapQuery": "كرم الشام القاهرة",
      "menu": [
        {
          "itemAr": "ساندوتش شاورما سوري فراخ / لحم",
          "itemEn": "Syrian Shawarma Sandwich",
          "price": 85,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "فتة شاورما كرم الشام",
          "itemEn": "Shawarma Fatteh",
          "price": 145,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "وجبة بروست 4 قطع + أرز وثومية",
          "itemEn": "4-Piece Broast Meal",
          "price": 215,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        }
      ]
    },
    {
      "id": "eg-food-blaban-sister-brands",
      "pillar": "food_koshary",
      "sub": "sweets_blaban",
      "city": "cairo",
      "nameAr": "السلاسل التابعة لـ بلبن: وهمي برجر • عم شلتت • بهيج • كنافة وبسبوسة",
      "nameEn": "B.Laban Sister Brands: Wahmy Burger • Amm Shaltat • Bahig • Konafa & Basbousa",
      "areaAr": "القاهرة الكبرى • الإسكندرية • المحافظات",
      "areaEn": "Greater Cairo • Alexandria • Governorates",
      "descAr": "منظومة البراندات التخصصية التابعة والمرتبطة بمجموعة بلبن: «وهمي» للسماش برجر، «عم شلتت» للفطير المشلتت الحلو والحادق، «بهيج» للأسماك والمأكولات البحرية، و«كنافة وبسبوسة» للحلويات الشرقية.",
      "descEn": "The full family of B.Laban sister food concepts: Wahmy (smash burgers), Amm Shaltat (Egyptian feteer), Bahig (seafood), and Konafa & Basbousa (oriental sweets).",
      "specialtiesAr": [
        "وهمي برجر (Wahmy)",
        "عم شلتت للفطير",
        "بهيج للأسماك",
        "كنافة وبسبوسة",
        "سلاسل بلبن"
      ],
      "specialtiesEn": [
        "Wahmy Burger",
        "Amm Shaltat Feteer",
        "Bahig Seafood",
        "Konafa & Basbousa",
        "B.Laban Group"
      ],
      "hoursAr": "يومياً 12:00 ظ – 3:00 ص",
      "hoursEn": "Daily 12:00 PM – 3:00 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "وهمي برجر (Wahmy) — مدينة نصر والمعادي والتجمع",
          "en": "Wahmy Burger — Cairo",
          "mapQuery": "وهمي برجر Wahmy القاهرة"
        },
        {
          "ar": "عم شلتت (Amm Shaltat) — القاهرة والجيزة والإسكندرية",
          "en": "Amm Shaltat Feteer — Egypt",
          "mapQuery": "عم شلتت فطير القاهرة"
        },
        {
          "ar": "بهيج للأسماك (Bahig) — التجمع والشيخ زايد والإسكندرية",
          "en": "Bahig Seafood — Egypt",
          "mapQuery": "بهيج للأسماك القاهرة"
        },
        {
          "ar": "كنافة وبسبوسة (Konafa & Basbousa) — فروع مصر",
          "en": "Konafa & Basbousa — Egypt",
          "mapQuery": "كنافة وبسبوسة القاهرة"
        }
      ],
      "mapQuery": "وهمي برجر القاهرة",
      "menu": [
        {
          "itemAr": "ساندوتش وهمي سماش برجر دبل",
          "itemEn": "Wahmy Double Smash Burger",
          "price": 155,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "فطيرة عم شلتت مشلتت / حادق",
          "itemEn": "Amm Shaltat Feteer",
          "price": 130,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "وجبة بهيج جمبري وسبيط",
          "itemEn": "Bahig Shrimp & Calamari Meal",
          "price": 240,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "طبق كنافة وبسبوسة بالسمن البلدي",
          "itemEn": "Konafa & Basbousa Plate",
          "price": 95,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        }
      ]
    },
    {
      "id": "eg-food-sweets-elabd-tseppas",
      "pillar": "food_koshary",
      "sub": "sweets_blaban",
      "city": "cairo",
      "nameAr": "حلواني العبد (El Abd) وحلواني تسيباس (Tseppas)",
      "nameEn": "El Abd Patisserie & Tseppas Sweets",
      "areaAr": "وسط البلد (طلعت حرب و26 يوليو) • مدينة نصر • التجمع • أكتوبر • الإسكندرية",
      "areaEn": "Downtown • Nasr City • New Cairo • 6th Oct • Alexandria",
      "descAr": "أعرق رموز الحلويات الشرقية والغربية والمخبوزات وكحك العيد في مصر؛ يشتهر العبد بالبسبوسة والبقلاوة والآيس كريم والمخبوزات، وتسيباس بالتورت والجاتوهات والشوكولاتة الفاخرة.",
      "descEn": "Egypt's most beloved heritage patisseries for oriental sweets, kahk, baklava, gateaux, and festive gift boxes.",
      "specialtiesAr": [
        "بسبوسة وكنافة وبقلاوة",
        "تورت وجاتوهات",
        "كحك وبسكويت العيد",
        "آيس كريم العبد"
      ],
      "specialtiesEn": [
        "Basbousa & Baklava",
        "Cakes & Gateaux",
        "Eid Kahk",
        "El Abd Ice Cream"
      ],
      "hoursAr": "يومياً 8:00 ص – 12:00 منتصف الليل",
      "hoursEn": "Daily 8:00 AM – 12:00 AM",
      "phone": "16437",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "حلواني العبد — شارع طلعت حرب و26 يوليو، وسط البلد",
          "en": "El Abd — Talaat Harb, Downtown",
          "mapQuery": "حلواني العبد طلعت حرب وسط البلد"
        },
        {
          "ar": "حلواني العبد — مدينة نصر والتجمع والشيخ زايد",
          "en": "El Abd — Nasr City, New Cairo & Zayed",
          "mapQuery": "حلواني العبد مدينة نصر القاهرة"
        },
        {
          "ar": "حلواني تسيباس — مصر الجديدة والمهندسين والإسكندرية",
          "en": "Tseppas — Heliopolis, Mohandessin & Alex",
          "mapQuery": "حلواني تسيباس القاهرة"
        }
      ],
      "mapQuery": "حلواني العبد طلعت حرب القاهرة",
      "menu": [
        {
          "itemAr": "كيلو مشكل حلويات شرقية",
          "itemEn": "1kg Assorted Oriental Sweets",
          "price": 320,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "علبة جاتوه 6 قطع",
          "itemEn": "6-Piece Gateaux Box",
          "price": 195,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "بولة آيس كريم العبد",
          "itemEn": "El Abd Ice Cream Scoop",
          "price": 25,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        }
      ]
    },
    {
      "id": "eg-food-sweets-lapoire-etoile-koueider",
      "pillar": "food_koshary",
      "sub": "sweets_blaban",
      "city": "cairo",
      "nameAr": "لابوار (La Poire) • إيتوال (Etoile) • قويدر (Koueider) • ساليه سوكريه",
      "nameEn": "La Poire • Etoile • Koueider • Salé Sucré",
      "areaAr": "جميع أحياء القاهرة الكبرى والإسكندرية والساحل والمدن الجديدة",
      "areaEn": "All Greater Cairo, Alexandria & New Cities",
      "descAr": "أشهر سلاسل الحلويات الفاخرة والتورت والشوكولاتة والمخبوزات في مصر بانتشار واسع في المولات والشوارع الرئيسية وخدمة توصيل سريعة.",
      "descEn": "Egypt's premier upscale patisserie and oriental sweets chains across major malls and neighborhoods.",
      "specialtiesAr": [
        "تورت ومناسبات فاخرة",
        "شوكولاتة بلجيكية",
        "نابلسية قويدر",
        "حلويات إيتوال الاقتصادية"
      ],
      "specialtiesEn": [
        "Luxury Cakes",
        "Belgian Chocolates",
        "Koueider Nabulsi Konafa",
        "Etoile Sweets"
      ],
      "hoursAr": "يومياً 9:00 ص – 12:00 منتصف الليل",
      "hoursEn": "Daily 9:00 AM – 12:00 AM",
      "phone": "19515",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "لابوار (La Poire) — الزمالك ومصر الجديدة والتجمع",
          "en": "La Poire — Zamalek, Heliopolis & New Cairo",
          "mapQuery": "لابوار La Poire القاهرة"
        },
        {
          "ar": "إيتوال (Etoile) — وسط البلد وشبرا ومدينة نصر والهرم",
          "en": "Etoile Patisserie — Cairo & Giza",
          "mapQuery": "حلواني إيتوال القاهرة"
        },
        {
          "ar": "قويدر النابلسي — وسط البلد والمهندسين ومصر الجديدة",
          "en": "Koueider — Downtown & Mohandessin",
          "mapQuery": "حلواني قويدر القاهرة"
        },
        {
          "ar": "ساليه سوكريه (Salé Sucré) — كل الفروع",
          "en": "Salé Sucré — Cairo & Alex",
          "mapQuery": "ساليه سوكريه القاهرة"
        }
      ],
      "mapQuery": "لابوار La Poire القاهرة",
      "menu": [
        {
          "itemAr": "تورتة مناسبات مقاس وسط",
          "itemEn": "Medium Celebration Cake",
          "price": 480,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "كيلو كنافة نابلسية / بقلاوة فستق",
          "itemEn": "1kg Nabulsi Konafa / Pistachio Baklava",
          "price": 420,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        }
      ]
    },
    {
      "id": "eg-food-sweets-malky-damietta",
      "pillar": "food_koshary",
      "sub": "sweets_blaban",
      "city": "delta",
      "nameAr": "المالكي (El Malky) وحلويات دمياط والشيخ وفيق (الإسكندرية)",
      "nameEn": "El Malky, Damietta Sweets & El Sheikh Wafik (Alexandria)",
      "areaAr": "القاهرة • دمياط (شارع التجاري ورأس البر) • الإسكندرية",
      "areaEn": "Cairo • Damietta • Alexandria",
      "descAr": "أشهر معاقل الحلويات التقليدية المصرية: أرز بلبن ومهلبية المالكي التاريخية (منذ 1916)، حلويات دمياط الشهيرة بالمشبك والهريسة واللديدة، والشيخ وفيق وصابر بالإسكندرية.",
      "descEn": "Traditional Egyptian sweet icons: El Malky dairy desserts since 1916, Damietta's famous Meshabek & Harissa, and Alexandria's El Sheikh Wafik.",
      "specialtiesAr": [
        "أرز بلبن المالكي",
        "مشبك وهريسة دمياط",
        "الشيخ وفيق الإسكندرية",
        "أسعار مناسبة"
      ],
      "specialtiesEn": [
        "El Malky Rice Pudding",
        "Damietta Meshabek",
        "Alexandria Sweets",
        "Heritage Taste"
      ],
      "hoursAr": "يومياً 9:00 ص – 1:00 ص",
      "hoursEn": "Daily 9:00 AM – 1:00 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "المالكي — وسط البلد ومصر الجديدة والمهندسين",
          "en": "El Malky — Cairo & Giza",
          "mapQuery": "ألبان المالكي القاهرة"
        },
        {
          "ar": "حلويات دمياط (الشهابي / كراوية / سقراط) — دمياط",
          "en": "Damietta Famous Sweets",
          "mapQuery": "حلويات دمياط المشبك"
        },
        {
          "ar": "الشيخ وفيق — محطة الرمل وسموحة، الإسكندرية",
          "en": "El Sheikh Wafik — Alexandria",
          "mapQuery": "الشيخ وفيق الإسكندرية"
        }
      ],
      "mapQuery": "ألبان المالكي القاهرة"
    },
    {
      "id": "eg-food-kfc-egypt",
      "pillar": "food_koshary",
      "sub": "fastfood_chains",
      "city": "cairo",
      "nameAr": "كنتاكي مصر (KFC Egypt) — فروع الجمهورية",
      "nameEn": "KFC Egypt — Nationwide Branches",
      "areaAr": "القاهرة • الجيزة • الإسكندرية • الدلتا • القناة • الصعيد • البحر الأحمر",
      "areaEn": "Cairo • Giza • Alexandria • Delta • Canal • Upper Egypt",
      "descAr": "أكبر سلسلة دجاج مقلي وبروست عالمية في مصر بانتشار ضخم في جميع المولات والشوارع الرئيسية ومحطات الطرق السريعة مع خدمة توصيل عبر الخط الساخن.",
      "descEn": "Egypt's largest global fried chicken chain across malls, main avenues, and highway rest stops with nationwide delivery.",
      "specialtiesAr": [
        "دجاج مقلي وبروست",
        "دينر بوكس",
        "زنجر وتويستر",
        "توصيل سريع 19019"
      ],
      "specialtiesEn": [
        "Fried Chicken & Broast",
        "Dinner Box",
        "Zinger & Twister",
        "Hotline 19019"
      ],
      "hoursAr": "يومياً 10:00 ص – 2:00 ص (بعض الفروع 24 ساعة)",
      "hoursEn": "Daily 10:00 AM – 2:00 AM (Select branches 24h)",
      "phone": "19019",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "كنتاكي — سيتي ستارز ومدينة نصر ومصر الجديدة",
          "en": "KFC — Nasr City & Heliopolis",
          "mapQuery": "KFC Nasr City Cairo"
        },
        {
          "ar": "كنتاكي — التجمع الخامس وكايرو فيستيفال",
          "en": "KFC — New Cairo & CFC",
          "mapQuery": "KFC New Cairo"
        },
        {
          "ar": "كنتاكي — المهندسين والهرم ومول مصر ومول العرب",
          "en": "KFC — Giza, 6th Oct & Zayed",
          "mapQuery": "KFC Mohandessin Giza"
        },
        {
          "ar": "كنتاكي — الإسكندرية (ستانلي، سموحة، سيتي سنتر)",
          "en": "KFC — Alexandria",
          "mapQuery": "KFC Alexandria Egypt"
        },
        {
          "ar": "كنتاكي — طنطا والمنصورة والزقازيق وأسيوط والغردقة",
          "en": "KFC — Delta, Upper Egypt & Hurghada",
          "mapQuery": "KFC Egypt"
        }
      ],
      "mapQuery": "KFC Egypt Cairo",
      "menu": [
        {
          "itemAr": "ساندوتش زنجر سوبريم / تويستر",
          "itemEn": "Zinger Supreme / Twister",
          "price": 145,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "وجبة دينر بوكس (3 قطع + بطاطس + كول سلو + مشروب)",
          "itemEn": "Dinner Box (3 pcs + Fries + Drink)",
          "price": 245,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "باكت العائلة (12 قطعة)",
          "itemEn": "Family Bucket (12 pcs)",
          "price": 790,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        }
      ]
    },
    {
      "id": "eg-food-mcdonalds-egypt",
      "pillar": "food_koshary",
      "sub": "fastfood_chains",
      "city": "cairo",
      "nameAr": "ماكدونالدز مصر (McDonald's Egypt) — فروع الجمهورية",
      "nameEn": "McDonald's Egypt — Nationwide Branches",
      "areaAr": "القاهرة الكبرى • الإسكندرية • الدلتا • الساحل • الغردقة • شرم الشيخ",
      "areaEn": "Greater Cairo • Alexandria • Delta • Resorts",
      "descAr": "سلسلة الوجبات السريعة والبرجر الأشهر بانتشار في أكثر من 170 فرعاً بمصر مع خدمة McDrive للسيارات، McCafé، ومناطق ألعاب أطفال.",
      "descEn": "170+ branches across Egypt featuring Drive-Thru (McDrive), McCafé, breakfast menus, and 24-hour flagship outlets.",
      "specialtiesAr": [
        "بيج ماك وماك رويال",
        "تشيكن ماكدو",
        "خدمة السيارات McDrive",
        "توصيل 19991"
      ],
      "specialtiesEn": [
        "Big Mac & McRoyale",
        "Chicken McDo",
        "McDrive",
        "Delivery 19991"
      ],
      "hoursAr": "معظم الفروع 24 ساعة أو 8:00 ص – 3:00 ص",
      "hoursEn": "Most branches 24h or 8:00 AM – 3:00 AM",
      "phone": "19991",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "ماكدونالدز — مصر الجديدة ومدينة نصر والمعادي",
          "en": "McDonald's — Heliopolis, Nasr City & Maadi",
          "mapQuery": "McDonalds Nasr City Cairo"
        },
        {
          "ar": "ماكدونالدز — التجمع الخامس والرحاب ومدينتي",
          "en": "McDonald's — New Cairo & Madinaty",
          "mapQuery": "McDonalds New Cairo"
        },
        {
          "ar": "ماكدونالدز — المهندسين والشيخ زايد و6 أكتوبر",
          "en": "McDonald's — Giza, Zayed & 6th Oct",
          "mapQuery": "McDonalds Sheikh Zayed"
        },
        {
          "ar": "ماكدونالدز — الإسكندرية وطنطا والمنصورة وشرم الشيخ",
          "en": "McDonald's — Alexandria, Delta & Sharm",
          "mapQuery": "McDonalds Alexandria Egypt"
        }
      ],
      "mapQuery": "McDonalds Egypt Cairo",
      "menu": [
        {
          "itemAr": "وجبة بيج ماك وسط",
          "itemEn": "Big Mac Medium Meal",
          "price": 215,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "وجبة ماك تشيكن / جراند تشيكن",
          "itemEn": "McChicken / Grand Chicken Meal",
          "price": 225,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "ماك فلوري / صنداي",
          "itemEn": "McFlurry / Sundae",
          "price": 70,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        }
      ]
    },
    {
      "id": "eg-food-broast-bazooka-heartattack",
      "pillar": "food_koshary",
      "sub": "fastfood_chains",
      "city": "cairo",
      "nameAr": "بازوكا (Bazooka) • هارت أتاك (Heart Attack) • كانساس • زاكز للبروست",
      "nameEn": "Bazooka • Heart Attack • Kansas • Zack's Fried Chicken",
      "areaAr": "القاهرة • الجيزة • الإسكندرية • المحافظات",
      "areaEn": "Cairo • Giza • Alexandria • Nationwide",
      "descAr": "أشهر سلاسل الدجاج المقلي والبروست المصرية التي تنافس بقوة بجودة عالية وكميات مشبعة وأسعار اقتصادية في عشرات الفروع بجميع المحافظات.",
      "descEn": "Egypt's top homegrown crispy fried chicken & broast chains famed for generous portions, spicy crunch, and value combos.",
      "specialtiesAr": [
        "دجاج بروست مصري",
        "بازوكا 16455",
        "هارت أتاك 15428",
        "كانساس وزاكز"
      ],
      "specialtiesEn": [
        "Egyptian Crispy Broast",
        "Bazooka 16455",
        "Heart Attack 15428",
        "Kansas & Zack's"
      ],
      "hoursAr": "يومياً 11:00 ص – 3:00 ص",
      "hoursEn": "Daily 11:00 AM – 3:00 AM",
      "phone": "16455",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "بازوكا (Bazooka) — مدينة نصر، التجمع، المهندسين، الإسكندرية",
          "en": "Bazooka — Cairo, Giza & Alex",
          "mapQuery": "بازوكا فرايد تشيكن القاهرة"
        },
        {
          "ar": "هارت أتاك (Heart Attack) — مدينة نصر، المعادي، أكتوبر، الإسكندرية",
          "en": "Heart Attack — Cairo, 6th Oct & Alex",
          "mapQuery": "هارت أتاك فرايد تشيكن القاهرة"
        },
        {
          "ar": "كانساس (Kansas) — القاهرة والجيزة",
          "en": "Kansas Fried Chicken — Cairo",
          "mapQuery": "Kansas Fried Chicken Cairo"
        },
        {
          "ar": "زاكز (Zack's) — التجمع، زايد، المعادي",
          "en": "Zack's Fried Chicken — Cairo",
          "mapQuery": "Zacks Fried Chicken Cairo"
        }
      ],
      "mapQuery": "بازوكا فرايد تشيكن القاهرة",
      "menu": [
        {
          "itemAr": "وجبة 3 قطع بروست + أرز ريزو + بطاطس + كول سلو",
          "itemEn": "3-Piece Broast + Rizo + Fries",
          "price": 195,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "ساندوتش تشيكن كرانشي / هالبينو",
          "itemEn": "Crunchy Chicken Sandwich",
          "price": 125,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "بوكس اللمة 9 قطع بروست",
          "itemEn": "9-Piece Family Broast Box",
          "price": 540,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        }
      ]
    },
    {
      "id": "eg-food-buffalo-pizza-chains",
      "pillar": "food_koshary",
      "sub": "fastfood_chains",
      "city": "cairo",
      "nameAr": "بافلو برجر (Buffalo Burger) • بيتزا هت • بابا جونز • بريجو",
      "nameEn": "Buffalo Burger • Pizza Hut • Papa John's • Prego",
      "areaAr": "القاهرة الكبرى • الإسكندرية • المدن الجديدة • المحافظات",
      "areaEn": "Greater Cairo • Alexandria • New Cities",
      "descAr": "أشهر سلاسل البرجر والبيتزا العالمية والمحلية في مصر بخدمة التوصيل السريع والفروع داخل جميع المولات الكبرى.",
      "descEn": "Leading burger and pizza chains across Egypt with fast delivery and mall dining locations.",
      "specialtiesAr": [
        "بافلو برجر 19914",
        "بيتزا هت 19000",
        "بابا جونز 19277",
        "بريجو 19225"
      ],
      "specialtiesEn": [
        "Buffalo Burger",
        "Pizza Hut",
        "Papa John's",
        "Prego"
      ],
      "hoursAr": "يومياً 11:00 ص – 2:00 ص",
      "hoursEn": "Daily 11:00 AM – 2:00 AM",
      "phone": "19914",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "بافلو برجر — كل فروع القاهرة والجيزة والإسكندرية",
          "en": "Buffalo Burger — Nationwide",
          "mapQuery": "Buffalo Burger Cairo"
        },
        {
          "ar": "بيتزا هت وبابا جونز — المولات والفروع الرئيسية",
          "en": "Pizza Hut & Papa John's — Egypt",
          "mapQuery": "Pizza Hut Cairo"
        },
        {
          "ar": "بريجو (Prego) — القاهرة والجيزة",
          "en": "Prego — Cairo & Giza",
          "mapQuery": "Prego Egypt Cairo"
        }
      ],
      "mapQuery": "Buffalo Burger Cairo"
    },
    {
      "id": "eg-food-elprince-eldahan-farahat",
      "pillar": "food_koshary",
      "sub": "restaurants",
      "city": "giza",
      "nameAr": "كبدة البرنس • حاتي الدهان • حمام فرحات • حجوجة",
      "nameEn": "El Prince • El Dahan Grills • Farahat Pigeon • Hagogah",
      "areaAr": "إمبابة والشيخ زايد • الحسين والتجمع • وسط البلد • القاهرة الجديدة",
      "areaEn": "Imbaba & Zayed • Hussein & New Cairo • Downtown",
      "descAr": "أشهر مطاعم الأكل المصري الأصيل والطواجن والمشويات والحمام المحشي التي يقصدها المصريون والسياح العرب من كل مكان.",
      "descEn": "Egypt's most legendary traditional Egyptian dining destinations for liver, casseroles, charcoal grills, and stuffed pigeon.",
      "specialtiesAr": [
        "كبدة وملوخية وطواجن البرنس",
        "مشويات حاتي الدهان",
        "حمام محشي فرحات",
        "أكل فلاحي حجوجة"
      ],
      "specialtiesEn": [
        "El Prince Liver & Tagines",
        "El Dahan Grills",
        "Farahat Stuffed Pigeon",
        "Hagogah Country Food"
      ],
      "hoursAr": "يومياً 12:00 ظ – 2:00 ص",
      "hoursEn": "Daily 12:00 PM – 2:00 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "كبدة البرنس — إمبابة والشيخ زايد",
          "en": "El Prince — Imbaba & Sheikh Zayed",
          "mapQuery": "كبدة البرنس إمبابة الجيزة"
        },
        {
          "ar": "حاتي الدهان — الحسين، التجمع الخامس، الرحاب، الميرغني",
          "en": "El Dahan — Hussein & New Cairo",
          "mapQuery": "حاتي الدهان الحسين القاهرة"
        },
        {
          "ar": "مطعم فرحات للحمام — وسط البلد والحسين ومدينة نصر",
          "en": "Farahat Pigeon — Downtown Cairo",
          "mapQuery": "مطعم فرحات للحمام وسط البلد"
        },
        {
          "ar": "مطعم حجوجة — حديقة المدفعية، القاهرة الجديدة",
          "en": "Hagogah — New Cairo",
          "mapQuery": "مطعم حجوجة القاهرة الجديدة"
        }
      ],
      "mapQuery": "كبدة البرنس إمبابة الجيزة",
      "menu": [
        {
          "itemAr": "طاجن ورق عنب بالكوارع / عكاوي",
          "itemEn": "Vine Leaves / Oxtail Tagine",
          "price": 290,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "جوز حمام محشي فريك / أرز",
          "itemEn": "Pair of Stuffed Pigeons",
          "price": 260,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "كيلو مشويات مشكل (كباب وكفتة)",
          "itemEn": "1kg Mixed Charcoal Grill",
          "price": 890,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        }
      ]
    },
    {
      "id": "eg-food-alex-balbaa-hosny-qadoura",
      "pillar": "food_koshary",
      "sub": "restaurants",
      "city": "alex",
      "nameAr": "مشويات بلبع • حسني للمشويات والأسماك • أسماك قدورة • كبدة الفلاح",
      "nameEn": "Balbaa Grills • Hosny • Qadoura Seafood • El Fallah Liver",
      "areaAr": "سيدي بشر • سيدي جابر • بحري • محطة الرمل، الإسكندرية",
      "areaEn": "Sidi Bishr • Sidi Gaber • Bahary • Raml Station, Alexandria",
      "descAr": "أيقونات الطعام الإسكندراني الأصيل: مشويات ومأكولات بلبع وحسني العملاقة، أسماك قدورة وحلقة السمك ببحري، وساندوتشات كبدة الفلاح الإسكندراني.",
      "descEn": "Alexandria's most iconic culinary landmarks for seafood, charcoal grills, and authentic Alexandrian liver sandwiches.",
      "specialtiesAr": [
        "مشويات بلبع",
        "حسني للمشويات والأسماك",
        "أسماك قدورة وبحري",
        "كبدة الفلاح الإسكندراني"
      ],
      "specialtiesEn": [
        "Balbaa Grills",
        "Hosny Seafood & Grills",
        "Qadoura Seafood",
        "El Fallah Liver"
      ],
      "hoursAr": "يومياً 12:00 ظ – 2:00 ص",
      "hoursEn": "Daily 12:00 PM – 2:00 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مشويات بلبع — سيدي بشر والمنتزه، الإسكندرية",
          "en": "Balbaa — Sidi Bishr, Alexandria",
          "mapQuery": "مشويات بلبع سيدي بشر الإسكندرية"
        },
        {
          "ar": "حسني للمشويات والأسماك — سيدي جابر والصحراوي",
          "en": "Hosny — Alexandria",
          "mapQuery": "حسني للمشويات الإسكندرية"
        },
        {
          "ar": "أسماك قدورة — بحري وكورنيش الإسكندرية والمهندسين",
          "en": "Qadoura Seafood — Alex & Giza",
          "mapQuery": "أسماك قدورة الإسكندرية"
        },
        {
          "ar": "كبدة الفلاح — محطة الرمل، الإسكندرية",
          "en": "El Fallah Liver — Raml Station",
          "mapQuery": "كبدة الفلاح محطة الرمل الإسكندرية"
        }
      ],
      "mapQuery": "مشويات بلبع الإسكندرية"
    },
    {
      "id": "eg-food-koshary-hend-khedive-tom",
      "pillar": "food_koshary",
      "sub": "koshary",
      "city": "cairo",
      "nameAr": "كشري هند • كشري الخديوي • كشري توم آند بصل • كشري الزعيم",
      "nameEn": "Koshary Hend • El Khedive • Tom & Basal • El Zaeem",
      "areaAr": "شبرا • مدينة نصر • مصر الجديدة • الجيزة • 6 أكتوبر",
      "areaEn": "Shubra • Nasr City • Heliopolis • Giza • 6th Oct",
      "descAr": "مجموعة من أشهر سلاسل الكشري والطواجن المصرية المحبوبة في القاهرة والجيزة بوجبات سريعة وأسعار شعبية.",
      "descEn": "Beloved Cairo & Giza koshary chains famous for rich tomato sauce, crispy onions, and oven-baked pasta casseroles.",
      "specialtiesAr": [
        "كشري وطواجن",
        "صلصة ودقة",
        "أسعار اقتصادية",
        "فروع متعددة"
      ],
      "specialtiesEn": [
        "Koshary & Casseroles",
        "Garlic & Chili Sauce",
        "Budget Friendly",
        "Multiple Branches"
      ],
      "hoursAr": "يومياً 10:00 ص – 1:00 ص",
      "hoursEn": "Daily 10:00 AM – 1:00 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "كشري هند — شبرا ومصر الجديدة ومدينة نصر",
          "en": "Koshary Hend — Cairo",
          "mapQuery": "كشري هند القاهرة"
        },
        {
          "ar": "كشري الخديوي — الدقي والهرم وفيصل",
          "en": "Koshary El Khedive — Giza",
          "mapQuery": "كشري الخديوي الجيزة"
        },
        {
          "ar": "كشري توم آند بصل — القاهرة الجديدة والشيخ زايد",
          "en": "Tom & Basal — New Cairo & Zayed",
          "mapQuery": "توم اند بصل القاهرة"
        }
      ],
      "mapQuery": "كشري هند القاهرة",
      "menu": [
        {
          "itemAr": "علبة كشري وسط / كبير",
          "itemEn": "Medium / Large Koshary",
          "price": 40,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        },
        {
          "itemAr": "طاجن مكرونة باللحمة أو الفراخ",
          "itemEn": "Beef / Chicken Pasta Casserole",
          "price": 55,
          "unitAr": "ج.م",
          "unitEn": "EGP"
        }
      ]
    },
    {
      "id": "eg-food-shabrawy-abouammar-omhassan",
      "pillar": "food_koshary",
      "sub": "restaurants",
      "city": "cairo",
      "nameAr": "الشبراوي • أبو عمار السوري • ابن الشام • أم حسن • واحة خطاب",
      "nameEn": "El Shabrawy • Abou Ammar Syrian • Ibn El Sham • Om Hassan • Wahat Khattab",
      "areaAr": "القاهرة الكبرى • الجيزة • برج العرب (الإسكندرية)",
      "areaEn": "Greater Cairo • Giza • Borg El Arab (Alex)",
      "descAr": "باقة متنوعة من أشهر مطاعم الفول والطعمية، الشاورما السوري، الأكل المصري العائلي، ومطعم واحة خطاب البدوي الشهير للمندي والمشويات على طريق برج العرب.",
      "descEn": "Popular chains for Egyptian breakfast, Syrian shawarma, family Egyptian dining, and Alexandria's famed Wahat Khattab Bedouin grills.",
      "specialtiesAr": [
        "فول وطعمية الشبراوي",
        "شاورما أبو عمار وابن الشام",
        "طواجن أم حسن",
        "مشويات بدوي واحة خطاب"
      ],
      "specialtiesEn": [
        "El Shabrawy Foul & Falafel",
        "Syrian Shawarma",
        "Om Hassan Family Dining",
        "Wahat Khattab Bedouin Grills"
      ],
      "hoursAr": "يومياً 7:00 ص – 2:00 ص",
      "hoursEn": "Daily 7:00 AM – 2:00 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مطاعم الشبراوي — مدينة نصر، مصر الجديدة، الدقي، المعادي",
          "en": "El Shabrawy — Cairo & Giza",
          "mapQuery": "مطعم الشبراوي القاهرة"
        },
        {
          "ar": "أبو عمار السوري — مدينة نصر، الرحاب، 6 أكتوبر",
          "en": "Abou Ammar Syrian — Cairo & 6th Oct",
          "mapQuery": "أبو عمار السوري القاهرة"
        },
        {
          "ar": "أم حسن — مدينة نصر، المهندسين، التجمع",
          "en": "Om Hassan — Cairo & Giza",
          "mapQuery": "مطعم أم حسن القاهرة"
        },
        {
          "ar": "واحة خطاب — طريق برج العرب، الإسكندرية",
          "en": "Wahat Khattab — Borg El Arab, Alex",
          "mapQuery": "واحة خطاب برج العرب الإسكندرية"
        }
      ],
      "mapQuery": "مطعم الشبراوي القاهرة"
    },
    {
      "id": "eg-wh-obour-october-food-markets",
      "pillar": "wholesale_factories",
      "sub": "grains_food",
      "city": "cairo",
      "nameAr": "سوق العبور للجملة وسوق 6 أكتوبر وسوق الحضرة (كبار تجار الجملة للأغذية)",
      "nameEn": "El Obour, 6th of October & El Hadra Wholesale Food Markets",
      "areaAr": "طريق مصر الإسماعيلية (العبور) • طريق الواحات (أكتوبر) • الحضرة (الإسكندرية)",
      "areaEn": "Obour City • 6th of October • El Hadra (Alexandria)",
      "descAr": "أكبر ثلاث أسواق جملة مركزية للخضروات والفاكهة والأسماك والمواد الغذائية في مصر، تضم آلاف كبار تجار الجملة والوكالات التي تموّن الأسواق والهايبر ماركت والمطاعم يومياً.",
      "descEn": "Egypt's three mega central wholesale markets for produce, fish, and bulk groceries supplying retailers and restaurants nationwide.",
      "specialtiesAr": [
        "جملة خضار وفاكهة",
        "جملة أسماك وبحريات",
        "عنابر تجار الجملة",
        "أسعار البورصة اليومية"
      ],
      "specialtiesEn": [
        "Bulk Produce",
        "Wholesale Seafood",
        "Major Traders",
        "Daily Auction Prices"
      ],
      "hoursAr": "يومياً من 3:00 فجراً حتى 4:00 عصراً",
      "hoursEn": "Daily 3:00 AM – 4:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "سوق العبور للجملة — طريق مصر الإسماعيلية",
          "en": "El Obour Wholesale Market",
          "mapQuery": "سوق العبور للجملة القاهرة"
        },
        {
          "ar": "سوق الجملة بمدينة 6 أكتوبر — طريق الواحات",
          "en": "6th of October Wholesale Market",
          "mapQuery": "سوق الجملة 6 أكتوبر الجيزة"
        },
        {
          "ar": "سوق الحضرة للجملة — الإسكندرية",
          "en": "El Hadra Wholesale Market — Alexandria",
          "mapQuery": "سوق الحضرة للجملة الإسكندرية"
        }
      ],
      "mapQuery": "سوق العبور للجملة القاهرة"
    },
    {
      "id": "eg-wh-food-bab-elbahr-sahel-governorates",
      "pillar": "wholesale_factories",
      "sub": "grains_food",
      "city": "cairo",
      "nameAr": "كبار تجار جملة المواد الغذائية: باب البحر • بين الصورين • ساحل روض الفرج • جملة المحافظات",
      "nameEn": "Bulk Grocery & Confectionery Traders: Bab El Bahr, Rod El Farag & Governorates",
      "areaAr": "وسط القاهرة • شبرا الخيمة • طنطا • المنصورة • أسيوط",
      "areaEn": "Central Cairo • Shubra El Kheima • Tanta • Mansoura • Assiut",
      "descAr": "أشهر معاقل كبار تجار جملة السلع الغذائية والزيوت والسكر والأرز والبقوليات والعطارة وخامات الحلويات والتعبئة والتغليف على مستوى الجمهورية.",
      "descEn": "Egypt's primary wholesale hubs for bulk oils, sugar, rice, spices, bakery/confectionery ingredients, and packaging across Cairo and governorates.",
      "specialtiesAr": [
        "جملة خامات الحلويات (باب البحر)",
        "جملة الغلال والحبوب (روض الفرج)",
        "جملة العطارة والبن (الأزهر)",
        "جملة البقالة بالمحافظات"
      ],
      "specialtiesEn": [
        "Confectionery Wholesale",
        "Grains & Legumes",
        "Spices & Coffee (Al-Azhar)",
        "Regional Grocery Wholesalers"
      ],
      "hoursAr": "السبت – الخميس 9:00 ص – 7:00 م",
      "hoursEn": "Sat – Thu 9:00 AM – 7:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "شارع باب البحر وبين الصورين — مستلزمات الحلويات والتعبئة",
          "en": "Bab El Bahr & Bein El Sorein — Cairo",
          "mapQuery": "شارع باب البحر رمسيس القاهرة"
        },
        {
          "ar": "سوق الساحل وروض الفرج — تجار جملة الغلال والحبوب",
          "en": "Rod El Farag Grains Wholesale",
          "mapQuery": "سوق الساحل روض الفرج القاهرة"
        },
        {
          "ar": "شارع الأزهر وحمزاوي — جملة العطارة والتوابل والبن",
          "en": "Al-Azhar & Hamzawy Spices Wholesale",
          "mapQuery": "شارع الأزهر العطارة القاهرة"
        },
        {
          "ar": "أسواق جملة المواد الغذائية — طنطا والمنصورة وأسيوط",
          "en": "Delta & Upper Egypt Food Wholesale",
          "mapQuery": "سوق الجملة طنطا الغربية"
        }
      ],
      "mapQuery": "شارع باب البحر القاهرة"
    },
    {
      "id": "eg-fac-sadat-damietta-shaqelthoban",
      "pillar": "wholesale_factories",
      "sub": "factories",
      "city": "delta",
      "nameAr": "مدينة السادات الصناعية • مدينة دمياط للأثاث • شق الثعبان للرخام والجرانيت",
      "nameEn": "Sadat City Industrial Zone • Damietta Furniture City • Shaq El Thoban Marble",
      "areaAr": "المنوفية (السادات) • دمياط • طرة والمعادي (القاهرة)",
      "areaEn": "Menoufia (Sadat City) • Damietta • Maadi/Tora (Cairo)",
      "descAr": "أكبر التجمعات الصناعية التخصصية في مصر: مدينة السادات للصناعات الثقيلة والغذائية والحديد، مدينة دمياط للأثاث (الأكبر بالشرق الأوسط)، وشق الثعبان لصناعة وتصدير الرخام والجرانيت.",
      "descEn": "Major specialized industrial clusters: Sadat City heavy & food plants, Damietta Furniture City, and Shaq El Thoban marble & granite export hub.",
      "specialtiesAr": [
        "مصانع مدينة السادات",
        "مدينة دمياط للأثاث",
        "رخام وجرانيت شق الثعبان",
        "شراء مباشر من المصنع"
      ],
      "specialtiesEn": [
        "Sadat City Factories",
        "Damietta Furniture City",
        "Marble & Granite Hub",
        "Factory Direct"
      ],
      "hoursAr": "السبت – الخميس 8:00 ص – 5:00 م",
      "hoursEn": "Sat – Thu 8:00 AM – 5:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "المنطقة الصناعية بمدينة السادات — المنوفية",
          "en": "Sadat City Industrial Zone",
          "mapQuery": "المنطقة الصناعية مدينة السادات"
        },
        {
          "ar": "مدينة دمياط للأثاث — دمياط",
          "en": "Damietta Furniture City",
          "mapQuery": "مدينة دمياط للأثاث"
        },
        {
          "ar": "منطقة شق الثعبان للرخام والجرانيت — المعادي، القاهرة",
          "en": "Shaq El Thoban Marble Zone — Cairo",
          "mapQuery": "منطقة شق الثعبان للرخام القاهرة"
        }
      ],
      "mapQuery": "مدينة دمياط للأثاث"
    },
    {
      "id": "eg-fac-elaraby-fresh-juhayna-edita",
      "pillar": "wholesale_factories",
      "sub": "factories",
      "city": "tenth",
      "nameAr": "كبرى مصانع الأجهزة والأغذية: العربي جروب • فريش • جهينة • إيديتا • فرج الله",
      "nameEn": "Major Private Plants: El Araby Group • Fresh • Juhayna • Edita • Faragalla",
      "areaAr": "قويسنا وبنها • العاشر من رمضان • 6 أكتوبر • برج العرب",
      "areaEn": "Quesna & Benha • 10th of Ramadan • 6th Oct • Borg El Arab",
      "descAr": "أكبر قلاع الصناعة المصرية الخاصة في الأجهزة المنزلية (العربي جروب، فريش، يونيون إير) والصناعات الغذائية والألبان والعصائر (جهينة، إيديتا، فرج الله، أرما، عبور لاند، دومتي).",
      "descEn": "Egypt's industrial powerhouses in home appliances (El Araby, Fresh) and packaged food & dairy (Juhayna, Edita, Faragalla, Obour Land, Domty).",
      "specialtiesAr": [
        "مصانع العربي (قويسنا وبنها)",
        "مصانع فريش (العاشر)",
        "جهينة وإيديتا (6 أكتوبر)",
        "فرج الله (برج العرب)"
      ],
      "specialtiesEn": [
        "El Araby Appliances",
        "Fresh Electric",
        "Juhayna & Edita Food",
        "Faragalla Borg El Arab"
      ],
      "hoursAr": "الأحد – الخميس 8:00 ص – 4:30 م",
      "hoursEn": "Sun – Thu 8:00 AM – 4:30 PM",
      "phone": "19319",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مجمع مصانع العربي جروب — قويسنا وبنها",
          "en": "El Araby Group Factories — Quesna & Benha",
          "mapQuery": "مصنع العربي قويسنا المنوفية"
        },
        {
          "ar": "مصانع فريش للأجهزة المنزلية — العاشر من رمضان",
          "en": "Fresh Electric Factories — 10th of Ramadan",
          "mapQuery": "مصنع فريش العاشر من رمضان"
        },
        {
          "ar": "مصانع جهينة وإيديتا — مدينة 6 أكتوبر",
          "en": "Juhayna & Edita Factories — 6th of October",
          "mapQuery": "مصنع جهينة 6 أكتوبر"
        },
        {
          "ar": "مجمع مصانع فرج الله — برج العرب، الإسكندرية",
          "en": "Faragalla Factories — Borg El Arab",
          "mapQuery": "مصانع فرج الله برج العرب الإسكندرية"
        }
      ],
      "mapQuery": "مصنع العربي قويسنا المنوفية"
    },
    {
      "id": "eg-govfac-aoi",
      "pillar": "wholesale_factories",
      "sub": "gov_factories",
      "city": "cairo",
      "nameAr": "الهيئة العربية للتصنيع (AOI) — مصانع قادر، سيماف، صقر، والإلكترونيات",
      "nameEn": "Arab Organization for Industrialization (AOI) — State Factories",
      "areaAr": "طريق مصر السويس • حلوان • طريق صلاح سالم، القاهرة",
      "areaEn": "Cairo-Suez Rd • Helwan • Salah Salem, Cairo",
      "descAr": "أكبر مؤسسة صناعية حكومية رائدة في مصر للصناعات الهندسية والمدنية: مصنع قادر للصناعات المتطورة، مصنع سيماف لقطارات السكك الحديدية والمترو، مصنع الإلكترونيات، ومصنع صقر والمحركات.",
      "descEn": "Egypt's flagship state industrial organization operating Kader, SEMAF (railways/metro), Electronics, Sakr, and Engine factories.",
      "specialtiesAr": [
        "مصنع قادر",
        "مصنع سيماف للقطارات",
        "مصنع الإلكترونيات",
        "شاشات وأجهزة وأثاث حكومي"
      ],
      "specialtiesEn": [
        "Kader Factory",
        "SEMAF Railways",
        "AOI Electronics",
        "State Industrial Products"
      ],
      "hoursAr": "الأحد – الخميس 8:00 ص – 3:30 م (ومعارض البيع للجمهور حتى 8:00 م)",
      "hoursEn": "Sun – Thu 8:00 AM – 3:30 PM (Public showrooms until 8:00 PM)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "رئاسة الهيئة العربية للتصنيع ومعرض المنتجات — صلاح سالم",
          "en": "AOI HQ & Showroom — Salah Salem",
          "mapQuery": "الهيئة العربية للتصنيع طريق صلاح سالم القاهرة"
        },
        {
          "ar": "مصنع قادر للصناعات المتطورة — مصر الجديدة",
          "en": "Kader Factory — Heliopolis",
          "mapQuery": "مصنع قادر للصناعات المتطورة القاهرة"
        },
        {
          "ar": "مصنع سيماف لمهمات السكك الحديدية — عين حلوان",
          "en": "SEMAF Factory — Helwan",
          "mapQuery": "مصنع سيماف عين حلوان القاهرة"
        },
        {
          "ar": "مصنع الإلكترونيات — طريق مصر السويس",
          "en": "AOI Electronics Factory — Cairo",
          "mapQuery": "مصنع الإلكترونيات الهيئة العربية للتصنيع"
        }
      ],
      "mapQuery": "الهيئة العربية للتصنيع القاهرة"
    },
    {
      "id": "eg-govfac-military-production",
      "pillar": "wholesale_factories",
      "sub": "gov_factories",
      "city": "cairo",
      "nameAr": "مصانع الإنتاج الحربي (حلوان 360، بنها 144، شبرا 27، المعادي 54، قها)",
      "nameEn": "Ministry of Military Production Factories (Helwan 360, Benha 144, Shubra 27)",
      "areaAr": "حلوان • شبرا الخيمة • بنها • المعادي • أبو زعبل",
      "areaEn": "Helwan • Shubra El Kheima • Benha • Maadi • Abu Zaabal",
      "descAr": "شبكة المصانع الحكومية التابعة لوزارة الإنتاج الحربي ومنافذ بيع منتجاتها المدنية للجمهور (ثلاجات، غسالات، بوتاجازات، سخانات، تكييفات، أواني استانلس، لمبات ليد، وشاشات).",
      "descEn": "State-owned Military Production factories and public retail showrooms for Egyptian-made home appliances, cookware, LED lighting, and electronics.",
      "specialtiesAr": [
        "حلوان للأجهزة المعدنية 360",
        "بنها للإلكترونيات 144",
        "شبرا للصناعات الهندسية 27",
        "منافذ بيع بسعر المصنع"
      ],
      "specialtiesEn": [
        "Helwan Appliances 360",
        "Benha Electronics 144",
        "Shubra Engineering 27",
        "Factory Showrooms"
      ],
      "hoursAr": "الأحد – الخميس 8:00 ص – 3:30 م (المنافذ 9:00 ص – 9:00 م)",
      "hoursEn": "Sun – Thu 8:00 AM – 3:30 PM (Showrooms 9 AM – 9 PM)",
      "phone": "19827",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "شركة حلوان للأجهزة المعدنية (مصنع 360) — حلوان",
          "en": "Helwan Metallic Appliances (Factory 360)",
          "mapQuery": "مصنع 360 الحربي حلوان القاهرة"
        },
        {
          "ar": "شركة بنها للصناعات الإلكترونية (مصنع 144) — بنها",
          "en": "Benha Electronics (Factory 144)",
          "mapQuery": "شركة بنها للصناعات الإلكترونية"
        },
        {
          "ar": "شركة شبرا للصناعات الهندسية (مصنع 27) — شبرا",
          "en": "Shubra Engineering (Factory 27)",
          "mapQuery": "مصنع 27 الحربي شبرا"
        },
        {
          "ar": "معارض بيع منتجات الإنتاج الحربي — روكسي والهرم وحلوان",
          "en": "Military Production Public Showrooms",
          "mapQuery": "معرض الإنتاج الحربي روكسي القاهرة"
        }
      ],
      "mapQuery": "مصنع 360 الحربي حلوان القاهرة"
    },
    {
      "id": "eg-govfac-food-holding-silo",
      "pillar": "wholesale_factories",
      "sub": "gov_factories",
      "city": "delta",
      "nameAr": "المصانع الغذائية الحكومية: سايلو فودز • قها وإدفينا • شركة السكر بالحوامدية",
      "nameEn": "State Food Plants: Silo Foods • Kaha & Edfina • Egyptian Sugar Co.",
      "areaAr": "مدينة السادات • الحوامدية (الجيزة) • قها (القليوبية) • الإسكندرية",
      "areaEn": "Sadat City • Hawamdiya (Giza) • Kaha • Alexandria",
      "descAr": "أكبر المؤسسات الإنتاجية الحكومية في قطاع الأغذية: مدينة سايلو فودز الصناعية (الأحدث بالشرق الأوسط)، وشركات الشركة القابضة للصناعات الغذائية (قها وإدفينا والسكر والصناعات التكاملية والزيوت والصابون).",
      "descEn": "Egypt's flagship public food production hubs: Silo Foods industrial city, Kaha & Edfina preserved foods, and Egyptian Sugar & Integrated Industries.",
      "specialtiesAr": [
        "سايلو فودز (السادات)",
        "قها وإدفينا للأغذية",
        "شركة السكر بالحوامدية",
        "مجمعات الزيوت والصابون"
      ],
      "specialtiesEn": [
        "Silo Foods Sadat City",
        "Kaha & Edfina",
        "Hawamdiya Sugar Co.",
        "State Oils & Soap"
      ],
      "hoursAr": "الأحد – الخميس 8:00 ص – 4:00 م",
      "hoursEn": "Sun – Thu 8:00 AM – 4:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مدينة سايلو فودز للصناعات الغذائية — مدينة السادات",
          "en": "Silo Foods Industrial City — Sadat City",
          "mapQuery": "سايلو فودز مدينة السادات"
        },
        {
          "ar": "شركة السكر والصناعات التكاملية — الحوامدية، الجيزة",
          "en": "Egyptian Sugar Co. — Hawamdiya, Giza",
          "mapQuery": "شركة السكر والصناعات التكاملية الحوامدية"
        },
        {
          "ar": "شركة قها للأغذية المحفوظة — القليوبية",
          "en": "Kaha Preserved Foods — Qalyubia",
          "mapQuery": "شركة قها للأغذية المحفوظة"
        },
        {
          "ar": "شركة إدفينا للأغذية المحفوظة — الإسكندرية",
          "en": "Edfina Foods — Alexandria",
          "mapQuery": "شركة إدفينا الإسكندرية"
        }
      ],
      "mapQuery": "سايلو فودز مدينة السادات"
    },
    {
      "id": "eg-govfac-mahalla-egyptalum-ncic-eastern",
      "pillar": "wholesale_factories",
      "sub": "gov_factories",
      "city": "delta",
      "nameAr": "القلاع الصناعية الحكومية: غزل المحلة • مصر للألمنيوم • النصر للكيماويات • الشرقية للدخان",
      "nameEn": "State Heavy Industry: Misr Spinning Mahalla • Egyptalum • NCIC • Eastern Co.",
      "areaAr": "المحلة الكبرى • نجع حمادي (قنا) • أبو رواش والعين السخنة • 6 أكتوبر",
      "areaEn": "El-Mahalla • Nag Hammadi (Qena) • Abu Rawash/Sokhna • 6th Oct",
      "descAr": "أضخم القلاع الصناعية الحكومية والوطنية في مصر: شركة مصر للغزل والنسيج بالمحلة (بأكبر مصنع غزل في العالم — غزل 1)، مصر للألمنيوم بنجع حمادي، النصر للكيماويات الوسيطة، كيما أسوان، ومجمع الشرقية للدخان بـ 6 أكتوبر.",
      "descEn": "Egypt's national industrial giants: Misr Spinning (world's largest spinning mill), Egyptalum, NCIC chemicals, KIMA Aswan, and Eastern Company.",
      "specialtiesAr": [
        "مصر للغزل والنسيج بالمحلة",
        "مصر للألمنيوم نجع حمادي",
        "النصر للكيماويات الوسيطة",
        "الشرقية للدخان 6 أكتوبر"
      ],
      "specialtiesEn": [
        "Misr Spinning Mahalla",
        "Egyptalum Nag Hammadi",
        "NCIC Chemicals",
        "Eastern Company"
      ],
      "hoursAr": "الأحد – الخميس 8:00 ص – 4:00 م",
      "hoursEn": "Sun – Thu 8:00 AM – 4:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "شركة مصر للغزل والنسيج (غزل 1) — المحلة الكبرى",
          "en": "Misr Spinning & Weaving — El-Mahalla",
          "mapQuery": "شركة مصر للغزل والنسيج المحلة الكبرى"
        },
        {
          "ar": "شركة مصر للألمنيوم — نجع حمادي، قنا",
          "en": "Egyptalum — Nag Hammadi, Qena",
          "mapQuery": "شركة مصر للألمنيوم نجع حمادي"
        },
        {
          "ar": "شركة النصر للكيماويات الوسيطة — أبو رواش والعين السخنة",
          "en": "NCIC — Abu Rawash & Ain Sokhna",
          "mapQuery": "شركة النصر للكيماويات الوسيطة أبو رواش"
        },
        {
          "ar": "الشركة الشرقية للدخان (إيسترن كومباني) — 6 أكتوبر",
          "en": "Eastern Company — 6th of October",
          "mapQuery": "الشركة الشرقية للدخان 6 أكتوبر"
        }
      ],
      "mapQuery": "شركة مصر للغزل والنسيج المحلة الكبرى"
    },
    {
      "id": "eg-brands-global-fashion",
      "pillar": "malls_markets",
      "sub": "brands_fashion",
      "city": "cairo",
      "nameAr": "أشهر براندات الملابس العالمية في مصر (Zara • H&M • LC Waikiki • Defacto • Pull&Bear)",
      "nameEn": "Top Global Fashion Brands in Egypt (Zara • H&M • LC Waikiki • Defacto • Pull&Bear)",
      "areaAr": "سيتي ستارز • كايرو فيستيفال • مول مصر • مول العرب • سيتي سنتر ألماظة والإسكندرية",
      "areaEn": "Citystars • CFC • Mall of Egypt • Mall of Arabia • City Centre",
      "descAr": "تجمع أكبر العلامات التجارية العالمية للأزياء الرجالي والحريمي والأطفالي في مصر: زارا، إتش آند إم، إل سي وايكيكي، ديفاكتو، بول آند بير، بيرشكا، ماسيمو دوتي، وماكس فاشون.",
      "descEn": "Egypt's leading global fashion retail hubs featuring Zara, H&M, LC Waikiki, Defacto, Pull&Bear, Bershka, Massimo Dutti, and Max Fashion.",
      "specialtiesAr": [
        "زارا وماسيمو دوتي",
        "إتش آند إم وماكس",
        "إل سي وايكيكي وديفاكتو",
        "بول آند بير وبيرشكا"
      ],
      "specialtiesEn": [
        "Zara & Massimo Dutti",
        "H&M & Max Fashion",
        "LC Waikiki & Defacto",
        "Pull&Bear & Bershka"
      ],
      "hoursAr": "يومياً 10:00 ص – 11:00 م (الخميس والجمعة حتى 12:00 ص)",
      "hoursEn": "Daily 10:00 AM – 11:00 PM (Thu-Fri until 12:00 AM)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "Zara & Pull&Bear — كايرو فيستيفال سيتي وسيتي ستارز ومول مصر",
          "en": "Zara — CFC, Citystars & Mall of Egypt",
          "mapQuery": "Zara Cairo Festival City"
        },
        {
          "ar": "H&M — سيتي سنتر ألماظة ومول مصر ومول العرب",
          "en": "H&M — Cairo & Giza Malls",
          "mapQuery": "H&M Mall of Egypt"
        },
        {
          "ar": "LC Waikiki & Defacto — جميع المولات الكبرى بالمحافظات",
          "en": "LC Waikiki & Defacto — Nationwide",
          "mapQuery": "LC Waikiki Cairo"
        }
      ],
      "mapQuery": "Zara Cairo Festival City Mall"
    },
    {
      "id": "eg-brands-local-fashion",
      "pillar": "malls_markets",
      "sub": "brands_fashion",
      "city": "cairo",
      "nameAr": "أشهر البراندات المصرية للملابس (Town Team • Concrete • Mobaco • Tie House • Dalydress)",
      "nameEn": "Top Egyptian Fashion Brands (Town Team • Concrete • Mobaco • Tie House • Dalydress)",
      "areaAr": "فروع في جميع المولات والشوارع التجارية بالقاهرة والإسكندرية والمحافظات",
      "areaEn": "Malls & High Streets across Cairo, Alexandria & Governorates",
      "descAr": "أقوى العلامات التجارية المصرية في الأزياء الكلاسيك والكاجوال والقطن المصري الفاخر: كونكريت، موباكو قطن، تاون تيم، تاي هاوس، دالي دريس، أكتيف، وكارينا.",
      "descEn": "Egypt's premier homegrown fashion brands celebrated for Egyptian cotton, tailored menswear, and contemporary womenswear.",
      "specialtiesAr": [
        "كونكريت (Concrete)",
        "موباكو قطن (Mobaco)",
        "تاون تيم وتاي هاوس",
        "دالي دريس وكارينا"
      ],
      "specialtiesEn": [
        "Concrete",
        "Mobaco Cottons",
        "Town Team & Tie House",
        "Dalydress & Carina"
      ],
      "hoursAr": "يومياً 10:00 ص – 11:00 م",
      "hoursEn": "Daily 10:00 AM – 11:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "كونكريت (Concrete) — سيتي ستارز، أركان، كايرو فيستيفال",
          "en": "Concrete — Cairo & Zayed",
          "mapQuery": "Concrete Fashion Cairo"
        },
        {
          "ar": "موباكو قطن (Mobaco) — الزمالك، مصر الجديدة، الإسكندرية",
          "en": "Mobaco Cottons — Egypt",
          "mapQuery": "Mobaco Cottons Cairo"
        },
        {
          "ar": "تاون تيم (Town Team) — فروع الجمهورية",
          "en": "Town Team — Nationwide",
          "mapQuery": "Town Team Egypt Cairo"
        },
        {
          "ar": "دالي دريس وتاي هاوس — المولات الكبرى",
          "en": "Dalydress & Tie House — Malls",
          "mapQuery": "Dalydress Cairo"
        }
      ],
      "mapQuery": "Town Team Cairo Egypt"
    },
    {
      "id": "eg-brands-perfumes",
      "pillar": "malls_markets",
      "sub": "brands_fashion",
      "city": "cairo",
      "nameAr": "أشهر براندات العطور والتجميل (مزايا • فيسز • فورتشن • العربية للعود • عبد الصمد القرشي)",
      "nameEn": "Top Perfume & Beauty Brands (Mazaya • Faces • Fortune • Arabian Oud • ASQ)",
      "areaAr": "المولات الكبرى بالقاهرة والجيزة والإسكندرية والعاصمة الجديدة",
      "areaEn": "Major Malls in Cairo, Giza, Alexandria & New Capital",
      "descAr": "أشهر متاجر العطور العالمية الأصلية والعود العربي الفاخر في مصر: مزايا، فيسز، فورتشن، العربية للعود، عبد الصمد القرشي، باث آند بودي ووركس، وفيكتوريا سيكريت.",
      "descEn": "Egypt's top destinations for authentic luxury global fragrances, Arabian oud, and body care across major malls.",
      "specialtiesAr": [
        "عطور عالمية أصلية (مزايا وفيسز)",
        "العربية للعود وعبد الصمد القرشي",
        "باث آند بودي ووركس",
        "هدايا عطور فاخرة"
      ],
      "specialtiesEn": [
        "Mazaya & Faces",
        "Arabian Oud & ASQ",
        "Bath & Body Works",
        "Luxury Perfumes"
      ],
      "hoursAr": "يومياً 10:00 ص – 11:00 م",
      "hoursEn": "Daily 10:00 AM – 11:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مزايا (Mazaya) وفيسز (Faces) — سيتي ستارز وكايرو فيستيفال ومول مصر",
          "en": "Mazaya & Faces — Major Malls",
          "mapQuery": "Mazaya Perfumes Cairo"
        },
        {
          "ar": "العربية للعود وعبد الصمد القرشي — سيتي ستارز ومول العرب",
          "en": "Arabian Oud & Abdul Samad Al Qurashi",
          "mapQuery": "العربية للعود سيتي ستارز القاهرة"
        },
        {
          "ar": "باث آند بودي ووركس (Bath & Body Works) — كايرو فيستيفال ومول مصر",
          "en": "Bath & Body Works — Egypt",
          "mapQuery": "Bath and Body Works Cairo"
        }
      ],
      "mapQuery": "Mazaya Perfumes Cairo"
    },
    {
      "id": "eg-brands-shoes-bags",
      "pillar": "malls_markets",
      "sub": "brands_fashion",
      "city": "cairo",
      "nameAr": "أشهر براندات الأحذية والشنط (Nike • Adidas • Skechers • Aldo • Clarks • Dejavu • Samsonite)",
      "nameEn": "Top Shoes & Bags Brands (Nike • Adidas • Skechers • Aldo • Clarks • Dejavu • Samsonite)",
      "areaAr": "سيتي ستارز • كايرو فيستيفال • مول مصر • مول العرب • أركان • سيتي سنتر",
      "areaEn": "Major Malls & Sports Hubs in Cairo, Giza & Alex",
      "descAr": "دليل أشهر متاجر الأحذية الرياضية والكلاسيك وشنط السفر والحريمي الأصلية في مصر: نايك، أديداس، سكتشرز، ألدو، كلاركس، تمبرلاند، ديجافو، شو روم، وسامسونايت.",
      "descEn": "Authentic athletic footwear, leather shoes, designer handbags, and travel luggage stores across Egypt's major malls.",
      "specialtiesAr": [
        "نايك وأديداس وسكتشرز",
        "ألدو وكلاركس وتمبرلاند",
        "ديجافو وشو روم",
        "شنط سفر سامسونايت وكاربيزا"
      ],
      "specialtiesEn": [
        "Nike, Adidas & Skechers",
        "Aldo, Clarks & Timberland",
        "Dejavu & Shoeroom",
        "Samsonite & Carpisa Bags"
      ],
      "hoursAr": "يومياً 10:00 ص – 11:00 م",
      "hoursEn": "Daily 10:00 AM – 11:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "Nike & Adidas & Skechers — كايرو فيستيفال ومول مصر ومول العرب",
          "en": "Nike, Adidas & Skechers — Cairo",
          "mapQuery": "Nike Store Cairo Festival City"
        },
        {
          "ar": "Aldo & Clarks & Timberland — سيتي ستارز وسيتي سنتر ألماظة",
          "en": "Aldo, Clarks & Timberland — Cairo",
          "mapQuery": "Aldo Citystars Cairo"
        },
        {
          "ar": "Dejavu & Samsonite — المولات الكبرى بالقاهرة والإسكندرية",
          "en": "Dejavu & Samsonite — Egypt",
          "mapQuery": "Dejavu Shoes Cairo"
        }
      ],
      "mapQuery": "Skechers Cairo Festival City"
    },
    {
      "id": "eg-newcap-cbd-downtown-malls",
      "pillar": "malls_markets",
      "sub": "new_capital_luxury",
      "city": "new_cities",
      "nameAr": "العاصمة الإدارية الجديدة: البرج الأيقوني (CBD) • الداون تاون • أفخم المولات والوجهات",
      "nameEn": "New Administrative Capital: Iconic Tower (CBD), Downtown & Luxury Malls",
      "areaAr": "العاصمة الإدارية الجديدة — شرق القاهرة",
      "areaEn": "New Administrative Capital — East Cairo",
      "descAr": "أفخم الوجهات التجارية والإدارية والترفيهية في العاصمة الإدارية الجديدة: منطقة الأعمال المركزية والبرج الأيقوني (الأطول بأفريقيا)، داون تاون العاصمة، فندق ومول الماسة، بيراميدز مول، لافاييت مول، جراند سكوير، ومدينة الفنون والثقافة.",
      "descEn": "Luxury commercial & lifestyle destinations in Egypt's New Capital: the Iconic Tower (Africa's tallest), Downtown malls, Al Masa, and Arts & Culture City.",
      "specialtiesAr": [
        "البرج الأيقوني CBD",
        "داون تاون العاصمة",
        "الماسة ولافاييت وبيراميدز مول",
        "مدينة الفنون والثقافة"
      ],
      "specialtiesEn": [
        "Iconic Tower CBD",
        "New Capital Downtown",
        "Al Masa & Luxury Malls",
        "Arts & Culture City"
      ],
      "hoursAr": "يومياً 10:00 ص – 12:00 منتصف الليل",
      "hoursEn": "Daily 10:00 AM – 12:00 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "البرج الأيقوني ومنطقة الأعمال المركزية (CBD) — العاصمة الإدارية",
          "en": "Iconic Tower & CBD — New Capital",
          "mapQuery": "البرج الأيقوني العاصمة الإدارية الجديدة"
        },
        {
          "ar": "منطقة الداون تاون ومولات العاصمة (بيراميدز / لافاييت / جراند سكوير)",
          "en": "Downtown Malls — New Capital",
          "mapQuery": "داون تاون العاصمة الإدارية الجديدة"
        },
        {
          "ar": "فندق ومنتجع الماسة كابيتال — العاصمة الإدارية",
          "en": "St. Regis Almasa — New Capital",
          "mapQuery": "فندق الماسة العاصمة الإدارية الجديدة"
        },
        {
          "ar": "مدينة الفنون والثقافة (دار الأوبرا الجديدة) — العاصمة الإدارية",
          "en": "City of Arts and Culture — New Capital",
          "mapQuery": "مدينة الفنون والثقافة العاصمة الإدارية"
        }
      ],
      "mapQuery": "البرج الأيقوني العاصمة الإدارية الجديدة"
    },
    {
      "id": "eg-newcap-newcairo-luxury",
      "pillar": "malls_markets",
      "sub": "new_capital_luxury",
      "city": "new_cities",
      "nameAr": "أفخم وجهات القاهرة الجديدة ومدينتي: 5A Waterway • أوبن إير مول • جاردن 8 • ديستريكت 5",
      "nameEn": "New Cairo & Madinaty Luxury: 5A Waterway • Open Air Mall • Garden 8 • District 5",
      "areaAr": "التجمع الخامس • الرحاب • مدينتي • القطامية",
      "areaEn": "5th Settlement • Rehab • Madinaty • Katameya",
      "descAr": "أرقى المجمعات المفتوحة والمولات الفاخرة في شرق القاهرة؛ تضم أرقى المطاعم والكافيهات والبراندات العالمية والسينمات في أجواء عصرية راقية.",
      "descEn": "East Cairo's premier upscale open-air lifestyle plazas, designer boutiques, and fine-dining destinations.",
      "specialtiesAr": [
        "5A وذا واتر واي",
        "أوبن إير مول مدينتي",
        "جاردن 8 وO1",
        "ديستريكت 5 وداون تاون قطامية"
      ],
      "specialtiesEn": [
        "5A & The Waterway",
        "Open Air Mall Madinaty",
        "Garden 8 & O1",
        "District 5 & Downtown Katameya"
      ],
      "hoursAr": "يومياً 10:00 ص – 1:00 ص",
      "hoursEn": "Daily 10:00 AM – 1:00 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "5A by The Waterway — التجمع الخامس",
          "en": "5A by The Waterway — New Cairo",
          "mapQuery": "5A by The Waterway New Cairo"
        },
        {
          "ar": "أوبن إير مول (Open Air Mall) — مدينتي",
          "en": "Open Air Mall — Madinaty",
          "mapQuery": "Open Air Mall Madinaty"
        },
        {
          "ar": "جاردن 8 (Garden 8) وأرابيلا بلازا — التجمع الخامس",
          "en": "Garden 8 — New Cairo",
          "mapQuery": "Garden 8 Mall New Cairo"
        },
        {
          "ar": "ديستريكت 5 (District 5) وداون تاون قطامية",
          "en": "District 5 & Downtown Katameya",
          "mapQuery": "District 5 Mall New Cairo"
        }
      ],
      "mapQuery": "5A by The Waterway New Cairo"
    },
    {
      "id": "eg-newcap-zayed-alamain-luxury",
      "pillar": "malls_markets",
      "sub": "new_capital_luxury",
      "city": "new_cities",
      "nameAr": "أفخم وجهات الشيخ زايد والعلمين الجديدة: أركان بلازا • بارك ستريت • نورث سكوير مول",
      "nameEn": "Sheikh Zayed & New Alamein Luxury: Arkan Plaza • Park St • North Square Mall",
      "areaAr": "الشيخ زايد (غرب القاهرة) • مدينة العلمين الجديدة (الساحل الشمالي)",
      "areaEn": "Sheikh Zayed (West Cairo) • New Alamein City (North Coast)",
      "descAr": "أفخم المولات والوجهات الراقية بغرب القاهرة والساحل الشمالي: أركان بلازا وبارك ستريت وكابيتال بيزنس بارك بالشيخ زايد، ونورث سكوير مول وأبراج وممشى العلمين الجديدة.",
      "descEn": "West Cairo and North Coast's premier luxury retail & dining destinations: Arkan Plaza, Park St., and New Alamein's North Square Mall.",
      "specialtiesAr": [
        "أركان بلازا الشيخ زايد",
        "بارك ستريت وكابيتال بيزنس بارك",
        "نورث سكوير العلمين الجديدة",
        "أبراج وممشى العلمين"
      ],
      "specialtiesEn": [
        "Arkan Plaza Zayed",
        "Park St. & Capital Park",
        "North Square New Alamein",
        "Alamein Towers"
      ],
      "hoursAr": "يومياً 10:00 ص – 1:00 ص",
      "hoursEn": "Daily 10:00 AM – 1:00 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "أركان بلازا (Arkan Plaza) — الشيخ زايد",
          "en": "Arkan Plaza — Sheikh Zayed",
          "mapQuery": "Arkan Plaza Sheikh Zayed"
        },
        {
          "ar": "بارك ستريت (Park St.) وكابيتال بيزنس بارك — الشيخ زايد",
          "en": "Park St. — Sheikh Zayed",
          "mapQuery": "Park Street Sheikh Zayed"
        },
        {
          "ar": "نورث سكوير مول (North Square) — العلمين الجديدة",
          "en": "North Square Mall — New Alamein",
          "mapQuery": "North Square Mall New Alamein"
        },
        {
          "ar": "أبراج وممشى العلمين الجديدة — الساحل الشمالي",
          "en": "New Alamein Towers Promenade",
          "mapQuery": "أبراج العلمين الجديدة"
        }
      ],
      "mapQuery": "Arkan Plaza Sheikh Zayed"
    },
    {
      "id": "eg-gov-police-cairo-east-central",
      "pillar": "government",
      "sub": "police",
      "city": "cairo",
      "nameAr": "أقسام شرطة وسط وشرق القاهرة (قصر النيل • مصر الجديدة • مدينة نصر • التجمع • المعادي)",
      "nameEn": "Cairo Police Stations (Qasr El Nil • Heliopolis • Nasr City • New Cairo • Maadi)",
      "areaAr": "القاهرة الكبرى — النجدة: 122 • المطافئ: 180 • الإسعاف: 123 • المرور: 128",
      "areaEn": "Greater Cairo — Police Emergency: 122 • Fire: 180 • Ambulance: 123",
      "descAr": "دليل أهم أقسام الشرطة في وسط وشرق وجنوب القاهرة مع اللوكيشن المباشر على خرائط جوجل وأرقام الطوارئ الموحدة (النجدة 122) لتحرير المحاضر واستخراج الفيش والتشبيه والخدمات الأمنية.",
      "descEn": "Major Cairo police stations with direct Google Maps links and Egypt emergency hotlines (122 Police) for reports and security clearances.",
      "specialtiesAr": [
        "النجدة 122",
        "تحرير المحاضر",
        "الفيش والتشبيه المميكن",
        "أقسام القاهرة الكبرى"
      ],
      "specialtiesEn": [
        "Emergency 122",
        "Police Reports",
        "Criminal Record Certificate",
        "Cairo Police"
      ],
      "hoursAr": "تعمل على مدار 24 ساعة (استخراج الفيش 8:30 ص – 2:30 م)",
      "hoursEn": "Open 24 Hours (Clearances 8:30 AM – 2:30 PM)",
      "phone": "122",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "قسم شرطة قصر النيل — وسط البلد",
          "en": "Qasr El Nil Police Station — Downtown",
          "mapQuery": "قسم شرطة قصر النيل القاهرة"
        },
        {
          "ar": "قسم شرطة مصر الجديدة — شارع إبراهيم اللقاني",
          "en": "Heliopolis Police Station",
          "mapQuery": "قسم شرطة مصر الجديدة القاهرة"
        },
        {
          "ar": "قسم شرطة مدينة نصر أول — شارع عباس العقاد",
          "en": "Nasr City 1st Police Station",
          "mapQuery": "قسم شرطة مدينة نصر أول القاهرة"
        },
        {
          "ar": "قسم شرطة التجمع الخامس والتجمع الأول — القاهرة الجديدة",
          "en": "New Cairo 5th & 1st Settlement Police",
          "mapQuery": "قسم شرطة التجمع الخامس القاهرة الجديدة"
        },
        {
          "ar": "قسم شرطة المعادي — شارع 9، المعادي",
          "en": "Maadi Police Station — Cairo",
          "mapQuery": "قسم شرطة المعادي القاهرة"
        },
        {
          "ar": "قسم شرطة شبرا والسيدة زينب والمطرية وعين شمس",
          "en": "Shubra, Sayeda Zeinab & Matareya Police",
          "mapQuery": "قسم شرطة شبرا القاهرة"
        }
      ],
      "mapQuery": "قسم شرطة قصر النيل القاهرة",
      "docsGuide": {
        "ar": [
          "رقم شرطة النجدة الموحد في جميع محافظات مصر: 122 (على مدار الساعة).",
          "الإسعاف: 123 • الحماية المدنية والمطافئ: 180 • شرطة السياحة: 126 • طوارئ المرور: 01221110000.",
          "لاستخراج صحيفة الحالة الجنائية (الفيش): أصل بطاقة الرقم القومي السارية (أو شهادة الميلاد للقُصّر)."
        ],
        "en": [
          "Unified Police Emergency across Egypt: 122 (24/7).",
          "Ambulance: 123 • Fire/Civil Defense: 180 • Tourist Police: 126.",
          "For Criminal Record Certificate (Fish): bring valid original National ID."
        ]
      }
    },
    {
      "id": "eg-gov-police-giza-alex-governorates",
      "pillar": "government",
      "sub": "police",
      "city": "giza",
      "nameAr": "أقسام شرطة الجيزة وأكتوبر والإسكندرية والمحافظات",
      "nameEn": "Giza, 6th of October, Alexandria & Governorates Police Stations",
      "areaAr": "الجيزة • 6 أكتوبر • الشيخ زايد • الإسكندرية • الدلتا • الصعيد • البحر الأحمر",
      "areaEn": "Giza • 6th Oct • Zayed • Alexandria • Delta • Upper Egypt",
      "descAr": "عناوين ومواقع أبرز أقسام الشرطة في الجيزة والمدن الجديدة والإسكندرية وعواصم المحافظات والمدن السياحية على خرائط جوجل.",
      "descEn": "Direct Google Maps locations for major police stations in Giza, 6th of October, Alexandria, Delta, Upper Egypt, and Red Sea resorts.",
      "specialtiesAr": [
        "أقسام الدقي والهرم وأكتوبر وزايد",
        "أقسام الإسكندرية",
        "أقسام الدلتا والصعيد",
        "شرطة السياحة 126"
      ],
      "specialtiesEn": [
        "Dokki, Haram & 6th Oct",
        "Alexandria Police",
        "Delta & Upper Egypt",
        "Tourist Police 126"
      ],
      "hoursAr": "تعمل على مدار 24 ساعة يومياً",
      "hoursEn": "Open 24 Hours Daily",
      "phone": "122",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "قسم شرطة الدقي والعجوزة — الجيزة",
          "en": "Dokki & Agouza Police Station — Giza",
          "mapQuery": "قسم شرطة الدقي الجيزة"
        },
        {
          "ar": "قسم شرطة الهرم والعمرانية — الجيزة",
          "en": "Al Haram Police Station — Giza",
          "mapQuery": "قسم شرطة الهرم الجيزة"
        },
        {
          "ar": "قسم شرطة 6 أكتوبر أول والشيخ زايد",
          "en": "6th of October & Sheikh Zayed Police",
          "mapQuery": "قسم شرطة أول 6 أكتوبر"
        },
        {
          "ar": "قسم شرطة سيدي جابر والرمل والمنتزه — الإسكندرية",
          "en": "Sidi Gaber & Raml Police — Alexandria",
          "mapQuery": "قسم شرطة سيدي جابر الإسكندرية"
        },
        {
          "ar": "أقسام شرطة طنطا والمنصورة والزقازيق وأسيوط",
          "en": "Tanta, Mansoura, Zagazig & Assiut Police",
          "mapQuery": "قسم شرطة أول طنطا"
        },
        {
          "ar": "أقسام شرطة الأقصر وأسوان والغردقة وشرم الشيخ",
          "en": "Luxor, Aswan, Hurghada & Sharm Police",
          "mapQuery": "قسم شرطة الغردقة البحر الأحمر"
        }
      ],
      "mapQuery": "قسم شرطة الدقي الجيزة"
    },
    {
      "id": "eg-gov-notary-cairo-malls",
      "pillar": "government",
      "sub": "notary",
      "city": "cairo",
      "nameAr": "مكاتب الشهر العقاري والتوثيق بالقاهرة والفروع المميكنة بالمولات والنوادي",
      "nameEn": "Notary Public Offices in Cairo & Express Mall/Club Branches",
      "areaAr": "رمسيس (المقر الرئيسي) • مدينة نصر • مصر الجديدة • التجمع • المعادي • المولات",
      "areaEn": "Ramses HQ • Nasr City • Heliopolis • New Cairo • Maadi • Malls",
      "descAr": "دليل مكاتب الشهر العقاري والتوثيق المميكنة بالقاهرة لعمل التوكيلات الرسمية، عقود بيع السيارات والعقارات، وإثبات التاريخ؛ تشمل الفروع المسائية السريعة داخل المولات والنوادي وسيارات التوثيق المتنقلة.",
      "descEn": "Cairo automated Notary Public offices for powers of attorney, vehicle & property contracts, including evening express mall branches.",
      "specialtiesAr": [
        "المقر الرئيسي برمسيس",
        "فروع سيتي ستارز وكايرو فيستيفال",
        "حجز عبر مصر الرقمية",
        "توكيلات وعقود سيارات"
      ],
      "specialtiesEn": [
        "Ramses HQ",
        "Mall Express Branches",
        "Digital Egypt Booking",
        "POA & Contracts"
      ],
      "hoursAr": "8:30 ص – 3:30 م (فروع المولات المسائية 5:00 م – 9:00 م)",
      "hoursEn": "8:30 AM – 3:30 PM (Mall Evening Shifts 5 PM – 9 PM)",
      "phone": "15999",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مصلحة الشهر العقاري الرئيسية — 57 شارع رمسيس، وسط البلد",
          "en": "Notary Public HQ — Ramses St, Cairo",
          "mapQuery": "مصلحة الشهر العقاري شارع رمسيس القاهرة"
        },
        {
          "ar": "الشهر العقاري المميكن — سيتي ستارز ومول كايرو فيستيفال",
          "en": "Express Notary — Citystars & CFC",
          "mapQuery": "الشهر العقاري سيتي ستارز القاهرة"
        },
        {
          "ar": "مكتب توثيق مدينة نصر ومصر الجديدة والتجمع الخامس",
          "en": "Nasr City, Heliopolis & New Cairo Notary",
          "mapQuery": "مكتب الشهر العقاري مدينة نصر القاهرة"
        },
        {
          "ar": "مكتب توثيق المعادي والنادي الأهلي ونادي الشمس",
          "en": "Maadi & Sports Clubs Notary",
          "mapQuery": "مكتب الشهر العقاري المعادي القاهرة"
        }
      ],
      "mapQuery": "مصلحة الشهر العقاري شارع رمسيس القاهرة",
      "docsGuide": {
        "ar": [
          "يُنصح بالحجز المسبق عبر تطبيق «أرغب في عمل توكيل» أو بوابة «مصر الرقمية» لتجنب الانتظار.",
          "أحضر أصل بطاقة الرقم القومي السارية + بيانات الموكل إليه كاملة."
        ],
        "en": [
          "Pre-book via \"Digital Egypt\" portal or the official Notary app to save time.",
          "Bring valid original National ID and full details of the authorized party."
        ]
      }
    },
    {
      "id": "eg-gov-notary-giza-alex-governorates",
      "pillar": "government",
      "sub": "notary",
      "city": "alex",
      "nameAr": "مكاتب الشهر العقاري بالجيزة والإسكندرية والدلتا والصعيد",
      "nameEn": "Notary Public Offices — Giza, Alexandria, Delta & Upper Egypt",
      "areaAr": "الجيزة • 6 أكتوبر • الإسكندرية • طنطا • المنصورة • الزقازيق • أسيوط • الأقصر • أسوان",
      "areaEn": "Giza • 6th Oct • Alexandria • Tanta • Mansoura • Assiut • Luxor",
      "descAr": "عناوين ومواقع أبرز مكاتب الشهر العقاري والتوثيق المميكنة على مستوى الجمهورية خارج القاهرة بما يشمل فروع مول العرب وداندي مول وسموحة ومحطة الرمل وعواصم المحافظات.",
      "descEn": "Nationwide Notary Public branches across Giza, 6th of October, Alexandria, Delta cities, and Upper Egypt.",
      "specialtiesAr": [
        "مول العرب وداندي مول",
        "سموحة ومحطة الرمل والمنشية",
        "طنطا والمنصورة والزقازيق",
        "أسيوط والأقصر وأسوان"
      ],
      "specialtiesEn": [
        "Mall of Arabia & Dandy",
        "Alexandria Branches",
        "Delta Governorates",
        "Upper Egypt Branches"
      ],
      "hoursAr": "السبت – الخميس 8:30 ص – 3:30 م",
      "hoursEn": "Sat – Thu 8:30 AM – 3:30 PM",
      "phone": "15999",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "الشهر العقاري — الدقي ومول العرب وداندي مول (الجيزة/أكتوبر)",
          "en": "Giza, Mall of Arabia & Dandy Mall Notary",
          "mapQuery": "مكتب الشهر العقاري مول العرب 6 أكتوبر"
        },
        {
          "ar": "الشهر العقاري — محطة الرمل وسموحة والمنشية (الإسكندرية)",
          "en": "Alexandria Notary Offices",
          "mapQuery": "الشهر العقاري محطة الرمل الإسكندرية"
        },
        {
          "ar": "الشهر العقاري — طنطا والمنصورة والزقازيق ودمياط",
          "en": "Tanta, Mansoura, Zagazig & Damietta Notary",
          "mapQuery": "مكتب الشهر العقاري طنطا"
        },
        {
          "ar": "الشهر العقاري — أسيوط والأقصر وأسوان والغردقة",
          "en": "Assiut, Luxor, Aswan & Hurghada Notary",
          "mapQuery": "مكتب الشهر العقاري أسيوط"
        }
      ],
      "mapQuery": "الشهر العقاري محطة الرمل الإسكندرية"
    },
    {
      "id": "eg-gov-parliament-senate",
      "pillar": "government",
      "sub": "ministries_parliament",
      "city": "new_cities",
      "nameAr": "مجلس النواب (الشعب) ومجلس الشيوخ (الشورى)",
      "nameEn": "Egyptian House of Representatives (Parliament) & Senate",
      "areaAr": "الحي الحكومي (العاصمة الإدارية الجديدة) • شارع قصر العيني (وسط القاهرة)",
      "areaEn": "Gov District (New Capital) • Qasr El Einy St (Downtown Cairo)",
      "descAr": "المقرات الرسمية للسلطة التشريعية في مصر: مبنى مجلس النواب (الشعب) ومجلس الشيوخ (الشورى) بمقريهما التاريخيين في قصر العيني والمقرين الجديدين العملاقين في الحي الحكومي بالعاصمة الإدارية الجديدة.",
      "descEn": "Egypt's legislative landmarks: the House of Representatives and Senate at both their historic Qasr El Einy seats and monumental New Administrative Capital complex.",
      "specialtiesAr": [
        "مجلس النواب (الشعب)",
        "مجلس الشيوخ (الشورى)",
        "المقر التاريخي بقصر العيني",
        "المقر الجديد بالعاصمة الإدارية"
      ],
      "specialtiesEn": [
        "House of Representatives",
        "Egyptian Senate",
        "Historic Qasr El Einy",
        "New Capital Parliament"
      ],
      "hoursAr": "الأحد – الخميس 9:00 ص – 3:00 م (المواعيد الرسمية)",
      "hoursEn": "Sun – Thu 9:00 AM – 3:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مجلس النواب المصري — الحي الحكومي، العاصمة الإدارية الجديدة",
          "en": "House of Representatives — New Capital",
          "mapQuery": "مجلس النواب العاصمة الإدارية الجديدة"
        },
        {
          "ar": "مجلس النواب المصري (المقر التاريخي) — شارع قصر العيني، القاهرة",
          "en": "Egyptian Parliament — Qasr El Einy, Cairo",
          "mapQuery": "مجلس النواب المصري قصر العيني القاهرة"
        },
        {
          "ar": "مجلس الشيوخ المصري — قصر العيني والعاصمة الإدارية",
          "en": "Egyptian Senate — Qasr El Einy & New Capital",
          "mapQuery": "مجلس الشيوخ المصري قصر العيني القاهرة"
        }
      ],
      "mapQuery": "مجلس النواب المصري قصر العيني القاهرة"
    },
    {
      "id": "eg-gov-ministries-cabinet",
      "pillar": "government",
      "sub": "ministries_parliament",
      "city": "new_cities",
      "nameAr": "مجلس الوزراء والحي الحكومي والوزارات الحيوية في مصر",
      "nameEn": "Egyptian Cabinet & Key Ministries (New Capital & Cairo)",
      "areaAr": "الحي الحكومي (العاصمة الإدارية الجديدة) • التجمع الخامس • وسط القاهرة",
      "areaEn": "Government District (New Capital) • New Cairo • Downtown",
      "descAr": "دليل مقار مجلس الوزراء والوزارات السيادية والخدمية: الداخلية (التجمع الخامس)، الخارجية، العدل، المالية، الصحة، التربية والتعليم، التموين، التجارة والصناعة، والهيئة العامة للاستثمار.",
      "descEn": "Official locations of the Egyptian Cabinet and key ministries in the New Capital Government District and Cairo.",
      "specialtiesAr": [
        "مجلس الوزراء (الحي الحكومي)",
        "وزارة الداخلية (التجمع)",
        "الخارجية والعدل والمالية",
        "الصحة والتعليم والتموين"
      ],
      "specialtiesEn": [
        "Egyptian Cabinet",
        "Ministry of Interior",
        "Foreign Affairs, Justice & Finance",
        "Health, Education & Supply"
      ],
      "hoursAr": "الأحد – الخميس 8:30 ص – 3:00 م",
      "hoursEn": "Sun – Thu 8:30 AM – 3:00 PM",
      "phone": "16528",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مقر مجلس الوزراء والحي الحكومي — العاصمة الإدارية الجديدة",
          "en": "Cabinet & Government District — New Capital",
          "mapQuery": "مجلس الوزراء العاصمة الإدارية الجديدة"
        },
        {
          "ar": "وزارة الداخلية المصرية — أكاديمية الشرطة، التجمع الخامس",
          "en": "Ministry of Interior — New Cairo",
          "mapQuery": "وزارة الداخلية التجمع الخامس القاهرة"
        },
        {
          "ar": "وزارة الخارجية (التصديقات والديوان) — العاصمة وماسبيرو",
          "en": "Ministry of Foreign Affairs — Egypt",
          "mapQuery": "وزارة الخارجية المصرية القاهرة"
        },
        {
          "ar": "وزارات العدل، المالية، الصحة، والتربية والتعليم — الحي الحكومي",
          "en": "Justice, Finance, Health & Education Ministries",
          "mapQuery": "الحي الحكومي العاصمة الإدارية الجديدة"
        }
      ],
      "mapQuery": "الحي الحكومي العاصمة الإدارية الجديدة",
      "docsGuide": {
        "ar": [
          "الخط الساخن لمنظومة الشكاوى الحكومية الموحدة بمجلس الوزراء: 16528."
        ],
        "en": [
          "Unified Cabinet Government Complaints Hotline: 16528."
        ]
      }
    },
    {
      "id": "eg-gov-media-maspero-empc",
      "pillar": "government",
      "sub": "media_tv",
      "city": "cairo",
      "nameAr": "مبنى الإذاعة والتلفزيون (ماسبيرو) ومدينة الإنتاج الإعلامي ونقابة الصحفيين",
      "nameEn": "Maspero TV & Radio Building, Media Production City (EMPC) & Press Syndicate",
      "areaAr": "كورنيش النيل (ماسبيرو) • مدينة 6 أكتوبر • وسط البلد، القاهرة",
      "areaEn": "Nile Corniche (Maspero) • 6th of October • Downtown Cairo",
      "descAr": "أكبر وأعرق المقار الإعلامية والتلفزيونية في مصر والوطن العربي: مبنى ماسبيرو (الهيئة الوطنية للإعلام)، مدينة الإنتاج الإعلامي واستوديوهات القنوات الفضائية والنايل سات بـ 6 أكتوبر، ونقابة الصحفيين.",
      "descEn": "Egypt's iconic broadcasting & media HQs: Maspero Radio & TV Building, Egyptian Media Production City (EMPC) & Nilesat in 6th of October, and the Press Syndicate.",
      "specialtiesAr": [
        "مبنى ماسبيرو للإذاعة والتلفزيون",
        "مدينة الإنتاج الإعلامي (EMPC)",
        "القمر الصناعي نايل سات",
        "نقابة الصحفيين والمجلس الأعلى للإعلام"
      ],
      "specialtiesEn": [
        "Maspero TV & Radio HQ",
        "Media Production City",
        "Nilesat HQ",
        "Press Syndicate"
      ],
      "hoursAr": "بث وعمل 24 ساعة (الإدارات الرسمية 9:00 ص – 4:00 م)",
      "hoursEn": "24/7 Broadcasting (Admin 9:00 AM – 4:00 PM)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مبنى الإذاعة والتلفزيون (ماسبيرو) — كورنيش النيل، القاهرة",
          "en": "Maspero Radio & TV Building — Cairo",
          "mapQuery": "مبنى الإذاعة والتلفزيون ماسبيرو القاهرة"
        },
        {
          "ar": "مدينة الإنتاج الإعلامي (EMPC) — طريق الواحات، 6 أكتوبر",
          "en": "Egyptian Media Production City — 6th of October",
          "mapQuery": "مدينة الإنتاج الإعلامي 6 أكتوبر"
        },
        {
          "ar": "الشركة المصرية للأقمار الصناعية (نايل سات) — 6 أكتوبر",
          "en": "Nilesat HQ — 6th of October",
          "mapQuery": "شركة نايل سات 6 أكتوبر"
        },
        {
          "ar": "نقابة الصحفيين المصرية — شارع عبد الخالق ثروت، وسط البلد",
          "en": "Egyptian Press Syndicate — Downtown Cairo",
          "mapQuery": "نقابة الصحفيين وسط البلد القاهرة"
        }
      ],
      "mapQuery": "مبنى الإذاعة والتلفزيون ماسبيرو القاهرة"
    },
    {
      "id": "eg-park-cairo-major-parks",
      "pillar": "tourism_religion_parks",
      "sub": "parks_outings",
      "city": "cairo",
      "nameAr": "أشهر الحدائق العامة والمنتزهات بالقاهرة (الدولية • الأسرة • المريلاند • الأسماك • الفسطاط)",
      "nameEn": "Cairo Top Public Parks (International • Family Park • Merryland • Aquarium • Fustat)",
      "areaAr": "مدينة نصر • الرحاب • مصر الجديدة • الزمالك • مصر القديمة",
      "areaEn": "Nasr City • Rehab • Heliopolis • Zamalek • Old Cairo",
      "descAr": "باقة شاملة لأشهر الحدائق العائلية والمنتزهات المفتوحة في القاهرة الكبرى بمساحات خضراء واسعة، ألعاب أطفال، بحيرات، ومناطق جلوس عائلية.",
      "descEn": "Cairo's top family-friendly public parks offering lush gardens, lakes, playgrounds, and weekend picnic areas.",
      "specialtiesAr": [
        "الحديقة الدولية مدينة نصر",
        "حديقة الأسرة الرحاب",
        "حديقة المريلاند والأسماك",
        "حدائق تلال الفسطاط والأندلس"
      ],
      "specialtiesEn": [
        "International Park",
        "Family Park Rehab",
        "Merryland & Aquarium Grotto",
        "Fustat & Andalus Parks"
      ],
      "hoursAr": "يومياً 9:00 ص – 10:00 م",
      "hoursEn": "Daily 9:00 AM – 10:00 PM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "الحديقة الدولية — شارع عباس العقاد، مدينة نصر",
          "en": "International Park — Nasr City",
          "mapQuery": "الحديقة الدولية مدينة نصر القاهرة"
        },
        {
          "ar": "حديقة الأسرة (Family Park) — طريق السويس، الرحاب",
          "en": "Family Park — New Cairo / Rehab",
          "mapQuery": "حديقة الأسرة الرحاب القاهرة الجديدة"
        },
        {
          "ar": "حديقة المريلاند — روكسي، مصر الجديدة",
          "en": "Merryland Park — Heliopolis",
          "mapQuery": "حديقة المريلاند مصر الجديدة القاهرة"
        },
        {
          "ar": "حديقة الأسماك وحديقة الأندلس — الزمالك",
          "en": "Aquarium Grotto & Andalus Park — Zamalek",
          "mapQuery": "حديقة الأسماك الزمالك القاهرة"
        },
        {
          "ar": "حديقة تلال الفسطاط — مصر القديمة",
          "en": "Fustat Hills Park — Old Cairo",
          "mapQuery": "حديقة الفسطاط القاهرة"
        }
      ],
      "mapQuery": "الحديقة الدولية مدينة نصر القاهرة"
    },
    {
      "id": "eg-park-giza-alex-governorates",
      "pillar": "tourism_religion_parks",
      "sub": "parks_outings",
      "city": "alex",
      "nameAr": "حدائق الجيزة والإسكندرية والمحافظات (الأورمان • القناطر • المنتزه • أنطونيادس • النباتات)",
      "nameEn": "Giza, Alexandria & Governorates Parks (Orman • Qanater • Montaza • Antoniadis • Aswan)",
      "areaAr": "الجيزة • القناطر الخيرية • الإسكندرية • بورسعيد • أسوان",
      "areaEn": "Giza • El Qanater • Alexandria • Port Said • Aswan",
      "descAr": "أشهر الحدائق والمنتزهات التاريخية والعائلية في المحافظات: حديقة الأورمان والحيوان بالجيزة، حدائق القناطر الخيرية، حدائق قصر المنتزه وأنطونيادس بالإسكندرية، حديقة فريال ببورسعيد، وحديقة النباتات بأسوان.",
      "descEn": "Egypt's beloved governorate botanical and royal parks from Montaza in Alexandria to Aswan's Botanical Island.",
      "specialtiesAr": [
        "حدائق المنتزه وأنطونيادس",
        "حديقة الأورمان والحيوان",
        "حدائق القناطر الخيرية",
        "حديقة النباتات بأسوان وفريال ببورسعيد"
      ],
      "specialtiesEn": [
        "Montaza & Antoniadis",
        "Orman & Giza Zoo",
        "El Qanater Parks",
        "Aswan Botanical & Port Said Ferial"
      ],
      "hoursAr": "يومياً 8:00 ص – 10:00 م (المنتزه حتى 12 ص)",
      "hoursEn": "Daily 8:00 AM – 10:00 PM (Montaza until 12 AM)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "حدائق قصر المنتزه — الإسكندرية",
          "en": "Montaza Palace Gardens — Alexandria",
          "mapQuery": "حدائق المنتزه الإسكندرية"
        },
        {
          "ar": "حدائق أنطونيادس — سموحة، الإسكندرية",
          "en": "Antoniadis Gardens — Alexandria",
          "mapQuery": "حدائق أنطونيادس الإسكندرية"
        },
        {
          "ar": "حديقة الأورمان والحيوان — الجيزة",
          "en": "Orman Botanical Garden — Giza",
          "mapQuery": "حديقة الأورمان الجيزة"
        },
        {
          "ar": "حدائق القناطر الخيرية — القليوبية",
          "en": "El Qanater El Khairiya Parks",
          "mapQuery": "حدائق القناطر الخيرية"
        },
        {
          "ar": "حديقة النباتات — جزيرة النباتات، أسوان",
          "en": "Aswan Botanical Garden",
          "mapQuery": "حديقة النباتات أسوان"
        },
        {
          "ar": "حديقة فريال التاريخية — بورسعيد",
          "en": "Ferial Garden — Port Said",
          "mapQuery": "حديقة فريال بورسعيد"
        }
      ],
      "mapQuery": "حدائق المنتزه الإسكندرية"
    },
    {
      "id": "eg-tour-museums-tower-moez",
      "pillar": "tourism_religion_parks",
      "sub": "landmarks",
      "city": "cairo",
      "nameAr": "المتحف المصري بالتحرير • متحف الحضارة بالفسطاط • برج القاهرة • شارع المعز",
      "nameEn": "Egyptian Museum Tahrir • NMEC Fustat • Cairo Tower • Al-Muizz Street",
      "areaAr": "وسط البلد • الزمالك • الفسطاط • القاهرة الفاطمية",
      "areaEn": "Downtown • Zamalek • Fustat • Islamic Cairo",
      "descAr": "أبرز المعالم السياحية والتاريخية في قلب القاهرة: المتحف القومي للحضارة المصرية (قاعة المومياوات الملكية)، المتحف المصري بالتحرير، برج القاهرة بإطلالته البانورامية، وشارع المعز لدين الله الفاطمي.",
      "descEn": "Must-visit Cairo cultural icons: the Royal Mummies Hall at NMEC, Tahrir's Egyptian Museum, Cairo Tower, and Fatimid Al-Muizz Street.",
      "specialtiesAr": [
        "قاعة المومياوات الملكية",
        "المتحف المصري بالتحرير",
        "برج القاهرة بالزمالك",
        "شارع المعز الفاطمي"
      ],
      "specialtiesEn": [
        "Royal Mummies (NMEC)",
        "Egyptian Museum Tahrir",
        "Cairo Tower",
        "Al-Muizz Street"
      ],
      "hoursAr": "المتاحف 9:00 ص – 5:00 م • برج القاهرة 9:00 ص – 1:00 ص",
      "hoursEn": "Museums 9 AM – 5 PM • Cairo Tower 9 AM – 1 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "المتحف القومي للحضارة المصرية (NMEC) — الفسطاط",
          "en": "National Museum of Egyptian Civilization",
          "mapQuery": "المتحف القومي للحضارة المصرية الفسطاط"
        },
        {
          "ar": "المتحف المصري — ميدان التحرير",
          "en": "The Egyptian Museum — Tahrir Square",
          "mapQuery": "المتحف المصري ميدان التحرير القاهرة"
        },
        {
          "ar": "برج القاهرة — الجزيرة، الزمالك",
          "en": "Cairo Tower — Zamalek",
          "mapQuery": "برج القاهرة الزمالك"
        },
        {
          "ar": "شارع المعز لدين الله الفاطمي — الحسين",
          "en": "Al-Muizz Street — Historic Cairo",
          "mapQuery": "شارع المعز لدين الله الفاطمي القاهرة"
        }
      ],
      "mapQuery": "المتحف القومي للحضارة المصرية الفسطاط"
    },
    {
      "id": "eg-tour-luxor-aswan-temples",
      "pillar": "tourism_religion_parks",
      "sub": "landmarks",
      "city": "upper",
      "nameAr": "معابد الأقصر والكرنك ووادي الملوك • معابد أسوان وفيلة وأبو سمبل",
      "nameEn": "Luxor & Karnak Temples, Valley of the Kings • Philae & Abu Simbel (Aswan)",
      "areaAr": "الأقصر (البر الشرقي والغربي) • أسوان وأبو سمبل",
      "areaEn": "Luxor (East & West Banks) • Aswan & Abu Simbel",
      "descAr": "أعظم متحف مفتوح في العالم (ثلث آثار العالم بالأقصر) ومعابد النوبة الخالدة في أسوان: الكرنك، معبد الأقصر، وادي الملوك، معبد حتشبسوت، معبد فيلة، السد العالي، ومعبد أبو سمبل.",
      "descEn": "The world's greatest open-air museum in Luxor alongside Aswan's Nubian marvels: Karnak, Valley of the Kings, Hatshepsut, Philae, and Abu Simbel.",
      "specialtiesAr": [
        "معبد الكرنك والأقصر",
        "وادي الملوك وحتشبسوت",
        "معبد فيلة والقرية النوبية",
        "معبد أبو سمبل والسد العالي"
      ],
      "specialtiesEn": [
        "Karnak & Luxor Temples",
        "Valley of the Kings",
        "Philae & Nubian Village",
        "Abu Simbel & High Dam"
      ],
      "hoursAr": "يومياً 6:00 ص – 5:00 م (معبد الأقصر حتى 9:00 م)",
      "hoursEn": "Daily 6:00 AM – 5:00 PM (Luxor Temple until 9:00 PM)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "معبد الكرنك ومعبد الأقصر — البر الشرقي، الأقصر",
          "en": "Karnak & Luxor Temples — Luxor",
          "mapQuery": "معبد الكرنك الأقصر"
        },
        {
          "ar": "وادي الملوك ومعبد حتشبسوت — البر الغربي، الأقصر",
          "en": "Valley of the Kings & Hatshepsut — Luxor",
          "mapQuery": "وادي الملوك الأقصر"
        },
        {
          "ar": "معبد فيلة والقرية النوبية والسد العالي — أسوان",
          "en": "Philae Temple & Nubian Village — Aswan",
          "mapQuery": "معبد فيلة أسوان"
        },
        {
          "ar": "معبد أبو سمبل — جنوب أسوان",
          "en": "Abu Simbel Temples — Aswan",
          "mapQuery": "معبد أبو سمبل أسوان"
        }
      ],
      "mapQuery": "معبد الكرنك الأقصر"
    },
    {
      "id": "eg-nile-cruises-cairo-boats",
      "pillar": "tourism_religion_parks",
      "sub": "nile_cruises",
      "city": "cairo",
      "nameAr": "مراكب النيل والبواخر العائمة وممشى أهل مصر (القاهرة)",
      "nameEn": "Cairo Nile Dinner Cruises, Floating Boats & Mamsha Ahl Misr",
      "areaAr": "كورنيش الزمالك • جاردن سيتي • المعادي • كوبري قصر النيل، القاهرة",
      "areaEn": "Zamalek • Garden City • Maadi • Qasr El Nil Corniche, Cairo",
      "descAr": "أشهر البواخر النيلية والمطاعم العائمة ومراسي الفلوكة واليخوت السياحية في القاهرة: نايل مكسيم، فرعون النيل، نايل كريستال، أندريا المعادي، السرايا، وممشى أهل مصر السياحي.",
      "descEn": "Cairo's top Nile dinner cruises, floating restaurants, traditional felucca docks, and the scenic Mamsha Ahl Misr riverfront.",
      "specialtiesAr": [
        "بواخر العشاء النيلي",
        "فلوكة ومراكب شراعية",
        "ممشى أهل مصر",
        "رحلات نيلية عائلية"
      ],
      "specialtiesEn": [
        "Nile Dinner Cruises",
        "Felucca Sailboats",
        "Mamsha Ahl Misr",
        "Family River Trips"
      ],
      "hoursAr": "يومياً 10:00 ص – 2:00 ص (رحلات الغداء والعشاء النيلي)",
      "hoursEn": "Daily 10:00 AM – 2:00 AM",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "ممشى أهل مصر والمراسي السياحية — كورنيش النيل",
          "en": "Mamsha Ahl Misr Promenade — Cairo",
          "mapQuery": "ممشى أهل مصر كورنيش النيل القاهرة"
        },
        {
          "ar": "باخرة نايل مكسيم ونايل كريستال — الزمالك وكورنيش المعادي",
          "en": "Nile Maxim & Nile Crystal Cruises",
          "mapQuery": "باخرة نايل مكسيم الزمالك القاهرة"
        },
        {
          "ar": "الباخرة الفرعونية (فرعون النيل) — شارع النيل، الجيزة",
          "en": "Nile Pharaohs Cruising Restaurant",
          "mapQuery": "الباخرة فرعون النيل الجيزة"
        },
        {
          "ar": "مراسي الفلوكة والمراكب النيلية — كوبري قصر النيل والزمالك",
          "en": "Qasr El Nil Felucca & Boat Docks",
          "mapQuery": "مرسى مراكب النيل كوبري قصر النيل القاهرة"
        }
      ],
      "mapQuery": "ممشى أهل مصر كورنيش النيل القاهرة"
    },
    {
      "id": "eg-nile-cruises-luxor-aswan",
      "pillar": "tourism_religion_parks",
      "sub": "nile_cruises",
      "city": "upper",
      "nameAr": "البواخر الفندقية والرحلات النيلية (الأقصر – أسوان)",
      "nameEn": "Luxury Nile Cruises (Luxor – Aswan Floating Hotels)",
      "areaAr": "مرسى البواخر بكورنيش الأقصر • إدفو وكوم أمبو • كورنيش أسوان",
      "areaEn": "Luxor Corniche Piers • Edfu & Kom Ombo • Aswan Corniche",
      "descAr": "تجربة الرحلات النيلية العالمية (3 إلى 7 ليالٍ) على متن الفنادق العائمة 5 نجوم والذهبيات التراثية بين الأقصر وأسوان مروراً بمعابد إدفو وكوم أمبو وإسنا.",
      "descEn": "World-famous 3-to-7-night 5-star floating hotel cruises and heritage Dahabiyas sailing between Luxor and Aswan via Edfu and Kom Ombo.",
      "specialtiesAr": [
        "فنادق عائمة 5 نجوم",
        "ذهبيات نيلية خاصة",
        "رحلات الأقصر وإدفو وكوم أمبو وأسوان",
        "إقامة كاملة"
      ],
      "specialtiesEn": [
        "5-Star Floating Hotels",
        "Heritage Dahabiyas",
        "Luxor-Edfu-Aswan Route",
        "Full Board"
      ],
      "hoursAr": "إبحار أسبوعي منتظم طوال العام (ذروة الموسم أكتوبر – أبريل)",
      "hoursEn": "Weekly sailings year-round (Peak: Oct – Apr)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مرسى البواخر السياحية — كورنيش النيل، الأقصر",
          "en": "Luxor Nile Cruise Piers",
          "mapQuery": "مرسى البواخر السياحية كورنيش الأقصر"
        },
        {
          "ar": "مرسى البواخر والفلوكة — كورنيش النيل، أسوان",
          "en": "Aswan Nile Cruise & Felucca Piers",
          "mapQuery": "مرسى البواخر السياحية كورنيش أسوان"
        }
      ],
      "mapQuery": "مرسى البواخر السياحية كورنيش الأقصر"
    },
    {
      "id": "eg-resort-marsa-matrouh",
      "pillar": "tourism_religion_parks",
      "sub": "resorts_beaches",
      "city": "alex",
      "nameAr": "مصيف مرسى مطروح وأجمل شواطئها (عجيبة • كليوباترا • الغرام • الأبيض • روميل)",
      "nameEn": "Marsa Matrouh Beaches (Ageeba • Cleopatra • El Gharam • El Obayed • Rommel)",
      "areaAr": "محافظة مطروح — الساحل الشمالي الغربي",
      "areaEn": "Matrouh Governorate — Northwest Mediterranean Coast",
      "descAr": "أحد أجمل مصايف مصر ذات المياه الفيروزية والرمال البيضاء الناعمة المناسبة لكل المستويات، مع سوق ليبيا وشارع الإسكندرية وكورنيش مطروح.",
      "descEn": "Egypt's iconic turquoise Mediterranean summer escape featuring Ageeba, Cleopatra, El Gharam, El Obayed, and Rommel beaches.",
      "specialtiesAr": [
        "شاطئ عجيبة والأبيض",
        "شاطئ الغرام وكليوباترا",
        "شاطئ روميل العائلي",
        "سوق ليبيا وكورنيش مطروح"
      ],
      "specialtiesEn": [
        "Ageeba & El Obayed",
        "El Gharam & Cleopatra",
        "Rommel Beach",
        "Libya Souq & Corniche"
      ],
      "hoursAr": "الشواطئ يومياً 7:00 ص – 7:00 م (الموسم مايو – أكتوبر)",
      "hoursEn": "Beaches 7:00 AM – 7:00 PM (Season May – Oct)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "شاطئ عجيبة — مرسى مطروح",
          "en": "Ageeba Beach — Marsa Matrouh",
          "mapQuery": "شاطئ عجيبة مرسى مطروح"
        },
        {
          "ar": "شاطئ وحمام كليوباترا وشاطئ الغرام — مطروح",
          "en": "Cleopatra & El Gharam Beach",
          "mapQuery": "شاطئ الغرام مرسى مطروح"
        },
        {
          "ar": "شاطئ الأبيض وزمردة — مرسى مطروح",
          "en": "El Obayed Beach — Marsa Matrouh",
          "mapQuery": "شاطئ الأبيض مرسى مطروح"
        },
        {
          "ar": "شاطئ روميل وسوق ليبيا وشارع الإسكندرية — مطروح",
          "en": "Rommel Beach & Libya Souq — Matrouh",
          "mapQuery": "شاطئ روميل مرسى مطروح"
        }
      ],
      "mapQuery": "شاطئ عجيبة مرسى مطروح"
    },
    {
      "id": "eg-resort-ain-sokhna-villages",
      "pillar": "tourism_religion_parks",
      "sub": "resorts_beaches",
      "city": "redsea_sinai",
      "nameAr": "العين السخنة وجميع قراها السياحية الشهيرة (بورتو • لافيستا • ستيلا • بلومار • المونت جلالة • أزها)",
      "nameEn": "Ain Sokhna & Top Beach Villages (Porto • La Vista • Stella • Blumar • Il Monte Galala • Azha)",
      "areaAr": "طريق السويس – الزعفرانة، خليج السويس (ساعة ونصف من القاهرة)",
      "areaEn": "Suez–Zaafarana Road, Red Sea (90 mins from Cairo)",
      "descAr": "أقرب مصيف ومنتجع بحر أحمر للقاهرة طوال العام؛ يضم جميع القرى والمنتجعات الشهيرة: بورتو السخنة وتليفريك بورتو، سلسلة قرى لافيستا (1 إلى 7 وراي وتوباز)، ستيلا دي ماري، بلومار، تلال، المونت جلالة، أزها، جبال، كانكون، بالميرا، موفنبيك، وكورال سي.",
      "descEn": "Cairo's closest year-round Red Sea getaway featuring all major resorts: Porto Sokhna, La Vista 1–7/Ray/Topaz, Stella Di Mare, Blumar, Telal, Il Monte Galala, Azha, Movenpick, and Coral Sea.",
      "specialtiesAr": [
        "بورتو السخنة ولافيستا",
        "ستيلا دي ماري وبلومار",
        "المونت جلالة وتلال وأزها",
        "موفنبيك وكانكون وكورال سي"
      ],
      "specialtiesEn": [
        "Porto Sokhna & La Vista",
        "Stella Di Mare & Blumar",
        "Il Monte Galala, Telal & Azha",
        "Movenpick & Coral Sea"
      ],
      "hoursAr": "متاح طوال العام صيفاً وشتاءً (داي يوز وإقامة)",
      "hoursEn": "Open Year-Round (Day Use & Stays)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "بورتو السخنة (Porto Sokhna) وتليفريك بورتو",
          "en": "Porto Sokhna Resort",
          "mapQuery": "بورتو السخنة العين السخنة"
        },
        {
          "ar": "قرى لافيستا السخنة (La Vista 1-7 / Ray / Topaz)",
          "en": "La Vista Ain Sokhna Villages",
          "mapQuery": "لافيستا العين السخنة"
        },
        {
          "ar": "ستيلا دي ماري وبلومار السخنة (Stella & Blumar)",
          "en": "Stella Di Mare & Blumar Sokhna",
          "mapQuery": "ستيلا دي ماري العين السخنة"
        },
        {
          "ar": "المونت جلالة وتلال السخنة وأزها (Galala, Telal & Azha)",
          "en": "Il Monte Galala, Telal & Azha Sokhna",
          "mapQuery": "المونت جلالة العين السخنة"
        },
        {
          "ar": "موفنبيك السخنة وكانكون وكورال سي وبالميرا",
          "en": "Movenpick, Cancun & Coral Sea Sokhna",
          "mapQuery": "موفنبيك العين السخنة"
        }
      ],
      "mapQuery": "العين السخنة مصر"
    },
    {
      "id": "eg-resort-elgouna",
      "pillar": "tourism_religion_parks",
      "sub": "resorts_beaches",
      "city": "redsea_sinai",
      "nameAr": "الجونة (El Gouna) — المارينا والداون تاون وأشهر فنادقها",
      "nameEn": "El Gouna — Abu Tig Marina, Downtown & Top Hotels",
      "areaAr": "شمال الغردقة بـ 25 كم — البحر الأحمر",
      "areaEn": "25km North of Hurghada — Red Sea",
      "descAr": "مدينة المنتجعات الراقية والبحيرات الصناعية بالبحر الأحمر؛ تضم أبو تيج مارينا، داون تاون الجونة، كايت سيرفنج، وأشهر الفنادق العالمية (شتايجنبرجر جولف، موفنبيك الجونة، شيراتون ميرامار، كاسا كوك، ذا تشيدي، كوكس كلوب).",
      "descEn": "Egypt's premier Red Sea lagoon resort town with Abu Tig Marina, Downtown, kitesurfing, and luxury hotels like Steigenberger, Movenpick, Casa Cook, and Sheraton Miramar.",
      "specialtiesAr": [
        "أبو تيج مارينا",
        "داون تاون الجونة",
        "شتايجنبرجر وموفنبيك وشيراتون",
        "كاسا كوك وذا تشيدي"
      ],
      "specialtiesEn": [
        "Abu Tig Marina",
        "Downtown El Gouna",
        "Steigenberger & Movenpick",
        "Casa Cook & The Chedi"
      ],
      "hoursAr": "مفتوح طوال العام 24 ساعة",
      "hoursEn": "Open Year-Round 24/7",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "أبو تيج مارينا (Abu Tig Marina) — الجونة",
          "en": "Abu Tig Marina — El Gouna",
          "mapQuery": "Abu Tig Marina El Gouna"
        },
        {
          "ar": "داون تاون الجونة (Downtown El Gouna)",
          "en": "Downtown El Gouna",
          "mapQuery": "Downtown El Gouna Egypt"
        },
        {
          "ar": "فنادق موفنبيك وشتايجنبرجر وشيراتون ميرامار — الجونة",
          "en": "Movenpick, Steigenberger & Sheraton El Gouna",
          "mapQuery": "Movenpick Resort El Gouna"
        },
        {
          "ar": "فنادق كاسا كوك وذا تشيدي — الجونة",
          "en": "Casa Cook & The Chedi El Gouna",
          "mapQuery": "Casa Cook El Gouna"
        }
      ],
      "mapQuery": "El Gouna Red Sea Egypt"
    },
    {
      "id": "eg-resort-hurghada-hotels",
      "pillar": "tourism_religion_parks",
      "sub": "hotels",
      "city": "redsea_sinai",
      "nameAr": "الغردقة وجميع فنادقها وأوتيلاتها الشهيرة (سهل حشيش • مكادي • ريكسوس • شتايجنبرجر • صن رايز)",
      "nameEn": "Hurghada & Top Hotels/Resorts (Sahl Hasheesh • Makadi • Rixos • Steigenberger • Sunrise)",
      "areaAr": "الممشى السياحي • المارينا • سهل حشيش • مكادي باي • مجاويش، البحر الأحمر",
      "areaEn": "Tourist Promenade • Marina • Sahl Hasheesh • Makadi Bay, Red Sea",
      "descAr": "دليل شامل لأشهر فنادق ومنتجعات الغردقة وسهل حشيش ومكادي باي: ريكسوس بريميوم ماجاويش، شتايجنبرجر الداو وبيور لايف ستايل، أوبروي وبارون بالاس سهل حشيش، بريميير لو ريف، صن رايز مملوك وكريستال باي، تيتانيك، جاز مكادينا، هيلتون بلازا، ماريوت، ومارينا الغردقة وجزيرة الجفتون.",
      "descEn": "Comprehensive guide to Hurghada's finest resorts across Sahl Hasheesh, Makadi Bay, and the Marina: Rixos Magawish, Steigenberger Al Dau, Oberoi, Baron Palace, Sunrise, Titanic, Jaz, Hilton, and Marriott.",
      "specialtiesAr": [
        "ريكسوس ماجاويش وشتايجنبرجر",
        "سهل حشيش (أوبروي وبارون بالاس)",
        "مكادي باي وصن رايز وتيتانيك",
        "مارينا الغردقة وجزيرة الجفتون"
      ],
      "specialtiesEn": [
        "Rixos & Steigenberger",
        "Sahl Hasheesh Luxury",
        "Makadi Bay & Sunrise",
        "Hurghada Marina & Giftun"
      ],
      "hoursAr": "إقامة ورحلات بحرية طوال العام",
      "hoursEn": "Open Year-Round",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "ريكسوس بريميوم ماجاويش وشتايجنبرجر الداو — الغردقة",
          "en": "Rixos Magawish & Steigenberger Al Dau",
          "mapQuery": "Rixos Premium Magawish Hurghada"
        },
        {
          "ar": "سهل حشيش (أوبروي، بارون بالاس، بريميير لو ريف، تروبيتل)",
          "en": "Sahl Hasheesh Top Hotels",
          "mapQuery": "Baron Palace Sahl Hasheesh Hurghada"
        },
        {
          "ar": "مكادي باي (جاز مكادينا، صن رايز، فورت أرابيسك)",
          "en": "Makadi Bay Resorts — Hurghada",
          "mapQuery": "Makadi Bay Hurghada"
        },
        {
          "ar": "صن رايز مملوك وكريستال باي وتيتانيك بالاس — الغردقة",
          "en": "Sunrise & Titanic Resorts — Hurghada",
          "mapQuery": "Titanic Palace Hurghada"
        },
        {
          "ar": "مارينا الغردقة، هيلتون بلازا، ماريوت، وجزيرة الجفتون",
          "en": "Hurghada Marina, Hilton & Marriott",
          "mapQuery": "Hurghada Marina Egypt"
        }
      ],
      "mapQuery": "Hurghada Marina Red Sea Egypt"
    },
    {
      "id": "eg-resort-sharm-hotels",
      "pillar": "tourism_religion_parks",
      "sub": "hotels",
      "city": "redsea_sinai",
      "nameAr": "شرم الشيخ وجميع فنادقها وأوتيلاتها الشهيرة (فورسيزونز • ريكسوس • سافوي • صن رايز • خليج نعمة)",
      "nameEn": "Sharm El Sheikh & Top Hotels/Resorts (Four Seasons • Rixos • Savoy • Sunrise • Naama Bay)",
      "areaAr": "خليج نعمة • سوهو سكوير • خليج نبق • الهضبة • السوق القديم، جنوب سيناء",
      "areaEn": "Naama Bay • SOHO Square • Nabq Bay • Hadaba • Old Market, South Sinai",
      "descAr": "دليل شامل لأهم مناطق وفنادق شرم الشيخ العالمية: فورسيزونز، ريكسوس بريميوم سيجيت وريكسوس شرم، سافوي وسوهو سكوير، صن رايز أرابيان ودايموند ومونتمار، شتايجنبرجر ألكازار، بارون ريزورت، كونكورد السلام، موفنبيك نعمة باي، هيلتون شاركس باي، جاز ميرابيل، ومسجد الصحابة بالسوق القديم.",
      "descEn": "Complete guide to Sharm El Sheikh's premier resorts and districts: Four Seasons, Rixos Seagate, Savoy & SOHO Square, Sunrise Arabian, Steigenberger Alcazar, Baron, Concorde, Movenpick, and Naama Bay.",
      "specialtiesAr": [
        "فورسيزونز وريكسوس سيجيت",
        "سافوي وسوهو سكوير وخليج نعمة",
        "صن رايز وشتايجنبرجر وبارون",
        "السوق القديم ومحمية رأس محمد"
      ],
      "specialtiesEn": [
        "Four Seasons & Rixos",
        "Savoy, SOHO & Naama Bay",
        "Sunrise, Steigenberger & Baron",
        "Old Market & Ras Mohammed"
      ],
      "hoursAr": "إقامة وغطس ورحلات طوال العام",
      "hoursEn": "Open Year-Round",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "فورسيزونز شرم الشيخ وسافوي وسوهو سكوير",
          "en": "Four Seasons, Savoy & SOHO Square",
          "mapQuery": "Four Seasons Resort Sharm El Sheikh"
        },
        {
          "ar": "ريكسوس بريميوم سيجيت وشتايجنبرجر ألكازار — خليج نبق",
          "en": "Rixos Seagate & Steigenberger Alcazar — Nabq",
          "mapQuery": "Rixos Premium Seagate Sharm El Sheikh"
        },
        {
          "ar": "صن رايز أرابيان وبارون ريزورت وكونكورد السلام",
          "en": "Sunrise Arabian, Baron & Concorde Sharm",
          "mapQuery": "Sunrise Arabian Beach Resort Sharm El Sheikh"
        },
        {
          "ar": "خليج نعمة وموفنبيك نعمة باي وهيلتون شاركس باي",
          "en": "Naama Bay, Movenpick & Hilton Sharm",
          "mapQuery": "Naama Bay Sharm El Sheikh"
        },
        {
          "ar": "السوق القديم ومسجد الصحابة ومحمية رأس محمد",
          "en": "Old Market, Al Sahaba Mosque & Ras Mohammed",
          "mapQuery": "السوق القديم شرم الشيخ"
        }
      ],
      "mapQuery": "Naama Bay Sharm El Sheikh Egypt"
    },
    {
      "id": "eg-resort-gamasa-baltim-raselbar",
      "pillar": "tourism_religion_parks",
      "sub": "resorts_beaches",
      "city": "delta",
      "nameAr": "مصايف الدلتا الاقتصادية والعائلية: جمصة • بلطيم • رأس البر",
      "nameEn": "Delta Family Beach Resorts: Gamasa • Baltim • Ras El Bar",
      "areaAr": "الدقهلية (جمصة والمنصورة الجديدة) • كفر الشيخ (بلطيم) • دمياط (رأس البر)",
      "areaEn": "Dakahlia (Gamasa) • Kafr El-Sheikh (Baltim) • Damietta (Ras El Bar)",
      "descAr": "أشهر المصايف العائلية والشعبية المحبوبة في دلتا مصر بأسعار مناسبة للجميع: مصيف جمصة والمنصورة الجديدة، مصيف بلطيم بشواطئه الستة (الفنار، النرجس، الزهراء، السلام، الأمل، الفيروز)، ومصيف رأس البر واللسان.",
      "descEn": "Egypt's beloved, budget-friendly Mediterranean family summer resorts across the Nile Delta: Gamasa, Baltim's six beaches, and Ras El Bar.",
      "specialtiesAr": [
        "مصيف جمصة والمنصورة الجديدة",
        "مصيف بلطيم (الفنار والنرجس والزهراء)",
        "رأس البر واللسان",
        "أسعار اقتصادية وعائلية"
      ],
      "specialtiesEn": [
        "Gamasa & New Mansoura",
        "Baltim 6 Beaches",
        "Ras El Bar & El Lesan",
        "Family Budget Resorts"
      ],
      "hoursAr": "موسم الصيف مايو – أكتوبر (مفتوح يومياً)",
      "hoursEn": "Summer Season May – Oct (Open Daily)",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مصيف وشاطئ جمصة و15 مايو — الدقهلية",
          "en": "Gamasa Beach Resort — Dakahlia",
          "mapQuery": "مصيف جمصة الدقهلية"
        },
        {
          "ar": "كورنيش وشواطئ المنصورة الجديدة — الدقهلية",
          "en": "New Mansoura Corniche & Beaches",
          "mapQuery": "مدينة المنصورة الجديدة"
        },
        {
          "ar": "مصيف بلطيم (شواطئ الفنار، النرجس، الزهراء، السلام، الأمل، الفيروز)",
          "en": "Baltim Summer Resort — Kafr El-Sheikh",
          "mapQuery": "مصيف بلطيم كفر الشيخ"
        },
        {
          "ar": "مصيف رأس البر ومنطقة اللسان وشارع النيل — دمياط",
          "en": "Ras El Bar & El Lesan — Damietta",
          "mapQuery": "مصيف رأس البر اللسان دمياط"
        }
      ],
      "mapQuery": "مصيف بلطيم كفر الشيخ"
    },
    {
      "id": "eg-resort-north-coast",
      "pillar": "tourism_religion_parks",
      "sub": "resorts_beaches",
      "city": "alex",
      "nameAr": "الساحل الشمالي (مارينا • مراسي • هاسيندا • سيدي عبد الرحمن)",
      "nameEn": "North Coast (Marina • Marassi • Hacienda • Sidi Abdel Rahman)",
      "areaAr": "طريق الإسكندرية – مطروح الساحلي (الكيلو 94 حتى الكيلو 240)",
      "areaEn": "Alexandria–Matrouh Coastal Road (KM 94 – KM 240)",
      "descAr": "أشهر وجهة صيفية فاخرة على البحر المتوسط في مصر: مارينا (1–7)، مراسي سيدي عبد الرحمن، هاسيندا باي ووايت، أمواج، ماونتن فيو، وسوان ليك.",
      "descEn": "Egypt's premier upscale Mediterranean summer coast featuring Marina, Marassi, Hacienda Bay/White, Amwaj, and Mountain View.",
      "specialtiesAr": [
        "مارينا الساحل الشمالي",
        "مراسي سيدي عبد الرحمن",
        "هاسيندا وأمواج وماونتن فيو",
        "شواطئ فيروزية فاخرة"
      ],
      "specialtiesEn": [
        "Marina North Coast",
        "Marassi Sidi Abdel Rahman",
        "Hacienda & Mountain View",
        "Luxury Mediterranean"
      ],
      "hoursAr": "ذروة الموسم يونيو – سبتمبر",
      "hoursEn": "Peak Season June – September",
      "branchesType": "multi",
      "branches": [
        {
          "ar": "مارينا الساحل الشمالي (بوابات 1 – 7)",
          "en": "Marina El Alamein",
          "mapQuery": "مارينا الساحل الشمالي مصر"
        },
        {
          "ar": "مراسي (Marassi) — سيدي عبد الرحمن",
          "en": "Marassi — Sidi Abdel Rahman",
          "mapQuery": "Marassi North Coast Egypt"
        },
        {
          "ar": "هاسيندا باي ووايت وأمواج — سيدي عبد الرحمن",
          "en": "Hacienda & Amwaj — North Coast",
          "mapQuery": "Hacienda Bay North Coast Egypt"
        }
      ],
      "mapQuery": "Marassi North Coast Egypt"
    }
  ]
};
