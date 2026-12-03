const shared = {
  email: 'aziz.kza99@gmail.com',
  phone: '+966 54 994 9023',
  phoneHref: 'tel:+966549949023',
  linkedin: 'https://www.linkedin.com/in/abdelazizabuthuraya',
  github: 'https://github.com/azizkza99',
  portfolio: 'https://cv-ruby-two.vercel.app',
  // Months each role and degree ran, shared by both languages and listed in
  // the same order as content[lang].experience and content[lang].education.
  experienceTimeline: [
    { start: [2026, 6], end: null, track: 'procurement' },
    { start: [2026, 8], end: null, track: 'digital' },
    { start: [2025, 8], end: [2025, 10], track: 'operations' },
    { start: [2025, 1], end: [2025, 7], track: 'operations' },
    { start: [2024, 7], end: [2024, 8], track: 'engineering' },
    { start: [2022, 7], end: [2022, 8], track: 'engineering' },
  ],
  educationTimeline: [
    { start: [2020, 9], end: [2024, 10] },
    { start: [2026, 1], end: [2026, 5] },
  ],
  focusTracks: ['procurement', 'operations', 'engineering', 'digital'],
  skillTracks: ['procurement', 'operations', 'engineering', 'digital', 'digital', null],
  projects: [
    {
      id: 'form',
      repo: 'https://github.com/azizkza99/bezi-product-viewer',
      live: 'https://bezi-product-viewer.vercel.app',
      stack: ['React', 'JavaScript', 'Three.js', 'WebGL'],
    },
    {
      id: 'kayan',
      repo: 'https://github.com/azizkza99/kayan-app',
      live: 'https://kayan-app-henna.vercel.app',
      stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    },
    {
      id: 'eclipse',
      live: 'https://eclipse-luxury-experience.vercel.app',
      stack: ['TanStack Start', 'React', 'TypeScript', 'Resend'],
    },
    {
      id: 'aether',
      repo: 'https://github.com/azizkza99/aether-os',
      live: 'https://aether-os-seven-kappa.vercel.app',
      stack: ['React', 'JavaScript', 'Canvas', 'Web Audio'],
    },
    {
      id: 'afoq',
      repo: 'https://github.com/azizkza99/afoq-landing-page',
      live: 'https://afoq-landing-page-alpha.vercel.app',
      stack: ['React', 'JavaScript', 'Tailwind CSS', 'Vite'],
    },
    {
      id: 'nexus',
      repo: 'https://github.com/azizkza99/nexus-ai-template',
      live: 'https://nexus-ai-rho-two.vercel.app',
      stack: ['React', 'JavaScript', 'Tailwind CSS', 'Vite'],
    },
  ],
}

