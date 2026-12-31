export interface ProjectLocaleContent {
  title: string;
  subtitle: string;
  tag: string;
  nature: string;
  problem: string;
  solution: string;
  features: string[];
  experience: string;
  visitLabel: string;
}

export interface ProjectRecord {
  id: string;
  index: string;
  slug: string;
  url: string;
  screenshot?: string;
  isVerified: boolean;
  builtBy: "founder";
  en: ProjectLocaleContent;
  ar: ProjectLocaleContent;
}

/**
 * Verified live founder builds — presented with complete honesty and real screenshots.
 */
export const projects: ProjectRecord[] = [
  {
    id: "yemeni-community-moscow",
    index: "01",
    slug: "yemeni-community-moscow",
    url: "https://yemenrussia.com/ar",
    screenshot: "/work/yemenrussia.webp",
    isVerified: true,
    builtBy: "founder",
    en: {
      title: "Yemeni Community in Moscow",
      subtitle: "Official Bilingual Digital Community Platform",
      tag: "Community Portal",
      nature:
        "An official bilingual (Arabic / Russian) digital hub connecting community members with verified news, events, educational courses, exhibitions, communication channels, and support services.",
      problem:
        "Important announcements, events, educational programs, and support resources were hard to find when spread across informal chat groups and social posts.",
      solution:
        "A centralized bilingual portal bringing structured news, event coverage, training opportunities, exhibitions, and direct community support into one accessible home.",
      features: [
        "Full Arabic / Russian bilingual content structure",
        "Organized news, announcements, and event listings",
        "Dedicated sections for educational courses and exhibitions",
        "Streamlined community communication and support access",
      ],
      experience:
        "Respectful, practical navigation designed so members of all ages can quickly locate announcements, register for opportunities, or reach support on mobile devices.",
      visitLabel: "Visit Live Platform",
    },
    ar: {
      title: "الجالية اليمنية في موسكو",
      subtitle: "المنصة الرقمية الرسمية ثنائية اللغة للجالية",
      tag: "بوابة مجتمعية",
      nature:
        "منصة رقمية رسمية ثنائية اللغة (العربية / الروسية) تجمع أخبار الجالية، الفعاليات، الدورات التعليمية، المعارض، قنوات التواصل، وخدمات الدعم في مركز موثوق واحد.",
      problem:
        "كانت الإعلانات المهمة والفعاليات والفرص التعليمية وخدمات الدعم تضيع بين مجموعات الدردشة ومنشورات التواصل الاجتماعي المتفرقة.",
      solution:
        "بوابة مركزية منظمة ثنائية اللغة توحّد الأخبار، الفعاليات، البرامج التدريبية، المعارض، وطرق التواصل المباشر مع إدارة الجالية.",
      features: [
        "بنية محتوى كاملة ثنائية اللغة (عربي / روسي)",
        "تنظيم واضح للأخبار والإعلانات والفعاليات",
        "أقسام مخصصة للدورات التعليمية والمعارض",
        "وصول مبسّط للتواصل وخدمات دعم الأعضاء",
      ],
      experience:
        "تجربة عملية ومحترمة تناسب مختلف الأعمار للوصول السريع إلى الأخبار والفرص وخدمات الدعم من الهاتف أو الكمبيوتر.",
      visitLabel: "زيارة المنصة المباشرة",
    },
  },
  {
    id: "yemen-gulf-car-rental",
    index: "02",
    slug: "yemen-gulf-car-rental",
    url: "https://ygcarss.com/",
    screenshot: "/work/ygcarss.webp",
    isVerified: true,
    builtBy: "founder",
    en: {
      title: "Yemen & Gulf Car Rental",
      subtitle: "Luxury Car Rental & Airport Chauffeur Platform",
      tag: "Car Rental & Booking",
      nature:
        "A dedicated luxury car rental and supply platform in Egypt (Cairo, Sphinx Airport & Hadayek October) featuring fleet browsing, 24/7 airport chauffeur reception, and direct WhatsApp booking.",
      problem:
        "Coordinating car availability, airport pickups, and rental terms solely through scattered calls and messages created friction for travelers and returning clients.",
      solution:
        "A sharp, high-trust digital showcase organizing the fleet by category, explaining the 3-step booking flow clearly, offering airport meet-and-greet scheduling, and including a dedicated staff admin portal.",
      features: [
        "Categorized fleet showcase (VIP Sedan, SUV, Ready Now)",
        "24/7 Cairo & Sphinx Airport chauffeur reception flow",
        "Clear 3-step booking journey linked directly to WhatsApp",
        "Dedicated staff administration portal (/admin)",
      ],
      experience:
        "Confident, executive dark-editorial presentation that lets incoming travelers inspect terms and start a reservation within seconds from their phone.",
      visitLabel: "Visit Live Platform",
    },
    ar: {
      title: "شركة اليمن والخليج لتأجير السيارات",
      subtitle: "منصة تأجير السيارات الفاخرة واستقبال المطار",
      tag: "تأجير سيارات وحجز",
      nature:
        "منصة متخصصة لتأجير وتوريد السيارات في مصر (مطار القاهرة، مطار سفنكس، وحدائق أكتوبر) تعرض الأسطول وخدمة الاستقبال بالسائق على مدار الساعة ومسار حجز مباشر عبر واتساب.",
      problem:
        "تنسيق توفر السيارات واستقبالات المطار وشروط التأجير عبر الاتصالات والرسائل المتفرقة كان يصعّب التجربة على المسافرين والعملاء.",
      solution:
        "واجهة رقمية راقية وموثوقة ترتب الأسطول حسب الفئات وتوضح خطوات الحجز الثلاث وخدمة المطار بوضوح مع لوحة إدارة خاصة بالموظفين.",
      features: [
        "تصنيف واضح للأسطول (سيدان VIP، دفع رباعي، متاحة فوراً)",
        "قسم مخصص لاستقبال مطار القاهرة وسفنكس 24/7",
        "مسار حجز من 3 خطوات مرتبط مباشرةً بواتساب",
        "بوابة إدارة خاصة للموظفين (/admin)",
      ],
      experience:
        "حضور بصري فخم وسريع يجعل المسافر يفهم الخدمة ويبدأ حجزه خلال ثوانٍ من الهاتف.",
      visitLabel: "زيارة الموقع المباشر",
    },
  },
  {
    id: "al-yasser-farms",
    index: "03",
    slug: "al-yasser-farms",
    url: "https://alyasserfarms.com/",
    screenshot: "/work/alyasserfarms.webp",
    isVerified: true,
    builtBy: "founder",
    en: {
      title: "Al Yasser Farms",
      subtitle: "Integrated Farm Market & Wholesale E-Commerce Store",
      tag: "E-Commerce & B2B",
      nature:
        "A complete retail and wholesale digital farm storefront featuring fresh agricultural produce, livestock & dairy sections, seasonal Eid/Adha offerings, and bulk ordering for restaurants and events.",
      problem:
        "Customers and wholesale buyers needed one clear digital place to browse diverse farm categories, search products quickly, and submit bulk restaurant/event orders.",
      solution:
        "A warm, approachable e-commerce experience combining a searchable retail catalog and shopping cart with seasonal tabs, custom wholesale package builder, and a staff admin portal.",
      features: [
        "Integrated market covering produce, meats, dairy & dates",
        "Product search, category tabs & live cart workflow",
        "Dedicated wholesale & restaurant/event package builder",
        "Dedicated staff administration portal (/admin)",
      ],
      experience:
        "Clean, earthy, high-trust visual identity that feels authentic to the farm while making both family shopping and B2B bulk inquiries effortless.",
      visitLabel: "Visit Live Store",
    },
    ar: {
      title: "مزارع آل ياسر",
      subtitle: "متجر إلكتروني متكامل لمنتجات المزرعة والجملة",
      tag: "متجر إلكتروني وجملة",
      nature:
        "متجر رقمي متكامل للبيع المباشر والجملة يعرض المنتجات الزراعية الطازجة واللحوم والألبان وتشكيلة العيد والأضحية، مع قسم خاص لباقات المطاعم والمناسبات.",
      problem:
        "احتاج العملاء وتجار الجملة إلى منصة واحدة واضحة لتصفح المنتجات المتنوعة والبحث السريع وإرسال طلبات الكميات والمناسبات بدون تعقيد.",
      solution:
        "تجربة متجر دافئة وعملية تجمع كتالوج التجزئة القابل للبحث وسلة التسوق مع قسم موسمي للأضاحي ومنشئ طلبات جملة وبوابة إدارة للموظفين.",
      features: [
        "سوق متكامل يشمل الزراعي واللحوم والألبان والتمور",
        "بحث فوري عن المنتجات وتصنيفات واضحة وسلة تسوق",
        "قسم مخصص لطلبات الجملة والمطاعم والمناسبات",
        "بوابة إدارة خاصة للموظفين (/admin)",
      ],
      experience:
        "هوية بصرية دافئة ومريحة تعكس أصالة المزرعة وتسهّل التسوق اليومي وطلبات الجملة من الجوال.",
      visitLabel: "زيارة المتجر المباشر",
    },
  },
  {
    id: "gobah-tech",
    index: "04",
    slug: "gobah-tech",
    url: "https://gobah-tech.ru/ar",
    isVerified: true,
    builtBy: "founder",
    en: {
      title: "Gobah Tech",
      subtitle: "Personal Software & Network Engineering Platform",
      tag: "Engineering Portfolio",
      nature:
        "A bilingual-ready personal digital platform presenting the founder’s software development and network engineering background, services, career timeline, and prior work.",
      problem:
        "Technical specialists often rely on scattered profiles or PDFs that fail to organize services, engineering capabilities, and past builds into one clear, credible destination.",
      solution:
        "A structured, high-clarity portfolio architecture organizing skills, offered services, technical background, and project showcases into intuitive pathways for prospective partners and clients.",
      features: [
        "Dedicated services overview aligned to real client needs",
        "Structured career and engineering credentials presentation",
        "Curated portfolio showcase with direct project navigation",
        "Clean responsive reading rhythm across desktop and mobile",
      ],
      experience:
        "Calm, scannable engineering presentation that lets visitors evaluate capabilities immediately without distracting clutter or bloated animations.",
      visitLabel: "Visit Live Platform",
    },
    ar: {
      title: "Gobah Tech",
      subtitle: "منصة هندسة البرمجيات والشبكات الشخصية للمؤسس",
      tag: "منصة تقنية",
      nature:
        "منصة رقمية شخصية تعرض خلفية المؤسس في هندسة البرمجيات والشبكات، ومسيرته المهنية، والخدمات التقنية التي يقدمها، وأعماله السابقة في مكان واحد منظّم.",
      problem:
        "كثيراً ما يعتمد المتخصصون التقنيون على ملفات PDF متفرقة أو حسابات مبعثرة لا تجمع الخدمات والقدرات الهندسية والمشاريع السابقة في واجهة موثوقة وواضحة.",
      solution:
        "هيكلة رقمية واضحة ومنظمة ترتّب المهارات والخدمات والخلفية التقنية ونماذج الأعمال ضمن مسارات تصفح سهلة ومقنعة.",
      features: [
        "عرض مخصص وواضح للخدمات التقنية والهندسية",
        "تقديم مرتب للسيرة المهنية والخبرات العملية",
        "معرض أعمال منظم مع وصول مباشر للمشاريع",
        "تصفح متجاوب وسلس على الكمبيوتر والهاتف",
      ],
      experience:
        "تجربة هادئة وسريعة القراءة تمكّن الزائر من تقييم الخبرة التقنية مباشرةً دون تشتيت بصري أو تعقيد غير ضروري.",
      visitLabel: "زيارة المنصة المباشرة",
    },
  },
];

export function getVerifiedProjects(): ProjectRecord[] {
  return projects.filter((project) => project.isVerified);
}
