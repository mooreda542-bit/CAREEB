/**
 * QAREEB (قريب) — Structured Mock Data Architecture (Phase 3)
 * All entries are labeled as DEMO DATA for client demonstration.
 */

export const SERVICE_CATEGORIES = [
  {
    id: 'plumbing',
    nameAr: 'سباكة وكشف تسريبات',
    nameEn: 'Plumbing & Leak Detection',
    icon: 'Wrench',
    descAr: 'كشف تسريبات بأحدث الأجهزة، صيانة خلاطات ومضخات، وتأسيس شبكات الصرف.',
    descEn: 'Non-destructive leak detection, faucet/pump repairs, and piping.',
    priceFrom: 150,
    priceUnitAr: 'ج.م',
    priceUnitEn: 'EGP',
    popularServices: ['كشف تسرب مياه', 'إصلاح خلاطات مياه', 'صيانة ماتور مياه', 'تسليك مجاري وبلاعات'],
    prosCount: 48,
  },
  {
    id: 'electrical',
    nameAr: 'كهرباء وتأسيس وصيانة',
    nameEn: 'Electrical Repairs & Wiring',
    icon: 'Zap',
    descAr: 'معالجة قفلات الكهرباء، صيانة لوحات المفاتيح، وتركيب النجف والسبوتات.',
    descEn: 'Circuit breaker repairs, short circuit fixes, and light fixture installations.',
    priceFrom: 120,
    priceUnitAr: 'ج.م',
    priceUnitEn: 'EGP',
    popularServices: ['إصلاح شورت كهرباء', 'تركيب نجف وإضاءة', 'صيانة لوحة قواطع', 'تأسيس شبكة كهرباء'],
    prosCount: 62,
  },
  {
    id: 'ac',
    nameAr: 'تكييف وتبريد',
    nameEn: 'AC Service & Maintenance',
    icon: 'Wind',
    descAr: 'شحن فريون أصلي، تنظيف عميق للوحدات الداخلية والخارجية، وفك وتركيب.',
    descEn: 'Original freon recharge, deep indoor/outdoor coil wash, relocation.',
    priceFrom: 250,
    priceUnitAr: 'ج.م',
    priceUnitEn: 'EGP',
    popularServices: ['غسيل تكييف عميق', 'شحن فريون أمريكي R22/R410', 'فك وتركيب تكييف', 'صيانة الكومبريسور'],
    prosCount: 54,
  },
  {
    id: 'carpentry',
    nameAr: 'نجارة وأثاث',
    nameEn: 'Carpentry & Furniture',
    icon: 'Hammer',
    descAr: 'تركيب وفك غرف النوم والمطابخ، إصلاح الأبواب والكوالين، وتفصيل أرفف.',
    descEn: 'Furniture and kitchen assembly, door/lock fixes, and bespoke shelving.',
    priceFrom: 150,
    priceUnitAr: 'ج.م',
    priceUnitEn: 'EGP',
    popularServices: ['تركيب أثاث إيكيا', 'تغيير كوالين أبواب', 'صيانة مطابخ خشب وألوميتال', 'إصلاح كراسي وطاولات'],
    prosCount: 39,
  },
  {
    id: 'painting',
    nameAr: 'نقاشة ودهانات',
    nameEn: 'Interior Painting & Finish',
    icon: 'Paintbrush',
    descAr: 'دهانات غرف وشقق كاملة، معالجة الرطوبة والتقشير، وديكورات حديثة.',
    descEn: 'Room and apartment painting, humidity damp repair, and modern wall finishes.',
    priceFrom: 500,
    priceUnitAr: 'ج.م',
    priceUnitEn: 'EGP',
    popularServices: ['دهان غرفة كاملة', 'معالجة رطوبة الجدران', 'دهانات أبواب وشبابيك', 'ورق حائط وبديل رخام'],
    prosCount: 31,
  },
  {
    id: 'cleaning',
    nameAr: 'تنظيف منزلي عميق',
    nameEn: 'Deep Home Cleaning',
    icon: 'Sparkles',
    descAr: 'تنظيف شقق بعد التشطيب، غسيل أنتريهات وسجاد بالبخار، وتعقيم.',
    descEn: 'Post-construction apartment cleanups, steam sofa/carpet sanitization.',
    priceFrom: 350,
    priceUnitAr: 'ج.م',
    priceUnitEn: 'EGP',
    popularServices: ['تنظيف شقق مفروشة', 'غسيل سجاد بالبخار', 'تنظيف كنب وأنتريهات', 'تنظيف وتعقيم مطابخ'],
    prosCount: 45,
  },
  {
    id: 'maintenance',
    nameAr: 'صيانة عامة وتركيبات',
    nameEn: 'General Handyman & Repairs',
    icon: 'Settings',
    descAr: 'تركيب شاشات وستائر، صيانة سخانات، وتصليحات منزلية متعددة.',
    descEn: 'TV mounting, curtain rods, water heater fixes, and multi-trade handyman work.',
    priceFrom: 100,
    priceUnitAr: 'ج.م',
    priceUnitEn: 'EGP',
    popularServices: ['تركيب حامل شاشة', 'تركيب ستائر وبراويز', 'صيانة سخان غاز/كهرباء', 'تثبيت رفوف وديكورات'],
    prosCount: 58,
  },
];

