/**
 * QAREEB (قريب) — Comprehensive Mock Data & State Architecture (Phase 4.2)
 * All entries are strictly labeled as DEMO DATA for client demonstration.
 */

export const SERVICE_CATEGORIES = [
  {
    id: 'plumbing',
    nameAr: 'سباكة وكشف تسريبات',
    nameEn: 'Plumbing & Leak Detection',
    icon: 'Wrench',
    image: '/images/categories/plumbing.webp',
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
    image: '/images/categories/electrical.webp',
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
    image: '/images/categories/ac.webp',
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
    image: '/images/categories/carpentry.webp',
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
    image: '/images/categories/painting.webp',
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
    image: '/images/categories/cleaning.webp',
    descAr: 'تنظيف شقق بعد التشطيب، غسيل أنتريهات وسجاد بالبخار، وتعقيم.',
    descEn: 'Post-construction apartment cleanups, steam sofa/carpet sanitization.',
    priceFrom: 350,
    priceUnitAr: 'ج.م',
    priceUnitEn: 'EGP',
    popularServices: ['تنظيف شقق مفروشة', 'غسيل سجاد بالبخار', 'تنظيف كنب وأنتريهات', 'تنظيف وتعقيم مطابخ'],
    prosCount: 45,
  },
  {
    id: 'appliance_repair',
    nameAr: 'صيانة أجهزة منزلية',
    nameEn: 'Appliance Repair & Diagnostics',
    icon: 'Wrench',
    image: '/images/categories/appliance_repair.webp',
    descAr: 'صيانة غسالات، ثلاجات، بوتاجازات، وميكروويف بقطع غيار أصلية وضمان معتمد.',
    descEn: 'Washing machine, refrigerator, oven, and microwave repairs with authentic spare parts.',
    priceFrom: 180,
    priceUnitAr: 'ج.م',
    priceUnitEn: 'EGP',
    popularServices: ['صيانة غسالات أوتوماتيك', 'شحن وإصلاح ثلاجات', 'صيانة بوتاجاز وأفران', 'إصلاح ميكروويف وسخانات'],
    prosCount: 52,
  },
  {
    id: 'maintenance',
    nameAr: 'صيانة عامة وتركيبات',
    nameEn: 'General Handyman & Repairs',
    icon: 'Settings',
    image: '/images/categories/maintenance.webp',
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
        rating: 5,
        date: 'منذ ٣ أيام',
        comment: 'فني محترم جداً ودقيق في الموعد. قام بفحص التكييف بجهاز كشف التسريب وشحن الفريون والتكييف أصبح تبريده ممتاز.',
      },
      {
        id: 'rev-2',
        author: 'أ/ نرمين حسن',
        rating: 5,
        date: 'منذ أسبوع',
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
        rating: 5,
        date: 'منذ يومين',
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
        rating: 5,
        date: 'منذ ٤ أيام',
        comment: 'مهندس فاهم جداً وشغله نظيف ومنظم ومعه كافة معدات قياس الجهد والأمان.',
      },
    ],
  },
];

export const INITIAL_SERVICE_REQUESTS = [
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
    urgency: 'urgent',
    status: 'offers_received', // 'open' | 'offers_received' | 'provider_selected' | 'in_progress' | 'completed' | 'cancelled'
    createdAt: 'منذ ساعتين',
    createdAtEn: '2 hours ago',
    imagesCount: 2,
    offersCount: 3,
    budgetEgp: '300 - 450',
  },
  {
    id: 'req-102',
    category: 'plumbing',
    title: 'تسريب مياه أسفل حوض المطبخ وتغيير خلاط ألماني',
    titleEn: 'Kitchen sink leak and mixer faucet replacement',
    description: 'يوجد تنقيط مستمر أسفل حلة الحوض في المطبخ يحتاج لشد الوصلات وتغيير المحبس، مع تركيب خلاط جديد متوفر لدينا.',
    descriptionEn: 'Continuous drip under kitchen sink needs sealing and new mixer installation.',
    governorate: 'القاهرة',
    city: 'المعادي • دجلة',
    locationDetails: 'شارع ٢١٦',
    urgency: 'normal',
    status: 'open',
    createdAt: 'أمس',
    createdAtEn: 'Yesterday',
    imagesCount: 1,
    offersCount: 1,
    budgetEgp: '200 - 300',
  },
];

