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
    { id: 'giza', ar: 'الجيزة و6 أكتوبر', en: 'Giza & 6th of October' },
    { id: 'alex', ar: 'الإسكندرية', en: 'Alexandria' },
    { id: 'tenth', ar: 'العاشر من رمضان والشرقية', en: '10th of Ramadan & Sharqia' },
    { id: 'delta', ar: 'الدلتا والمحلة ودمياط', en: 'Delta, Mahalla & Damietta' },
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
    }
  ]
};
