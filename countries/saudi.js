/* Saudi Arabia Comprehensive Dataset — Arab Souq & Deals Radar */
window.SOUQ_COUNTRIES = window.SOUQ_COUNTRIES || {};
window.SOUQ_COUNTRIES.sa = {
  code: 'sa',
  flag: '🇸🇦',
  name: { ar: 'السعودية', en: 'Saudi Arabia' },
  currency: { code: 'SAR', symbolAr: 'ر.س', symbolEn: 'SAR' },
  cities: [
    { id: 'all', ar: 'كل المدن', en: 'All Cities' },
    { id: 'riyadh', ar: 'الرياض والخرج', en: 'Riyadh & Al-Kharj' },
    { id: 'jeddah', ar: 'جدة ومكة والمدينة', en: 'Jeddah, Makkah & Madinah' },
    { id: 'eastern', ar: 'الشرقية (الدمام، الخبر، الجبيل)', en: 'Eastern Province (Dammam, Khobar, Jubail)' },
    { id: 'qassim', ar: 'القصيم (بريدة وعنيزة)', en: 'Qassim (Buraidah & Unaizah)' },
    { id: 'north_south', ar: 'العُلا وأبها والمناطق', en: 'AlUla, Abha & Regions' }
  ],
  deals: [
    {
      id: 'sa-d1',
      titleAr: 'عروض الأسبوع الذهبية على الأرز والزيوت واللحوم الطازجة',
      titleEn: 'Weekly Golden Deals on Rice, Cooking Oils & Fresh Meat',
      storeAr: 'أسواق عبدالله العثيم', storeEn: 'Abdullah Al-Othaim Markets',
      category: 'malls_markets',
      oldPrice: 189, newPrice: 134, discountPct: 29,
      validUntilAr: 'محدّث كل أربعاء — جميع الفروع', validUntilEn: 'Updated Every Wednesday',
      badgeAr: 'خصم 29%', badgeEn: '29% OFF',
      noteAr: 'أرز بسمتي 10 كجم + زيت طبخ عبوتين + سكر 5 كجم',
      noteEn: '10kg Basmati Rice + 2x Cooking Oil + 5kg Sugar',
      mapQuery: 'أسواق عبدالله العثيم الرياض'
    },
    {
      id: 'sa-d2',
      titleAr: 'تخفيضات هايبر بنده الكبرى (اشترِ أكثر ووفر أكثر)',
      titleEn: 'HyperPanda Mega Savings Deals',
      storeAr: 'بنده وهايبر بنده', storeEn: 'Panda & HyperPanda',
      category: 'malls_markets',
      oldPrice: 245, newPrice: 179, discountPct: 27,
      validUntilAr: 'عروض نهاية الأسبوع', validUntilEn: 'Weekend Flyer',
      badgeAr: 'وفر 66 ر.س', badgeEn: 'Save 66 SAR',
      noteAr: 'سلة المقاضي الأسبوعية (ألبان، دواجن، منظفات، ومخبوزات)',
      noteEn: 'Weekly Grocery Basket (Dairy, Poultry, Detergents, Bakery)',
      mapQuery: 'HyperPanda Riyadh Saudi Arabia'
    },
    {
      id: 'sa-d3',
      titleAr: 'عروض الأجهزة المنزلية والجوالات والشاشات الذكية',
      titleEn: 'Smartphones, Home Appliances & 4K TV Mega Offers',
      storeAr: 'إكسترا (eXtra) ومكتبة جرير', storeEn: 'eXtra & Jarir Bookstore',
      category: 'malls_markets',
      oldPrice: 2699, newPrice: 2149, discountPct: 20,
      validUntilAr: 'عروض التقنية الشهرية', validUntilEn: 'Monthly Tech Offers',
      badgeAr: 'خصم 20%', badgeEn: '20% OFF',
      noteAr: 'شامل ضمان الوكيل المحلي وخيارات التقسيط بدون فوائد',
      noteEn: 'Includes local warranty & 0% installment options',
      mapQuery: 'eXtra Stores Riyadh'
    },
    {
      id: 'sa-d4',
      titleAr: 'تخفيضات الدانوب وأسواق التميمي على المستورد والعضوي',
      titleEn: 'Danube & Tamimi Markets Fresh & Imported Deals',
      storeAr: 'الدانوب / أسواق التميمي', storeEn: 'Danube / Tamimi Markets',
      category: 'malls_markets',
      oldPrice: 160, newPrice: 118, discountPct: 26,
      validUntilAr: 'أسبوعياً — الرياض وجدة والشرقية', validUntilEn: 'Weekly — Riyadh, Jeddah & Dammam',
      badgeAr: 'جودة فاخرة', badgeEn: 'Premium Fresh',
      noteAr: 'مخبوزات طازجة، فواكه مستوردة، ولحوم مختارة',
      noteEn: 'Fresh bakery, imported fruits & prime cuts',
      mapQuery: 'Danube Supermarket Jeddah'
    },
    {
      id: 'sa-d5',
      titleAr: 'عرض وجبة العائلة مندي ومظبي (دجاجتين مع أرز بشاور)',
      titleEn: 'Family Mandi & Madhbi Feast (2 Chickens + Peshawari Rice)',
      storeAr: 'مطاعم الرومانسية', storeEn: 'Al Romansiah Restaurants',
      category: 'food_koshary',
      oldPrice: 138, newPrice: 112, discountPct: 19,
      validUntilAr: 'متاح يومياً بالصالة والسفري', validUntilEn: 'Daily Dine-in & Takeaway',
      badgeAr: 'وجبة العائلة', badgeEn: 'Family Feast',
      noteAr: 'شامل السلطة الحارة والطحينة والكنافة',
      noteEn: 'Includes spicy salsa, tahini & kunafa',
      mapQuery: 'مطاعم الرومانسية الرياض'
    },
    {
      id: 'sa-d6',
      titleAr: 'أسعار الجملة المباشرة للأواني والبلاستيك والمفروشات',
      titleEn: 'Direct Wholesale Prices on Kitchenware & Home Plastics',
      storeAr: 'سوق السبالة والبطحاء / سوق الصواريخ', storeEn: 'Al-Sabalah & Al-Sawarikh Wholesale',
      category: 'wholesale_factories',
      oldPrice: 950, newPrice: 690, discountPct: 27,
      validUntilAr: 'بيع بالكرتون والقطعة', validUntilEn: 'Carton & Piece Rates',
      badgeAr: 'جملة الجملة', badgeEn: 'Factory Wholesale',
      noteAr: 'أطقم ضيافة عربية وترامس وبلاستيكات ومستلزمات مطاعم',
      noteEn: 'Arabic hospitality sets, flasks, plastics & restaurant supplies',
      mapQuery: 'سوق السبالة الرياض'
    }
  ],
  places: [
    // ==================== 1. MALLS, HYPERMARKETS, SOUQS, HARAJ ====================
    {
      id: 'sa-mall-riyadhpark',
      pillar: 'malls_markets', sub: 'malls', city: 'riyadh',
      nameAr: 'الرياض بارك والنخيل مول وبانوراما مول', nameEn: 'Riyadh Park, Al Nakheel Mall & Panorama Mall',
      areaAr: 'شمال ووسط الرياض', areaEn: 'North & Central Riyadh',
      descAr: 'أرقى وأشهر مولات العاصمة الرياض: تضم فوكس سينما، متحف الغموض، كارفور، وأشهر الماركات العالمية والمطاعم والمقاهي العائلية.',
      descEn: 'Riyadh’s flagship shopping malls featuring VOX Cinemas, Museum of Illusions, Carrefour, luxury boutiques, and vibrant dining.',
      specialtiesAr: ['أزياء عالمية وفاخرة', 'سينما وترفيه عائلي', 'مطاعم وكافيهات', 'إلكترونيات وعطور'],
      specialtiesEn: ['Global Fashion', 'Cinema & Family Fun', 'Dining & Cafes', 'Tech & Perfumes'],
      hoursAr: 'يومياً 9:30 ص – 11:30 م (الجمعة من 1:30 ظ)', hoursEn: 'Daily 9:30 AM – 11:30 PM (Fri from 1:30 PM)',
      branchesType: 'multi',
      branches: [
        { ar: 'الرياض بارك — طريق الدائري الشمالي', en: 'Riyadh Park Mall', mapQuery: 'Riyadh Park Mall Riyadh' },
        { ar: 'النخيل مول — حي المغرزات، الرياض', en: 'Al Nakheel Mall Riyadh', mapQuery: 'Al Nakheel Mall Riyadh' },
        { ar: 'بانوراما مول — شارع التخصصي، الرياض', en: 'Panorama Mall Riyadh', mapQuery: 'Panorama Mall Riyadh' }
      ],
      mapQuery: 'Riyadh Park Mall Riyadh'
    },
    {
      id: 'sa-mall-redsea-arab',
      pillar: 'malls_markets', sub: 'malls', city: 'jeddah',
      nameAr: 'رد سي مول ومول العرب (جدة) والظهران مول (الشرقية)', nameEn: 'Red Sea Mall, Mall of Arabia (Jeddah) & Dhahran Mall',
      areaAr: 'جدة والمنطقة الشرقية (الظهران والخبر)', areaEn: 'Jeddah & Eastern Province (Dhahran/Khobar)',
      descAr: 'أكبر مراكز التسوق في المنطقة الغربية والشرقية، تضم الدانوب وكارفور ومناطق ألعاب أطفال ضخمة ومئات البراندات العالمية.',
      descEn: 'Mega malls in Western and Eastern Saudi Arabia housing Danube, Carrefour, kids entertainment parks, and hundreds of global brands.',
      specialtiesAr: ['تسوق عائلي متكامل', 'هايبر ماركت الدانوب وكارفور', 'سينما ومطاعم', 'ساعات وعطور'],
      specialtiesEn: ['Family Shopping', 'Danube & Carrefour', 'Cinemas & Food Courts', 'Watches & Perfumes'],
      hoursAr: 'يومياً 10:00 ص – 11:30 م', hoursEn: 'Daily 10:00 AM – 11:30 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'رد سي مول — طريق الملك عبدالعزيز، جدة', en: 'Red Sea Mall — Jeddah', mapQuery: 'Red Sea Mall Jeddah' },
        { ar: 'مول العرب — طريق المدينة، جدة', en: 'Mall of Arabia — Jeddah', mapQuery: 'Mall of Arabia Jeddah' },
        { ar: 'الظهران مول والراشد مول — الخبر والظهران', en: 'Dhahran Mall & Al Rashid Mall', mapQuery: 'Mall of Dhahran Saudi Arabia' }
      ],
      mapQuery: 'Red Sea Mall Jeddah'
    },
    {
      id: 'sa-hyper-othaim-panda',
      pillar: 'malls_markets', sub: 'hypermarkets', city: 'riyadh',
      nameAr: 'أسواق العثيم وبنده وهايبر بنده', nameEn: 'Al-Othaim Markets & Panda / HyperPanda',
      areaAr: 'فروع منتشرة في جميع مدن ومحافظات المملكة', areaEn: 'Branches Across All Saudi Cities',
      descAr: 'أضخم سلسلتين للمواد الغذائية والمقاضي في السعودية مع عروض أسبوعية قوية كل أربعاء وبرنامج ولاء (اكتساب / بنده بلس).',
      descEn: 'Saudi Arabia’s two largest grocery & hypermarket giants with aggressive weekly Wednesday flyers and loyalty rewards.',
      specialtiesAr: ['عروض الأربعاء الأسبوعية', 'لحوم وخضار طازجة', 'أرز وزيوت وتمور', 'أدوات منزلية ومنظفات'],
      specialtiesEn: ['Wednesday Weekly Flyers', 'Fresh Produce & Meat', 'Rice, Oils & Dates', 'Home Essentials'],
      hoursAr: 'يومياً 7:00 ص – 2:00 ص (فروع كثيرة 24 ساعة)', hoursEn: 'Daily 7:00 AM – 2:00 AM (Many 24/7)',
      branchesType: 'multi',
      branches: [
        { ar: 'أسواق العثيم — الرياض، القصيم، الدمام، وجدة', en: 'Al-Othaim Markets Nationwide', mapQuery: 'أسواق عبدالله العثيم الرياض' },
        { ar: 'هايبر بنده — الرياض، جدة، مكة، والشرقية', en: 'HyperPanda Nationwide', mapQuery: 'HyperPanda Jeddah' }
      ],
      mapQuery: 'أسواق عبدالله العثيم الرياض'
    },
    {
      id: 'sa-hyper-danube-tamimi-lulu',
      pillar: 'malls_markets', sub: 'hypermarkets', city: 'jeddah',
      nameAr: 'الدانوب، أسواق التميمي، كارفور، واللولو هايبر ماركت', nameEn: 'Danube, Tamimi Markets, Carrefour & LuLu Hypermarket',
      areaAr: 'الرياض، جدة، الدمام، الخبر، والجبيل', areaEn: 'Riyadh, Jeddah, Dammam, Khobar & Jubail',
      descAr: 'سلاسل الهايبر ماركت الرائدة للمنتجات الطازجة والمستوردة والمخبوزات الأوروبية والعروض التنافسية على الإلكترونيات والغذائيات.',
      descEn: 'Leading hypermarkets offering premium fresh foods, international imports, artisan bakeries, and competitive electronics deals.',
      specialtiesAr: ['منتجات مستوردة وصحية', 'مخبوزات طازجة', 'أسماك ولحوم مختارة', 'عروض إلكترونيات'],
      specialtiesEn: ['Imported & Organic Goods', 'Artisan Bakery', 'Prime Meat & Seafood', 'Electronics Offers'],
      hoursAr: 'يومياً 8:00 ص – 1:00 ص', hoursEn: 'Daily 8:00 AM – 1:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'الدانوب — جدة والرياض والخبر', en: 'Danube — Jeddah, Riyadh & Khobar', mapQuery: 'Danube Supermarket Riyadh' },
        { ar: 'أسواق التميمي — الرياض والشرقية وجدة', en: 'Tamimi Markets — Riyadh & Eastern', mapQuery: 'Tamimi Markets Riyadh' },
        { ar: 'اللولو هايبر ماركت وكارفور السعودية', en: 'LuLu Hypermarket & Carrefour KSA', mapQuery: 'LuLu Hypermarket Riyadh' }
      ],
      mapQuery: 'Tamimi Markets Riyadh'
    },
    {
      id: 'sa-hyper-extra-jarir',
      pillar: 'malls_markets', sub: 'hypermarkets', city: 'riyadh',
      nameAr: 'إكسترا (eXtra) ومكتبة جرير (Jarir Bookstore)', nameEn: 'eXtra Electronics & Jarir Bookstore',
      areaAr: 'جميع المدن الرئيسية بالمملكة', areaEn: 'All Major Saudi Cities',
      descAr: 'الوجهة الأولى في المملكة للإلكترونيات، الجوالات، اللابتوبات، الأجهزة المنزلية والمكيفات (إكسترا)، والكتب والأدوات المكتبية والتقنية (جرير).',
      descEn: 'KSA’s #1 destinations for smartphones, laptops, home appliances, and ACs (eXtra), plus books, tech, and stationery (Jarir).',
      specialtiesAr: ['جوالات ولابتوبات وألعاب', 'مكيفات وثلاجات وغسالات', 'كتب وأدوات مدرسية ومكتبية', 'عروض وتقسيط ميسر'],
      specialtiesEn: ['Mobiles & Laptops', 'ACs & Home Appliances', 'Books & Stationery', 'Seasonal Tech Deals'],
      hoursAr: 'يومياً 9:30 ص – 11:30 م', hoursEn: 'Daily 9:30 AM – 11:30 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'معارض إكسترا — الرياض، جدة، الخبر، والقصيم', en: 'eXtra Stores KSA', mapQuery: 'eXtra Stores Riyadh' },
        { ar: 'مكتبة جرير — الرياض، جدة، الدمام، ومكة', en: 'Jarir Bookstore KSA', mapQuery: 'Jarir Bookstore Riyadh' }
      ],
      mapQuery: 'Jarir Bookstore Riyadh'
    },
    {
      id: 'sa-souq-batha-dirah-muaigliah',
      pillar: 'malls_markets', sub: 'souqs', city: 'riyadh',
      nameAr: 'سوق البطحاء، سوق الديرة (الثميري)، وأسواق المعيقلية', nameEn: 'Al-Batha, Al-Dirah (Thumairi) & Al-Muaigliah Souqs',
      areaAr: 'وسط الرياض التاريخي', areaEn: 'Historic Central Riyadh',
      descAr: 'قلب الأسواق الشعبية والتاريخية في الرياض: البطحاء (إلكترونيات وذهب وملابس وجملة)، الديرة والثميري (مشالح، عود، تحف، وسجاد)، والمعيقلية (أشهر سوق عود وعطور وأقمشة وملابس رجالية).',
      descEn: 'Riyadh’s historic commercial heart: Al-Batha (electronics, gold, wholesale), Al-Dirah (traditional bishts, carpets, antiques), and Al-Muaigliah (oud, perfumes, fabrics).',
      specialtiesAr: ['عود وبخور وعطور جملة (المعيقلية)', 'الذهب والمجوهرات والإلكترونيات (البطحاء)', 'المشالح والسجاد والتحف (الديرة)', 'أقمشة رجالية ونسائية'],
      specialtiesEn: ['Oud & Perfumes (Muaigliah)', 'Gold & Electronics (Batha)', 'Bishts & Carpets (Dirah)', 'Fabrics & Apparel'],
      hoursAr: '9:00 ص – 12:00 ظ و 4:00 م – 11:00 م', hoursEn: '9:00 AM – 12:00 PM & 4:00 PM – 11:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق البطحاء — وسط الرياض', en: 'Al-Batha Market — Riyadh', mapQuery: 'سوق البطحاء الرياض' },
        { ar: 'سوق الديرة (الثميري) — بجوار قصر المصمك', en: 'Souq Al-Dirah — Riyadh', mapQuery: 'سوق الديرة الثميري الرياض' },
        { ar: 'أسواق المعيقلية التجارية — الرياض', en: 'Al-Muaigliah Market — Riyadh', mapQuery: 'أسواق المعيقلية الرياض' }
      ],
      mapQuery: 'أسواق المعيقلية الرياض'
    },
    {
      id: 'sa-souq-balad-hob',
      pillar: 'malls_markets', sub: 'souqs', city: 'jeddah',
      nameAr: 'سوق البلد التاريخي (جدة) وسوق الحب (الدمام)', nameEn: 'Al-Balad Historic Souq (Jeddah) & Souq Al-Hob (Dammam)',
      areaAr: 'وسط جدة التاريخي ووسط الدمام', areaEn: 'Historic Jeddah & Downtown Dammam',
      descAr: 'أعرق الأسواق الشعبية في الغربية والشرقية: سوق العلوي وقابل والخاسكية بالبلد (ذهب، عطور، أقمشة، جملة)، وسوق الحب بالدمام (ذهب، عبايات، عطارة، وتراث).',
      descEn: 'Iconic heritage markets in Jeddah (Al-Balad, Souq Al-Alawi & Khaskiyah) and Dammam (Souq Al-Hob) for gold, abayas, spices, and wholesale goods.',
      specialtiesAr: ['سوق العلوي والخاسكية (جدة)', 'الذهب والعبايات والعطور (سوق الحب الدمام)', 'عطارة وتوابل وبخور'],
      specialtiesEn: ['Al-Balad & Khaskiyah (Jeddah)', 'Gold & Abayas (Souq Al-Hob)', 'Spices & Incense'],
      hoursAr: '9:30 ص – 11:00 م', hoursEn: '9:30 AM – 11:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق البلد والعلوي والخاسكية — جدة', en: 'Al-Balad & Khaskiyah — Jeddah', mapQuery: 'سوق البلد التاريخي جدة' },
        { ar: 'سوق الحب الشعبي — الدمام', en: 'Souq Al-Hob — Dammam', mapQuery: 'سوق الحب الدمام' }
      ],
      mapQuery: 'سوق البلد التاريخي جدة'
    },
    {
      id: 'sa-haraj-binqasim',
      pillar: 'malls_markets', sub: 'haraj', city: 'riyadh',
      nameAr: 'حراج بن قاسم الجديد (أكبر حراج ومزادات في الرياض)', nameEn: 'New Haraj Bin Qasim (Riyadh Mega Used & Auction Market)',
      areaAr: 'حي المصانع / العزيزية — جنوب الرياض', areaEn: 'Al-Masani / Al-Aziziyah — South Riyadh',
      descAr: 'أشهر وأضخم حراج منظم في المملكة للأثاث المستعمل والجديد، الأجهزة الكهربائية والمكيفات، السجاد، المجالس العربية، والمزادات اليومية بأسعار استثنائية.',
      descEn: 'Saudi Arabia’s largest organized Haraj & auction market for used/new furniture, ACs, appliances, carpets, electronics, and daily live auctions.',
      specialtiesAr: ['مزادات يومية عصر الجمعة والسبت', 'أثاث ومجالس ومكاتب مستعملة وجديدة', 'مكيفات وثلاجات وأجهزة', 'إلكترونيات وعدد وأدوات'],
      specialtiesEn: ['Daily Auctions', 'Used & New Furniture', 'ACs & Appliances', 'Electronics & Tools'],
      hoursAr: 'يومياً 8:00 ص – 10:00 م (ذروة المزادات بعد العصر)', hoursEn: 'Daily 8:00 AM – 10:00 PM (Peak auctions after Asr)',
      branchesType: 'single',
      branches: [{ ar: 'حراج بن قاسم الجديد — طريق الحائر، جنوب الرياض', en: 'New Haraj Bin Qasim — South Riyadh', mapQuery: 'حراج بن قاسم الجديد الرياض' }],
      mapQuery: 'حراج بن قاسم الجديد الرياض'
    },
    {
      id: 'sa-haraj-sawarikh-jeddah',
      pillar: 'malls_markets', sub: 'haraj', city: 'jeddah',
      nameAr: 'حراج الصواريخ الدولي (جدة)', nameEn: 'Haraj Al-Sawarikh Mega Market (Jeddah)',
      areaAr: 'جنوب جدة — طريق الميناء', areaEn: 'South Jeddah — Port Road',
      descAr: 'مدينة تجارية وحراج ضخم في جدة يضم آلاف المحلات والبسطات للأثاث، الملابس، السجاد، الأجهزة الكهربائية، المستعمل، والجملة.',
      descEn: 'Massive Jeddah marketplace and Haraj with thousands of shops for furniture, carpets, used/new appliances, apparel, and wholesale deals.',
      specialtiesAr: ['أثاث ومفروشات وسجاد', 'أجهزة كهربائية ومستعمل', 'ملابس وأحذية جملة', 'سوق الرحمانية والدولي'],
      specialtiesEn: ['Furniture & Carpets', 'Used & New Appliances', 'Wholesale Apparel', 'Bargain Markets'],
      hoursAr: 'يومياً 9:00 ص – 10:30 م', hoursEn: 'Daily 9:00 AM – 10:30 PM',
      branchesType: 'single',
      branches: [{ ar: 'سوق وحراج الصواريخ — جنوب جدة', en: 'Haraj Al-Sawarikh — South Jeddah', mapQuery: 'حراج الصواريخ جدة' }],
      mapQuery: 'حراج الصواريخ جدة'
    },
    {
      id: 'sa-haraj-qassim-eastern',
      pillar: 'malls_markets', sub: 'haraj', city: 'qassim',
      nameAr: 'حراجات القصيم (بريدة وعنيزة) وحراج الشرقية (الدمام والخبر)', nameEn: 'Qassim Haraj (Buraidah) & Eastern Province Haraj (Dammam/Khobar)',
      areaAr: 'بريدة وعنيزة (القصيم) + الدمام والثقبة (الشرقية)', areaEn: 'Buraidah (Qassim) & Dammam/Khobar (Eastern)',
      descAr: 'أقوى أسواق الحراج والمزادات خارج الرياض وجدة: حراج بريدة للسيارات والأثاث والمستعمل والمواشي، وحراج التلفزيون بالدمام وحراج الثقبة بالخبر للأثاث والأجهزة والمعدات.',
      descEn: 'Major regional Haraj hubs: Buraidah Cars & Used Haraj in Qassim, plus Dammam TV Haraj and Al-Thuqbah Haraj in the Eastern Province.',
      specialtiesAr: ['حراج بريدة للسيارات والمستعمل (القصيم)', 'حراج التلفزيون بالدمام', 'حراج الثقبة بالخبر', 'أثاث وأجهزة ومعدات مستعملة'],
      specialtiesEn: ['Buraidah Cars & Used Haraj', 'Dammam TV Haraj', 'Al-Thuqbah Haraj Khobar', 'Secondhand Goods'],
      hoursAr: 'يومياً 8:30 ص – 10:00 م', hoursEn: 'Daily 8:30 AM – 10:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'حراج بريدة (الأثاث والسيارات) — القصيم', en: 'Buraidah Haraj — Qassim', mapQuery: 'حراج بريدة القصيم' },
        { ar: 'حراج التلفزيون — الدمام، الشرقية', en: 'Dammam Haraj (Al-Television)', mapQuery: 'حراج الدمام التلفزيون' },
        { ar: 'حراج الثقبة — الخبر، الشرقية', en: 'Al-Thuqbah Haraj — Khobar', mapQuery: 'حراج الثقبة الخبر' }
      ],
      mapQuery: 'حراج الدمام الشرقية'
    },

    // ==================== 2. WHOLESALE, FACTORIES & INDUSTRIAL ZONES ====================
    {
      id: 'sa-fac-modon',
      pillar: 'wholesale_factories', sub: 'factories', city: 'riyadh',
      nameAr: 'المدن الصناعية الكبرى بالمملكة (مدن MODON: الرياض، جدة، الدمام، الجبيل، وسدير)', nameEn: 'Saudi Industrial Cities (MODON: Riyadh, Jeddah, Dammam, Jubail & Sudair)',
      areaAr: 'الرياض (1-3)، جدة (1-3)، الدمام (1-3)، والجبيل الصناعية', areaEn: 'Riyadh, Jeddah, Dammam & Jubail Industrial Cities',
      descAr: 'أكبر قلاع الصناعة في الشرق الأوسط تحت إشراف هيئة «مدن» والهيئة الملكية للجبيل وينبع: آلاف المصانع في البتروكيماويات (سابك)، البلاستيك، الغذائية (المراعي، صافولا)، المعادن، الأدوية، ومواد البناء.',
      descEn: 'Middle East’s industrial powerhouse under MODON & Royal Commission: thousands of factories in petrochemicals (SABIC), plastics, food (Almarai), metals, pharma, and building materials.',
      specialtiesAr: ['المدينة الصناعية الثانية بالرياض (الأكبر)', 'الجبيل وينبع الصناعية (بتروكيماويات وبلاستيك)', 'المدينة الصناعية بجدة والدمام', 'مدينة سدير والقصيم الصناعية'],
      specialtiesEn: ['Riyadh 2nd Industrial City', 'Jubail & Yanbu (Petrochemicals)', 'Jeddah & Dammam MODON', 'Sudair & Qassim Industrial'],
      hoursAr: 'مكاتب المصانع 8:00 ص – 4:30 م (الأحد – الخميس)', hoursEn: 'Factory Offices 8:00 AM – 4:30 PM (Sun – Thu)',
      branchesType: 'multi',
      branches: [
        { ar: 'المدينة الصناعية الثانية بالرياض (طريق الخرج)', en: 'Riyadh 2nd Industrial City', mapQuery: 'المدينة الصناعية الثانية بالرياض' },
        { ar: 'المدينة الصناعية الأولى والثانية بجدة', en: 'Jeddah Industrial City (MODON)', mapQuery: 'المدينة الصناعية بجدة مدن' },
        { ar: 'المدينة الصناعية الثانية بالدمام', en: 'Dammam 2nd Industrial City', mapQuery: 'المدينة الصناعية الثانية بالدمام' },
        { ar: 'مدينة الجبيل الصناعية (الهيئة الملكية)', en: 'Jubail Industrial City', mapQuery: 'مدينة الجبيل الصناعية' }
      ],
      mapQuery: 'المدينة الصناعية الثانية بالرياض'
    },
    {
      id: 'sa-wh-textiles',
      pillar: 'wholesale_factories', sub: 'textiles_bridal', city: 'riyadh',
      nameAr: 'جملة الأقمشة والملابس والمفروشات وتجهيز العرائس (المعيقلية، طيبة، والبلد)', nameEn: 'Wholesale Fabrics, Apparel & Bridal Markets (Muaigliah, Taibah & Al-Balad)',
      areaAr: 'الرياض (المعيقلية، طيبة، العليا) وجدة (البلد والعمارية)', areaEn: 'Riyadh (Muaigliah, Taibah) & Jeddah (Al-Balad)',
      descAr: 'أهم مراكز بيع الجملة للأقمشة الرجالية والنسائية، العبايات، فساتين الأفراح، المفروشات والبطانيات، وتجهيز العرائس في المملكة.',
      descEn: 'Top wholesale hubs in KSA for men’s & women’s textiles, abayas, wedding dresses, bedding, and bridal preparations.',
      specialtiesAr: ['أقمشة رجالية ونسائية جملة', 'عبايات وفساتين أفراح', 'مفروشات وبطانيات', 'عود وعطور وتجهيز عرائس'],
      specialtiesEn: ['Wholesale Fabrics', 'Abayas & Bridal Wear', 'Bedding & Linens', 'Oud & Bridal Kits'],
      hoursAr: '9:30 ص – 11:00 م', hoursEn: '9:30 AM – 11:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'أسواق المعيقلية وطيبة — الرياض', en: 'Muaigliah & Taibah — Riyadh', mapQuery: 'أسواق طيبة الرياض' },
        { ar: 'العمارية والبلد (جملة الأقمشة والملابس) — جدة', en: 'Al-Ammariyah & Al-Balad — Jeddah', mapQuery: 'سوق العمارية جدة' },
        { ar: 'سوق الجملة بالدمام والخبر', en: 'Dammam Wholesale Textiles', mapQuery: 'سوق الدمام للجملة' }
      ],
      mapQuery: 'أسواق المعيقلية الرياض'
    },
    {
      id: 'sa-wh-plastics',
      pillar: 'wholesale_factories', sub: 'plastics_home', city: 'riyadh',
      nameAr: 'جملة البلاستيكات والعبوات والأواني والأدوات المنزلية (السبالة، الخاسكية، وشارع الملك سعود)', nameEn: 'Wholesale Plastics, Packaging & Kitchenware (Sabalah & Khaskiyah)',
      areaAr: 'السبالة والبطحاء (الرياض)، الخاسكية والهنداوية (جدة)، والدمام', areaEn: 'Al-Sabalah (Riyadh), Khaskiyah (Jeddah) & Dammam',
      descAr: 'أكبر تجمعات جملة الأواني المنزلية، الترامس، أواني الضيافة، عبوات التغليف للمطاعم والكافيهات، والبلاستيكات بسعر الكرتون والمصنع.',
      descEn: 'Primary wholesale markets for cookware, Arabic hospitality sets, restaurant/cafe food packaging, and household plastics.',
      specialtiesAr: ['سوق السبالة (أواني وضيافة جملة بالرياض)', 'الخاسكية والهنداوية (جملة البلاستيك والعبوات بجدة)', 'تجهيز المطاعم والكافيهات', 'أكواب وعلب بلاستيك وورق بالكرتون'],
      specialtiesEn: ['Al-Sabalah Kitchenware (Riyadh)', 'Khaskiyah & Hindawiyah Plastics (Jeddah)', 'Cafe & Restaurant Packaging', 'Carton-Rate Plastics'],
      hoursAr: '8:30 ص – 10:00 م', hoursEn: '8:30 AM – 10:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق السبالة للأواني والبلاستيك — الرياض', en: 'Al-Sabalah Market — Riyadh', mapQuery: 'سوق السبالة للأواني المنزلية الرياض' },
        { ar: 'سوق الخاسكية والهنداوية — جدة', en: 'Khaskiyah & Hindawiyah — Jeddah', mapQuery: 'سوق الهنداوية للبلاستيك جدة' },
        { ar: 'جملة البلاستيك والأواني — شارع الملك سعود، الدمام', en: 'Dammam Plastics Wholesale', mapQuery: 'شارع الملك سعود الدمام' }
      ],
      mapQuery: 'سوق السبالة الرياض'
    },
    {
      id: 'sa-wh-tobacco',
      pillar: 'wholesale_factories', sub: 'tobacco', city: 'riyadh',
      nameAr: 'مستودعات ومناطق جملة التبغ والسجائر المرخصة (البطحاء، الخاسكية، والمستودعات الصناعية)', nameEn: 'Licensed Wholesale Tobacco & Cigarettes Hubs (Batha, Khaskiyah & Logistics Zones)',
      areaAr: 'الرياض (البطحاء/السلي)، جدة (الخاسكية/الخمرة)، والدمام', areaEn: 'Riyadh (Al-Sulai), Jeddah (Khumrah) & Dammam',
      descAr: 'مراكز ومستودعات التوزيع الجملة المرخصة لتوريد منتجات التبغ والسجائر والمعسل للبقالات والتموينات وفق الأنظمة المعتمدة والختم الضريبي.',
      descEn: 'Licensed wholesale distribution hubs supplying supermarkets and grocery stores with tax-stamped tobacco products.',
      specialtiesAr: ['موزعي جملة مرخصين للتموينات', 'مستودعات السلي (الرياض)', 'مستودعات الخمرة (جدة)', 'معسل ومستلزمات'],
      specialtiesEn: ['Licensed Distributors', 'Al-Sulai Warehouses (Riyadh)', 'Khumrah Warehouses (Jeddah)', 'Wholesale Supplies'],
      hoursAr: '8:00 ص – 5:00 م (الأحد – الخميس)', hoursEn: '8:00 AM – 5:00 PM (Sun – Thu)',
      branchesType: 'multi',
      branches: [
        { ar: 'منطقة المستودعات بحي السلي — الرياض', en: 'Al-Sulai Warehouses — Riyadh', mapQuery: 'مستودعات حي السلي الرياض' },
        { ar: 'منطقة مستودعات الخمرة — جنوب جدة', en: 'Khumrah Warehouses — Jeddah', mapQuery: 'مستودعات الخمرة جدة' }
      ],
      mapQuery: 'مستودعات حي السلي الرياض'
    },
    {
      id: 'sa-wh-grains',
      pillar: 'wholesale_factories', sub: 'grains_food', city: 'qassim',
      nameAr: 'جملة الحبوب والغلال والمواد الغذائية والتمور (عتيقة، الربوة، وبريدة للتمور)', nameEn: 'Wholesale Grains, Foodstuffs & Dates (Utayqah, Rabwa & Buraidah Dates City)',
      areaAr: 'الرياض (عتيقة والربوة)، القصيم (مدينة التمور ببريدة)، وجدة (الحلقة)', areaEn: 'Riyadh (Utayqah/Rabwa), Qassim (Buraidah) & Jeddah',
      descAr: 'أكبر مراكز الجملة للأرز والحبوب والبن والهيل والزيوت والتمور في المملكة، بما في ذلك مدينة التمور ببريدة (أكبر سوق تمور في العالم).',
      descEn: 'Saudi Arabia’s premier wholesale food & grain exchanges, including Buraidah Dates City (the world’s largest dates market) and Riyadh’s Utayqah & Rabwa.',
      specialtiesAr: ['مدينة التمور ببريدة (القصيم)', 'سوق عتيقة المركزي (حبوب وقهوة وتوابل)', 'سوق الربوة للجملة (خضار وفاكهة ومواد غذائية)', 'حلقة جدة المركزية'],
      specialtiesEn: ['Buraidah Dates City', 'Utayqah Central Market', 'Al-Rabwa Wholesale', 'Jeddah Central Market'],
      hoursAr: '5:00 ص – 9:00 م', hoursEn: '5:00 AM – 9:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'سوق عتيقة المركزي — الرياض', en: 'Utayqah Central Market — Riyadh', mapQuery: 'سوق عتيقة المركزي الرياض' },
        { ar: 'مدينة التمور ببريدة — القصيم', en: 'Buraidah Dates City — Qassim', mapQuery: 'مدينة التمور ببريدة القصيم' },
        { ar: 'سوق الربوة المركزي — الرياض', en: 'Al-Rabwa Market — Riyadh', mapQuery: 'سوق الربوة المركزي الرياض' },
        { ar: 'سوق الخضار والغذائية المركزي (الحلقة) — جدة', en: 'Jeddah Central Market', mapQuery: 'سوق الخضار المركزي الحلقة جدة' }
      ],
      mapQuery: 'سوق عتيقة المركزي الرياض'
    },
    {
      id: 'sa-wh-auto-agri',
      pillar: 'wholesale_factories', sub: 'auto_agri', city: 'riyadh',
      nameAr: 'معارض السيارات والجرارات والآلات الزراعية والمعدات (القادسية، الشفا، شارع الريل، والخرج/القصيم)', nameEn: 'Cars, Tractors, Agricultural Machinery & Heavy Equipment (Qadisiyah, Rail St & Kharj/Qassim)',
      areaAr: 'الرياض (القادسية، الشفا، شارع الريل)، الخرج، القصيم، وجدة (الجوهرة)', areaEn: 'Riyadh (Qadisiyah, Shifa, Rail St), Al-Kharj, Qassim & Jeddah',
      descAr: 'أضخم تجمعات معارض السيارات الجديدة والمستعملة (القادسية والشفا والجوهرة)، وأشهر أسواق العدد والمعدات الصناعية (شارع الريل)، ومراكز بيع الجرارات والرشاشات المحورية والآلات الزراعية في الخرج وبريدة.',
      descEn: 'Major automotive complexes (Qadisiyah, Shifa, Al-Jawhara), industrial tools & pumps hub (Rail Street), and agricultural tractors/irrigation machinery dealers in Al-Kharj and Qassim.',
      specialtiesAr: ['معارض القادسية والشفا (الرياض)', 'معارض الجوهرة (جدة) ومعارض الدمام', 'شارع الريل (العدد والمعدات والمواتير)', 'الجرارات والآلات الزراعية (الخرج وبريدة)'],
      specialtiesEn: ['Qadisiyah & Shifa Car Showrooms', 'Al-Jawhara Jeddah Cars', 'Rail Street Tools & Machinery', 'Al-Kharj & Qassim Agri-Tractors'],
      hoursAr: '8:30 ص – 10:00 م', hoursEn: '8:30 AM – 10:00 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'معارض القادسية للسيارات — الرياض', en: 'Al-Qadisiyah Car Showrooms — Riyadh', mapQuery: 'معارض القادسية للسيارات الرياض' },
        { ar: 'شارع الريل (المعدات والمواتير والعدد) — الرياض', en: 'Al-Rail Street Tools & Equipment — Riyadh', mapQuery: 'شارع الريل الرياض' },
        { ar: 'معارض الجوهرة للسيارات — جدة', en: 'Al-Jawhara Car Showrooms — Jeddah', mapQuery: 'معارض الجوهرة للسيارات جدة' },
        { ar: 'معارض المعدات والجرارات الزراعية — الخرج وبريدة', en: 'Al-Kharj & Buraidah Agri-Machinery', mapQuery: 'معارض معدات زراعية الخرج السعودية' }
      ],
      mapQuery: 'معارض القادسية للسيارات الرياض'
    },

    // ==================== 3. RESTAURANTS & PRICE MENUS ====================
    {
      id: 'sa-food-albaik',
      pillar: 'food_koshary', sub: 'restaurants', city: 'jeddah',
      nameAr: 'مطاعم البيك (AlBaik — الأيقونة السعودية الأشهر)', nameEn: 'AlBaik Restaurants',
      areaAr: 'جدة، مكة، المدينة، الرياض، الشرقية، والقصيم', areaEn: 'Jeddah, Makkah, Madinah, Riyadh, Eastern & Qassim',
      descAr: 'أشهر سلسلة مطاعم وجبات سريعة في السعودية منذ 1974، تشتهر بالدجاج المسحب والبروستد والجمبري بأسعار اقتصادية ثابتة وجودة فائقة.',
      descEn: 'Saudi Arabia’s most iconic fast-food chain since 1974, beloved for crispy Broasted chicken, nuggets (Musahab), and shrimp at unbeatable prices.',
      specialtiesAr: ['بروستد 4 قطع حراق وعادي', 'مسحب دجاج 10 قطع', 'جمبري جامبو واقتصادي', 'سندوتش بيج بيك'],
      specialtiesEn: ['4-Piece Broasted Chicken', '10-Piece Chicken Nuggets', 'Jumbo & Value Shrimp', 'Big Baik Sandwich'],
      hoursAr: 'يومياً 11:00 ص – 2:00 ص', hoursEn: 'Daily 11:00 AM – 2:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'فروع جدة ومكة والمدينة (أكثر من 70 فرعاً)', en: 'Jeddah, Makkah & Madinah Branches', mapQuery: 'AlBaik Jeddah' },
        { ar: 'فروع الرياض (البطحاء، الدائري، المولات)', en: 'Riyadh Branches', mapQuery: 'AlBaik Riyadh' },
        { ar: 'فروع الدمام والخبر والجبيل وبريدة', en: 'Dammam, Khobar & Buraidah', mapQuery: 'AlBaik Dammam' }
      ],
      mapQuery: 'AlBaik Riyadh',
      menu: [
        { itemAr: 'وجبة بروستد دجاج 4 قطع (عادي أو حراق)', itemEn: '4-Piece Broasted Chicken Meal', price: 19, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'وجبة مسحب دجاج 10 قطع مع بطاطس وثوم', itemEn: '10-Piece Chicken Nuggets Meal', price: 17, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'وجبة جمبري اقتصادي 10 قطع', itemEn: '10-Piece Value Shrimp Meal', price: 24, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'سندوتش بيج بيك / ساندوتش مسحب', itemEn: 'Big Baik / Nuggets Sandwich', price: 14, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'بطاطس بالثوم / حمص / كول سلو', itemEn: 'Fries / Hummus / Coleslaw', price: 6, unitAr: 'ر.س', unitEn: 'SAR' }
      ]
    },
    {
      id: 'sa-food-romansiah',
      pillar: 'food_koshary', sub: 'restaurants', city: 'riyadh',
      nameAr: 'مطاعم الرومانسية (أشهر مطاعم المندي والمظبي والولائم)', nameEn: 'Al Romansiah Restaurants (Mandi & Traditional Grills)',
      areaAr: 'الرياض، جدة، الشرقية، والقصيم', areaEn: 'Riyadh, Jeddah, Eastern Province & Qassim',
      descAr: 'أكبر سلسلة مطاعم أكلات سعودية وشعبية فاخرة في المملكة: مندي لحم ودجاج، مظبي، مثلوثة، جريش، وولائم عائلية.',
      descEn: 'Saudi Arabia’s premier traditional dining chain renowned for Lamb & Chicken Mandi, Madhbi, Mathloutha, and family feasts.',
      specialtiesAr: ['مندي ومظبي لحم ودجاج', 'أرز بشاور وشعبي', 'جريش وقرصان ومثلوثة', 'كنافة طازجة'],
      specialtiesEn: ['Lamb & Chicken Mandi', 'Peshawari & Popular Rice', 'Jareesh & Mathloutha', 'Fresh Kunafa'],
      hoursAr: 'يومياً 11:00 ص – 1:00 ص', hoursEn: 'Daily 11:00 AM – 1:00 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'فروع الرياض (أكثر من 20 فرعاً)', en: 'Riyadh Branches (20+)', mapQuery: 'مطاعم الرومانسية الرياض' },
        { ar: 'فروع جدة والدمام والخبر والقصيم', en: 'Jeddah, Dammam & Qassim', mapQuery: 'مطاعم الرومانسية جدة' }
      ],
      mapQuery: 'مطاعم الرومانسية الرياض',
      menu: [
        { itemAr: 'نفر لحم مندي / مظبي مع أرز بشاور', itemEn: 'Lamb Mandi / Madhbi Portion with Rice', price: 78, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'نصف حبة دجاج مندي أو شواية مع أرز', itemEn: 'Half Mandi or Rotisserie Chicken with Rice', price: 29, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'حبة دجاج كاملة مع أرز (تكفي 2-3 أفراد)', itemEn: 'Whole Chicken with Rice (Serves 2-3)', price: 56, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'طبق جريش أو قرصان أو مقلقل', itemEn: 'Jareesh or Qursan Plate', price: 22, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'كنافة الرومانسية بالقشطة', itemEn: 'Cream Kunafa', price: 18, unitAr: 'ر.س', unitEn: 'SAR' }
      ]
    },
    {
      id: 'sa-food-mamanoura-shawarmer',
      pillar: 'food_koshary', sub: 'restaurants', city: 'riyadh',
      nameAr: 'ماما نورة، شاورمر، والقرية النجدية', nameEn: 'Mama Noura, Shawarmer & Najd Village',
      areaAr: 'الرياض وفروع بجميع مناطق المملكة', areaEn: 'Riyadh & Nationwide Branches',
      descAr: 'أشهر مطاعم الشاورما والمشويات والعصائر الطازجة (ماما نورة وشاورمر) والمطبخ النجدي التراثي الأصيل (القرية النجدية).',
      descEn: 'Beloved Saudi eateries for legendary shawarma & fresh juices (Mama Noura, Shawarmer) and authentic Najdi heritage cuisine (Najd Village).',
      specialtiesAr: ['شاورما وفطائر وعصائر (ماما نورة)', 'شاورما عربي وبوكسات (شاورمر)', 'كبسة وجريش وقرصان (القرية النجدية)'],
      specialtiesEn: ['Shawarma & Juices (Mama Noura)', 'Arabic Shawarma Boxes (Shawarmer)', 'Heritage Najdi Cuisine'],
      hoursAr: 'يومياً 12:00 ظ – 2:30 ص', hoursEn: 'Daily 12:00 PM – 2:30 AM',
      branchesType: 'multi',
      branches: [
        { ar: 'ماما نورة — طريق الملك عبدالله والضباب، الرياض', en: 'Mama Noura — Riyadh', mapQuery: 'مطعم ماما نورة الرياض' },
        { ar: 'شاورمر — فروع بجميع مدن المملكة', en: 'Shawarmer — Nationwide', mapQuery: 'شاورمر الرياض' },
        { ar: 'القرية النجدية — العليا والتخصصي، الرياض', en: 'Najd Village — Riyadh', mapQuery: 'القرية النجدية الرياض' }
      ],
      mapQuery: 'مطعم ماما نورة الرياض',
      menu: [
        { itemAr: 'شاورما دجاج أو لحم صغير (ماما نورة)', itemEn: 'Chicken / Beef Shawarma (Mama Noura)', price: 10, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'وجبة شاورما عربي مع بطاطس ومشروب (شاورمر)', itemEn: 'Arabic Shawarma Meal (Shawarmer)', price: 28, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'بوكس الجمعات (24 قطعة شاورما)', itemEn: 'Gathering Box (24 Shawarma Bites)', price: 89, unitAr: 'ر.س', unitEn: 'SAR' },
        { itemAr: 'سفرة نجدية فردية (كبسة + جريش + مرقوق)', itemEn: 'Najdi Heritage Platter (Najd Village)', price: 95, unitAr: 'ر.س', unitEn: 'SAR' }
      ]
    },

    // ==================== 4. TOURISM, MOSQUES, HERITAGE, PARKS & OUTINGS ====================
    {
      id: 'sa-tour-diriyah-alula-blvd',
      pillar: 'tourism_religion_parks', sub: 'landmarks', city: 'riyadh',
      nameAr: 'الدرعية التاريخية (الطريف)، بوليفارد وورلد، العُلا، وإثراء', nameEn: 'Historic Diriyah (At-Turaif), Boulevard World, AlUla & Ithra',
      areaAr: 'الرياض، العُلا، جدة التاريخية، والظهران', areaEn: 'Riyadh, AlUla, Historic Jeddah & Dhahran',
      descAr: 'أبرز الوجهات السياحية العالمية في السعودية: حي الطريف بالدرعية (تراث عالمي)، بوليفارد وورلد وسيتي، مدائن صالح بالعُلا، برج المملكة، جدة التاريخية، ومركز إثراء بالظهران.',
      descEn: 'Saudi Arabia’s world-class destinations: UNESCO At-Turaif in Diriyah, Boulevard World, AlUla Hegra, Kingdom Tower, Historic Jeddah, and Ithra Center.',
      specialtiesAr: ['الدرعية التاريخية ومطل البجيري', 'بوليفارد وورلد وبوليفارد سيتي', 'العُلا ومدائن صالح', 'مركز إثراء (الظهران)'],
      specialtiesEn: ['Diriyah & Bujairi Terrace', 'Boulevard World & City', 'AlUla & Hegra', 'Ithra Cultural Center'],
      hoursAr: 'يومياً (بوليفارد والدرعية 4:00 م – 12:00 ص)', hoursEn: 'Daily (Boulevard & Diriyah 4:00 PM – 12:00 AM)',
      branchesType: 'multi',
      branches: [
        { ar: 'الدرعية التاريخية ومطل البجيري — الرياض', en: 'Diriyah & Bujairi Terrace — Riyadh', mapQuery: 'Diriyah Bujairi Terrace Riyadh' },
        { ar: 'بوليفارد سيتي وبوليفارد وورلد — الرياض', en: 'Boulevard Riyadh City & World', mapQuery: 'Boulevard Riyadh City' },
        { ar: 'العُلا ومدائن صالح (الحجر)', en: 'AlUla & Hegra', mapQuery: 'Hegra AlUla Saudi Arabia' },
        { ar: 'مركز الملك عبدالعزيز الثقافي (إثراء) — الظهران', en: 'Ithra — Dhahran', mapQuery: 'Ithra Dhahran Saudi Arabia' }
      ],
      mapQuery: 'Diriyah Riyadh Saudi Arabia'
    },
    {
      id: 'sa-mosque-haramain',
      pillar: 'tourism_religion_parks', sub: 'mosques', city: 'jeddah',
      nameAr: 'المسجد الحرام، المسجد النبوي، مسجد قباء، وجامع الراجحي', nameEn: 'Al-Masjid Al-Haram, Al-Masjid An-Nabawi, Quba & Al-Rajhi Mosque',
      areaAr: 'مكة المكرمة، المدينة المنورة، الرياض، وجدة', areaEn: 'Makkah, Madinah, Riyadh & Jeddah',
      descAr: 'أقدس بقاع الأرض وأعظم مساجد المملكة: المسجد الحرام بمكة، المسجد النبوي الشريف ومسجد قباء بالمدينة المنورة، جامع الراجحي وجامع الإمام تركي بن عبدالله بالرياض، ومسجد الرحمة العائم بجدة.',
      descEn: 'Islam’s two holiest mosques (Makkah & Madinah), Quba Mosque, Riyadh’s Grand Al-Rajhi Mosque, and Jeddah’s Floating Mosque.',
      specialtiesAr: ['المسجد الحرام والكعبة المشرفة (مكة)', 'المسجد النبوي الشريف (المدينة)', 'مسجد قباء (أول مسجد في الإسلام)', 'جامع الراجحي (الرياض) ومسجد الرحمة (جدة)'],
      specialtiesEn: ['Al-Masjid Al-Haram (Makkah)', 'Al-Masjid An-Nabawi (Madinah)', 'Quba Mosque', 'Al-Rajhi & Floating Mosque'],
      hoursAr: 'مفتوح 24 ساعة يومياً', hoursEn: 'Open 24/7',
      branchesType: 'multi',
      branches: [
        { ar: 'المسجد الحرام — مكة المكرمة', en: 'Al-Masjid Al-Haram — Makkah', mapQuery: 'Masjid al-Haram Makkah' },
        { ar: 'المسجد النبوي الشريف — المدينة المنورة', en: 'Al-Masjid An-Nabawi — Madinah', mapQuery: 'Al-Masjid an-Nabawi Madinah' },
        { ar: 'مسجد قباء — المدينة المنورة', en: 'Quba Mosque — Madinah', mapQuery: 'Quba Mosque Madinah' },
        { ar: 'جامع الراجحي الكبير — الرياض', en: 'Al-Rajhi Grand Mosque — Riyadh', mapQuery: 'جامع الراجحي الرياض' },
        { ar: 'مسجد الرحمة (المسجد العائم) — كورنيش جدة', en: 'Al-Rahmah Floating Mosque — Jeddah', mapQuery: 'Al Rahmah Mosque Jeddah' }
      ],
      mapQuery: 'Masjid al-Haram Makkah'
    },
    {
      id: 'sa-church-jubail-heritage',
      pillar: 'tourism_religion_parks', sub: 'churches', city: 'eastern',
      nameAr: 'موقع كنيسة الجبيل الأثرية (القرن الرابع الميلادي — تراث تاريخي)', nameEn: 'Jubail Ancient Church Archaeological Site (4th Century AD)',
      areaAr: 'شمال الجبيل — المنطقة الشرقية', areaEn: 'North Jubail — Eastern Province',
      descAr: 'أحد أقدم المواقع الأثرية لكنيسة تاريخية في العالم (يعود للقرن الرابع الميلادي)، موقع أثري مسيّج ومُحافظ عليه تحت إشراف هيئة التراث السعودية كمعلم تاريخي من حقبة ما قبل الإسلام.',
      descEn: 'One of the oldest surviving ancient church ruins in the world (4th century AD), preserved as a fenced heritage archaeological site by the Saudi Heritage Commission.',
      specialtiesAr: ['معلم أثري من القرن الرابع الميلادي', 'إشراف هيئة التراث السعودية', 'تاريخ الجزيرة العربية القديم'],
      specialtiesEn: ['4th-Century Archaeological Site', 'Saudi Heritage Commission', 'Ancient Arabian History'],
      hoursAr: 'معلم أثري للزيارة التاريخية والتصوير الخارجي', hoursEn: 'Protected Archaeological Heritage Site',
      branchesType: 'single',
      branches: [{ ar: 'موقع كنيسة الجبيل الأثرية — الجبيل، الشرقية', en: 'Jubail Church Ruins — Eastern Province', mapQuery: 'Jubail Church Archaeological Site Saudi Arabia' }],
      mapQuery: 'Jubail Church Archaeological Site Saudi Arabia'
    },
    {
      id: 'sa-park-waterfronts',
      pillar: 'tourism_religion_parks', sub: 'parks_outings', city: 'riyadh',
      nameAr: 'حديقة الملك عبدالله، واجهة جدة البحرية، كورنيش الخبر، ومنتزه السودة', nameEn: 'King Abdullah Park, Jeddah Waterfront, Khobar Corniche & Al-Soudah',
      areaAr: 'الرياض، جدة، الخبر، وأبها (عسير)', areaEn: 'Riyadh, Jeddah, Khobar & Abha (Asir)',
      descAr: 'أجمل الحدائق والمنتزهات والفسح العائلية في المملكة: حديقة الملك عبدالله بالملز ووادي حنيفة بالرياض، واجهة جدة البحرية (الكورنيش)، كورنيش الخبر، ومنتزه السودة الجبلي بأبها.',
      descEn: 'Top family parks and outings: King Abdullah Park & Wadi Hanifah (Riyadh), Jeddah Waterfront, Khobar Corniche, and misty Al-Soudah Park in Abha.',
      specialtiesAr: ['حديقة الملك عبدالله (النافورة الراقصة)', 'وادي حنيفة وواجهة روشن', 'واجهة جدة البحرية', 'كورنيش الخبر ومنتزه السودة بأبها'],
      specialtiesEn: ['King Abdullah Park', 'Wadi Hanifah & ROSHN Front', 'Jeddah Waterfront', 'Khobar Corniche & Al-Soudah'],
      hoursAr: 'مفتوح يومياً (الحدائق المسورة 1:00 م – 12:00 ص)', hoursEn: 'Open daily',
      branchesType: 'multi',
      branches: [
        { ar: 'حديقة الملك عبدالله — حي الملز، الرياض', en: 'King Abdullah Park — Riyadh', mapQuery: 'King Abdullah Park Riyadh' },
        { ar: 'واجهة جدة البحرية (الكورنيش الجديد)', en: 'Jeddah Waterfront', mapQuery: 'Jeddah Waterfront Saudi Arabia' },
        { ar: 'كورنيش الخبر الشمالي — الشرقية', en: 'Al Khobar Corniche', mapQuery: 'Al Khobar Corniche Saudi Arabia' },
        { ar: 'منتزه السودة — أبها، عسير', en: 'Al Soudah Park — Abha', mapQuery: 'Al Soudah Park Abha' }
      ],
      mapQuery: 'King Abdullah Park Riyadh'
    },

    // ==================== 5. GOVERNMENT OFFICES & OFFICIAL SERVICES ====================
    {
      id: 'sa-gov-jawazat',
      pillar: 'government', sub: 'passports', city: 'riyadh',
      nameAr: 'المديرية العامة للجوازات (إدارات الجوازات بالمناطق — منصة أبشر)', nameEn: 'General Directorate of Passports (Jawazat — Absher)',
      areaAr: 'الرياض (طريق الملك فهد)، جدة (الرحاب)، والدمام', areaEn: 'Riyadh, Jeddah & Dammam Regional HQs',
      descAr: 'الجهة الرسمية لإصدار وتجديد جواز السفر السعودي، الإقامات (هوية مقيم)، تأشيرات الخروج والعودة، ونقل الخدمات مع حجز مواعيد إلكتروني عبر «أبشر».',
      descEn: 'Official authority for Saudi passports, Iqama residency permits, exit/re-entry visas, and sponsorship services via the Absher platform.',
      specialtiesAr: ['إصدار وتجديد الجواز السعودي', 'هوية مقيم وتمديد الزيارات', 'تأشيرات الخروج والعودة', 'حجز مواعيد عبر أبشر'],
      specialtiesEn: ['Saudi Passport Services', 'Iqama & Visit Extensions', 'Exit/Re-entry Visas', 'Absher Appointments'],
      hoursAr: 'الأحد – الخميس: 7:30 ص – 2:30 م (بعض مراكز المولات مسائياً)', hoursEn: 'Sun – Thu: 7:30 AM – 2:30 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'جوازات منطقة الرياض — طريق الملك فهد', en: 'Riyadh Passports (Jawazat)', mapQuery: 'المديرية العامة للجوازات الرياض' },
        { ar: 'جوازات محافظة جدة — حي الرحاب', en: 'Jeddah Passports (Jawazat)', mapQuery: 'جوازات جدة حي الرحاب' },
        { ar: 'جوازات المنطقة الشرقية — الدمام', en: 'Eastern Province Jawazat — Dammam', mapQuery: 'جوازات المنطقة الشرقية الدمام' },
        { ar: 'جوازات منطقة القصيم — بريدة', en: 'Qassim Jawazat — Buraidah', mapQuery: 'جوازات منطقة القصيم بريدة' }
      ],
      mapQuery: 'المديرية العامة للجوازات الرياض',
      docsGuide: {
        ar: [
          'يلزم حجز موعد إلكتروني مسبق عبر منصة «أبشر» (absher.sa) قبل مراجعة الفرع.',
          'أحضر أصل الهوية الوطنية أو هوية مقيم (الإقامة) وجواز السفر الأصلي.',
          'سداد الرسوم الحكومية مسبقاً عبر خدمة «سداد» في تطبيق البنك.',
          'معظم خدمات تجديد الجواز والإقامة وتأشيرات الخروج والعودة تُنجز أونلاين بالكامل عبر أبشر مع توصيل بالبريد السعودي (سُبل).'
        ],
        en: [
          'Book an electronic appointment on Absher (absher.sa) before visiting.',
          'Bring original National ID / Iqama and original passport.',
          'Pay applicable fees beforehand via SADAD banking.',
          'Most renewals and visas are completed 100% online via Absher with SPL delivery.'
        ]
      }
    },
    {
      id: 'sa-gov-labor',
      pillar: 'government', sub: 'labor', city: 'riyadh',
      nameAr: 'مكاتب العمل ووزارة الموارد البشرية والتنمية الاجتماعية (منصة قوى)', nameEn: 'Ministry of Human Resources & Labor Offices (Qiwa)',
      areaAr: 'الرياض، جدة، الدمام، بريدة، وجميع مناطق المملكة', areaEn: 'Riyadh, Jeddah, Dammam & Nationwide',
      descAr: 'مكاتب العمل المختصة برخص العمل، توثيق العقود، التسوية الودية للخلافات العمالية، نقل الكفالة والخدمات، وتنظيم سوق العمل عبر منصة «قوى».',
      descEn: 'Official Labor Offices managing work permits, contract authentication, labor dispute settlements, and sponsorship transfers via Qiwa.',
      specialtiesAr: ['رخص العمل وتوثيق العقود (قوى)', 'التسوية الودية والشكاوى العمالية', 'نقل خدمات العمالة', 'حماية الأجور'],
      specialtiesEn: ['Work Permits & Contracts (Qiwa)', 'Labor Dispute Settlement', 'Service Transfers', 'Wage Protection'],
      hoursAr: 'الأحد – الخميس: 8:00 ص – 2:30 م', hoursEn: 'Sun – Thu: 8:00 AM – 2:30 PM',
      branchesType: 'multi',
      branches: [
        { ar: 'مكتب عمل الرياض — طريق الملك عبدالله', en: 'Riyadh Labor Office', mapQuery: 'مكتب العمل الرياض' },
        { ar: 'مكتب عمل جدة — حي الرويس', en: 'Jeddah Labor Office', mapQuery: 'مكتب العمل جدة' },
        { ar: 'مكتب عمل الدمام — المنطقة الشرقية', en: 'Dammam Labor Office', mapQuery: 'مكتب العمل الدمام' }
      ],
      mapQuery: 'مكتب العمل الرياض',
      docsGuide: {
        ar: [
          'احجز موعدك عبر بوابة وزارة الموارد البشرية (hrsd.gov.sa) أو نفّذ خدمتك مباشرة عبر منصة «قوى» (qiwa.sa).',
          'أحضر الهوية الوطنية / الإقامة، رقم المنشأة أو السجل التجاري، ونسخة عقد العمل الموثق.',
          'للشكاوى العمالية والتسوية الودية: تُرفع الدعوى إلكترونياً أولاً عبر بوابة الوزارة.'
        ],
        en: [
          'Book via hrsd.gov.sa or complete services directly on Qiwa (qiwa.sa).',
          'Bring National ID / Iqama, Establishment ID, and authenticated contract.',
          'Labor disputes must be filed online first for amicable settlement.'
        ]
      }
    },
    {
      id: 'sa-gov-civil-commerce',
      pillar: 'government', sub: 'gov_services', city: 'riyadh',
      nameAr: 'الأحوال المدنية، المرور، والمركز السعودي للأعمال (السجلات التجارية)', nameEn: 'Civil Affairs, Traffic & Saudi Business Center',
      areaAr: 'فروع المولات والمراكز الحكومية بجميع المدن', areaEn: 'Mall Kiosks & Government Centers Nationwide',
      descAr: 'الخدمات الحكومية اليومية الأساسية: الهوية الوطنية وسجل الأسرة (الأحوال المدنية)، رخص القيادة والمركبات (المرور)، وإصدار السجل التجاري والتراخيص عبر المركز السعودي للأعمال.',
      descEn: 'Core public services: National ID & family registry (Civil Affairs), driver/vehicle licensing (Traffic), and commercial registrations via Saudi Business Center.',
      specialtiesAr: ['الأحوال المدنية (هوية وشهادات ميلاد)', 'المرور ورخص القيادة', 'المركز السعودي للأعمال (السجل التجاري)', 'كتابة العدل (ناجز)'],
      specialtiesEn: ['Civil Affairs (National ID)', 'Traffic & Driving Licenses', 'Saudi Business Center', 'Notary (Najiz)'],
      hoursAr: 'الأحد – الخميس: 8:00 ص – 2:30 م (فروع المولات حتى 9:00 م)', hoursEn: 'Sun – Thu: 8:00 AM – 2:30 PM (Malls until 9:00 PM)',
      branchesType: 'multi',
      branches: [
        { ar: 'الأحوال المدنية — الرياض (الوشم / المولات)', en: 'Civil Affairs — Riyadh', mapQuery: 'الأحوال المدنية الرياض' },
        { ar: 'المركز السعودي للأعمال — الرياض وجدة والخبر', en: 'Saudi Business Center', mapQuery: 'المركز السعودي للأعمال الرياض' },
        { ar: 'إدارة المرور — الرياض وجدة والدمام', en: 'Traffic Department KSA', mapQuery: 'إدارة مرور الرياض' }
      ],
      mapQuery: 'الأحوال المدنية الرياض',
      docsGuide: {
        ar: [
          'مواعيد الأحوال المدنية والمرور تُحجز عبر «أبشر»، وخدمات التوكيل والإفراغ العقاري عبر «ناجز».',
          'المركز السعودي للأعمال يجمع خدمات وزارة التجارة والبلدية والزكاة والغرفة التجارية في مكان واحد.'
        ],
        en: [
          'Book Civil Affairs & Traffic via Absher; Notary & Real Estate via Najiz.',
          'Saudi Business Center unifies Commerce, Municipality, ZATCA & Chamber services.'
        ]
      }
    }
  ]
};