export const content = {
  en: {
    meta: {
      title: 'Abdelaziz Abuthuraya | Industrial Engineer — Procurement, Supply Chain & AI Automation',
      description: 'Industrial Engineer and Procurement Specialist in Jeddah with hands-on experience in procurement, supply chain, production planning, process improvement, EPC coordination, and AI-powered automation.',
    },
    skip: 'Skip to content',
    navigationLabel: 'Main navigation',
    name: 'Abdelaziz Abuthuraya',
    brandRole: 'Industrial engineer, procurement and automation',
    role: 'Industrial engineer turning procurement, operations, and data into smarter workflows.',
    location: 'Jeddah, Saudi Arabia',
    availability: 'Procurement Specialist in Jeddah, open to roles across Saudi Arabia',
    intro: 'I combine hands-on procurement, manufacturing, and EPC experience with AI-powered automation and bilingual software, so purchasing, production, and decisions run with less friction and clearer data.',
    contact: 'Start a conversation',
    download: 'Download English CV',
    cvShort: 'CV',
    downloadHref: '/resumes/Abdelaziz-Abuthuraya-CV-EN.pdf',
    language: 'العربية',
    languageLabel: 'Switch to Arabic',
    status: 'Open to opportunities',
    currentBadge: 'Current',
    chart: {
      title: 'Career timeline',
      caption: 'Each bar is a role or a degree, placed on the months it ran. Select a bar to read the details.',
      today: 'Today',
      ongoing: 'ongoing',
    },
    tracks: {
      procurement: 'Procurement',
      operations: 'Production and operations',
      engineering: 'Engineering and EPC',
      digital: 'Digital and automation',
      education: 'Education',
    },
    nav: ['Profile', 'Experience', 'Projects', 'Skills', 'Education'],
    navIds: ['about', 'experience', 'projects', 'skills', 'education'],
    sections: {
      about: 'An engineering profile built across purchasing, factory floors, and digital products',
      experience: 'From factory floors in Türkiye to procurement in Saudi Arabia',
      projects: 'Deployed systems, not static mockups',
      skills: 'Engineering and technical capabilities',
      education: 'Education and analytical case studies',
    },
    summary: 'Industrial Engineering graduate currently working as a Procurement Specialist in Saudi Arabia, with earlier hands-on experience in production planning, manufacturing operations, quality inspection, process improvement, and EPC coordination. Alongside this, I build AI-powered automations and bilingual web tools that remove manual reporting and repetitive work.',
    focus: [
      { title: 'Procurement & supply chain', text: 'Purchase requests, supplier quotations, order follow-up, and cost-aware sourcing decisions.' },
      { title: 'Production planning', text: 'Daily schedules, workflow priorities, cross-functional coordination, and delivery alignment.' },
      { title: 'Process improvement & quality', text: 'Bottlenecks, waste, material flow, and surface and dimensional quality inspection.' },
      { title: 'AI & automation', text: 'AI-assisted workflows and bilingual tools that turn repetitive tasks and reports into automated systems.' },
    ],
    signals: [
      { value: '20+', label: 'Months of hands-on experience' },
      { value: '2', label: 'Countries' },
      { value: '6', label: 'Deployed digital projects' },
      { value: '3', label: 'Languages' },
    ],
    experience: [
      {
        role: 'Procurement Specialist',
        company: 'Al Razzaz Establishment for Cash Transportation',
        place: 'Makkah Region, Saudi Arabia',
        date: 'Jun 2026 – Present',
        current: true,
        bullets: [
          'Handle purchase requests from internal departments, from specification through supplier selection to delivery.',
          'Request and compare supplier quotations on price, quality, and lead time to support cost-effective purchasing decisions.',
          'Follow up purchase orders and deliveries and keep Excel-based purchasing records and spending reports up to date.',
        ],
      },
      {
        role: 'Web & AI Automation Builder',
        company: 'Freelance',
        place: 'Jeddah and remote',
        date: 'Aug 2026 – Present',
        current: true,
        bullets: [
          'Build AI-assisted workflow automations that reduce manual reporting, data entry, and repetitive operations tasks.',
          'Develop bilingual Arabic/English web applications with React, TypeScript, Supabase, and full RTL support.',
          'Shipped six live projects, including a 3D product configurator and a secure workflow-inquiry system.',
        ],
      },
      {
        role: 'Production Planning Intern',
        company: 'Edaş Yatak',
        place: 'Kayseri, Türkiye',
        date: 'Aug – Oct 2025',
        bullets: [
          'Prepared and monitored daily production schedules to keep workflow priorities aligned with delivery dates.',
          'Coordinated across production and support departments to surface scheduling conflicts and reduce avoidable delays.',
          'Reviewed production-performance data to identify bottlenecks and propose practical workflow improvements.',
        ],
      },
      {
        role: 'Operations & Process Improvement Intern',
        company: 'Murat Şahin Orman Ürünleri',
        place: 'Tokat, Türkiye',
        date: 'Jan – Jul 2025',
        bullets: [
          'Supported plywood and MDF operations across cutting, pressing, finishing, packaging, and finished-goods handling.',
          'Monitored output, material movement, storage, and workflow constraints to identify waste-reduction opportunities.',
          'Performed surface and dimensional quality checks and used SolidWorks for basic engineering-support tasks.',
        ],
      },
      {
        role: 'Project Management Intern',
        company: 'Delta CJSC',
        place: 'Jeddah, Saudi Arabia',
        date: 'Jul – Aug 2024',
        bullets: [
          'Supported daily EPC coordination and organized project documentation for clearer task and information follow-up.',
          'Maintained Excel trackers and prepared scheduling and logistics reports for project-support activities.',
          'Contributed workflow-improvement ideas during coordination meetings in a hybrid work environment.',
        ],
      },
      {
        role: 'Engineering Intern',
        company: 'Delta CJSC',
        place: 'Riyadh, Saudi Arabia',
        date: 'Jul – Aug 2022',
        bullets: [
          'Supported coordination across engineering, procurement, and construction activities.',
          'Monitored timelines and project KPIs to help follow milestones and schedule deviations.',
          'Prepared Excel-based logistics and scheduling reports to improve data visibility and decision support.',
        ],
      },
    ],
    projectsIntro: 'Six live projects built alongside my engineering work, covering product visualization, workflow automation, secure data capture, and bilingual UX. Each scope is described exactly as implemented.',
    projectCopy: {
      form: {
        type: 'Industrial product visualization',
        title: 'FORM — Interactive 3D Door Configurator',
        description: 'A bilingual configurator for dimensions, finishes, hardware, hinge direction, and opening angle, with a procedural Three.js model, live specification summary, exploded view, and WebGL fallback.',
      },
      kayan: {
        type: 'Workflow automation interface',
        title: 'Kayan — Workflow Discovery & Inquiry System',
        description: 'An Arabic/English React interface with a working Supabase/PostgreSQL inquiry flow, localized validation, submission feedback, and Row Level Security policies.',
      },
      eclipse: {
        type: 'Full-stack hospitality experience',
        title: 'ECLIPSE — Specialty Coffee Experience',
        description: 'A bilingual TanStack Start experience with guided coffee discovery, server-side validation, consent and anti-spam controls, and Resend email integration.',
      },
      aether: {
        type: 'Interactive systems experiment',
        title: 'Aether OS — Browser Desktop Environment',
        description: 'A browser-based desktop experiment with window management, a command-driven terminal, an in-memory file system, Canvas visuals, and Web Audio interactions.',
      },
      afoq: {
        type: 'Bilingual creative platform',
        title: 'AFOQ — Arabic-First Studio Experience',
        description: 'A responsive Arabic-first creative-studio concept with bilingual content architecture, optimized media presentation, structured service discovery, and polished interaction design.',
      },
      nexus: {
        type: 'SaaS interface concept',
        title: 'Nexus AI — Product Planning Workspace',
        description: 'A bilingual browser-based SaaS concept for structuring product ideas and workflows, built as a responsive front-end prototype with clear information hierarchy and interaction states.',
      },
    },
    visit: 'Live demo',
    source: 'Source code',
    skillGroups: [
      {
        title: 'Procurement & Supply Chain',
        items: ['Purchasing', 'Supplier quotations & comparison', 'Purchase-order follow-up', 'Cost reduction', 'Negotiation', 'Inventory awareness', 'Supply chain analysis'],
      },
      {
        title: 'Industrial Engineering & Operations',
        items: ['Production planning', 'Process improvement', 'Operations research', 'Lean Manufacturing', '5S', 'Quality control', 'Supply chain analysis', 'Project coordination'],
      },
      {
        title: 'Analytics & Engineering Tools',
        items: ['Microsoft Excel', 'Data analysis', 'Mathematical modelling', 'Deterministic optimization', 'Mixed-Integer Programming', 'SolidWorks', 'AutoCAD fundamentals'],
      },
      {
        title: 'Digital Systems',
        items: ['React', 'TypeScript', 'JavaScript', 'TanStack Start', 'Supabase', 'PostgreSQL', 'REST APIs', 'Three.js', 'WebGL', 'Git / GitHub', 'Vercel'],
      },
      {
        title: 'AI & Automation',
        items: ['AI-assisted workflows', 'Prompt engineering', 'LLM / AI APIs', 'Workflow automation', 'Report automation', 'AI coding tools'],
      },
      {
        title: 'Languages',
        items: ['Arabic — Native', 'English — C1', 'Turkish — B1'],
      },
    ],
    education: [
      {
        degree: 'BSc in Industrial Engineering',
        school: 'Üsküdar University',
        place: 'Istanbul, Türkiye',
        date: '2020 – 2024',
        detail: 'English-taught program, graduated October 2024',
      },
      {
        degree: "Master's Coursework in Industrial Engineering",
        school: 'Abdullah Gül University',
        place: 'Kayseri, Türkiye',
        date: 'Jan – May 2026',
        detail: 'One semester (Spring 2026) before returning to Saudi Arabia: Supply Chain Management, Marketing Management, and Mathematical Modeling',
      },
    ],
    academic: [
      {
        title: 'Integrated Supply Chain & Revenue Analysis',
        description: 'Analyzed raw-material procurement, production performance, revenue trends, 85% machine utilization, and waste rates of 0.5–1.5% to identify operational improvement opportunities.',
      },
      {
        title: 'Virtual Machine Placement under QoS Constraints',
        description: 'Developed a QoS- and SLA-constrained Mixed-Integer Programming model and achieved a zero optimality gap across the tested demand scenarios.',
      },
      {
        title: 'Human Resources Planning & Employee Selection',
        description: 'Designed and analyzed a 14-question survey across eight companies covering workforce planning, selection, development, and succession planning.',
      },
    ],
    footerKicker: 'Operations become stronger when information becomes clearer',
    footer: 'Open to procurement, supply chain, production planning, operations, process improvement, and digital transformation roles in Jeddah, Riyadh, and the Eastern Province.',
    phoneLabel: 'Phone',
  },

  ar: {
    meta: {
      title: 'عبد العزيز أبو ثريا | مهندس صناعي — مشتريات وسلاسل إمداد وأتمتة بالذكاء الاصطناعي',
      description: 'مهندس صناعي وأخصائي مشتريات في جدة بخبرة عملية في المشتريات وسلاسل الإمداد وتخطيط الإنتاج وتحسين العمليات وتنسيق مشاريع EPC والأتمتة بالذكاء الاصطناعي.',
    },
    skip: 'انتقل إلى المحتوى',
    navigationLabel: 'التنقل الرئيسي',
    name: 'عبد العزيز أبو ثريا',
    brandRole: 'مهندس صناعي في المشتريات والأتمتة',
    role: 'مهندس صناعي يحوّل المشتريات والعمليات والبيانات إلى سير عمل أذكى.',
    location: 'جدة، المملكة العربية السعودية',
    availability: 'أخصائي مشتريات في جدة، ومتاح للفرص في مختلف مناطق المملكة',
    intro: 'أجمع بين الخبرة العملية في المشتريات والتصنيع ومشاريع EPC والأتمتة بالذكاء الاصطناعي والبرمجيات ثنائية اللغة، لتسير عمليات الشراء والإنتاج والقرارات بسلاسة أكبر وبيانات أوضح.',
    contact: 'ابدأ محادثة',
    download: 'تحميل السيرة العربية',
    cvShort: 'CV',
    downloadHref: '/resumes/Abdelaziz-Abuthuraya-CV-AR.pdf',
    language: 'English',
    languageLabel: 'Switch to English',
    status: 'متاح للفرص',
    currentBadge: 'حالي',
    chart: {
      title: 'المسيرة على خط زمني',
      caption: 'كل شريط دور وظيفي أو مرحلة دراسية بحسب أشهرها الفعلية. اختر شريطًا لقراءة التفاصيل.',
      today: 'اليوم',
      ongoing: 'مستمر',
    },
    tracks: {
      procurement: 'المشتريات',
      operations: 'الإنتاج والعمليات',
      engineering: 'الهندسة ومشاريع EPC',
      digital: 'الرقمنة والأتمتة',
      education: 'التعليم',
    },
    nav: ['نبذة', 'الخبرة', 'المشاريع', 'المهارات', 'التعليم'],
    navIds: ['about', 'experience', 'projects', 'skills', 'education'],
    sections: {
      about: 'ملف هندسي بُني بين المشتريات وأرض المصنع والمنتجات الرقمية',
      experience: 'من مصانع تركيا إلى المشتريات في السعودية',
      projects: 'أنظمة منشورة وليست مجرد تصاميم ثابتة',
      skills: 'قدرات هندسية وتقنية',
      education: 'التعليم ودراسات الحالة التحليلية',
    },
    summary: 'خريج هندسة صناعية أعمل حاليًا أخصائي مشتريات في المملكة، مع خبرة سابقة عملية في تخطيط الإنتاج وعمليات التصنيع وفحص الجودة وتحسين العمليات وتنسيق مشاريع EPC. وإلى جانب ذلك أبني أتمتة بالذكاء الاصطناعي وأدوات ويب ثنائية اللغة تقلل التقارير اليدوية والأعمال المتكررة.',
    focus: [
      { title: 'المشتريات وسلاسل الإمداد', text: 'طلبات الشراء وعروض أسعار الموردين ومتابعة أوامر الشراء وقرارات شراء واعية بالتكلفة.' },
      { title: 'تخطيط الإنتاج', text: 'الجداول اليومية وأولويات سير العمل والتنسيق بين الأقسام والالتزام بمواعيد التسليم.' },
      { title: 'تحسين العمليات والجودة', text: 'الاختناقات والهدر وتدفق المواد وفحوصات الجودة السطحية والبُعدية.' },
      { title: 'الذكاء الاصطناعي والأتمتة', text: 'سير عمل مدعوم بالذكاء الاصطناعي وأدوات ثنائية اللغة تحوّل المهام والتقارير المتكررة إلى أنظمة مؤتمتة.' },
    ],
    signals: [
      { value: '+20', label: 'شهرًا من الخبرة العملية' },
      { value: '2', label: 'دول' },
      { value: '6', label: 'مشاريع رقمية منشورة' },
      { value: '3', label: 'لغات' },
    ],
    experience: [
      {
        role: 'أخصائي مشتريات',
        company: 'مؤسسة الرزاز لنقل الأموال',
        place: 'منطقة مكة المكرمة، السعودية',
        date: 'يونيو 2026 – حتى الآن',
        current: true,
        bullets: [
          'أتولى طلبات الشراء من الأقسام الداخلية من تحديد المواصفات واختيار المورد حتى التسليم.',
          'أطلب عروض أسعار الموردين وأقارنها من حيث السعر والجودة ومدة التوريد لدعم قرارات شراء فعّالة التكلفة.',
          'أتابع أوامر الشراء والتوريد وأحدّث سجلات المشتريات وتقارير الإنفاق على Excel.',
        ],
      },
      {
        role: 'مطور ويب وأتمتة بالذكاء الاصطناعي',
        company: 'عمل حر',
        place: 'جدة وعن بُعد',
        date: 'أغسطس 2026 – حتى الآن',
        current: true,
        bullets: [
          'أبني أتمتة لسير العمل مدعومة بالذكاء الاصطناعي تقلل التقارير اليدوية وإدخال البيانات والمهام التشغيلية المتكررة.',
          'أطور تطبيقات ويب عربية وإنجليزية باستخدام React وTypeScript وSupabase مع دعم كامل للاتجاه من اليمين لليسار.',
          'أطلقت ستة مشاريع حية، منها أداة ثلاثية الأبعاد لتخصيص المنتجات ونظام آمن لاستقبال استفسارات سير العمل.',
        ],
      },
      {
        role: 'متدرب تخطيط إنتاج',
        company: 'Edaş Yatak',
        place: 'قيصري، تركيا',
        date: 'أغسطس – أكتوبر 2025',
        bullets: [
          'أعددت وتابعت جداول الإنتاج اليومية لربط أولويات سير العمل بمواعيد التسليم.',
          'نسّقت بين أقسام الإنتاج والدعم لإظهار تعارضات الجدولة وتقليل التأخيرات الممكن تجنبها.',
          'راجعت بيانات أداء الإنتاج لتحديد الاختناقات واقتراح تحسينات عملية لسير العمل.',
        ],
      },
      {
        role: 'متدرب عمليات وتحسين إجراءات',
        company: 'Murat Şahin Orman Ürünleri',
        place: 'توكات، تركيا',
        date: 'يناير – يوليو 2025',
        bullets: [
          'دعمت عمليات إنتاج ألواح Plywood وMDF عبر مراحل القطع والكبس والتشطيب والتعبئة ومناولة المنتجات الجاهزة.',
          'راقبت الإنتاج وحركة المواد والتخزين وقيود سير العمل لتحديد فرص تقليل الهدر.',
          'أجريت فحوصات جودة سطحية وبُعدية واستخدمت SolidWorks في مهام الدعم الهندسي الأساسية.',
        ],
      },
      {
        role: 'متدرب إدارة مشاريع',
        company: 'Delta CJSC',
        place: 'جدة، السعودية',
        date: 'يوليو – أغسطس 2024',
        bullets: [
          'دعمت تنسيق مشاريع EPC اليومية ونظّمت وثائق المشروع لتسهيل متابعة المعلومات والمهام.',
          'حدّثت سجلات Excel وأعددت تقارير الجدولة والخدمات اللوجستية.',
          'ساهمت بأفكار لتحسين سير العمل خلال اجتماعات التنسيق في بيئة عمل هجينة.',
        ],
      },
      {
        role: 'متدرب هندسي',
        company: 'Delta CJSC',
        place: 'الرياض، السعودية',
        date: 'يوليو – أغسطس 2022',
        bullets: [
          'دعمت التنسيق بين أنشطة الهندسة والمشتريات والإنشاءات.',
          'تابعت الجداول الزمنية ومؤشرات الأداء الرئيسية لرصد المعالم والانحرافات الزمنية.',
          'أعددت تقارير Excel للجدولة والخدمات اللوجستية بهدف تحسين وضوح البيانات ودعم القرار.',
        ],
      },
    ],
    projectsIntro: 'ستة مشاريع حية بنيتها إلى جانب عملي الهندسي، تغطي عرض المنتجات وأتمتة سير العمل وجمع البيانات الآمن وتجربة المستخدم ثنائية اللغة. وُصف نطاق كل مشروع كما نُفذ فعليًا.',
    projectCopy: {
      form: {
        type: 'عرض منتجات صناعية ثلاثي الأبعاد',
        title: 'FORM — أداة تفاعلية ثلاثية الأبعاد لتخصيص الأبواب',
        description: 'أداة ثنائية اللغة لتعديل الأبعاد والتشطيبات والملحقات واتجاه المفصلات وزاوية الفتح، مع نموذج Three.js إجرائي وملخص مواصفات مباشر وعرض تفصيلي للمكونات ووضع بديل لـWebGL.',
      },
      kayan: {
        type: 'واجهة لأتمتة سير العمل',
        title: 'Kayan — نظام لاكتشاف سير العمل والاستفسارات',
        description: 'واجهة عربية وإنجليزية مبنية بـReact تتضمن نموذج استفسار فعليًا على Supabase/PostgreSQL وتحققًا محليًا ورسائل استجابة وسياسات أمان على مستوى الصفوف.',
      },
      eclipse: {
        type: 'تجربة ضيافة متكاملة',
        title: 'ECLIPSE — تجربة للقهوة المختصة',
        description: 'تجربة ثنائية اللغة مبنية بـTanStack Start تشمل اكتشافًا موجهًا للقهوة وتحققًا من جهة الخادم وضوابط موافقة ومكافحة الرسائل المزعجة وتكاملًا مع Resend.',
      },
      aether: {
        type: 'تجربة تفاعلية للأنظمة',
        title: 'Aether OS — بيئة سطح مكتب داخل المتصفح',
        description: 'تجربة سطح مكتب تعمل في المتصفح وتتضمن إدارة النوافذ ووحدة طرفية بالأوامر ونظام ملفات في الذاكرة ورسومات Canvas وتفاعلات Web Audio.',
      },
      afoq: {
        type: 'منصة إبداعية ثنائية اللغة',
        title: 'AFOQ — تجربة استوديو عربية أولًا',
        description: 'مفهوم متجاوب لاستوديو إبداعي عربي أولًا مع بنية محتوى ثنائية اللغة وعرض وسائط محسّن واستكشاف منظم للخدمات وتصميم تفاعلي مصقول.',
      },
      nexus: {
        type: 'مفهوم واجهة SaaS',
        title: 'Nexus AI — مساحة لتخطيط المنتجات',
        description: 'مفهوم SaaS ثنائي اللغة يعمل داخل المتصفح لتنظيم أفكار المنتجات وسير العمل، بُني كنموذج واجهة أمامية متجاوب بهيكل معلومات وحالات تفاعل واضحة.',
      },
    },
    visit: 'المعاينة الحية',
    source: 'الكود المصدري',
    skillGroups: [
      {
        title: 'المشتريات وسلاسل الإمداد',
        items: ['الشراء', 'طلب ومقارنة عروض الأسعار', 'متابعة أوامر الشراء', 'خفض التكاليف', 'التفاوض', 'الوعي بالمخزون', 'تحليل سلاسل الإمداد'],
      },
      {
        title: 'الهندسة الصناعية والعمليات',
        items: ['تخطيط الإنتاج', 'تحسين العمليات', 'بحوث العمليات', 'التصنيع الرشيق', '5S', 'ضبط الجودة', 'تحليل سلاسل الإمداد', 'تنسيق المشاريع'],
      },
      {
        title: 'التحليل والأدوات الهندسية',
        items: ['Microsoft Excel', 'تحليل البيانات', 'النمذجة الرياضية', 'التحسين المحدد', 'البرمجة الخطية الصحيحة المختلطة', 'SolidWorks', 'أساسيات AutoCAD'],
      },
      {
        title: 'الأنظمة الرقمية',
        items: ['React', 'TypeScript', 'JavaScript', 'TanStack Start', 'Supabase', 'PostgreSQL', 'REST APIs', 'Three.js', 'WebGL', 'Git / GitHub', 'Vercel'],
      },
      {
        title: 'الذكاء الاصطناعي والأتمتة',
        items: ['سير عمل مدعوم بالذكاء الاصطناعي', 'هندسة الأوامر (Prompt Engineering)', 'واجهات LLM / AI APIs', 'أتمتة سير العمل', 'أتمتة التقارير', 'أدوات البرمجة بالذكاء الاصطناعي'],
      },
      {
        title: 'اللغات',
        items: ['العربية — اللغة الأم', 'الإنجليزية — C1', 'التركية — B1'],
      },
    ],
    education: [
      {
        degree: 'بكالوريوس الهندسة الصناعية',
        school: 'Üsküdar University',
        place: 'إسطنبول، تركيا',
        date: '2020 – 2024',
        detail: 'برنامج يُدرَّس بالإنجليزية، وتخرجت في أكتوبر 2024',
      },
      {
        degree: 'مقررات ماجستير في الهندسة الصناعية',
        school: 'Abdullah Gül University',
        place: 'قيصري، تركيا',
        date: 'يناير – مايو 2026',
        detail: 'فصل دراسي واحد (ربيع 2026) قبل العودة إلى السعودية: إدارة سلاسل الإمداد وإدارة التسويق والنمذجة الرياضية',
      },
    ],
    academic: [
      {
        title: 'تحليل متكامل لسلسلة الإمداد والإيرادات',
        description: 'حللت مشتريات المواد الخام وأداء الإنتاج واتجاهات الإيرادات واستغلال الآلات بنسبة 85% ومعدلات الهدر بين 0.5% و1.5% لتحديد فرص التحسين التشغيلي.',
      },
      {
        title: 'توزيع الآلات الافتراضية ضمن قيود جودة الخدمة',
        description: 'طورت نموذج برمجة خطية صحيحة مختلطة ضمن قيود QoS وSLA وحقق فجوة مثالية قدرها صفر في سيناريوهات الطلب المختبرة.',
      },
      {
        title: 'تخطيط الموارد البشرية واختيار الموظفين',
        description: 'صممت وحللت استبيانًا من 14 سؤالًا عبر 8 شركات لدراسة تخطيط القوى العاملة والاختيار والتطوير والتعاقب الوظيفي.',
      },
    ],
    footerKicker: 'تصبح العمليات أقوى عندما تصبح المعلومات أوضح',
    footer: 'متاح لفرص المشتريات وسلاسل الإمداد وتخطيط الإنتاج والعمليات وتحسين الإجراءات والتحول الرقمي في جدة والرياض والمنطقة الشرقية.',
    phoneLabel: 'الهاتف',
  },
}

export { shared }
