/* ===================================================================
   "For companies" page (/companies/) — copy for pages/Companies.jsx and
   components/CompanyQuote.jsx. Plain data (no React): the prerender
   script imports it for the structured data too.

   Copy rules are the same as data/services.js: only facts the business
   has confirmed. Payment terms, minimums and lead times are NOT stated;
   they are agreed in the quote.
   =================================================================== */

export const COMPANIES = {
  ar: {
    crumb: 'للشركات',
    h1: 'مطبوعات وتغليف للشركات من جهة واحدة في الدمام',
    summary:
      'يورّد مصنع آرت زون للطباعة في الدمام للشركات والمطاعم والمقاولين ما يحتاجونه من مطبوعات وتغليف ولوحات: العلب والأكواب والأكياس، والكتالوجات وملفات الشركات، وأسوار المشاريع واللوحات الإرشادية، والهدايا والملابس الموحدة. ترسلون قائمة القطع والكميات الشهرية أو الموسمية، ونرد بعرض سعر واحد وجدول تسليم.',
    ctaForm: 'تعبئة طلب الشركات',
    ctaWa: 'تواصل مع إدارة المبيعات',
    stats: [
      ['2016', 'نعمل منذ'],
      ['+500', 'علامة تجارية طبعنا لها'],
    ],
    supply: {
      title: 'ما تطلبه الشركات منا',
      intro: 'يمكن جمع أكثر من خدمة في طلب واحد بهوية موحّدة.',
      items: [
        { slug: 'boxes', text: 'علب المنتجات والوجبات والهدايا بالكميات التي يحتاجها التشغيل أو الإطلاق.' },
        { slug: 'cafe-packaging', text: 'أكواب وعلب وأكياس وملصقات بهوية واحدة لسلاسل المطاعم والمقاهي.' },
        { slug: 'company-print', text: 'بروفايلات وكتالوجات وتقارير سنوية وكتب مع التجليد.' },
        { slug: 'project-hoardings', text: 'أسوار المشاريع وتغطياتها واللوحات الإرشادية مع التركيب.' },
        { slug: 'stickers-labels', text: 'ملصقات وليبلات رول للمنتجات والعبوات.' },
        { slug: 'corporate-gifts', text: 'هدايا الشركات والأجندات، والطباعة والتطريز على الملابس الموحدة.' },
      ],
    },
    steps: {
      title: 'كيف يعمل التوريد المتكرر؟',
      items: [
        'ترسلون قائمة القطع والكميات التقريبية لكل شهر أو موسم.',
        'نرد بعرض سعر يوضّح الكميات ومواعيد التسليم.',
        'تعتمدون بروفة رقمية لكل قطعة قبل الإنتاج.',
        'ننتج الدفعة الأولى ونسلّمها بعد فحص الجودة.',
        'تطلبون الدفعات التالية عبر واتساب بالمواصفات المعتمدة نفسها.',
      ],
    },
    sectors: {
      title: 'حسب قطاعكم',
      intro: 'نقاط بداية لأكثر الطلبات شيوعاً في كل قطاع.',
      items: [
        { use: 'سلاسل المطاعم والمقاهي', pick: 'أكواب وعلب وأكياس وملصقات موحّدة لجميع الفروع.', slug: 'cafe-packaging' },
        { use: 'المقاولون والمطوّرون', pick: 'أسوار المشاريع واللوحات الإرشادية والتعريفية.', slug: 'project-hoardings' },
        { use: 'المصانع والموردون', pick: 'علب المنتجات والليبلات وكتالوجات المنتجات.', slug: 'boxes' },
        { use: 'العيادات والمجمعات الطبية', pick: 'المطبوعات الرسمية والملصقات واللوحات التعريفية.', slug: 'business-cards' },
        { use: 'منظمو المعارض والفعاليات', pick: 'رول أب وباك دروب ومطبوعات الفعالية.', slug: 'banners' },
        { use: 'إدارات التسويق والموارد البشرية', pick: 'التقارير والبروفايلات وهدايا الموظفين والعملاء.', slug: 'company-print' },
      ],
    },
    file: {
      title: 'بيانات المورّد',
      intro: 'المعلومات التي تطلبها إدارة المشتريات لتسجيل مورّد جديد.',
      labels: {
        legal: 'الاسم النظامي',
        cr: 'السجل التجاري',
        unified: 'الرقم الموحد للمنشأة',
        vat: 'الرقم الضريبي',
        address: 'العنوان',
        hours: 'ساعات العمل',
        phone: 'الهاتف وواتساب',
      },
      hours: 'من السبت إلى الخميس، من 9 صباحاً حتى 9 مساءً',
    },
    faqTitle: 'أسئلة شائعة من الشركات',
    faq: [
      {
        q: 'هل يمكن الاتفاق على توريد شهري للتغليف؟',
        a: 'نعم، أرسلوا القطع والكمية الشهرية التقريبية ومدن الفروع، ونرد بعرض سعر يوضّح الكميات ومواعيد التسليم.',
      },
      {
        q: 'هل تسلّمون لأكثر من فرع؟',
        a: 'نشحن إلى كافة مدن المملكة مع رقم تتبع لكل شحنة. اذكروا مواقع الفروع في الطلب لتحديد توزيع الكميات وتكلفة الشحن في العرض.',
      },
      {
        q: 'ما شروط الدفع للشركات؟',
        a: 'يتم الاتفاق على شروط الدفع ضمن عرض السعر حسب حجم الطلب وتكراره. اذكروا متطلبات إدارة المشتريات لديكم عند التواصل.',
      },
      {
        q: 'هل نحصل على عينة قبل الكمية الكاملة؟',
        a: 'نرسل بروفة رقمية لاعتمادها قبل كل طلب. وإذا كنتم تحتاجون عينة مطبوعة، فاذكروا ذلك في الطلب لنوضّح إمكانيتها وتكلفتها.',
      },
      {
        q: 'هل المنشأة مسجلة رسمياً؟',
        a: 'نعم، آرت زون للطباعة منشأة سعودية بسجل تجاري ورقم ضريبي، وبياناتها منشورة في هذه الصفحة.',
      },
    ],
    form: {
      title: 'طلب عرض سعر للشركات',
      sub: 'عبّئوا ما تعرفونه الآن. يفتح الطلب في واتساب وتضغطون إرسال، ويرد فريق المبيعات خلال ساعات العمل.',
      company: 'اسم الشركة',
      companyPh: 'مثال: شركة المثال التجارية',
      sector: 'القطاع',
      sectors: ['مطاعم ومقاهي', 'مقاولات وعقارات', 'مصنع أو مورّد', 'تجزئة ومتاجر', 'قطاع طبي', 'فعاليات ومعارض', 'جهة حكومية أو تعليمية', 'قطاع آخر'],
      needs: 'ما تحتاجونه (يمكن اختيار أكثر من خدمة)',
      needsOptions: ['علب وتغليف', 'أكواب وأكياس', 'كتالوجات ومطبوعات', 'أسوار مشاريع ولوحات', 'ملصقات وليبلات', 'هدايا وملابس موحدة'],
      type: 'نوع الطلب',
      types: ['توريد شهري', 'طلب موسمي', 'مشروع لمرة واحدة'],
      volume: 'الكمية التقريبية',
      volumePh: 'مثال: 10,000 علبة شهرياً',
      city: 'مدينة التسليم أو الفروع',
      cityPh: 'مثال: الدمام والرياض',
      notes: 'تفاصيل إضافية (اختياري)',
      notesPh: 'المقاسات، الموعد المطلوب، متطلبات إدارة المشتريات…',
      submit: 'إرسال طلب الشركات عبر واتساب',
      hint: 'بدون تسجيل. لا تُحفظ البيانات في الموقع، بل تظهر في رسالة واتساب التي ترسلونها.',
      preview: 'معاينة الطلب',
      code: 'B2B',
      empty: '—',
      msg: {
        greeting: 'السلام عليكم، طلب شركات جديد عبر موقعكم الإلكتروني:',
        company: 'الشركة',
        sector: 'القطاع',
        needs: 'المطلوب',
        type: 'نوع الطلب',
        volume: 'الكمية',
        city: 'التسليم',
        notes: 'تفاصيل',
        sep: '، ',
      },
    },
  },

  en: {
    crumb: 'For companies',
    h1: 'Print and packaging for companies, from one supplier in Dammam',
    summary:
      'Art Zone Printing in Dammam supplies companies, restaurants and contractors with the print, packaging and signs they need: boxes, cups and bags, catalogs and company profiles, project hoardings and wayfinding signs, and gifts and uniforms. Send your list of items with monthly or seasonal quantities and we reply with one quote and a delivery schedule.',
    ctaForm: 'Fill in a company request',
    ctaWa: 'Talk to the sales desk',
    stats: [
      ['2016', 'in business since'],
      ['500+', 'brands printed for'],
    ],
    supply: {
      title: 'What companies order from us',
      intro: 'Several services can go in one order, in one consistent brand.',
      items: [
        { slug: 'boxes', text: 'Product, food and gift boxes in the quantities your operation or launch needs.' },
        { slug: 'cafe-packaging', text: 'Cups, boxes, bags and stickers in one brand for restaurant and café chains.' },
        { slug: 'company-print', text: 'Company profiles, catalogs, annual reports and books, bound.' },
        { slug: 'project-hoardings', text: 'Project hoardings with printed graphics and wayfinding signs, installed.' },
        { slug: 'stickers-labels', text: 'Stickers and roll labels for products and packs.' },
        { slug: 'corporate-gifts', text: 'Corporate gifts and planners, plus printing and embroidery on uniforms.' },
      ],
    },
    steps: {
      title: 'How repeat supply works',
      items: [
        'Send the list of items and rough quantities per month or season.',
        'We reply with a quote that sets out quantities and delivery dates.',
        'You approve a digital proof of each item before production.',
        'We produce the first batch and deliver it after a quality check.',
        'You order the next batches on WhatsApp to the same approved specification.',
      ],
    },
    sectors: {
      title: 'By sector',
      intro: 'Starting points for the most common orders in each sector.',
      items: [
        { use: 'Restaurant and café chains', pick: 'Matching cups, boxes, bags and stickers for every branch.', slug: 'cafe-packaging' },
        { use: 'Contractors and developers', pick: 'Project hoardings, wayfinding and identification signs.', slug: 'project-hoardings' },
        { use: 'Factories and suppliers', pick: 'Product boxes, labels and product catalogs.', slug: 'boxes' },
        { use: 'Clinics and medical centres', pick: 'Official stationery, labels and identification signs.', slug: 'business-cards' },
        { use: 'Exhibition and event organisers', pick: 'Roll-ups, backdrops and event print.', slug: 'banners' },
        { use: 'Marketing and HR teams', pick: 'Reports, profiles, and gifts for staff and clients.', slug: 'company-print' },
      ],
    },
    file: {
      title: 'Supplier details',
      intro: 'The information a procurement team needs to register a new supplier.',
      labels: {
        legal: 'Registered name',
        cr: 'Commercial registration (CR)',
        unified: 'Unified establishment number',
        vat: 'VAT number',
        address: 'Address',
        hours: 'Working hours',
        phone: 'Phone and WhatsApp',
      },
      hours: 'Saturday to Thursday, 9 am to 9 pm',
    },
    faqTitle: 'Questions companies ask',
    faq: [
      {
        q: 'Can we agree a monthly packaging supply?',
        a: 'Yes. Send the items, the approximate monthly quantity and your branch cities, and we reply with a quote that sets out quantities and delivery dates.',
      },
      {
        q: 'Do you deliver to more than one branch?',
        a: 'We ship to every city in Saudi Arabia with tracking on every shipment. List your branch locations in the request so the quote covers the split and the shipping cost.',
      },
      {
        q: 'What are the payment terms for companies?',
        a: 'Payment terms are agreed in the quote, based on the size and frequency of the order. Tell us your procurement requirements when you get in touch.',
      },
      {
        q: 'Can we get a sample before the full run?',
        a: 'We send a digital proof for approval before every order. If you need a printed sample, say so in the request and we will confirm whether it is possible and what it costs.',
      },
      {
        q: 'Is the business officially registered?',
        a: 'Yes. Art Zone Printing is a Saudi establishment with a commercial registration and a VAT number, both published on this page.',
      },
    ],
    form: {
      title: 'Request a company quote',
      sub: 'Fill in what you know now. The request opens in WhatsApp, you press send, and the sales desk replies during working hours.',
      company: 'Company name',
      companyPh: 'e.g. Example Trading Co.',
      sector: 'Sector',
      sectors: ['Restaurants & cafés', 'Contracting & real estate', 'Factory or supplier', 'Retail', 'Medical', 'Events & exhibitions', 'Government or education', 'Other'],
      needs: 'What you need (choose any that apply)',
      needsOptions: ['Boxes & packaging', 'Cups & bags', 'Catalogs & print', 'Hoardings & signs', 'Stickers & labels', 'Gifts & uniforms'],
      type: 'Type of order',
      types: ['Monthly supply', 'Seasonal order', 'One-off project'],
      volume: 'Approximate quantity',
      volumePh: 'e.g. 10,000 boxes a month',
      city: 'Delivery city or branches',
      cityPh: 'e.g. Dammam and Riyadh',
      notes: 'More details (optional)',
      notesPh: 'Sizes, deadline, procurement requirements…',
      submit: 'Send company request on WhatsApp',
      hint: 'No account needed. Nothing is stored on this site; your details appear in the WhatsApp message you send.',
      preview: 'Request preview',
      code: 'B2B',
      empty: '—',
      msg: {
        greeting: 'Hello Art Zone, new company request from your website:',
        company: 'Company',
        sector: 'Sector',
        needs: 'Needs',
        type: 'Order type',
        volume: 'Quantity',
        city: 'Delivery',
        notes: 'Details',
        sep: ', ',
      },
    },
  },
}
