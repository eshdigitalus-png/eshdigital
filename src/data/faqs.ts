export type FaqCategoryId = "trust" | "pricing" | "process" | "ownership";

export interface FaqItem {
  id: string;
  question: { en: string; ar: string };
  answer: { en: string; ar: string };
}

export interface FaqCategory {
  id: FaqCategoryId;
  index: string;
  label: { en: string; ar: string };
  description: { en: string; ar: string };
  items: FaqItem[];
}

/**
 * Complete 33-question Transparent Advisor FAQ (Acts 06).
 * Policies match approved commercial rules strictly:
 * - Core package pricing NOT finalized yet (custom-scoped before work starts)
 * - Payment policy: 50% to start, 50% on final delivery
 * - Optional maintenance/support: ~$50–$150/month depending on scope
 * - Zero mandatory monthly subscription to keep using delivered website
 */
export const faqCategories: FaqCategory[] = [
  {
    id: "trust",
    index: "01",
    label: { en: "Trust & Identity", ar: "الثقة والتعريف" },
    description: {
      en: "Who we are, how we work, and what stands behind ESH DIGITAL.",
      ar: "من نحن، وكيف نعمل، وما الذي يقف خلف ESH DIGITAL.",
    },
    items: [
      {
        id: "trust-1",
        question: { en: "Who is behind ESH DIGITAL?", ar: "من يقف خلف ESH DIGITAL؟" },
        answer: {
          en: "ESH DIGITAL is co-founded by Essam, Saleh, and Hisham — three Arab partners combining software engineering, UI/UX design, digital marketing, and commercial strategy to build practical growth systems for business owners.",
          ar: "تأسست ESH DIGITAL على يد عصام وصالح وهشام — ثلاثة شركاء عرب يجمعون بين هندسة البرمجيات والتصميم والتسويق الرقمي والاستراتيجية التجارية لبناء أنظمة نمو عملية لأصحاب الأعمال.",
        },
      },
      {
        id: "trust-2",
        question: {
          en: "What kind of experience does the team bring?",
          ar: "ما نوع الخبرة التي يمتلكها الفريق؟",
        },
        answer: {
          en: "We bring hands-on experience building full websites, bilingual community portals, software & network systems, digital catalogs, and commercial brand direction — grounded in real-world execution rather than buzzwords.",
          ar: "نجمع خبرة عملية في بناء المواقع الكاملة، والمنصات المجتمعية ثنائية اللغة، وأنظمة البرمجيات والشبكات، والكتالوجات الرقمية، والتوجيه التسويقي والتجاري المبني على تنفيذ حقيقي.",
        },
      },
      {
        id: "trust-3",
        question: {
          en: "Why choose ESH DIGITAL over a freelance developer or massive agency?",
          ar: "لماذا أختار ESH DIGITAL بدلاً من مستقل أو وكالة ضخمة؟",
        },
        answer: {
          en: "Freelancers can disappear mid-project, and large agencies often charge bloated overhead for simple needs. With us, you work directly with the three founders — clear accountability, practical scope, and business-first engineering.",
          ar: "المستقل قد يختفي في منتصف المشروع، والوكالة الضخمة غالباً تفرض تكاليف مضاعفة على احتياجات بسيطة. معنا تتعامل مباشرة مع الشركاء المؤسسين بمسؤولية واضحة ونطاق عمل عملي.",
        },
      },
      {
        id: "trust-4",
        question: {
          en: "Do you have real live projects I can inspect right now?",
          ar: "هل لديكم مشاريع حقيقية منشورة يمكنني فحصها الآن؟",
        },
        answer: {
          en: "Yes. We honestly showcase verified prior work built by our founder — including Gobah Tech and the official bilingual Yemeni Community in Moscow portal — inside the Selected Work section above, with zero fabricated metrics or client counts.",
          ar: "نعم. نعرض بصدق تام مشاريع موثقة من تطوير المؤسس — مثل Gobah Tech والمنصة الرسمية ثنائية اللغة للجالية اليمنية في موسكو — داخل قسم الأعمال بالأعلى، دون أي أرقام أو تقييمات مختلقة.",
        },
      },
      {
        id: "trust-5",
        question: {
          en: "Do you actually understand my industry and day-to-day operations?",
          ar: "هل تفهمون فعلاً طبيعة نشاطي وتفاصيل العمل اليومية؟",
        },
        answer: {
          en: "Before writing a single line of code, we map how your customers discover you, ask questions, check products, and place orders — whether you run retail, wholesale, hospitality, or a service company.",
          ar: "قبل كتابة أي سطر برمجي، ندرس كيف يصلك العميل، وما الأسئلة التي يكررها، وكيف يبحث عن المنتجات ويطلبها — سواء كان نشاطك تجزئة أو جملة أو مطعماً أو شركة خدمات.",
        },
      },
      {
        id: "trust-6",
        question: {
          en: "Do you only work with businesses in the United States?",
          ar: "هل تعملون فقط مع الشركات داخل الولايات المتحدة؟",
        },
        answer: {
          en: "The US market is our primary focus (especially US-based Arab business owners and American companies), and we also support qualified projects internationally across English and Arabic markets.",
          ar: "السوق الأمريكي هو تركيزنا الأساسي (خاصة أصحاب الأعمال العرب في أمريكا والشركات الأمريكية)، ونقبل أيضاً مشاريع مناسبة من خارج الولايات المتحدة بالعربية أو الإنجليزية.",
        },
      },
      {
        id: "trust-7",
        question: {
          en: "Can we communicate in both Arabic and English?",
          ar: "هل يمكننا التواصل باللغتين العربية والإنجليزية؟",
        },
        answer: {
          en: "Yes. Every founder is fluent in both Arabic and English — both for project communication and for building truly native bilingual websites (LTR + RTL).",
          ar: "بكل تأكيد. التواصل مع فريقنا متاح بطلاقة بالعربية والإنجليزية، سواء لإدارة المشروع أو لبناء مواقع ثنائية اللغة مضبوطة أصلياً (LTR وRTL).",
        },
      },
      {
        id: "trust-8",
        question: {
          en: "How do you guarantee quality and follow-through?",
          ar: "كيف تضمنون الجودة والالتزام بالتسليم؟",
        },
        answer: {
          en: "Through a documented scope agreed before work starts, milestone check-ins, a free custom prototype upfront so direction is proven early, and final testing across desktop and mobile before launch.",
          ar: "عبر نطاق عمل موثق قبل البدء، ومراجعات واضحة في كل مرحلة، ونموذج مبدئي مجاني مسبق لاعتماد الاتجاه مبكراً، واختبار شامل على الجوال والكمبيوتر قبل التسليم.",
        },
      },
    ],
  },
  {
    id: "pricing",
    index: "02",
    label: { en: "Pricing & Costs", ar: "الأسعار والتكاليف" },
    description: {
      en: "Straightforward facts about scope, payment terms, and optional maintenance.",
      ar: "تفاصيل صريحة حول التسعير، وسياسة الدفع، والصيانة الاختيارية.",
    },
    items: [
      {
        id: "pricing-1",
        question: {
          en: "How much does a business website cost?",
          ar: "كم تكلفة إنشاء موقع تعريفي لنشاط تجاري؟",
        },
        answer: {
          en: "Fixed base packages are not finalized publicly yet. Every quote is custom-scoped after a short consultation based on pages, languages, integrations, and goals — agreed transparently before any work begins.",
          ar: "الباقات الأساسية الثابتة غير معتمدة للنشر العلني حالياً. نحدد التكلفة بعد جلسة تعارف قصيرة بناءً على عدد الصفحات واللغات والربط المطلوب — وتُعتمد معك بشفافية قبل البدء.",
        },
      },
      {
        id: "pricing-2",
        question: {
          en: "How much does an e-commerce store or B2B catalog cost?",
          ar: "كم تكلفة المتجر الإلكتروني أو كتالوج الجملة B2B؟",
        },
        answer: {
          en: "Pricing depends on catalog size, checkout vs. quote-request workflow, inventory panel depth, payment/shipping integrations, and automation needs. You receive a clear written scope and quote once requirements are mapped.",
          ar: "تعتمد التكلفة على حجم الكتالوج، وهل المسار بيع مباشر أم طلبات تسعير، ومستوى لوحة المخزون، والربط مع الدفع والشحن والأتمتة. تستلم عرض سعر مكتوباً وواضحاً بعد فهم المتطلبات.",
        },
      },
      {
        id: "pricing-3",
        question: {
          en: "Do you sell fixed packages or custom-scoped builds?",
          ar: "هل تعملون بباقات ثابتة أم بتسعير مخصص حسب المشروع؟",
        },
        answer: {
          en: "Currently, projects are custom-scoped so you only pay for what your business actually uses. We do not force owners into bloated templates or unnecessary features.",
          ar: "حالياً نعتمد التسعير المخصص وفق نطاق المشروع حتى تدفع فقط مقابل ما يحتاجه عملك فعلاً، دون إلزامك بقوالب متضخمة أو ميزات لا تستخدمها.",
        },
      },
      {
        id: "pricing-4",
        question: {
          en: "What is typically included in the project price?",
          ar: "ما الذي يشمله سعر المشروع عادةً؟",
        },
        answer: {
          en: "Discovery & direction prototype, responsive UI/UX design, engineering & performance optimization, mobile & RTL/LTR testing (if bilingual), basic on-page SEO setup, and handover walkthrough.",
          ar: "جلسة الفهم والنموذج المبدئي، وتصميم الواجهات المتجاوب، والبرمجة وضبط السرعة، واختبار الجوال واللغتين (عند الحاجة)، والتهيئة الأساسية لـ SEO، وجلسة تسليم وشرح.",
        },
      },
      {
        id: "pricing-5",
        question: {
          en: "Are there any extra third-party costs I should expect?",
          ar: "هل هناك تكاليف خارجية إضافية قد أحتاجها؟",
        },
        answer: {
          en: "Potentially yes, depending on your stack: your own domain name, hosting/cloud tier, paid email suite, payment gateway transaction fees, or premium API usage (like certain AI services). All third-party fees are disclosed upfront.",
          ar: "قد توجد حسب اختيارك: رسوم الدومين، أو الاستضافة، أو البريد الرسمي، أو عمولات بوابات الدفع، أو استخدام واجهات مدفوعة مثل بعض خدمات الذكاء الاصطناعي. نوضح جميع هذه البنود مسبقاً.",
        },
      },
      {
        id: "pricing-6",
        question: {
          en: "Who pays for the domain and hosting?",
          ar: "من يدفع رسوم الدومين والاستضافة؟",
        },
        answer: {
          en: "You pay the provider directly under your own business account so you retain 100% legal ownership and billing control from day one. We guide you through setup smoothly.",
          ar: "تُسجل وتُدفع مباشرة باسم نشاطك التجاري وبحسابك الخاص لضمان ملكيتك الكاملة بنسبة 100% منذ اليوم الأول، ونحن نساعدك في إعدادها بالكامل.",
        },
      },
      {
        id: "pricing-7",
        question: {
          en: "Are there mandatory monthly or annual agency fees?",
          ar: "هل هناك رسوم شهرية أو سنوية إلزامية لكم؟",
        },
        answer: {
          en: "No. Ongoing support and maintenance are strictly optional — roughly $50 to $150/month depending on scope if you want us handling updates, monitoring, and continuous tweaks. Otherwise, you only pay your standard domain/hosting provider.",
          ar: "لا إطلاقاً. الدعم والصيانة المستمرة اختياريان بالكامل — بتكلفة تقريبية بين $50 و$150 شهرياً حسب النطاق إذا رغبت أن نتولى التحديثات والمتابعة. وإلا فتدفع فقط رسوم الدومين والاستضافة الخاصة بك لمزود الخدمة.",
        },
      },
      {
        id: "pricing-8",
        question: {
          en: "Can you tailor the scope to fit my current budget?",
          ar: "هل يمكن تكييف نطاق المشروع ليناسب ميزانيتي الحالية؟",
        },
        answer: {
          en: "Yes. We frequently recommend a lean Phase 1 launch focusing on the highest-impact revenue or workflow upgrade first, then expanding modules later as the business grows.",
          ar: "نعم. غالباً نقترح مرحلة إطلاق أولى مركّزة على أعلى قيمة وأسرع أثر لمبيعاتك أو تنظيم عملك، ثم نضيف المزايا المتقدمة تدريجياً مع نمو المشروع.",
        },
      },
      {
        id: "pricing-9",
        question: {
          en: "How does the payment schedule work?",
          ar: "كيف تتم جدولة الدفعات؟",
        },
        answer: {
          en: "Our standard starting policy is 50/50 — 50% upfront to kick off agreed development and 50% upon final delivery and approval. Final terms are always confirmed in writing prior to starting.",
          ar: "سياسة الدفع المبدئية لدينا هي 50/50 — أي 50% عند البدء بعد اعتماد النطاق، و50% عند التسليم النهائي والاعتماد. وتُثبّت الشروط النهائية كتابياً قبل بدء التنفيذ.",
        },
      },
    ],
  },
  {
    id: "process",
    index: "03",
    label: { en: "Process & Delivery", ar: "التنفيذ والتسليم" },
    description: {
      en: "From first conversation and free prototype through launch day.",
      ar: "من أول محادثة والنموذج المجاني وحتى يوم الإطلاق.",
    },
    items: [
      {
        id: "process-1",
        question: {
          en: "How long does it take to build and launch?",
          ar: "كم يستغرق بناء الموقع وإطلاقه؟",
        },
        answer: {
          en: "Timelines depend on project scope, number of languages, custom features, and how quickly content is approved. You receive an honest target schedule alongside your written scope before work begins.",
          ar: "المدة تعتمد على حجم المشروع وعدد اللغات والمزايا المخصصة وسرعة اعتماد المحتوى. نشاركك جدولاً زمنياً واضحاً وواقعياً مع عرض النطاق قبل البدء.",
        },
      },
      {
        id: "process-2",
        question: {
          en: "What do you need from me to get started?",
          ar: "ماذا تحتاجون مني حتى نبدأ؟",
        },
        answer: {
          en: "Just a clear summary of your business, what frustrates you right now, any logo or brand files you already have, and a quick look at your current site or social channels.",
          ar: "ملخص بسيط عن نشاطك، وأكبر تحدٍ تواجهه حالياً، وملفات الشعار إن وُجدت، ورابط موقعك الحالي أو حسابات التواصل إن توفرت.",
        },
      },
      {
        id: "process-3",
        question: {
          en: "Will I really see a custom prototype before paying?",
          ar: "هل سأرى نموذجاً مخصصاً لمشروعي فعلاً قبل الدفع؟",
        },
        answer: {
          en: "Yes. After a short consultation, we prepare a tailored concept prototype showing how your direction can look and work — so you decide with confidence before committing financially.",
          ar: "نعم. بعد جلسة تعارف سريعة، نجهّز لك تصوراً مخصصاً يوضح شكل واتجاه مشروعك لتقيّم الجودة والوضوح بنفسك قبل أي التزام مالي.",
        },
      },
      {
        id: "process-4",
        question: {
          en: "Are revisions included during design and development?",
          ar: "هل التعديلات مشمولة أثناء التصميم والتنفيذ؟",
        },
        answer: {
          en: "Yes. Structured feedback rounds are built directly into our workflow so refinements stay smooth, clear, and aligned with the approved scope.",
          ar: "نعم. نخصص جولات مراجعة منظمة ضمن مراحل التنفيذ لضمان توافق النتيجة النهائية تماماً مع رؤيتك والنطاق المعتمد.",
        },
      },
      {
        id: "process-5",
        question: {
          en: "Can you help with copywriting and visual assets?",
          ar: "هل تساعدون في كتابة المحتوى وتجهيز الصور؟",
        },
        answer: {
          en: "Yes. We help refine commercial messaging in English and Arabic, structure clear product/service descriptions, and coordinate clean editorial visuals aligned with your brand.",
          ar: "نعم. نساعدك في صياغة الرسالة التجارية بالعربية والإنجليزية، وترتيب وصف الخدمات والمنتجات، وتنسيق أصول بصرية احترافية متناغمة مع هويتك.",
        },
      },
      {
        id: "process-6",
        question: {
          en: "Can you upgrade or redesign my existing website?",
          ar: "هل يمكنكم تطوير أو إعادة تصميم موقعي الحالي؟",
        },
        answer: {
          en: "Yes. Whether your current site feels dated, slow on mobile, or hard to update, we audit what already works and rebuild or modernize it cleanly without losing your domain authority.",
          ar: "نعم. إذا كان موقعك الحالي بطيئاً أو قديماً أو صعب التعديل، نفحص ما يعمل جيداً ونعيد بناءه أو تطويره بسلاسة مع الحفاظ على الدومين.",
        },
      },
      {
        id: "process-7",
        question: {
          en: "Will the site work smoothly on phones, tablets, and desktops?",
          ar: "هل يعمل الموقع بسلاسة على الجوال والتابلت والكمبيوتر؟",
        },
        answer: {
          en: "Yes — mobile-first responsiveness is standard on every project, with dedicated checks on common phone and desktop screen sizes plus full RTL mirroring for Arabic.",
          ar: "بكل تأكيد — التوافق الكامل مع الجوال أساس في كل مشروع، مع اختبار دقيق لمختلف المقاسات وضبط انعكاس RTL للنسخة العربية.",
        },
      },
      {
        id: "process-8",
        question: {
          en: "How will I track progress while you build?",
          ar: "كيف أتابع تقدم العمل أثناء التنفيذ؟",
        },
        answer: {
          en: "You receive concise milestone updates with live staging preview links so you can test features in your own browser as the project comes together.",
          ar: "تصلك تحديثات واضحة عند كل مرحلة مع رابط معاينة مباشر لتجربة الصفحات والمزايا بنفسك أثناء سير التنفيذ.",
        },
      },
    ],
  },
  {
    id: "ownership",
    index: "04",
    label: { en: "Ownership & Support", ar: "الملكية والدعم" },
    description: {
      en: "Control of your assets, security mindset, and post-launch freedom.",
      ar: "ملكية أصولك الرقمية، والأمان، وحريتك الكاملة بعد التسليم.",
    },
    items: [
      {
        id: "own-1",
        question: {
          en: "Do I fully own my website and domain after delivery?",
          ar: "هل أملك الموقع والدومين بالكامل بعد التسليم؟",
        },
        answer: {
          en: "Yes. Upon final payment, the delivered website, brand integration, content, and registered domain belong fully to your business.",
          ar: "نعم بالكامل. بعد إتمام الدفعة النهائية، يصبح الموقع والمحتوى والدومين والأصول المسلّمة ملكاً كاملاً لنشاطك التجاري.",
        },
      },
      {
        id: "own-2",
        question: {
          en: "Will I get full admin / dashboard access?",
          ar: "هل أحصل على صلاحية كاملة للوحة التحكم والإدارة؟",
        },
        answer: {
          en: "Yes. Whenever a project includes a CMS, store, or custom control panel, you receive full administrative credentials — never locked behind agency gatekeeping.",
          ar: "نعم. كل مشروع يتضمن نظام إدارة محتوى أو متجراً أو لوحة تحكم تحصل فيه على صلاحيات المدير الكاملة دون أي احتكار.",
        },
      },
      {
        id: "own-3",
        question: {
          en: "Can I update products, prices, and content myself?",
          ar: "هل أستطيع تعديل المنتجات والأسعار والمحتوى بنفسي؟",
        },
        answer: {
          en: "Yes — we design management panels and structured data files specifically so busy business owners can make day-to-day updates cleanly without calling a developer.",
          ar: "نعم — نصمم لوحات الإدارة وهيكلة البيانات خصيصاً ليتمكن صاحب العمل من تحديث الأصناف والأسعار والمحتوى بسهولة دون الحاجة لمبرمج في كل مرة.",
        },
      },
      {
        id: "own-4",
        question: {
          en: "Do you provide handover training after launch?",
          ar: "هل تقدمون تدريباً عند التسليم؟",
        },
        answer: {
          en: "Yes. At launch we walk you (or your team) through how to manage updates, handle incoming leads/orders, and review key settings.",
          ar: "نعم. عند الإطلاق نقدم لك أو لفريقك شرحاً عملياً مبسطاً لإدارة التحديثات واستقبال الطلبات وفهم الإعدادات الأساسية.",
        },
      },
      {
        id: "own-5",
        question: {
          en: "How do you approach security and customer data?",
          ar: "كيف تتعاملون مع الأمان وبيانات العملاء؟",
        },
        answer: {
          en: "We follow practical security fundamentals: HTTPS encryption, validated form inputs, clean credential separation via environment variables, minimal third-party bloat, and no sensitive card storage on our servers.",
          ar: "نلتزم بأساسيات الأمان العملية: تشفير HTTPS، والتحقق من المدخلات، وفصل المفاتيح الحساسة عبر متغيرات البيئة، وتقليل الإضافات غير الضرورية، وعدم تخزين بيانات بطاقات الدفع محلياً.",
        },
      },
      {
        id: "own-6",
        question: {
          en: "What happens if an issue appears after launch?",
          ar: "ماذا لو ظهرت أي مشكلة تقنية بعد الإطلاق؟",
        },
        answer: {
          en: "We address bugs directly tied to our delivered build promptly during handover. For ongoing updates, monitoring, and long-term care, our optional maintenance plan is available (~$50–$150/month depending on scope).",
          ar: "نعالج أي خلل مرتبط بالتنفيذ المسلّم مباشرةً خلال فترة التسليم. وللمتابعة والتحديثات المستمرة، نوفر باقة صيانة اختيارية تقريباً بين $50 و$150 شهرياً حسب النطاق.",
        },
      },
      {
        id: "own-7",
        question: {
          en: "Can we add new features later as our business grows?",
          ar: "هل يمكن إضافة مزايا جديدة مستقبلاً مع توسع عملي؟",
        },
        answer: {
          en: "Yes. Because we build on modular modern architecture (Next.js, TypeScript, structured config), adding AI assistants, B2B portals, bookings, or extra languages later is clean and straightforward.",
          ar: "نعم. لأننا نبني على بنية معيارية حديثة وقابلة للتوسع، فإضافة مساعد ذكي أو بوابة جملة أو حجوزات أو لغات إضافية لاحقاً يكون سلساً وواضحاً.",
        },
      },
      {
        id: "own-8",
        question: {
          en: "Can I keep using my website without any monthly subscription to ESH DIGITAL?",
          ar: "هل يمكنني الاستمرار باستخدام موقعي دون أي اشتراك شهري معكم؟",
        },
        answer: {
          en: "Yes — absolutely. There is zero mandatory monthly subscription to ESH DIGITAL. Once your project is delivered and settled, your site keeps running under your own domain and hosting independently.",
          ar: "نعم — بكل تأكيد. لا يوجد أي اشتراك شهري إلزامي مع ESH DIGITAL. بعد التسليم وإتمام الدفعة النهائية، يستمر موقعك بالعمل بشكل مستقل تحت دومينك واستضافتك الخاصة.",
        },
      },
    ],
  },
];