export const INITIAL_OFFERS = [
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
    descriptionEn: 'Includes clearing the drain tray, correcting pitch, pressure test, and 30-day warranty.',
    avatarInitial: 'أ',
    status: 'pending', // 'pending' | 'accepted' | 'rejected' | 'withdrawn'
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
    descriptionEn: 'Full inspection of drain tray and blower coil check.',
    avatarInitial: 'ط',
    status: 'pending',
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
    descriptionEn: 'Comprehensive dual unit service and chemical flush.',
    avatarInitial: 'م',
    status: 'pending',
  },
];

export const INITIAL_BOOKINGS = [
  {
    id: 'book-501',
    requestId: 'req-099',
    category: 'plumbing',
    title: 'تأسيس وصلات غسالة أوتوماتيك وسخان حمام',
    proName: 'ك/ محمود عبد الفتاح',
    proPhone: '010 **** 4892',
    scheduledDateAr: 'الخميس القادم • الساعة ٤ عصراً',
    scheduledDateEn: 'Next Thursday • 4:00 PM',
    priceEgp: 250,
    status: 'scheduled', // 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
    location: 'المعادي • شارع النصر',
    warrantyAr: 'ضمان ٣٠ يوماً على التأسيس',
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

export const INITIAL_LISTINGS = [
  {
    id: 'item-1',
    title: 'غسالة سامسونج إيكوبابل ٨ كجم بحالة ممتازة',
    titleEn: 'Samsung EcoBubble 8kg Washing Machine - Like New',
    category: 'appliances',
    priceEgp: 7400,
    originalPriceEgp: 11500,
    condition: 'like_new',
    conditionLabelAr: 'استعمال خفيف جداً',
    conditionLabelEn: 'Like New',
    governorate: 'القاهرة',
    location: 'المعادي • دجلة',
    description: 'غسالة ملابس سامسونج ٨ كيلو تكنولوجيا إيكوبابل موفرة للكهرباء والمياه. موتور إنفرتر هادئ جداً. استعمال طبيبة بمفردها لمدة سنة واحدة، معها الكتالوجات وخرطوم المياه الأصلي، والبيع لدواعي السفر.',
    seller: {
      name: 'أحمد محمود (أنت)',
      joinedDate: 'عضو منذ ٢٠٢٤',
      phoneObfuscated: '010 **** 4892',
      rating: 4.9,
    },
    image: '/images/products/washer_1.webp',
    images: ['/images/products/washer_1.webp', '/images/products/washer_2.webp'],
    thumbnail: '/images/products/washer_1.webp',
    createdAt: 'منذ ٣ ساعات',
    viewsCount: 142,
    status: 'active', // 'active' | 'sold' | 'removed'
    isOwner: true,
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
    description: 'طقم سفرة مستورد خشب زان أحمر أصلي، طاولة ١٨٠×٩٠ سم زجاج سيكوريت مع ٦ كراسي قماش ووتربروف معالج ضد الاتساخ، وبوفيه دريسوار مودرن.',
    seller: {
      name: 'م/ حازم الشريف',
      joinedDate: 'عضو منذ ٢٠٢٥',
      phoneObfuscated: '012 **** 9011',
      rating: 4.8,
    },
    image: '/images/products/dining_1.webp',
    images: ['/images/products/dining_1.webp'],
    thumbnail: '/images/products/dining_1.webp',
    createdAt: 'منذ ٥ ساعات',
    viewsCount: 289,
    status: 'active',
    isOwner: false,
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
    description: 'تلفزيون ذكي LG OLED قياس ٥٥ بوصة، ألوان مبهرة وأسود حقيقي، معالج Alpha 9، ريموت ماجيك ذكي، صوت محيطي Dolby Atmos.',
    seller: {
      name: 'أ/ كريم رمزي',
      joinedDate: 'عضو منذ ٢٠٢٣',
      phoneObfuscated: '011 **** 3320',
      rating: 5.0,
    },
    image: '/images/products/tv_1.webp',
    images: ['/images/products/tv_1.webp'],
    thumbnail: '/images/products/tv_1.webp',
    createdAt: 'اليوم',
    viewsCount: 310,
    status: 'active',
    isOwner: false,
  },
  {
    id: 'item-4',
    title: 'طقم عدد وأدوات احترافي بوش ألماني دريل وشنيور بطاريتين',
    titleEn: 'Bosch Professional Cordless Drill Set (2 Batteries)',
    category: 'tools',
    priceEgp: 3200,
    originalPriceEgp: 5400,
    condition: 'good',
    conditionLabelAr: 'استعمال خفيف - مهندس',
    conditionLabelEn: 'Good DIY Use',
    governorate: 'القاهرة',
    location: 'مدينة نصر • مكرم عبيد',
    description: 'طقم احترافي بوش أزرق ١٨ فولت مع بطاريتين ليثيوم وشاحن سريع في شنطة هارد شيل.',
    seller: {
      name: 'م/ هيثم نبيل',
      joinedDate: 'عضو منذ ٢٠٢٤',
      phoneObfuscated: '015 **** 7762',
      rating: 4.85,
    },
    image: '/images/products/tool_1.webp',
    images: ['/images/products/tool_1.webp'],
    thumbnail: '/images/products/tool_1.webp',
    createdAt: 'أمس',
    viewsCount: 94,
    status: 'active',
    isOwner: false,
  },
  {
    id: 'item-5',
    title: 'ثلاجة شارب نوفروست سيلفر ٤٥٠ لتر بحالة ممتازة',
    titleEn: 'Sharp No-Frost Silver Refrigerator 450L - Excellent',
    category: 'appliances',
    priceEgp: 14800,
    originalPriceEgp: 22000,
    condition: 'like_new',
    conditionLabelAr: 'استعمال نظيف جداً',
    conditionLabelEn: 'Like New',
    governorate: 'الجيزة',
    location: 'الدقي • شارع مصدق',
    description: 'ثلاجة شارب سيلفر ديجيتال بلازما كلاستر مانعة للروائح، تبريد سريع موفرة للطاقة، خالية من أي خدوش ومعها الضمان ساري.',
    seller: {
      name: 'د/ سارة فهمي',
      joinedDate: 'عضو منذ ٢٠٢٤',
      phoneObfuscated: '010 **** 9912',
      rating: 4.95,
    },
    image: '/images/products/fridge_1.webp',
    images: ['/images/products/fridge_1.webp'],
    thumbnail: '/images/products/fridge_1.webp',
    createdAt: 'منذ ساعتين',
    viewsCount: 185,
    status: 'active',
    isOwner: false,
  },
  {
    id: 'item-6',
    title: 'تكييف كاريير أوبتيماكس ٢.٢٥ حصان بارد ساخن ديجيتال',
    titleEn: 'Carrier Optimax 2.25 HP Split AC Unit - Cold/Hot',
    category: 'appliances',
    priceEgp: 12500,
    originalPriceEgp: 19500,
    condition: 'good',
    conditionLabelAr: 'بحالة جيدة جداً',
    conditionLabelEn: 'Very Good',
    governorate: 'القاهرة',
    location: 'مصر الجديدة • روكسي',
    description: 'تكييف كاريير ٢.٢٥ حصان تم عمل صيانة دورية وتنظيف كامل وشحن فريون، يعمل بكفاءة تبريد عالية ومعاه الريموت والوصلات النحاسية الأصلية.',
    seller: {
      name: 'أ/ ياسين مراد',
      joinedDate: 'عضو منذ ٢٠٢٣',
      phoneObfuscated: '012 **** 3450',
      rating: 4.8,
    },
    image: '/images/products/ac_unit_1.webp',
    images: ['/images/products/ac_unit_1.webp'],
    thumbnail: '/images/products/ac_unit_1.webp',
    createdAt: 'اليوم',
    viewsCount: 220,
    status: 'active',
    isOwner: false,
  },
];

export const INITIAL_CONVERSATIONS = [
  {
    id: 'conv-1',
    withUser: 'م/ أحمد الصاوي (فني تكييف)',
    role: 'professional',
    lastMessageAr: 'تمام يا فندم، هكون عند حضرتك الساعة ٥ إن شاء الله.',
    lastMessageEn: 'Noted, I will be at your location at 5 PM.',
    time: 'منذ ١٠ دقائق',
    unread: true,
    messages: [
      { id: 'm1', sender: 'pro', text: 'السلام عليكم يا فندم، بخصوص طلب صيانة تكييف كاريير في النرجس.', time: '12:30 م' },
      { id: 'm2', sender: 'me', text: 'وعليكم السلام، هل تقدر تشرفنا اليوم لمعاينة التسريب؟', time: '12:35 م' },
      { id: 'm3', sender: 'pro', text: 'تمام يا فندم، هكون عند حضرتك الساعة ٥ إن شاء الله ومعايا أجهزة الفحص.', time: '12:40 م' },
    ],
  },
  {
    id: 'conv-2',
    withUser: 'أ/ نرمين حسن (مشترية)',
    role: 'customer',
    lastMessageAr: 'هل الغسالة لسه متاحة للمعاينة في المعادي؟',
    lastMessageEn: 'Is the washing machine still available for inspection in Maadi?',
    time: 'منذ ساعة',
    unread: false,
    messages: [
      { id: 'm4', sender: 'user', text: 'مساء الخير، بخصوص إعلان غسالة سامسونج ٨ كجم.', time: '02:00 م' },
      { id: 'm5', sender: 'user', text: 'هل الغسالة لسه متاحة للمعاينة في المعادي؟', time: '02:01 م' },
    ],
  },
];

// Backward Compatibility Exports for Phase 3
export const MOCK_SERVICE_REQUESTS = INITIAL_SERVICE_REQUESTS;
export const MOCK_OFFERS = INITIAL_OFFERS;
export const MOCK_LISTINGS = INITIAL_LISTINGS;
export const MOCK_MARKETPLACE_LISTINGS = INITIAL_LISTINGS;
export const MOCK_BOOKINGS = INITIAL_BOOKINGS;

// --- STORAGE KEYS ---
const REQUESTS_KEY = 'qareeb_requests_v2';
const OFFERS_KEY = 'qareeb_offers_v2';
const BOOKINGS_KEY = 'qareeb_bookings_v2';
const LISTINGS_KEY = 'qareeb_listings_v2';
const FAVORITES_KEY = 'qareeb_favorites_v2';
const PRO_PROFILE_KEY = 'qareeb_pro_profile_v2';
const CONVERSATIONS_KEY = 'qareeb_conversations_v2';

// Safe parse
function safeGet(key, defaultVal) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
  } catch (e) {
    return defaultVal;
  }
}