export const MOCK_PROFESSIONALS = [
  {
    id: 'pro-1',
    name: 'م/ أحمد الصاوي',
    nameEn: 'Eng. Ahmed El-Sawy',
    titleAr: 'مهندس تكييف وتبريد معتمد',
    titleEn: 'Certified AC & Cooling Engineer',
    bioAr: 'خبرة أكثر من ١١ عاماً في صيانة وتركيب كافة أنواع التكييفات (شارب، كاريير، إل جي). استخدام فريون أصلي معتمد مع تقديم ضمان ٣٠ يوماً على كافة أعمال الصيانة.',
    bioEn: 'Over 11 years of hands-on experience servicing Sharp, Carrier, and LG air conditioners. Guaranteed genuine freon with 30-day warranty on all repairs.',
    categories: ['ac', 'maintenance'],
    serviceAreas: ['القاهرة الجديدة', 'التجمع الخامس', 'مدينة نصر', 'مصر الجديدة'],
    serviceAreasEn: ['New Cairo', '5th Settlement', 'Nasr City', 'Heliopolis'],
    rating: 4.95,
    reviewsCount: 168,
    completedJobs: 240,
    responseTimeAr: 'خلال ١٥ دقيقة',
    responseTimeEn: 'Within 15 mins',
    hourlyRateEgp: 200,
    avatarInitial: 'أ',
    portfolio: [
      { id: 'pf-1', title: 'صيانة تكييف كونسيلد فيلا التجمع', type: 'تكييف' },
      { id: 'pf-2', title: 'غسيل وحدات تكييف سبليت بأجهزة الضغط العالي', type: 'غسيل عميق' },
      { id: 'pf-3', title: 'تركيب شبكة تبريد مركزية لمكتب إداري', type: 'تركيب' },
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'د. طارق مراد',
        authorEn: 'Dr. Tarek Mourad',
        rating: 5,
        date: 'منذ ٣ أيام',
        dateEn: '3 days ago',
        comment: 'فني محترم جداً ودقيق في الموعد. قام بفحص التكييف بجهاز كشف التسريب وشحن الفريون والتكييف أصبح تبريده ممتاز.',
      },
      {
        id: 'rev-2',
        author: 'أ/ نرمين حسن',
        authorEn: 'Nermine Hassan',
        rating: 5,
        date: 'منذ أسبوع',
        dateEn: '1 week ago',
        comment: 'سريع جداً في الرد وحل مشكلة تنقيط المياه في أقل من نصف ساعة. أنصح بالتعامل معه بشدة.',
      },
    ],
  },
  {
    id: 'pro-2',
    name: 'ك/ محمود عبد الفتاح',
    nameEn: 'Master Mahmoud Abdel Fattah',
    titleAr: 'كبير فنيي سباكة وكشف تسريبات',
    titleEn: 'Master Plumber & Leak Specialist',
    bioAr: 'متخصص في كشف تسريبات المياه إلكترونياً بدون تكسير سيراميك، وإصلاح خطوط التغذية والصرف وتغيير المحابس والخلاطات بقطع غيار إيطالية وألمانية أصلية.',
    bioEn: 'Specialized in electronic leak detection without tiling damage, supply/drain line fixes, and Italian/German plumbing hardware installations.',
    categories: ['plumbing'],
    serviceAreas: ['المعادي', 'دجلة', 'المقطم', 'مدينة نصر'],
    serviceAreasEn: ['Maadi', 'Degla', 'Mokattam', 'Nasr City'],
    rating: 4.92,
    reviewsCount: 194,
    completedJobs: 310,
    responseTimeAr: 'خلال ٢٠ دقيقة',
    responseTimeEn: 'Within 20 mins',
    hourlyRateEgp: 180,
    avatarInitial: 'م',
    portfolio: [
      { id: 'pf-4', title: 'كشف تسريب حمام فيلا المعادي بجهاز الموجات', type: 'كشف تسريب' },
      { id: 'pf-5', title: 'تأسيس شبكة صرف وتغذية شقة بالكامل', type: 'تأسيس' },
    ],
    reviews: [
      {
        id: 'rev-3',
        author: 'م/ شريف زكي',
        authorEn: 'Eng. Sherif Zaki',
        rating: 5,
        date: 'منذ يومين',
        dateEn: '2 days ago',
        comment: 'محمود ممتاز وأمين جداً. وفر عليا تكسير الحمام واكتشف الماسورة المخرومة بدقة بالغة.',
      },
    ],
  },
  {
    id: 'pro-3',
    name: 'م/ طارق النجار',
    nameEn: 'Tarek El-Naggar',
    titleAr: 'مهندس كهرباء وصيانة منازل',
    titleEn: 'Electrical Engineer & Smart Home Tech',
    bioAr: 'مهندس معتمد في التمديدات الكهربائية المنزلية، كشف أعطال الشورت، ضبط أحمال العدادات، وتركيب أنظمة الإضاءة الحديثة وشبكات الليد بروفايل.',
    bioEn: 'Certified engineer for residential wiring, breaker balancing, and modern LED profile/smart lighting.',
    categories: ['electrical', 'maintenance'],
    serviceAreas: ['الشيخ زايد', '٦ أكتوبر', 'المهندسين', 'الدقي'],
    serviceAreasEn: ['Sheikh Zayed', '6th of October', 'Mohandessin', 'Dokki'],
    rating: 4.88,
    reviewsCount: 142,
    completedJobs: 190,
    responseTimeAr: 'خلال ٣٠ دقيقة',
    responseTimeEn: 'Within 30 mins',
    hourlyRateEgp: 190,
    avatarInitial: 'ط',
    portfolio: [
      { id: 'pf-6', title: 'توزيع أحمال لوحة قواطع شنايدر لشقة دوبلكس', type: 'لوحات كهرباء' },
      { id: 'pf-7', title: 'تركيب إضاءة مخفية وليد بروفايل لغرف النوم', type: 'إضاءة' },
    ],
    reviews: [
      {
        id: 'rev-4',
        author: 'أ/ كريم فهمي',
        authorEn: 'Karim Fahmy',
        rating: 5,
        date: 'منذ ٤ أيام',
        dateEn: '4 days ago',
        comment: 'مهندس فاهم جداً وشغله نظيف ومنظم ومعه كافة معدات قياس الجهد والأمان.',
      },
    ],
  },
  {
    id: 'pro-4',
    name: 'أسطى إبراهيم خليل',
    nameEn: 'Osta Ibrahim Khalil',
    titleAr: 'نجار محترف ومجمع أثاث',
    titleEn: 'Master Carpenter & Furniture Assembler',
    bioAr: 'خبرة ١٥ عاماً في فك وتركيب غرف النوم والصالونات والمطابخ، وتعديل المقاسات، وإصلاح الكوالين والأبواب والسحابات بدقة متناهية.',
    bioEn: '15 years of mastery assembling bedrooms, modular kitchens, custom door trims, and lock replacements.',
    categories: ['carpentry'],
    serviceAreas: ['مدينة نصر', 'مصر الجديدة', 'القاهرة الجديدة'],
    serviceAreasEn: ['Nasr City', 'Heliopolis', 'New Cairo'],
    rating: 4.9,
    reviewsCount: 112,
    completedJobs: 165,
    responseTimeAr: 'خلال ٢٥ دقيقة',
    responseTimeEn: 'Within 25 mins',
    hourlyRateEgp: 160,
    avatarInitial: 'إ',
    portfolio: [
      { id: 'pf-8', title: 'تركيب دريسنج روم كامل ٦ ضلف', type: 'أثاث' },
    ],
    reviews: [
      {
        id: 'rev-5',
        author: 'أ/ ياسمين عادل',
        authorEn: 'Yasmine Adel',
        rating: 5,
        date: 'منذ ٥ أيام',
        dateEn: '5 days ago',
        comment: 'جمع دولاب وسرير معقدين في ساعتين فقط بدون أي خدش، ممتاز وملتزم.',
      },
    ],
  },
];

