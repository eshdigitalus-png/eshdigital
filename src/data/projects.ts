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
  isVerified: boolean;
  builtBy: "founder";
  en: ProjectLocaleContent;
  ar: ProjectLocaleContent;
}

/**
 * Founder prior work — presented with complete honesty.
 * Projects with `isVerified: false` stay cleanly excluded from the live DOM/links
 * until their live URL is confirmed online.
 */
export const projects: ProjectRecord[] = [
  {
    id: "gobah-tech",
    index: "01",
    slug: "gobah-tech",
    url: "https://gobah-tech.ru/ar",
    isVerified: true,
    builtBy: "founder",
    en: {
      title: "Gobah Tech",
      subtitle: "Personal Software & Network Engineering Platform",
      tag: "Engineering Portfolio · Founder Work",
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
      tag: "منصة تقنية · عمل المؤسس",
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
  {
    id: "yemeni-community-moscow",
    index: "02",
    slug: "yemeni-community-moscow",
    url: "https://yemenrussia.com/ar",
    isVerified: true,
    builtBy: "founder",
    en: {
      title: "Yemeni Community in Moscow",
      subtitle: "Official Bilingual Digital Community Platform",
      tag: "Community Portal · Founder Work",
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
      tag: "بوابة مجتمعية · عمل المؤسس",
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
    index: "03",
    slug: "yemen-gulf-car-rental",
    url: "https://ygcarss.com",
    isVerified: false, // Excluded from live DOM/links until live URL is verified
    builtBy: "founder",
    en: {
      title: "Yemen & Gulf Car Rental",
      subtitle: "Vehicle Showcase & Rental Inquiry Platform",
      tag: "Pending URL Verification",
      nature: "Digital fleet showcase and direct booking inquiry experience.",
      problem: "Manual booking coordination via scattered messages.",
      solution: "Structured vehicle browsing and inquiry capture.",
      features: ["Vehicle catalog", "Inquiry flow"],
      experience: "Mobile-first browsing experience.",
      visitLabel: "Pending Verification",
    },
    ar: {
      title: "Yemen & Gulf Car Rental",
      subtitle: "منصة عرض السيارات وطلبات التأجير",
      tag: "بانتظار التحقق من الرابط",
      nature: "عرض منظم لأسطول السيارات ومسار استفسار وحجز مباشر.",
      problem: "تنسيق الحجوزات يدوياً عبر رسائل متفرقة.",
      solution: "تصفح منظم للسيارات ونموذج طلب واضح.",
      features: ["كتالوج سيارات", "مسار حجز"],
      experience: "تجربة تصفح مريحة على الجوال.",
      visitLabel: "بانتظار التحقق",
    },
  },
];

export function getVerifiedProjects(): ProjectRecord[] {
  return projects.filter((project) => project.isVerified);
}