function safeSet(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}

// --- INITIALIZERS & GETTERS ---
export function getUserRequests() {
  return safeGet(REQUESTS_KEY, INITIAL_SERVICE_REQUESTS);
}

export function getUserOffers(requestId = null) {
  const all = safeGet(OFFERS_KEY, INITIAL_OFFERS);
  if (requestId) {
    return all.filter((o) => o.requestId === requestId);
  }
  return all;
}

export function getUserBookings() {
  return safeGet(BOOKINGS_KEY, INITIAL_BOOKINGS);
}

export function getUserListings() {
  return safeGet(LISTINGS_KEY, INITIAL_LISTINGS);
}

export function getFavorites() {
  return safeGet(FAVORITES_KEY, ['item-1', 'item-3']);
}

export function getProProfile() {
  return safeGet(PRO_PROFILE_KEY, MOCK_PROFESSIONALS[0]);
}

export function getConversations() {
  return safeGet(CONVERSATIONS_KEY, INITIAL_CONVERSATIONS);
}

// --- MUTATORS & WORKFLOW ACTIONS ---

export function toggleFavorite(itemId) {
  const current = getFavorites();
  const updated = current.includes(itemId)
    ? current.filter((id) => id !== itemId)
    : [...current, itemId];
  safeSet(FAVORITES_KEY, updated);
  return updated;
}