export const MOCK_SERVICE_REQUESTS = [
  {
    id: 'req-101',
    category: 'ac',
    title: 'تكييف كاريير ٢.٢٥ حصان ينقط مياه ولا يبرد في غرفة النوم',
    titleEn: 'Carrier 2.25HP AC leaking water and weak cooling in bedroom',
    description: 'التكييف كان شغال كويس وفجأة بدأ ينقط مياه داخل الغرفة من الوحدة الداخلية والتبريد أصبح ضعيف جداً. محتاج فحص سريع وصيانة.',
    descriptionEn: 'AC was working fine, then suddenly started dripping water indoors and cooling became very weak. Need quick diagnostic and fix.',
    governorate: 'القاهرة',
    city: 'التجمع الخامس • حي النرجس',
    locationDetails: 'بالقرب من مسجد فاطمة الشربتلي',
    urgency: 'urgent', // 'normal' | 'urgent' | 'scheduled'
    status: 'offers_received', // 'open' | 'offers_received' | 'accepted' | 'completed'
    createdAt: 'منذ ساعتين',
    createdAtEn: '2 hours ago',
    imagesCount: 2,
    offersCount: 3,
  },
];

export const MOCK_OFFERS = [
  {
    id: 'offer-1',
    requestId: 'req-101',
    proId: 'pro-1',
    proName: 'م/ أحمد الصاوي',
    proNameEn: 'Eng. Ahmed El-Sawy',
    proSpecialty: 'مهندس تكييف وتبريد معتمد',
    rating: 4.95,
    reviewsCount: 168,
    proposedPriceEgp: 350,
    estimatedDurationAr: 'ساعة ونصف',
    estimatedDurationEn: '1.5 hours',
    arrivalTimeAr: 'يمكنني الحضور اليوم خلال ساعتين',
    arrivalTimeEn: 'Can arrive today within 2 hours',
    description: 'عرضي يشمل تسليك حوض الصرف الداخلي ومعالجة ميل الوحدة لمنع التنقيط نهائياً، مع قياس ضغط الفريون وتنظيف الفلاتر وتقديم ضمان ٣٠ يوماً على الإصلاح.',
    descriptionEn: 'Includes clearing the drain tray, correcting indoor unit pitch to stop leaks permanently, pressure check and filter wash with 30-day warranty.',
    avatarInitial: 'أ',
  },
  {
    id: 'offer-2',
    requestId: 'req-101',
    proId: 'pro-3',
    proName: 'م/ طارق النجار',
    proNameEn: 'Tarek El-Naggar',
    proSpecialty: 'مهندس كهرباء وصيانة منازل',
    rating: 4.88,
    reviewsCount: 142,
    proposedPriceEgp: 300,
    estimatedDurationAr: 'ساعة واحدة',
    estimatedDurationEn: '1 hour',
    arrivalTimeAr: 'متاح غداً صباحاً من ١٠ ص',
    arrivalTimeEn: 'Available tomorrow from 10 AM',
    description: 'كشف كامل على مخرج الصرف وتنظيف الحوض والمروحة الداخلية وفحص كابستور الكومبريسور الكهربائي.',
    descriptionEn: 'Complete inspection of drain hose, indoor blower cleaning, and compressor capacitor check.',
    avatarInitial: 'ط',
  },
  {
    id: 'offer-3',
    requestId: 'req-101',
    proId: 'pro-2',
    proName: 'ك/ محمود عبد الفتاح',
    proNameEn: 'Mahmoud Abdel Fattah',
    proSpecialty: 'فني صيانة متكاملة',
    rating: 4.92,
    reviewsCount: 194,
    proposedPriceEgp: 400,
    estimatedDurationAr: 'ساعتان',
    estimatedDurationEn: '2 hours',
    arrivalTimeAr: 'متاح اليوم الساعة ٦ مساءً',
    arrivalTimeEn: 'Available today at 6 PM',
    description: 'صيانة شاملة للوحدتين وغسيل كيميائي للمبخر وتسليك مجرى المياه والتأكد من عزل المواسير.',
    descriptionEn: 'Comprehensive dual unit service, chemical coil flush, and pipe insulation check.',
    avatarInitial: 'م',
  },
];

export const MARKETPLACE_CATEGORIES = [
  { id: 'all', nameAr: 'جميع المنتجات', nameEn: 'All Listings' },
  { id: 'furniture', nameAr: 'أثاث منزلي', nameEn: 'Furniture' },
  { id: 'appliances', nameAr: 'أجهزة منزلية', nameEn: 'Home Appliances' },
  { id: 'electronics', nameAr: 'إلكترونيات وتلفزيونات', nameEn: 'Electronics & TVs' },
  { id: 'tools', nameAr: 'عدد وأدوات', nameEn: 'Tools & Hardware' },
  { id: 'household', nameAr: 'مستلزمات وديكورات', nameEn: 'Household & Decor' },
  { id: 'other', nameAr: 'أصناف متنوعة', nameEn: 'Other Items' },
];

export const MOCK_LISTINGS = [
  {
    id: 'item-1',
    title: 'غسالة سامسونج إيكوبابل ٨ كجم بحالة ممتازة',
    titleEn: 'Samsung EcoBubble 8kg Washing Machine - Like New',
    category: 'appliances',
    priceEgp: 7400,
    originalPriceEgp: 11500,
    condition: 'like_new', // 'new' | 'like_new' | 'good' | 'fair'
    conditionLabelAr: 'استعمال خفيف جداً',
    conditionLabelEn: 'Like New',
    governorate: 'القاهرة',
    location: 'المعادي • دجلة',
    locationEn: 'Maadi • Degla, Cairo',
    description: 'غسالة ملابس سامسونج ٨ كيلو تكنولوجيا إيكوبابل موفرة للكهرباء والمياه. موتور إنفرتر هادئ جداً. استعمال طبيبة بمفردها لمدة سنة واحدة، معها الكتالوجات وخرطوم المياه الأصلي، والبيع لدواعي السفر.',
    descriptionEn: 'Samsung 8kg EcoBubble digital inverter washer. Extremely quiet and energy-efficient. Used by a single professional for 1 year. Includes original manuals and hoses. Selling due to relocation.',
    seller: {
      name: 'د. ياسمين فوزي',
      nameEn: 'Dr. Yasmine Fawzy',
      joinedDate: 'عضو منذ ٢٠٢٤',
      joinedDateEn: 'Member since 2024',
      phoneObfuscated: '010 **** 4892',
      rating: 4.9,
    },
    images: ['washer_1', 'washer_2', 'washer_3'],
    createdAt: 'منذ ٣ ساعات',
    createdAtEn: '3 hours ago',
    viewsCount: 142,
    isFeatured: true,
  },
  {
    id: 'item-2',
    title: 'طقم سفرة مودرن خشب زان طبيعي ٦ كراسي بالنيش',
    titleEn: 'Modern Natural Beech Dining Set (6 Chairs + Buffet)',
    category: 'furniture',
    priceEgp: 9200,
    originalPriceEgp: 15000,
    condition: 'good',
    conditionLabelAr: 'حالة ممتازة',
    conditionLabelEn: 'Excellent Condition',
    governorate: 'القاهرة',
    location: 'التجمع الخامس • غرب الجولف',
    locationEn: '5th Settlement, New Cairo',
    description: 'طقم سفرة مستورد خشب زان أحمر أصلي، طاولة ١٨٠×٩٠ سم زجاج سيكوريت مع ٦ كراسي قماش ووتربروف معالج ضد الاتساخ، وبوفيه دريسوار مودرن. المعاينة بالتجمع الخامس بعد التنسيق.',
    descriptionEn: 'Red beech modern dining table (180x90cm) with tempered glass, 6 waterproof upholstered chairs, and sleek buffet sideboard. Inspection in New Cairo.',
    seller: {
      name: 'م/ حازم الشريف',
      nameEn: 'Hazem El-Sherif',
      joinedDate: 'عضو منذ ٢٠٢٥',
      joinedDateEn: 'Member since 2025',
      phoneObfuscated: '012 **** 9011',
      rating: 4.8,
    },
    images: ['dining_1', 'dining_2'],
    createdAt: 'منذ ٥ ساعات',
    createdAtEn: '5 hours ago',
    viewsCount: 289,
    isFeatured: true,
  },
  {
    id: 'item-3',
    title: 'شاشة إل جي ٥٥ بوصة 4K Smart OLED بالكرتونة والضمان',
    titleEn: 'LG 55" 4K Smart OLED TV with Box & Active Warranty',
    category: 'electronics',
    priceEgp: 13500,
    originalPriceEgp: 21000,
    condition: 'like_new',
    conditionLabelAr: 'كالجديدة تماماً',
    conditionLabelEn: 'Pristine / Boxed',
    governorate: 'الجيزة',
    location: 'الشيخ زايد • الحي الثامن',
    locationEn: 'Sheikh Zayed, Giza',
    description: 'تلفزيون ذكي LG OLED قياس ٥٥ بوصة، ألوان مبهرة وأسود حقيقي، معالج Alpha 9، ريموت ماجيك ذكي، صوت محيطي Dolby Atmos. باقية ٦ شهور في الضمان الرسمي للموزع المعتمد.',
    descriptionEn: 'LG 55-inch OLED 4K Smart TV with Alpha 9 processor, Magic Remote, Dolby Atmos sound. 6 months remaining on official authorized warranty.',
    seller: {
      name: 'أ/ كريم رمزي',
      nameEn: 'Karim Ramzy',
      joinedDate: 'عضو منذ ٢٠٢٣',
      joinedDateEn: 'Member since 2023',
      phoneObfuscated: '011 **** 3320',
      rating: 5.0,
    },
    images: ['tv_1', 'tv_2'],
    createdAt: 'اليوم',
    createdAtEn: 'Today',
    viewsCount: 310,
    isFeatured: false,
  },
  {
    id: 'item-4',
    title: 'طقم عدد وأدوات احترافي بوش ألماني دريل وشنيور بطاريتين',
    titleEn: 'Bosch Professional Cordless Drill & Impact Tool Set (2 Batteries)',
    category: 'tools',
    priceEgp: 3200,
    originalPriceEgp: 5400,
    condition: 'good',
    conditionLabelAr: 'استعمال خفيف - مهندس',
    conditionLabelEn: 'Good - Light DIY Use',
    governorate: 'القاهرة',
    location: 'مدينة نصر • مكرم عبيد',
    locationEn: 'Nasr City, Cairo',
    description: 'طقم احترافي بوش أزرق ١٨ فولت مع بطاريتين ليثيوم وشاحن سريع في شنطة هارد شيل، مناسب لكافة أعمال الحفر والربط في الخرسانة والحديد والخشب.',
    descriptionEn: 'Bosch Professional Blue 18V cordless drill with 2 lithium batteries, fast charger in hard case. Ideal for masonry and wood fastening.',
    seller: {
      name: 'م/ هيثم نبيل',
      nameEn: 'Eng. Haitham Nabil',
      joinedDate: 'عضو منذ ٢٠٢٤',
      joinedDateEn: 'Member since 2024',
      phoneObfuscated: '015 **** 7762',
      rating: 4.85,
    },
    images: ['tool_1'],
    createdAt: 'أمس',
    createdAtEn: 'Yesterday',
    viewsCount: 94,
    isFeatured: false,
  },
  {
    id: 'item-5',
    title: 'ثلاجة توشيبا إنفرتر ١٦ قدم نوفروست سيلفر',
    titleEn: 'Toshiba 16 Cu Ft Inverter No-Frost Refrigerator - Silver',
    category: 'appliances',
    priceEgp: 11000,
    originalPriceEgp: 16800,
    condition: 'good',
    conditionLabelAr: 'حالة ممتازة جداً',
    conditionLabelEn: 'Very Good Condition',
    governorate: 'القاهرة',
    location: 'مصر الجديدة • ميدان الحجاز',
    locationEn: 'Heliopolis, Cairo',
    description: 'ثلاجة توشيبا نوفروست موفرة للطاقة مع فلتر تعقيم بلاتينيوم مانع للروائح، تبريد سريع جداً والأرفف زجاجية بالكامل سليمة بدون أي كسر.',
    descriptionEn: 'Toshiba No-Frost inverter fridge with deodorizer filter. Fast cooling, pristine glass shelves. Highly reliable.',
    seller: {
      name: 'مدام سامية',
      nameEn: 'Samia Mansour',
      joinedDate: 'عضو منذ ٢٠٢٥',
      joinedDateEn: 'Member since 2025',
      phoneObfuscated: '010 **** 8812',
      rating: 4.7,
    },
    images: ['fridge_1'],
    createdAt: 'منذ يومين',
    createdAtEn: '2 days ago',
    viewsCount: 215,
    isFeatured: false,
  },
  {
    id: 'item-6',
    title: 'صالون كلاسيك فاخر مذهب قماش جوبلان بلجيكي',
    titleEn: 'Luxury Gilded Classical Salon with Belgian Tapestry Fabric',
    category: 'furniture',
    priceEgp: 14000,
    originalPriceEgp: 26000,
    condition: 'like_new',
    conditionLabelAr: 'كالجديد لم يستعمل تقريباً',
    conditionLabelEn: 'Like New',
    governorate: 'الجيزة',
    location: 'المهندسين • شارع لبنان',
    locationEn: 'Mohandessin, Giza',
    description: 'كنبة ٣ مقاعد + ٤ فوتيه مذهب يدوي خشب زان أصلي مع ترابيزة رخام إسباني أخضر. في غرفة استقبال مغلقة لم تستعمل سوى نادراً.',
    descriptionEn: '3-seater sofa + 4 gilded armchairs with hand-carved beech wood and Spanish green marble table. Kept in pristine guest parlor.',
    seller: {
      name: 'د. فريد عزمي',
      nameEn: 'Dr. Farid Azmy',
      joinedDate: 'عضو منذ ٢٠٢٣',
      joinedDateEn: 'Member since 2023',
      phoneObfuscated: '012 **** 5543',
      rating: 4.95,
    },
    images: ['salon_1'],
    createdAt: 'منذ ٣ أيام',
    createdAtEn: '3 days ago',
    viewsCount: 180,
    isFeatured: false,
  },
];