export function saveUserRequest(requestData) {
  const current = getUserRequests();
  const newReq = {
    ...requestData,
    id: `req-${Date.now().toString().slice(-4)}`,
    status: 'open',
    offersCount: 0,
    createdAt: 'الآن',
    createdAtEn: 'Just now',
  };
  const updated = [newReq, ...current];
  safeSet(REQUESTS_KEY, updated);
  return newReq;
}

export function cancelRequest(requestId) {
  const current = getUserRequests();
  const updated = current.map((r) =>
    r.id === requestId ? { ...r, status: 'cancelled' } : r
  );
  safeSet(REQUESTS_KEY, updated);
  return updated;
}

export function acceptOffer(requestId, offerId) {
  // 1. Update offers: mark chosen offer accepted, others rejected
  const currentOffers = getUserOffers();
  const chosenOffer = currentOffers.find((o) => o.id === offerId);
  const updatedOffers = currentOffers.map((o) => {
    if (o.requestId === requestId) {
      return o.id === offerId ? { ...o, status: 'accepted' } : { ...o, status: 'rejected' };
    }
    return o;
  });
  safeSet(OFFERS_KEY, updatedOffers);

  // 2. Update request status to 'provider_selected'
  const currentRequests = getUserRequests();
  const targetReq = currentRequests.find((r) => r.id === requestId);
  const updatedRequests = currentRequests.map((r) =>
    r.id === requestId ? { ...r, status: 'provider_selected' } : r
  );
  safeSet(REQUESTS_KEY, updatedRequests);

  // 3. Create active booking
  if (chosenOffer && targetReq) {
    const currentBookings = getUserBookings();
    const newBooking = {
      id: `book-${Date.now().toString().slice(-4)}`,
      requestId,
      category: targetReq.category,
      title: targetReq.title,
      proName: chosenOffer.proName,
      proPhone: '010 **** 5591',
      scheduledDateAr: chosenOffer.arrivalTimeAr,
      scheduledDateEn: chosenOffer.arrivalTimeEn,
      priceEgp: chosenOffer.proposedPriceEgp,
      status: 'scheduled',
      location: targetReq.city || 'التجمع الخامس',
      warrantyAr: 'ضمان ٣٠ يوماً على الصيانة',
    };
    safeSet(BOOKINGS_KEY, [newBooking, ...currentBookings]);
  }

  return { offers: updatedOffers, requests: updatedRequests };
}

export function cancelBooking(bookingId) {
  const current = getUserBookings();
  const updated = current.map((b) =>
    b.id === bookingId ? { ...b, status: 'cancelled' } : b
  );
  safeSet(BOOKINGS_KEY, updated);
  return updated;
}

export function completeBooking(bookingId) {
  const current = getUserBookings();
  const updated = current.map((b) =>
    b.id === bookingId ? { ...b, status: 'completed' } : b
  );
  safeSet(BOOKINGS_KEY, updated);
  return updated;
}

export function submitProOffer({ requestId, proposedPriceEgp, estimatedDurationAr, arrivalTimeAr, description }) {
  const currentOffers = getUserOffers();
  const pro = getProProfile();
  const newOffer = {
    id: `offer-${Date.now().toString().slice(-4)}`,
    requestId,
    proId: pro.id,
    proName: pro.name,
    proNameEn: pro.nameEn,
    proSpecialty: pro.titleAr,
    rating: pro.rating,
    reviewsCount: pro.reviewsCount,
    proposedPriceEgp: Number(proposedPriceEgp),
    estimatedDurationAr: estimatedDurationAr || 'ساعة واحدة',
    estimatedDurationEn: '1 hour',
    arrivalTimeAr: arrivalTimeAr || 'خلال ساعتين',
    arrivalTimeEn: 'Within 2 hours',
    description,
    descriptionEn: description,
    avatarInitial: pro.avatarInitial || 'أ',
    status: 'pending',
  };

  const updatedOffers = [newOffer, ...currentOffers];
  safeSet(OFFERS_KEY, updatedOffers);

  // Update request offers count and status
  const currentRequests = getUserRequests();
  const updatedRequests = currentRequests.map((r) =>
    r.id === requestId
      ? { ...r, offersCount: (r.offersCount || 0) + 1, status: 'offers_received' }
      : r
  );
  safeSet(REQUESTS_KEY, updatedRequests);

  return newOffer;
}

export function withdrawProOffer(offerId) {
  const current = getUserOffers();
  const updated = current.map((o) =>
    o.id === offerId ? { ...o, status: 'withdrawn' } : o
  );
  safeSet(OFFERS_KEY, updated);
  return updated;
}