// --- Local Storage Demo Persistence Utilities ---

const FAVORITES_KEY = 'qareeb_favorites';
const REQUESTS_KEY = 'qareeb_user_requests';
const LISTINGS_KEY = 'qareeb_user_listings';

export function getFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : ['item-1'];
  } catch (e) {
    return ['item-1'];
  }
}

export function toggleFavorite(itemId) {
  const current = getFavorites();
  let updated;
  if (current.includes(itemId)) {
    updated = current.filter((id) => id !== itemId);
  } else {
    updated = [...current, itemId];
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  return updated;
}

export function getUserRequests() {
  try {
    const raw = localStorage.getItem(REQUESTS_KEY);
    const stored = raw ? JSON.parse(raw) : [];
    return [...stored, ...MOCK_SERVICE_REQUESTS];
  } catch (e) {
    return MOCK_SERVICE_REQUESTS;
  }
}

export function saveUserRequest(requestData) {
  try {
    const raw = localStorage.getItem(REQUESTS_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    const newReq = {
      ...requestData,
      id: `req-${Date.now().toString().slice(-4)}`,
      createdAt: 'الآن',
      createdAtEn: 'Just now',
      status: 'open',
      offersCount: 0,
    };
    const updated = [newReq, ...existing];
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(updated));
    return newReq;
  } catch (e) {
    return requestData;
  }
}

export function getUserListings() {
  try {
    const raw = localStorage.getItem(LISTINGS_KEY);
    const stored = raw ? JSON.parse(raw) : [];
    return [...stored, ...MOCK_LISTINGS];
  } catch (e) {
    return MOCK_LISTINGS;
  }
}

export function saveUserListing(listingData) {
  try {
    const raw = localStorage.getItem(LISTINGS_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    const newListing = {
      ...listingData,
      id: `item-${Date.now().toString().slice(-4)}`,
      createdAt: 'الآن',
      createdAtEn: 'Just now',
      viewsCount: 1,
    };
    const updated = [newListing, ...existing];
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(updated));
    return newListing;
  } catch (e) {
    return listingData;
  }
}