export function saveUserListing(listingData) {
  const current = getUserListings();
  const defaultImg = '/images/products/appliance_1.webp';
  const primaryImg = listingData.image || (listingData.images && listingData.images[0]) || defaultImg;
  const newListing = {
    ...listingData,
    id: `item-${Date.now().toString().slice(-4)}`,
    image: primaryImg,
    images: listingData.images && listingData.images.length > 0 ? listingData.images : [primaryImg],
    thumbnail: listingData.thumbnail || primaryImg,
    createdAt: 'الآن',
    createdAtEn: 'Just now',
    viewsCount: 1,
    status: 'active',
    isOwner: true,
  };
  const updated = [newListing, ...current];
  safeSet(LISTINGS_KEY, updated);
  return newListing;
}

export function updateListing(listingId, updates) {
  const current = getUserListings();
  const updated = current.map((item) =>
    item.id === listingId ? { ...item, ...updates } : item
  );
  safeSet(LISTINGS_KEY, updated);
  return updated;
}

export function deleteListing(listingId) {
  const current = getUserListings();
  const updated = current.filter((item) => item.id !== listingId);
  safeSet(LISTINGS_KEY, updated);
  return updated;
}

export function markListingSold(listingId) {
  const current = getUserListings();
  const updated = current.map((item) =>
    item.id === listingId ? { ...item, status: 'sold' } : item
  );
  safeSet(LISTINGS_KEY, updated);
  return updated;
}

export function updateProProfile(updates) {
  const current = getProProfile();
  const updated = { ...current, ...updates };
  safeSet(PRO_PROFILE_KEY, updated);
  return updated;
}

export function sendDemoMessage(convId, text) {
  const current = getConversations();
  const updated = current.map((c) => {
    if (c.id === convId) {
      return {
        ...c,
        lastMessageAr: text,
        time: 'الآن',
        messages: [...c.messages, { id: `m-${Date.now()}`, sender: 'me', text, time: 'الآن' }],
      };
    }
    return c;
  });
  safeSet(CONVERSATIONS_KEY, updated);
  return updated;
}

export function resetDemoData() {
  localStorage.removeItem(REQUESTS_KEY);
  localStorage.removeItem(OFFERS_KEY);
  localStorage.removeItem(BOOKINGS_KEY);
  localStorage.removeItem(LISTINGS_KEY);
  localStorage.removeItem(FAVORITES_KEY);
  localStorage.removeItem(PRO_PROFILE_KEY);
  localStorage.removeItem(CONVERSATIONS_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
}

// --- DEMO AUTHENTICATION & SESSION MANAGEMENT (Phase 5.1) ---
export const AUTH_USER_KEY = 'qareeb_auth_user';

export const DEMO_USERS = {
  customer: {
    id: 'demo-cust-1',
    name: 'أحمد محمود',
    email: 'customer@qareeb.demo',
    phone: '01012345678',
    role: 'customer',
    roleLabelAr: 'عميل تجريبي',
    roleLabelEn: 'Demo Customer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    isDemo: true,
  },
  professional: {
    id: 'demo-pro-1',
    name: 'م/ أحمد الصاوي',
    email: 'pro@qareeb.demo',
    phone: '01098765432',
    role: 'professional',
    roleLabelAr: 'فني محترف تجريبي',
    roleLabelEn: 'Demo Professional',
    specialtyAr: 'هندسة تكييف وتبريد',
    specialtyEn: 'HVAC Specialist',
    avatar: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=150&q=80',
    isDemo: true,
  },
  admin: {
    id: 'demo-admin-1',
    name: 'إدارة المنصة (تجريبي)',
    email: 'admin@qareeb.demo',
    phone: '01000000000',
    role: 'admin',
    roleLabelAr: 'مسؤول نظام تجريبي',
    roleLabelEn: 'Demo Platform Admin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    isDemo: true,
  },
};

export function getAuthUser() {
  const user = safeGet(AUTH_USER_KEY, null);
  if (!user || typeof user !== 'object' || !user.role) {
    return null;
  }
  return user;
}

export function setAuthUser(user) {
  safeSet(AUTH_USER_KEY, user);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('qareeb_auth_changed', { detail: user }));
  }
  return user;
}

export function clearAuthUser() {
  try {
    localStorage.removeItem(AUTH_USER_KEY);
  } catch (e) {}
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('qareeb_auth_changed', { detail: null }));
  }
}
