/* ===================================================================
   Service pages (/services/<slug>/) — one entry per product line.
   Plain data (no React) so the router and the prerender script can
   import it too.

   Copy rules:
   - Arabic in the formal register; the colloquial search term appears
     once in brackets next to the formal one (e.g. «(الكروت الشخصية)»).
   - Only facts the business has confirmed (see the home-page copy).
     No sizes, minimum quantities or prices until the plant supplies
     them — FAQ answers route those questions to WhatsApp instead.
   - `capTag` links the page to its card in the home capabilities grid.
   - `images` are file names from src/data/gallery.js: real job photos first,
     then illustrative ones (ILLUSTRATIVE) only where real photos are short.
   - Optional per-language blocks rendered by pages/Service.jsx:
     `kit`    {title, intro, items: [{slug, text}]} — a bundle of other
              services, each card linking to that service page;
     `picker` {title, intro, items: [{use, pick, slug?}]} — "which one
              suits you" rows, optionally linking to another service;
     `local`  {title, intro, items: [{use, pick, map?}]} — where the work is
              made and delivered (same row layout as picker; `map: true`
              adds the Google Maps link). Address and hours are the ones
              on the client's Google Business Profile.
   - `b2b: true` sends the second hero button to the company request form
     (/companies/#company-quote) instead of the home-page job ticket.
   =================================================================== */

export const SERVICES = [
  {
    slug: 'cafe-packaging',
    images: [
      'branded-paper-cups-cafe-collection',
      'kraft-food-box-ile-rousseau',
      'kraft-paper-bags-ile-rousseau',
      'ile-rousseau-cafe-illuminated-sign',
    ],
    related: ['signage', 'business-cards', 'banners'],
    ar: {
      name: 'مطبوعات وتغليف المقاهي والمطاعم',
      short: 'حزمة متكاملة للمقهى أو المطعم: أكواب وعلب وأكياس وملصقات بهوية واحدة من مصنع واحد.',
      title: 'تجهيز مطبوعات وتغليف المقاهي في الدمام — أكواب وبوكسات وأكياس واستيكرات | آرت زون',
      description: 'حزمة تغليف متكاملة للمقاهي والمطاعم في الدمام: أكواب ورقية سنقل ودبل، علب الوجبات والحلويات (البوكسات)، أكياس ورقية، وملصقات بالشعار، تُنتج بهوية موحّدة الألوان وتُشحن لكافة مدن المملكة.',
      h1: 'تجهيز مطبوعات وتغليف المقاهي والمطاعم في الدمام',
      summary: 'يجهّز مصنع آرت زون للطباعة في الدمام ما يحتاجه المقهى أو المطعم من مطبوعات وتغليف في طلب واحد: الأكواب الورقية والبلاستيكية، وعلب الوجبات والحلويات والقهوة، والأكياس الورقية، والملصقات (الاستيكرات) بالشعار. تُنتج جميعها في المصنع نفسه فتصلكم بهوية موحّدة الألوان، مع بروفة رقمية لاعتمادها قبل الطباعة، وشحن لكافة مدن المملكة.',
      kit: {
        title: 'محتويات الحزمة',
        intro: 'اختاروا القطع التي يحتاجها مشروعكم، وتُنتج جميعها بالهوية نفسها في طلب واحد.',
        items: [
          { slug: 'paper-cups', text: 'أكواب ورقية بجدار مفرد (سنقل) ومزدوج (دبل) للمشروبات الساخنة، وأكواب بلاستيكية شفافة للباردة، مع أكمام عازلة مطبوعة.' },
          { slug: 'boxes', text: 'علب الوجبات والحلويات (بوكسات الحلا) وعلب القهوة، من الكرتون أو ورق الكرافت الطبيعي.' },
          { slug: 'paper-bags', text: 'أكياس كرافت بدون مقابض للطلبات الخارجية، وأكياس بمقابض لمنتجات المقهى والهدايا.' },
          { slug: 'stickers-labels', text: 'ملصقات بالشعار لإغلاق العلب والأكياس، وملصقات مقاومة للماء للعبوات التي تُحفظ في الثلاجة.' },
          { slug: 'signage', text: 'لوحة المحل المضيئة بحروف بارزة، لتكتمل هوية المقهى من الواجهة إلى الكوب.' },
        ],
      },
      options: [
        'حزمة متكاملة من الأكواب والعلب والأكياس والملصقات بهوية واحدة',
        'أكواب ورقية سنقل ودبل وأكواب بلاستيكية شفافة',
        'علب الوجبات والحلويات والقهوة',
        'أكياس ورقية للطلبات الخارجية والمنتجات',
        'ملصقات بالشعار للعلب والأكياس والعبوات',
      ],
      local: {
        title: 'مصنع تغليف للمقاهي والمطاعم في المنطقة الشرقية',
        intro: 'تُطبع الأكواب والعلب والأكياس والملصقات في مصنع آرت زون للطباعة بحي البادية في الدمام، ثم تُسلَّم للمقاهي والمطاعم في المنطقة الشرقية أو تُشحن إلى بقية مدن المملكة.',
        items: [
          { use: 'موقع المصنع', pick: 'شارع 18، حي البادية، الدمام 32243.', map: true },
          { use: 'ساعات العمل', pick: 'من السبت إلى الخميس، من 9 صباحاً حتى 9 مساءً.' },
          { use: 'المنطقة الشرقية', pick: 'نخدم المقاهي والمطاعم ومحلات الحلويات في الدمام والخبر والظهران والقطيف والجبيل والأحساء.' },
          { use: 'بقية مدن المملكة', pick: 'نشحن حزمة التغليف كاملة إلى الرياض وجدة وكافة المدن، مع رقم تتبع لكل شحنة.' },
        ],
      },
      materials: [
        'أحبار آمنة ومعتمدة لعبوات الأغذية',
        'ورق كرافت طبيعي وكرتون',
        'أحبار صديقة للبيئة للأكياس الورقية',
        'ألوان هوية متطابقة بين جميع القطع',
      ],
      audience: [
        'المقاهي الجديدة قبل الافتتاح',
        'المقاهي المختصة ومحامص القهوة',
        'المطاعم وخدمات الطلبات الخارجية',
        'محلات الحلويات',
      ],
      faq: [
        {
          q: 'ماذا تشمل حزمة مطبوعات وتغليف المقهى؟',
          a: 'تشمل الأكواب الورقية والبلاستيكية، وعلب الوجبات والحلويات والقهوة، والأكياس الورقية، والملصقات بالشعار، ويمكن إضافة لوحة المحل. تختارون القطع التي تحتاجونها فقط.',
        },
        {
          q: 'هل يمكن طلب الأكواب والعلب والأكياس في طلب واحد؟',
          a: 'نعم، تُنتج الأكواب والعلب والأكياس في المصنع نفسه، فتصلكم بهوية متطابقة الألوان في طلب واحد، بعد اعتمادكم البروفة الرقمية لكل قطعة.',
        },
        {
          q: 'ما أقل كمية يمكن طلبها؟',
          a: 'تختلف أقل كمية حسب كل قطعة ومقاسها وطريقة طباعتها. أرسلوا قائمة القطع والكميات التقريبية عبر واتساب، ونزوّدكم بالحد الأدنى لكل قطعة وعرض السعر خلال ساعات العمل.',
        },
        {
          q: 'متى أبدأ الطلب قبل موعد افتتاح المقهى؟',
          a: 'تختلف مدة التنفيذ حسب القطع والكميات والتشطيبات، ويبدأ الإنتاج فور اعتماد البروفة. ننصح بالتواصل مبكراً وإرسال موعد الافتتاح مع الطلب، ونحدد لكم موعد التسليم بدقة مع عرض السعر.',
        },
        {
          q: 'هل تجهّزون التصميم من شعار المقهى؟',
          a: 'نعم، يجهّز فريق التدقيق الفني ملفات الطباعة لكل قطعة من شعاركم وهويتكم، ويرسل بروفة رقمية لاعتمادها قبل بدء الإنتاج.',
        },
        {
          q: 'هل الأحبار والخامات مناسبة للأطعمة والمشروبات؟',
          a: 'نعم، تُطبع الأكواب بأحبار آمنة ومعتمدة لعبوات الأغذية، وتُستخدم في علب الطعام خامات مخصصة للتغليف الغذائي.',
        },
        {
          q: 'هل لديكم مصنع تغليف للمقاهي والمطاعم في المنطقة الشرقية؟',
          a: 'نعم، يقع مصنع آرت زون للطباعة في شارع 18 بحي البادية في الدمام، وتُطبع فيه الأكواب والعلب والأكياس والملصقات. ونسلّم الطلبات في الخبر والظهران وبقية مدن المنطقة الشرقية، ونشحن إلى كافة مدن المملكة مع رقم تتبع لكل شحنة.',
        },
      ],
    },
    en: {
      name: 'Café & Restaurant Packaging',
      short: 'One bundle for your café or restaurant: cups, boxes, bags and stickers in one brand, from one plant.',
      title: 'Café Packaging & Print in Dammam — Cups, Boxes, Bags & Stickers | Art Zone',
      description: 'A complete packaging bundle for cafés and restaurants in Dammam: single and double-wall paper cups, food and dessert boxes, paper bags and logo stickers, colour-matched and delivered across Saudi Arabia.',
      h1: 'Café and restaurant packaging in Dammam',
      summary: 'Art Zone Printing makes everything a café or restaurant needs to print and pack in one order at its plant in Dammam: paper and plastic cups, food, dessert and coffee boxes, paper bags and logo stickers. Everything is produced on the same floor, so it arrives colour-matched. You approve a digital proof before anything is printed, and we deliver to every city in Saudi Arabia.',
      kit: {
        title: "What's in the pack",
        intro: 'Pick the items your business needs; all of them are produced in the same brand, in one order.',
        items: [
          { slug: 'paper-cups', text: 'Single-wall and double-wall paper cups for hot drinks, clear plastic cups for cold drinks, and printed cup sleeves.' },
          { slug: 'boxes', text: 'Food, dessert and coffee boxes in board or natural kraft.' },
          { slug: 'paper-bags', text: 'Handle-less kraft bags for takeaway, and bags with handles for retail products and gifts.' },
          { slug: 'stickers-labels', text: 'Logo stickers to seal boxes and bags, and waterproof labels for packs kept in the fridge.' },
          { slug: 'signage', text: 'An illuminated shop sign with raised letters, so the brand runs from the front of the shop to the cup.' },
        ],
      },
      options: [
        'A complete bundle of cups, boxes, bags and stickers in one brand',
        'Single and double-wall paper cups and clear plastic cups',
        'Food, dessert and coffee boxes',
        'Paper bags for takeaway and products',
        'Logo stickers for boxes, bags and packs',
      ],
      local: {
        title: 'Café and restaurant packaging made in the Eastern Province',
        intro: 'Cups, boxes, bags and stickers are printed at the Art Zone Printing plant in Al Badiyah, Dammam, then delivered to cafés and restaurants across the Eastern Province or shipped to the rest of Saudi Arabia.',
        items: [
          { use: 'Plant location', pick: '18th Street, Al Badiyah, Dammam 32243.', map: true },
          { use: 'Working hours', pick: 'Saturday to Thursday, 9 am to 9 pm.' },
          { use: 'Eastern Province', pick: 'We serve cafés, restaurants and dessert shops in Dammam, Al Khobar, Dhahran, Qatif, Jubail and Al Ahsa.' },
          { use: 'Rest of Saudi Arabia', pick: 'We ship the whole packaging bundle to Riyadh, Jeddah and every other city, with tracking on every shipment.' },
        ],
      },
      materials: [
        'Food-safe inks approved for food packaging',
        'Natural kraft and board',
        'Eco-friendly inks for paper bags',
        'Brand colours matched across every item',
      ],
      audience: [
        'New cafés getting ready to open',
        'Specialty cafés and coffee roasters',
        'Restaurants and takeaway services',
        'Dessert shops',
      ],
      faq: [
        {
          q: 'What is in the café packaging bundle?',
          a: 'Paper and plastic cups, food, dessert and coffee boxes, paper bags and logo stickers, with a shop sign as an option. You choose only the items you need.',
        },
        {
          q: 'Can I order cups, boxes and bags in one order?',
          a: 'Yes. Cups, boxes and bags are produced on the same floor, so they arrive colour-matched in one order, after you approve a digital proof of each item.',
        },
        {
          q: 'What is the minimum order?',
          a: 'It depends on each item, its size and print method. Send the list of items and rough quantities on WhatsApp and we will reply with the minimum for each item and a quote during working hours.',
        },
        {
          q: 'How early should I order before my café opens?',
          a: 'Lead time depends on the items, quantities and finishes, and production starts as soon as you approve the proof. Contact us early and include your opening date; we confirm the delivery date with the quote.',
        },
        {
          q: 'Can you prepare the designs from my café logo?',
          a: 'Yes. Our prepress team prepares the print file for every item from your logo and brand, and sends a digital proof for approval before production.',
        },
        {
          q: 'Are the inks and materials suitable for food and drinks?',
          a: 'Yes. Cups are printed with food-safe inks approved for food packaging, and food boxes use materials made for food packaging.',
        },
        {
          q: 'Do you have a café and restaurant packaging plant in the Eastern Province?',
          a: 'Yes. The Art Zone Printing plant is on 18th Street in Al Badiyah, Dammam, where cups, boxes, bags and stickers are printed. We deliver across Al Khobar, Dhahran and the rest of the Eastern Province, and ship to every city in Saudi Arabia with tracking on every shipment.',
        },
      ],
    },
  },

  {
    slug: 'paper-cups',
    capTag: '02',
    images: [
      'branded-paper-cups-cafe-collection',
      'double-wall-paper-cup-floral-print',
      'hot-cup-with-lid-ile-rousseau',
      'clear-plastic-cup-ile-rousseau',
    ],
    related: ['cafe-packaging', 'boxes', 'paper-bags'],
    ar: {
      name: 'طباعة الأكواب الورقية والبلاستيكية',
      short: 'أكواب ورقية بجدار مفرد ومزدوج (دبل) وأكواب بلاستيكية شفافة، مطبوعة بهوية المقهى أو المطعم.',
      title: 'طباعة أكواب ورقية بالشعار في الدمام — سنقل ودبل وبلاستيك | آرت زون',
      description: 'طباعة الأكواب الورقية والبلاستيكية بشعار المقهى أو المطعم في الدمام: أكواب سنقل ودبل للمشروبات الساخنة وأكواب شفافة للباردة، مع بروفة رقمية وشحن لكافة مدن المملكة.',
      h1: 'طباعة الأكواب الورقية بالشعار في الدمام',
      summary: 'يطبع مصنع آرت زون للطباعة في الدمام الأكواب الورقية والبلاستيكية بشعار المقهى أو المطعم وبكافة الأحجام: أكواب بجدار مفرد (سنقل)، وأكواب مزدوجة الجدار (دبل) عازلة للحرارة، وأكواب بلاستيكية شفافة للمشروبات الباردة. نُرسل بروفة رقمية لاعتمادها قبل الطباعة، ونشحن لكافة مدن المملكة.',
      options: [
        'أكواب ورقية بجدار مفرد (سنقل) للمشروبات الساخنة',
        'أكواب ورقية مزدوجة الجدار (أكواب دبل) عازلة للحرارة',
        'أكواب بلاستيكية شفافة للمشروبات الباردة مع الأغطية',
        'أكمام عازلة مطبوعة للأكواب',
        'طباعة بلون الهوية أو طباعة كاملة الألوان',
      ],
      local: {
        title: 'مطبعة أكواب ورقية في الدمام: من المصنع مباشرة',
        intro: 'تُطبع الأكواب الورقية والبلاستيكية بشعاركم في مصنع آرت زون للطباعة بحي البادية في الدمام، ثم تُسلَّم في المنطقة الشرقية أو تُشحن إلى بقية مدن المملكة.',
        items: [
          { use: 'موقع المصنع', pick: 'شارع 18، حي البادية، الدمام 32243.', map: true },
          { use: 'ساعات العمل', pick: 'من السبت إلى الخميس، من 9 صباحاً حتى 9 مساءً.' },
          { use: 'المنطقة الشرقية', pick: 'نطبع أكواب المقاهي والمطاعم في الدمام والخبر والظهران والقطيف والجبيل والأحساء.' },
          { use: 'بقية مدن المملكة', pick: 'نشحن الأكواب إلى الرياض وجدة وكافة المدن، مع رقم تتبع لكل شحنة.' },
        ],
      },
      materials: [
        'ورق مخصص لأكواب المشروبات الساخنة والباردة',
        'أحبار آمنة ومعتمدة لعبوات الأغذية',
        'طباعة على كامل محيط الكوب',
      ],
      audience: [
        'المقاهي المختصة ومحامص القهوة',
        'المطاعم وخدمات الطلبات الخارجية',
        'الفعاليات والمعارض',
        'الشركات لخدمات الضيافة الداخلية',
      ],
      faq: [
        {
          q: 'ما الفرق بين الكوب السنقل والكوب الدبل؟',
          a: 'الكوب السنقل مصنوع من جدار ورقي واحد، ويُستخدم عادةً مع كمّ عازل عند تقديم المشروبات الساخنة. أما الكوب الدبل فمكوّن من جدارين يعزلان الحرارة، فيُمسك مباشرة دون كمّ إضافي ويمنح ملمساً أفخم لهوية المقهى.',
        },
        {
          q: 'هل الأحبار المستخدمة آمنة على المشروبات؟',
          a: 'نعم، تُطبع الأكواب بأحبار آمنة ومعتمدة لعبوات الأغذية.',
        },
        {
          q: 'ما أقل كمية يمكن طلبها؟',
          a: 'تختلف أقل كمية حسب نوع الكوب ومقاسه وطريقة الطباعة. أرسلوا لنا النوع والمقاس والكمية التقريبية عبر واتساب، ونزوّدكم بالحد الأدنى وعرض السعر خلال ساعات العمل.',
        },
        {
          q: 'هل تتوفر خدمة تصميم الكوب؟',
          a: 'نعم، يجهّز فريق التدقيق الفني ملف الطباعة من شعاركم أو فكرتكم، ويُرسل بروفة رقمية لاعتمادكم قبل بدء الإنتاج.',
        },
        {
          q: 'هل توصلون الأكواب إلى الخبر والظهران وخارج الدمام؟',
          a: 'نعم، نسلّم الطلبات في الخبر والظهران وبقية مدن المنطقة الشرقية، ونشحن إلى كافة مدن ومحافظات المملكة مع رقم تتبع لكل شحنة.',
        },
      ],
    },
    en: {
      name: 'Paper & Plastic Cup Printing',
      short: 'Single-wall and double-wall paper cups and clear plastic cups, printed with your café or restaurant brand.',
      title: 'Custom Printed Paper Cups in Dammam — Single & Double Wall | Art Zone',
      description: 'Branded paper and plastic cup printing in Dammam: single-wall and double-wall hot cups and clear cold cups, with a digital proof first and delivery across Saudi Arabia.',
      h1: 'Custom printed paper cups in Dammam',
      summary: 'Art Zone Printing prints paper and plastic cups with your café or restaurant logo at its plant in Dammam, in every size: single-wall cups, insulated double-wall cups for hot drinks, and clear plastic cups for cold drinks. You approve a digital proof before anything is printed, and we deliver to every city in Saudi Arabia.',
      options: [
        'Single-wall paper cups for hot drinks',
        'Insulated double-wall paper cups',
        'Clear plastic cups with lids for cold drinks',
        'Printed cup sleeves',
        'Brand-colour or full-colour printing',
      ],
      local: {
        title: 'Paper cup printing in Dammam, straight from the plant',
        intro: 'Paper and plastic cups are printed with your logo at the Art Zone Printing plant in Al Badiyah, Dammam, then delivered across the Eastern Province or shipped to the rest of Saudi Arabia.',
        items: [
          { use: 'Plant location', pick: '18th Street, Al Badiyah, Dammam 32243.', map: true },
          { use: 'Working hours', pick: 'Saturday to Thursday, 9 am to 9 pm.' },
          { use: 'Eastern Province', pick: 'We print cups for cafés and restaurants in Dammam, Al Khobar, Dhahran, Qatif, Jubail and Al Ahsa.' },
          { use: 'Rest of Saudi Arabia', pick: 'We ship cups to Riyadh, Jeddah and every other city, with tracking on every shipment.' },
        ],
      },
      materials: [
        'Cup board made for hot and cold drinks',
        'Food-safe inks approved for food packaging',
        'Wrap-around print on the full cup',
      ],
      audience: [
        'Specialty cafés and coffee roasters',
        'Restaurants and takeaway services',
        'Events and exhibitions',
        'Companies, for in-house hospitality',
      ],
      faq: [
        {
          q: 'What is the difference between single-wall and double-wall cups?',
          a: 'A single-wall cup has one paper wall and is usually served with a sleeve for hot drinks. A double-wall cup has two walls that insulate the heat, so it can be held without a sleeve and feels more premium in the hand.',
        },
        {
          q: 'Are the inks safe for drinks?',
          a: 'Yes. Cups are printed with food-safe inks approved for food packaging.',
        },
        {
          q: 'What is the minimum order?',
          a: 'It depends on the cup type, size and print method. Send us the type, size and rough quantity on WhatsApp and we will reply with the minimum and a quote during working hours.',
        },
        {
          q: 'Can you design the cup?',
          a: 'Yes. Our prepress team prepares the print file from your logo or idea and sends a digital proof for approval before production.',
        },
        {
          q: 'Do you deliver cups to Al Khobar, Dhahran and outside Dammam?',
          a: 'Yes. We deliver across Al Khobar, Dhahran and the rest of the Eastern Province, and ship to every city in Saudi Arabia with tracking on every shipment.',
        },
      ],
    },
  },

  {
    slug: 'boxes',
    capTag: '03',
    images: ['kraft-food-box-ile-rousseau', 'boxes-food-kraft', 'boxes-rigid-gift'],
    related: ['cafe-packaging', 'paper-bags', 'corporate-gifts'],
    ar: {
      name: 'طباعة العلب والبوكسات',
      short: 'علب الوجبات والحلويات والقهوة، علب الشحن، والعلب الفاخرة من الكرتون المقوى والفوركس والأكريليك.',
      title: 'طباعة علب وبوكسات بالشعار في الدمام — مطاعم وحلويات وهدايا | آرت زون',
      description: 'تصنيع وطباعة العلب والبوكسات في الدمام: علب الوجبات والحلويات والقهوة، علب الشحن من الكرتون المضلّع، والعلب الفاخرة هارد كفر وفوركس وأكريليك، مع الشحن لكافة مناطق المملكة.',
      h1: 'طباعة العلب والبوكسات بالشعار في الدمام',
      summary: 'يصمّم مصنع آرت زون للطباعة في الدمام ويطبع علب التغليف بكافة أنواعها: علب الوجبات والحلويات والقهوة للمطاعم والمقاهي، وعلب الشحن من الكرتون المضلّع، والعلب الفاخرة من الكرتون المقوى (هارد كفر) والفوركس والأكريليك للهدايا والمنتجات، مع تشطيبات البصمة والسلوفان، وشحن لكافة مدن المملكة.',
      options: [
        'علب الوجبات والحلويات (بوكسات الحلا) وعلب القهوة',
        'علب الشحن والتوصيل من الكرتون المضلّع',
        'العلب الفاخرة من الكرتون المقوى (هارد كفر)',
        'علب الفوركس والأكريليك للعرض والإهداء',
        'تغليف العبايات والمنتجات للمشاريع المنزلية بكميات مرنة',
      ],
      picker: {
        title: 'أي علبة تناسب منتجكم؟',
        intro: 'اختيار العلبة يبدأ من استخدامها. هذه أكثر الطلبات شيوعاً، ويساعدكم فريق المبيعات في اختيار الأنسب عبر واتساب.',
        items: [
          { use: 'وجبات المطاعم والطلبات الخارجية', pick: 'علب الوجبات من الكرتون أو ورق الكرافت الطبيعي، مع أكياس ورقية بدون مقابض بالهوية نفسها.', slug: 'cafe-packaging' },
          { use: 'الحلويات (بوكسات الحلا)', pick: 'علب حلويات مطبوعة بالشعار، مع ملصق بالشعار لإغلاق العلبة.', slug: 'stickers-labels' },
          { use: 'القهوة والمحامص', pick: 'علب القهوة المطبوعة بهوية المقهى أو المحمصة، وتُطلب مع الأكواب لتصل بألوان متطابقة.', slug: 'paper-cups' },
          { use: 'الشحن والمتاجر الإلكترونية', pick: 'علب الشحن والتوصيل من الكرتون المضلّع، مطبوعة بالشعار.' },
          { use: 'الهدايا والمنتجات الفاخرة', pick: 'علب الكرتون المقوى (هارد كفر) بالبصمة الحرارية أو السلوفان المخملي، أو علب الفوركس والأكريليك للعرض.', slug: 'corporate-gifts' },
          { use: 'المشاريع المنزلية والعبايات', pick: 'بكجات العبايات والمنتجات بكميات إنتاج مرنة.' },
        ],
      },
      local: {
        title: 'مطبعة بوكسات في الدمام: من المصنع مباشرة',
        intro: 'تُصمَّم العلب وقوالب القص وتُطبع وتُشطَّب في مصنع آرت زون للطباعة بحي البادية في الدمام، ثم تُسلَّم في المنطقة الشرقية أو تُشحن إلى بقية مدن المملكة.',
        items: [
          { use: 'موقع المصنع', pick: 'شارع 18، حي البادية، الدمام 32243.', map: true },
          { use: 'ساعات العمل', pick: 'من السبت إلى الخميس، من 9 صباحاً حتى 9 مساءً.' },
          { use: 'المنطقة الشرقية', pick: 'نخدم المطاعم والمقاهي والمتاجر في الدمام والخبر والظهران والقطيف والجبيل والأحساء.' },
          { use: 'بقية مدن المملكة', pick: 'نشحن العلب إلى الرياض وجدة وكافة المدن، مع رقم تتبع لكل شحنة.' },
        ],
      },
      materials: [
        'كرتون مضلّع ومقوى',
        'ورق كرافت طبيعي',
        'سلوفان مخملي ناعم الملمس',
        'بصمة حرارية وفويل هولوغرافي',
        'قص وتشكيل حسب المقاس (دايكت)',
      ],
      audience: [
        'المطاعم والمقاهي ومحلات الحلويات',
        'المتاجر الإلكترونية والمشاريع المنزلية',
        'العلامات التجارية لتغليف المنتجات',
        'الشركات لعلب الهدايا المؤسسية',
      ],
      faq: [
        {
          q: 'أين تقع مطبعة البوكسات في الدمام؟',
          a: 'يقع مصنع آرت زون للطباعة في شارع 18 بحي البادية في الدمام، ويستقبلكم من السبت إلى الخميس من 9 صباحاً حتى 9 مساءً. ويمكنكم إرسال طلبكم عبر واتساب دون الحاجة إلى الزيارة.',
        },
        {
          q: 'هل يمكن تنفيذ علبة بمقاس خاص؟',
          a: 'نعم، نصمّم قالب القص حسب مقاس منتجكم، ونرسل بروفة رقمية للتصميم قبل الإنتاج.',
        },
        {
          q: 'هل تطبعون كميات صغيرة للمشاريع المنزلية؟',
          a: 'نعم، ندعم المشاريع المنزلية والناشئة بكميات إنتاج مرنة لعلب التغليف وبكجات العبايات والمنتجات. أرسلوا الكمية المطلوبة عبر واتساب لنؤكد الحد الأدنى للعلبة المختارة.',
        },
        {
          q: 'ما التشطيبات المتاحة للعلب الفاخرة؟',
          a: 'تشمل التشطيبات البصمة الحرارية الذهبية والفضية والهولوغرافي، والسلوفان المخملي، واليوﭬي الموضعي، إضافة إلى القص والتشكيل حسب التصميم.',
        },
        {
          q: 'كم تستغرق مدة التنفيذ؟',
          a: 'تختلف المدة حسب نوع العلبة والكمية والتشطيب، ويبدأ الإنتاج فور اعتماد البروفة. نحدد لكم موعد التسليم بدقة مع عرض السعر.',
        },
        {
          q: 'ما المعلومات المطلوبة للحصول على عرض سعر للعلب؟',
          a: 'نوع العلبة واستخدامها، ومقاس المنتج أو المقاس التقريبي للعلبة، والكمية، والشعار أو ملف التصميم، وموعد التسليم المطلوب. أرسلوها عبر واتساب، ويرد فريق المبيعات خلال ساعات العمل.',
        },
        {
          q: 'هل يمكن طلب العلب مع الأكواب والأكياس بهوية واحدة؟',
          a: 'نعم، تُنتج العلب والأكواب والأكياس في المصنع نفسه، فتصلكم بهوية متطابقة الألوان في طلب واحد.',
        },
        {
          q: 'هل تصمّمون العلبة من الشعار؟',
          a: 'نعم، يجهّز فريق التدقيق الفني تصميم العلبة وقالب القص من شعاركم ومقاس منتجكم، ويرسل بروفة رقمية لاعتمادها قبل الإنتاج.',
        },
        {
          q: 'هل توصلون العلب إلى الخبر والظهران وخارج الدمام؟',
          a: 'نعم، نسلّم الطلبات في الخبر والظهران وبقية مدن المنطقة الشرقية، ونشحن إلى كافة مدن ومحافظات المملكة مع رقم تتبع لكل شحنة.',
        },
      ],
    },
    en: {
      name: 'Box & Packaging Printing',
      short: 'Food, dessert and coffee boxes, shipping boxes, and premium rigid, Forex and acrylic boxes.',
      title: 'Custom Printed Boxes in Dammam — Food, Dessert & Gift Boxes | Art Zone',
      description: 'Custom box printing in Dammam: food, dessert and coffee boxes, corrugated shipping boxes, and premium rigid, Forex and acrylic boxes, delivered across Saudi Arabia.',
      h1: 'Custom printed boxes in Dammam',
      summary: 'Art Zone Printing designs and prints every kind of box at its plant in Dammam: food, dessert and coffee boxes for restaurants and cafés, corrugated shipping boxes, and premium rigid (hardcover), Forex and acrylic boxes for gifts and products, finished with foil and lamination and delivered to every city in Saudi Arabia.',
      options: [
        'Food, dessert and coffee boxes',
        'Corrugated shipping and delivery boxes',
        'Premium rigid (hardcover) boxes',
        'Forex and acrylic display and gift boxes',
        'Abaya and product packaging for home businesses, in flexible quantities',
      ],
      picker: {
        title: 'Which box suits your product?',
        intro: 'Choosing a box starts with how it will be used. These are the most common orders, and the sales desk can help you choose on WhatsApp.',
        items: [
          { use: 'Restaurant meals and takeaway', pick: 'Food boxes in board or natural kraft, with handle-less paper bags in the same brand.', slug: 'cafe-packaging' },
          { use: 'Desserts and pastries', pick: 'Printed dessert boxes, sealed with a logo sticker.', slug: 'stickers-labels' },
          { use: 'Coffee and roasters', pick: 'Coffee boxes printed in your café or roastery brand, ordered with your cups so the colours match.', slug: 'paper-cups' },
          { use: 'Shipping and online stores', pick: 'Corrugated shipping and delivery boxes printed with your logo.' },
          { use: 'Gifts and premium products', pick: 'Rigid (hardcover) boxes with hot foil or soft-touch laminate, or Forex and acrylic display boxes.', slug: 'corporate-gifts' },
          { use: 'Home businesses and abayas', pick: 'Abaya and product packaging in flexible quantities.' },
        ],
      },
      local: {
        title: 'A box printing company in Dammam, straight from the plant',
        intro: 'Boxes and their cutting dies are designed, printed and finished at the Art Zone Printing plant in Al Badiyah, Dammam, then delivered across the Eastern Province or shipped to the rest of Saudi Arabia.',
        items: [
          { use: 'Plant location', pick: '18th Street, Al Badiyah, Dammam 32243.', map: true },
          { use: 'Working hours', pick: 'Saturday to Thursday, 9 am to 9 pm.' },
          { use: 'Eastern Province', pick: 'We serve restaurants, cafés and shops in Dammam, Al Khobar, Dhahran, Qatif, Jubail and Al Ahsa.' },
          { use: 'Rest of Saudi Arabia', pick: 'We ship boxes to Riyadh, Jeddah and every other city, with tracking on every shipment.' },
        ],
      },
      materials: [
        'Corrugated and rigid board',
        'Natural kraft',
        'Soft-touch laminate',
        'Hot foil and holographic foil',
        'Die-cut to your size',
      ],
      audience: [
        'Restaurants, cafés and dessert shops',
        'Online stores and home businesses',
        'Brands packaging their products',
        'Companies ordering corporate gift boxes',
      ],
      faq: [
        {
          q: 'Where is your box printing plant in Dammam?',
          a: 'The Art Zone Printing plant is on 18th Street in Al Badiyah, Dammam, open Saturday to Thursday from 9 am to 9 pm. You can also place the whole order on WhatsApp without visiting.',
        },
        {
          q: 'Can you make a box in a custom size?',
          a: 'Yes. We build the cutting die around your product and send a digital proof of the design before production.',
        },
        {
          q: 'Do you print small runs for home businesses?',
          a: 'Yes. We support home businesses and startups with flexible quantities for boxes, abaya packaging and product packaging. Send the quantity on WhatsApp and we will confirm the minimum for the box you chose.',
        },
        {
          q: 'Which finishes are available for premium boxes?',
          a: 'Gold, silver and holographic hot foil, soft-touch laminate and spot UV, plus die-cutting to the shape of your design.',
        },
        {
          q: 'How long does production take?',
          a: 'It depends on the box type, quantity and finish. Production starts as soon as you approve the proof, and we confirm the delivery date with the quote.',
        },
        {
          q: 'What do you need from me for a box quote?',
          a: 'The box type and what it is for, your product size or the rough box size, the quantity, your logo or design file, and the delivery date you need. Send them on WhatsApp and the sales desk replies during working hours.',
        },
        {
          q: 'Can boxes be ordered together with cups and bags in one brand?',
          a: 'Yes. Boxes, cups and bags are produced on the same floor, so they arrive colour-matched in one order.',
        },
        {
          q: 'Can you design the box from my logo?',
          a: 'Yes. Our prepress team prepares the box design and cutting die from your logo and product size, and sends a digital proof for approval before production.',
        },
        {
          q: 'Do you deliver boxes to Al Khobar, Dhahran and outside Dammam?',
          a: 'Yes. We deliver across Al Khobar, Dhahran and the rest of the Eastern Province, and ship to every city in Saudi Arabia with tracking on every shipment.',
        },
      ],
    },
  },

  {
    slug: 'paper-bags',
    capTag: '04',
    images: ['kraft-paper-bags-ile-rousseau', 'bags-handles', 'bags-takeaway'],
    related: ['cafe-packaging', 'boxes', 'paper-cups'],
    ar: {
      name: 'طباعة الأكياس الورقية',
      short: 'أكياس ورقية بمقابض أو بدونها بكافة المقاسات، مطبوعة بأحبار صديقة للبيئة.',
      title: 'مصنع أكياس ورقية في الدمام — طباعة أكياس كرافت بالشعار بمقابض وبدون | آرت زون',
      description: 'تصنيع وطباعة الأكياس الورقية بالشعار في الدمام للمطاعم والمقاهي والمتاجر والمتاجر الإلكترونية: أكياس كرافت بمقابض أو بدونها بكافة المقاسات، بأحبار صديقة للبيئة، مع بروفة رقمية وشحن لكافة مدن المملكة.',
      h1: 'طباعة الأكياس الورقية بالشعار في الدمام',
      summary: 'يصنّع مصنع آرت زون للطباعة في الدمام الأكياس الورقية ويطبعها بهوية علامتكم للمطاعم والمقاهي والمتاجر ومحلات التجزئة، بكافة المقاسات، بمقابض أو بدونها، وبأحبار صديقة للبيئة، مع شحن الطلبات لكافة مدن المملكة.',
      options: [
        'أكياس ورقية بمقابض للمتاجر والهدايا',
        'أكياس ورقية بدون مقابض للمطاعم والطلبات الخارجية',
        'أكياس بكافة المقاسات حسب المنتج',
        'طباعة بلون الهوية أو بعدة ألوان',
      ],
      picker: {
        title: 'أي كيس يناسب نشاطكم؟',
        intro: 'اختيار الكيس يبدأ من استخدامه. هذه أكثر الطلبات شيوعاً، ويساعدكم فريق المبيعات في اختيار المقاس المناسب عبر واتساب.',
        items: [
          { use: 'المطاعم والطلبات الخارجية', pick: 'أكياس كرافت بدون مقابض، تُطلب مع علب الوجبات لتصل بالهوية نفسها.', slug: 'boxes' },
          { use: 'المقاهي', pick: 'أكياس بدون مقابض للطلبات الخارجية، وأكياس بمقابض لمنتجات المقهى، مع الأكواب والملصقات بالألوان نفسها.', slug: 'cafe-packaging' },
          { use: 'المتاجر ومحلات التجزئة', pick: 'أكياس بمقابض بمقاس منتجاتكم، مطبوعة بلون الهوية أو بعدة ألوان.' },
          { use: 'المتاجر الإلكترونية والمشاريع المنزلية', pick: 'أكياس بالشعار تُرسل مع الطلبات، وتُطلب مع علب الشحن والملصقات.', slug: 'stickers-labels' },
          { use: 'الهدايا والفعاليات', pick: 'أكياس بمقابض للهدايا والتوزيعات، مع علب الهدايا بالهوية نفسها.', slug: 'corporate-gifts' },
        ],
      },
      local: {
        title: 'مصنع أكياس ورقية في الدمام',
        intro: 'تُصنَّع الأكياس الورقية وتُطبع بشعاركم في مصنع آرت زون للطباعة بحي البادية في الدمام، ثم تُسلَّم في المنطقة الشرقية أو تُشحن إلى بقية مدن المملكة.',
        items: [
          { use: 'موقع المصنع', pick: 'شارع 18، حي البادية، الدمام 32243.', map: true },
          { use: 'ساعات العمل', pick: 'من السبت إلى الخميس، من 9 صباحاً حتى 9 مساءً.' },
          { use: 'المنطقة الشرقية', pick: 'نخدم المطاعم والمقاهي والمتاجر في الدمام والخبر والظهران والقطيف والجبيل والأحساء.' },
          { use: 'بقية مدن المملكة', pick: 'نشحن الأكياس للمتاجر والمتاجر الإلكترونية في الرياض وجدة وكافة المدن، مع رقم تتبع لكل شحنة.' },
        ],
      },
      materials: [
        'ورق كرافت طبيعي',
        'أحبار صديقة للبيئة',
      ],
      audience: [
        'المطاعم والمقاهي',
        'المتاجر ومحلات التجزئة',
        'المشاريع المنزلية والمتاجر الإلكترونية',
        'الفعاليات والهدايا',
      ],
      faq: [
        {
          q: 'هل تتوفر أكياس بمقابض وبدون مقابض؟',
          a: 'نعم، نصنّع الأكياس الورقية بمقابض أو بدونها حسب الاستخدام، بكافة المقاسات.',
        },
        {
          q: 'ما أقل كمية لطباعة الأكياس الورقية؟',
          a: 'تختلف أقل كمية حسب المقاس وعدد الألوان. أرسلوا المقاس والكمية التقريبية عبر واتساب ونرد بالحد الأدنى وعرض السعر.',
        },
        {
          q: 'هل يمكن طباعة الأكياس مع العلب والأكواب بنفس الهوية؟',
          a: 'نعم، ننتج الأكياس والعلب والأكواب في المصنع نفسه، فتصلكم بهوية متطابقة الألوان في طلب واحد.',
        },
        {
          q: 'ما المعلومات المطلوبة لعرض سعر الأكياس؟',
          a: 'نوع الكيس (بمقابض أو بدونها)، والمقاس أو المنتج الذي سيوضع فيه، والكمية، وعدد ألوان الطباعة، والشعار أو ملف التصميم، وموعد التسليم المطلوب. أرسلوها عبر واتساب، ويرد فريق المبيعات خلال ساعات العمل.',
        },
        {
          q: 'كم تستغرق مدة التنفيذ؟',
          a: 'تختلف المدة حسب المقاس والكمية وعدد الألوان، ويبدأ الإنتاج فور اعتماد البروفة. نحدد لكم موعد التسليم بدقة مع عرض السعر.',
        },
        {
          q: 'هل تصمّمون الكيس من الشعار؟',
          a: 'نعم، يجهّز فريق التدقيق الفني تصميم الكيس من شعاركم، ويرسل بروفة رقمية لاعتمادها قبل الإنتاج.',
        },
        {
          q: 'هل توصلون الأكياس إلى الخبر والظهران وبقية مدن المملكة؟',
          a: 'نعم، نسلّم الطلبات في الخبر والظهران وبقية مدن المنطقة الشرقية، ونشحن إلى الرياض وجدة وكافة مدن ومحافظات المملكة مع رقم تتبع لكل شحنة.',
        },
      ],
    },
    en: {
      name: 'Paper Bag Printing',
      short: 'Paper bags with or without handles in every size, printed with eco-friendly inks.',
      title: 'Paper Bag Supplier in Saudi Arabia — Custom Printed Kraft Bags | Art Zone',
      description: 'Custom printed paper bags made at our plant in Dammam for restaurants, cafés, shops and online stores: kraft bags with or without handles in every size, eco-friendly inks, delivered across Saudi Arabia.',
      h1: 'Custom printed paper bags in Dammam',
      summary: 'Art Zone Printing makes and prints branded paper bags at its plant in Dammam for restaurants, cafés, shops and retailers: every size, with or without handles, printed with eco-friendly inks and delivered to every city in Saudi Arabia.',
      options: [
        'Paper bags with handles for shops and gifts',
        'Paper bags without handles for restaurants and takeaway',
        'Every size, made to fit your product',
        'Brand-colour or multi-colour printing',
      ],
      picker: {
        title: 'Which bag suits your business?',
        intro: 'Choosing a bag starts with how it will be used. These are the most common orders, and the sales desk can help you pick the right size on WhatsApp.',
        items: [
          { use: 'Restaurants and takeaway', pick: 'Handle-less kraft bags, ordered with your food boxes so they arrive in the same brand.', slug: 'boxes' },
          { use: 'Cafés', pick: 'Handle-less bags for takeaway and bags with handles for retail products, colour-matched with your cups and stickers.', slug: 'cafe-packaging' },
          { use: 'Shops and retailers', pick: 'Bags with handles sized to your products, printed in your brand colour or in full colour.' },
          { use: 'Online stores and home businesses', pick: 'Logo bags that go out with every order, ordered with your shipping boxes and stickers.', slug: 'stickers-labels' },
          { use: 'Gifts and events', pick: 'Bags with handles for gifts and giveaways, matched to your gift boxes.', slug: 'corporate-gifts' },
        ],
      },
      local: {
        title: 'A paper bag plant in Dammam, shipping across Saudi Arabia',
        intro: 'Paper bags are made and printed with your logo at the Art Zone Printing plant in Al Badiyah, Dammam, then delivered across the Eastern Province or shipped to any city in Saudi Arabia.',
        items: [
          { use: 'Plant location', pick: '18th Street, Al Badiyah, Dammam 32243.', map: true },
          { use: 'Working hours', pick: 'Saturday to Thursday, 9 am to 9 pm.' },
          { use: 'Eastern Province', pick: 'We serve restaurants, cafés and shops in Dammam, Al Khobar, Dhahran, Qatif, Jubail and Al Ahsa.' },
          { use: 'Rest of Saudi Arabia', pick: 'We ship bags to shops and online stores in Riyadh, Jeddah and every other city, with tracking on every shipment.' },
        ],
      },
      materials: ['Natural kraft paper', 'Eco-friendly inks'],
      audience: [
        'Restaurants and cafés',
        'Shops and retailers',
        'Home businesses and online stores',
        'Events and gifting',
      ],
      faq: [
        {
          q: 'Do you make bags with and without handles?',
          a: 'Yes. We make paper bags with or without handles, depending on how you use them, in every size.',
        },
        {
          q: 'What is the minimum order for paper bags?',
          a: 'It depends on the size and number of colours. Send the size and rough quantity on WhatsApp and we will reply with the minimum and a quote.',
        },
        {
          q: 'Can bags be printed together with boxes and cups?',
          a: 'Yes. Bags, boxes and cups are all produced on the same floor, so they arrive colour-matched in one order.',
        },
        {
          q: 'What do you need from me for a bag quote?',
          a: 'The bag type (with or without handles), the size or the product it will carry, the quantity, the number of print colours, your logo or design file, and the delivery date you need. Send them on WhatsApp and the sales desk replies during working hours.',
        },
        {
          q: 'How long does production take?',
          a: 'It depends on the size, quantity and number of colours. Production starts as soon as you approve the proof, and we confirm the delivery date with the quote.',
        },
        {
          q: 'Can you design the bag from my logo?',
          a: 'Yes. Our prepress team prepares the bag design from your logo and sends a digital proof for approval before production.',
        },
        {
          q: 'Do you supply paper bags outside Dammam?',
          a: 'Yes. We deliver across Al Khobar, Dhahran and the rest of the Eastern Province, and ship to Riyadh, Jeddah and every other city in Saudi Arabia with tracking on every shipment.',
        },
      ],
    },
  },

  {
    slug: 'business-cards',
    capTag: '01',
    images: ['bc-premium-foil', 'bc-stock-fan', 'bc-stationery-set'],
    related: ['company-print', 'stickers-labels', 'corporate-gifts'],
    ar: {
      name: 'بطاقات الأعمال (الكروت الشخصية) والمطبوعات الرسمية',
      short: 'بطاقات أعمال على ورق عادي وفاخر مع البصمة واليوﭬي الموضعي، والأوراق الرسمية والأظرف والبروفايلات.',
      title: 'طباعة كروت شخصية فاخرة في الدمام — بطاقات أعمال وبصمة ويوﭬي | آرت زون',
      description: 'طباعة بطاقات الأعمال (الكروت الشخصية) في الدمام على ورق عادي وفاخر مع البصمة الحرارية واليوﭬي الموضعي، إضافة إلى الأوراق الرسمية والأظرف والبروفايلات والبروشورات.',
      h1: 'طباعة بطاقات الأعمال (الكروت الشخصية) في الدمام',
      summary: 'يطبع مصنع آرت زون للطباعة في الدمام بطاقات الأعمال (الكروت الشخصية) على الورق العادي والفاخر، مع خط مخصص للبصمة الحرارية واليوﭬي الموضعي (Spot UV)، إضافة إلى الأوراق والمراسلات الرسمية والأظرف وبروفايلات الشركات والبروشورات والمجلدات، بطباعة رقمية للطلبات السريعة وأوفست للكميات الكبيرة.',
      options: [
        'بطاقات أعمال على ورق عادي أو فاخر',
        'بطاقات بالبصمة الحرارية الذهبية والفضية',
        'بطاقات باليوﭬي الموضعي والسلوفان المخملي',
        'الأوراق الرسمية (الليترهيد) والأظرف',
        'بروفايلات الشركات والبروشورات والمجلدات',
      ],
      materials: [
        'ورق كوشيه 115–350 جم',
        'ورق كتّان محبب للبطاقات والدعوات',
        'سلوفان مخملي ناعم الملمس',
        'بصمة حرارية ويوﭬي موضعي',
      ],
      audience: [
        'الشركات والمؤسسات',
        'رواد الأعمال والمهنيون',
        'العيادات والمكاتب',
        'المتاجر والمطاعم',
      ],
      faq: [
        {
          q: 'ما الفرق بين الطباعة الرقمية والأوفست للكروت؟',
          a: 'تناسب الطباعة الرقمية (الديجيتال) الكميات الصغيرة والطلبات السريعة، بينما تناسب طباعة الأوفست الكميات الكبيرة بتكلفة أقل للقطعة وثبات أعلى في الألوان. نقترح لكم الأنسب حسب الكمية والموعد.',
        },
        {
          q: 'هل تتوفر البصمة الذهبية واليوﭬي على بطاقات الأعمال؟',
          a: 'نعم، لدينا خط مخصص للبصمة الحرارية واليوﭬي الموضعي لإبراز الشعار والعناصر المختارة.',
        },
        {
          q: 'ما صيغ الملفات المقبولة؟',
          a: 'نقبل ملفات PDF وAI وPSD وEPS عالية الدقة، ويمكنكم إرسال الفكرة أو الشعار فقط ليجهّز فريقنا الملف للطباعة.',
        },
        {
          q: 'هل يمكن طباعة كامل هوية الشركة في طلب واحد؟',
          a: 'نعم، نطبع بطاقات الأعمال والأوراق الرسمية والأظرف والبروفايلات بهوية متطابقة الألوان في طلب واحد.',
        },
      ],
    },
    en: {
      name: 'Business Cards & Corporate Stationery',
      short: 'Business cards on standard and premium stock with foil and spot UV, plus letterheads, envelopes and company profiles.',
      title: 'Business Card Printing in Dammam — Premium, Foil & Spot UV | Art Zone',
      description: 'Business card printing in Dammam on standard and premium stock with hot foil and spot UV, plus letterheads, envelopes, company profiles and brochures.',
      h1: 'Business card printing in Dammam',
      summary: 'Art Zone Printing prints business cards on standard and premium stock at its plant in Dammam, with a dedicated hot-foil and spot-UV line, plus letterheads, envelopes, company profiles, brochures and folders. Digital printing handles fast and short runs; offset handles volume.',
      options: [
        'Business cards on standard or premium stock',
        'Gold and silver hot-foil cards',
        'Spot UV and soft-touch cards',
        'Letterheads and envelopes',
        'Company profiles, brochures and folders',
      ],
      materials: [
        'Coated art paper, 115–350 gsm',
        'Textured linen paper for cards and invitations',
        'Soft-touch laminate',
        'Hot foil and spot UV',
      ],
      audience: [
        'Companies and institutions',
        'Founders and professionals',
        'Clinics and offices',
        'Shops and restaurants',
      ],
      faq: [
        {
          q: 'Digital or offset for business cards?',
          a: 'Digital suits short runs and urgent orders; offset suits large runs with a lower cost per card and tighter colour consistency. We recommend the right one for your quantity and deadline.',
        },
        {
          q: 'Can business cards have gold foil and spot UV?',
          a: 'Yes. We run a dedicated hot-foil and spot-UV line to make the logo and chosen details stand out.',
        },
        {
          q: 'Which file formats do you accept?',
          a: 'High-resolution PDF, AI, PSD and EPS. You can also send just the idea or the logo and our team will prepare the print file.',
        },
        {
          q: 'Can you print our full stationery set in one order?',
          a: 'Yes. Business cards, letterheads, envelopes and profiles are printed colour-matched in one order.',
        },
      ],
    },
  },

  {
    slug: 'company-print',
    capTag: '10',
    b2b: true,
    images: ['cp-catalogs', 'bc-stationery-set'],
    related: ['business-cards', 'corporate-gifts', 'project-hoardings'],
    ar: {
      name: 'مطبوعات الشركات والكتب (الكتالوجات والبروفايلات)',
      short: 'بروفايلات الشركات والكتالوجات والبروشورات والتقارير السنوية والكتب والمجلات، طباعة رقمية وأوفست مع التجليد.',
      title: 'طباعة كتالوجات وبروفايلات شركات وكتب في الدمام — مع التجليد | آرت زون',
      description: 'طباعة الكتالوجات وملفات الشركات (البروفايلات) والبروشورات والتقارير السنوية والكتب والمجلات في الدمام، رقمية وأوفست، مع تجليد فاخر وحراري وتدبيس، وشحن لكافة مدن المملكة.',
      h1: 'طباعة الكتالوجات وملفات الشركات والكتب في الدمام',
      summary: 'يطبع مصنع آرت زون للطباعة في الدمام ملفات الشركات التعريفية (البروفايلات) والكتالوجات والبروشورات والتقارير السنوية، إضافة إلى الكتب والروايات والمجلات، ويجلّدها تجليداً فاخراً أو حرارياً أو بالتدبيس. تُنفَّذ الكميات الصغيرة بالطباعة الرقمية والكميات الكبيرة بالأوفست، وتعتمدون بروفة رقمية قبل بدء الطباعة.',
      options: [
        'ملفات الشركات التعريفية (البروفايلات)',
        'الكتالوجات وقوائم المنتجات',
        'البروشورات والمطويات',
        'التقارير السنوية والتقارير المجلّدة',
        'الكتب والروايات',
        'المجلات والمطبوعات الدورية',
        'المجلدات (الفولدرات) والأوراق الرسمية والأظرف',
      ],
      picker: {
        title: 'أي تجليد يناسب مطبوعتكم؟',
        intro: 'يتحدد التجليد بعدد الصفحات ومدة الاستخدام. أرسلوا عدد الصفحات ونقترح لكم الأنسب مع عرض السعر.',
        items: [
          { use: 'بروفايل أو كتالوج قليل الصفحات', pick: 'التدبيس من المنتصف: خفيف ويُفتح بسهولة، ويكون عدد صفحاته من مضاعفات الأربعة.' },
          { use: 'كتالوج كبير أو تقرير سنوي أو كتاب', pick: 'التجليد الحراري: كعب مسطّح يمكن طباعة العنوان عليه.' },
          { use: 'إصدار فاخر أو نسخة للإهداء', pick: 'التجليد الفاخر بغلاف مقوّى، مع بصمة حرارية على الغلاف عند الرغبة.' },
          { use: 'عروض الأسعار وملفات الاجتماعات', pick: 'مجلد (فولدر) بهوية الشركة تُحفظ فيه الأوراق الرسمية والبروشورات.', slug: 'business-cards' },
        ],
      },
      local: {
        title: 'مطبعة كتالوجات وكتب في الدمام',
        intro: 'تُطبع مطبوعات الشركات والكتب في مصنع آرت زون للطباعة بحي البادية في الدمام، ثم تُسلَّم في المنطقة الشرقية أو تُشحن إلى بقية مدن المملكة.',
        items: [
          { use: 'موقع المصنع', pick: 'شارع 18، حي البادية، الدمام 32243.', map: true },
          { use: 'ساعات العمل', pick: 'من السبت إلى الخميس، من 9 صباحاً حتى 9 مساءً.' },
          { use: 'المنطقة الشرقية', pick: 'نخدم الشركات في الدمام والخبر والظهران والقطيف والجبيل والأحساء.' },
          { use: 'بقية مدن المملكة', pick: 'نشحن المطبوعات إلى الرياض وجدة وكافة المدن، مع رقم تتبع لكل شحنة.' },
        ],
      },
      materials: [
        'ورق كوشيه 115–350 جم',
        'سلوفان مخملي ناعم الملمس للأغلفة',
        'بصمة حرارية ويوﭬي موضعي للأغلفة',
        'تجليد فاخر وتجليد حراري وتدبيس',
      ],
      audience: [
        'إدارات التسويق والاتصال المؤسسي',
        'المصانع والموردون (كتالوجات المنتجات)',
        'الجهات والجمعيات (التقارير السنوية)',
        'المؤلفون ودور النشر',
      ],
      faq: [
        {
          q: 'هل تطبعون التقارير السنوية وملفات الشركات؟',
          a: 'نعم، نطبع ملفات الشركات التعريفية والتقارير السنوية والكتالوجات مع التجليد، ونرسل بروفة رقمية لاعتمادها قبل بدء الطباعة.',
        },
        {
          q: 'ما أنواع التجليد المتوفرة؟',
          a: 'يتوفر التجليد الفاخر بغلاف مقوّى، والتجليد الحراري، والتدبيس. يناسب التدبيس المطبوعات قليلة الصفحات، ويناسب التجليد الحراري والفاخر الكتب والتقارير.',
        },
        {
          q: 'هل أطبع الكتالوج رقمياً أم أوفست؟',
          a: 'تناسب الطباعة الرقمية الكميات الصغيرة والطلبات السريعة، ويناسب الأوفست الكميات الكبيرة بتكلفة أقل للنسخة. نقترح لكم الأنسب حسب عدد النسخ والموعد.',
        },
        {
          q: 'ما المعلومات المطلوبة لعرض السعر؟',
          a: 'عدد الصفحات، والمقاس، وعدد النسخ، ونوع الورق والغلاف إن وُجد تفضيل، وطريقة التجليد، والموعد المطلوب. أرسلوها عبر واتساب مع ملف PDF إن كان جاهزاً.',
        },
        {
          q: 'ما أقل كمية يمكن طلبها؟',
          a: 'تختلف أقل كمية حسب عدد الصفحات وطريقة الطباعة والتجليد. أرسلوا المواصفات وعدد النسخ التقريبي ونؤكد لكم الحد الأدنى مع عرض السعر.',
        },
        {
          q: 'هل تراجعون ملف التصميم قبل الطباعة؟',
          a: 'نعم، يراجع فريق التدقيق الفني الملف والألوان وهوامش القص، ويرسل بروفة رقمية لاعتمادكم قبل الطباعة.',
        },
      ],
    },
    en: {
      name: 'Company Print, Catalogs & Books',
      short: 'Company profiles, catalogs, brochures, annual reports, books and magazines, printed digitally or offset and bound.',
      title: 'Catalog, Company Profile & Book Printing in Dammam — Bound | Art Zone',
      description: 'Catalogs, company profiles, brochures, annual reports, books and magazines printed in Dammam, digital or offset, with hardcover, perfect or saddle-stitch binding. Delivered across Saudi Arabia.',
      h1: 'Catalog, company profile and book printing in Dammam',
      summary: 'Art Zone Printing prints company profiles, catalogs, brochures and annual reports in Dammam, along with books, novels and magazines, and binds them in hardcover, with perfect (glued) binding or with saddle stitching. Short runs are printed digitally and large runs on offset, and you approve a digital proof before printing starts.',
      options: [
        'Company profiles',
        'Catalogs and product lists',
        'Brochures and leaflets',
        'Annual reports and bound reports',
        'Books and novels',
        'Magazines and periodicals',
        'Folders, letterheads and envelopes',
      ],
      picker: {
        title: 'Which binding suits your job?',
        intro: 'Binding depends on the page count and how long the piece will be used. Send the page count and we will suggest the best option with the quote.',
        items: [
          { use: 'A profile or catalog with few pages', pick: 'Saddle stitching: light, opens easily, and needs a page count that divides by four.' },
          { use: 'A large catalog, annual report or book', pick: 'Perfect binding: a flat spine that can carry the title.' },
          { use: 'A premium edition or a gift copy', pick: 'Hardcover binding, with foil stamping on the cover if you want it.' },
          { use: 'Proposals and meeting packs', pick: 'A branded folder that holds letterheads and brochures together.', slug: 'business-cards' },
        ],
      },
      local: {
        title: 'A catalog and book printer in Dammam',
        intro: 'Company print and books are produced at the Art Zone Printing plant in Al Badiyah, Dammam, then delivered across the Eastern Province or shipped to the rest of Saudi Arabia.',
        items: [
          { use: 'Plant location', pick: '18th Street, Al Badiyah, Dammam 32243.', map: true },
          { use: 'Working hours', pick: 'Saturday to Thursday, 9 am to 9 pm.' },
          { use: 'Eastern Province', pick: 'We serve companies in Dammam, Al Khobar, Dhahran, Qatif, Jubail and Al Ahsa.' },
          { use: 'Rest of Saudi Arabia', pick: 'We ship to Riyadh, Jeddah and every other city, with tracking on every shipment.' },
        ],
      },
      materials: [
        'Coated art paper, 115–350 gsm',
        'Soft-touch lamination for covers',
        'Foil stamping and spot UV for covers',
        'Hardcover, perfect and saddle-stitch binding',
      ],
      audience: [
        'Marketing and corporate communication teams',
        'Factories and suppliers (product catalogs)',
        'Organisations and associations (annual reports)',
        'Authors and publishers',
      ],
      faq: [
        {
          q: 'Do you print annual reports and company profiles?',
          a: 'Yes. We print and bind company profiles, annual reports and catalogs, and send a digital proof for your approval before printing.',
        },
        {
          q: 'What binding options do you offer?',
          a: 'Hardcover, perfect (glued) binding and saddle stitching. Saddle stitching suits pieces with few pages; perfect binding and hardcover suit books and reports.',
        },
        {
          q: 'Should I print my catalog digitally or on offset?',
          a: 'Digital suits short runs and fast jobs; offset suits large runs at a lower cost per copy. We suggest the better fit for your quantity and deadline.',
        },
        {
          q: 'What do you need for a quote?',
          a: 'The page count, size, number of copies, any paper or cover preference, the binding and your deadline. Send them on WhatsApp, with the PDF if it is ready.',
        },
        {
          q: 'What is the minimum order?',
          a: 'It depends on the page count, print method and binding. Send the specifications and a rough number of copies and we will confirm the minimum with the quote.',
        },
        {
          q: 'Do you check the design file before printing?',
          a: 'Yes. Our prepress team checks the file, colours and trim margins, and sends a digital proof for approval before printing.',
        },
      ],
    },
  },

  {
    slug: 'stickers-labels',
    capTag: '05',
    images: ['vinyl-cutting-plotter-stickers', 'labels-rolls', 'labels-jars'],
    related: ['boxes', 'paper-cups', 'business-cards'],
    ar: {
      name: 'الملصقات (الاستيكرات) والليبلات',
      short: 'ملصقات ورقية وبلاستيكية مقاومة للماء، ملصقات رول للمنتجات والتمور، وليبلات قماشية للأزياء.',
      title: 'طباعة استيكرات وملصقات وليبل رول في الدمام — مقاومة للماء | آرت زون',
      description: 'طباعة الملصقات (الاستيكرات) في الدمام: ورقية وبلاستيكية مقاومة للماء، شفافة وبيضاء، ملصقات رول للمنتجات والتمور ومستحضرات التجميل بأي شكل، وليبلات قماش منسوجة للأزياء.',
      h1: 'طباعة الملصقات (الاستيكرات) والليبلات في الدمام',
      summary: 'يطبع مصنع آرت زون للطباعة في الدمام الملصقات (الاستيكرات) الورقية والبلاستيكية المقاومة للماء بأي شكل ومقاس، وملصقات الرول (ليبل رول) لمنتجات الأغذية والتمور ومستحضرات التجميل، والليبلات القماشية المنسوجة للمشاغل ودور الأزياء، مع القص الدقيق حسب التصميم.',
      options: [
        'ملصقات ورقية وبلاستيكية بأي شكل ومقاس',
        'ملصقات رول (ليبل رول) للمنتجات والتمور ومستحضرات التجميل',
        'استيكرات شفافة وبيضاء للواجهات والعبوات',
        'ملصقات ضمان وأختام هولوغرافية',
        'ليبلات قماشية منسوجة للملابس والعبايات',
      ],
      materials: [
        'فينيل شفاف وأبيض',
        'ورق وبلاستيك مقاوم للماء',
        'فويل هولوغرافي',
        'قص آلي دقيق حسب الشكل',
      ],
      audience: [
        'مصانع ومحلات التمور والأغذية',
        'علامات مستحضرات التجميل والعطور',
        'المشاغل ودور الأزياء',
        'المتاجر الإلكترونية والمشاريع المنزلية',
      ],
      faq: [
        {
          q: 'هل الملصقات مقاومة للماء؟',
          a: 'نعم، نوفر ملصقات ورقية وبلاستيكية مقاومة للماء، تناسب العبوات التي تُحفظ في الثلاجة أو تتعرض للرطوبة.',
        },
        {
          q: 'هل يمكن قص الملصق بشكل الشعار؟',
          a: 'نعم، تُقص الملصقات آلياً بأي شكل حسب التصميم، سواء كانت مفردة أو على رول.',
        },
        {
          q: 'ما الفرق بين الملصقات المفردة وملصقات الرول؟',
          a: 'تُستخدم الملصقات المفردة للتغليف اليدوي والهدايا، بينما تُستخدم ملصقات الرول (ليبل رول) لتعبئة المنتجات بكميات كبيرة وتسريع وضعها على العبوات.',
        },
        {
          q: 'هل تطبعون ليبلات قماشية للملابس؟',
          a: 'نعم، ننفذ الليبلات القماشية المنسوجة للمشاغل ودور الأزياء والعبايات.',
        },
      ],
    },
    en: {
      name: 'Stickers & Labels',
      short: 'Waterproof paper and plastic stickers, roll labels for products and dates, and woven fabric labels.',
      title: 'Sticker & Roll Label Printing in Dammam — Waterproof, Any Shape | Art Zone',
      description: 'Sticker and label printing in Dammam: waterproof paper and plastic stickers, clear and white vinyl, roll labels for food, dates and cosmetics in any shape, and woven fabric labels.',
      h1: 'Sticker and label printing in Dammam',
      summary: 'Art Zone Printing prints waterproof paper and plastic stickers in any shape and size at its plant in Dammam, roll labels for food, dates and cosmetics, and woven fabric labels for tailors and fashion houses, all cut precisely to the design.',
      options: [
        'Paper and plastic stickers in any shape and size',
        'Roll labels for food, dates and cosmetics',
        'Clear and white stickers for windows and packaging',
        'Security seals and holographic stickers',
        'Woven fabric labels for clothing and abayas',
      ],
      materials: [
        'Clear and white vinyl',
        'Waterproof paper and plastic',
        'Holographic foil',
        'Precision machine cutting to shape',
      ],
      audience: [
        'Date and food producers',
        'Cosmetics and fragrance brands',
        'Tailors and fashion houses',
        'Online stores and home businesses',
      ],
      faq: [
        {
          q: 'Are the stickers waterproof?',
          a: 'Yes. We offer waterproof paper and plastic stickers, suited to packaging that is refrigerated or exposed to moisture.',
        },
        {
          q: 'Can stickers be cut to the shape of our logo?',
          a: 'Yes. Stickers are machine-cut to any shape, as single stickers or on a roll.',
        },
        {
          q: 'Single stickers or roll labels?',
          a: 'Single stickers suit hand packing and gifts; roll labels suit high-volume product packing and faster application.',
        },
        {
          q: 'Do you make woven fabric labels?',
          a: 'Yes, for tailors, fashion houses and abaya brands.',
        },
      ],
    },
  },

  {
    slug: 'signage',
    capTag: '07',
    images: [
      'ile-rousseau-cafe-illuminated-sign',
      'rue-du-rhone-illuminated-sign',
      'rue-du-rhone-pin-logo-sign',
      'steel-table-number-sign',
    ],
    related: ['project-hoardings', 'banners', 'business-cards'],
    ar: {
      name: 'اللوحات الإعلانية والمضيئة (لوحات المحلات)',
      short: 'لوحات مضيئة داخلية وخارجية بحروف بارزة، هياكل معدنية، ولوحات إرشادية وتعريفية للمباني والمشاريع.',
      title: 'لوحات محلات ولوحات مضيئة في الدمام — تصنيع وتركيب حروف بارزة | آرت زون',
      description: 'تصنيع وتركيب اللوحات الإعلانية والمضيئة في الدمام: لوحات المحلات بالحروف البارزة والإضاءة، الهياكل المعدنية، اللوحات الإرشادية للمباني والمشاريع، ولوحات الأكريليك للمكاتب.',
      h1: 'تصنيع وتركيب اللوحات الإعلانية والمضيئة في الدمام',
      summary: 'يصنّع قسم اللوحات في مصنع آرت زون للطباعة بالدمام اللوحات الإعلانية والمضيئة الداخلية والخارجية (لوحات المحلات) بالحروف البارزة والإضاءة، ويركّبها فريق فني متمرس، إضافة إلى الهياكل المعدنية، واللوحات الإرشادية للمشاريع والمباني والطرق، ولوحات الأكريليك الجدارية واللوحات التعريفية للمكاتب.',
      options: [
        'لوحات محلات مضيئة بحروف بارزة',
        'لوحات مضيئة داخلية وخارجية (لايت بوكس)',
        'هياكل معدنية للوحات الكبيرة',
        'لوحات إرشادية للمباني والمشاريع والطرق',
        'لوحات أكريليك جدارية ولوحات تعريفية للمكاتب',
      ],
      materials: [
        'أكريليك وخامات صلبة',
        'إضاءة ليد',
        'هياكل من الحديد والستانلس ستيل',
        'فينيل للواجهات',
      ],
      audience: [
        'المقاهي والمطاعم والمحلات التجارية',
        'الشركات والمكاتب الجديدة',
        'المشاريع الإنشائية والمجمعات',
        'المعارض والفعاليات',
      ],
      faq: [
        {
          q: 'هل تشمل الخدمة تركيب اللوحة؟',
          a: 'نعم، يتولى فريقنا الفني المتخصص تصنيع اللوحة وتركيبها في الموقع.',
        },
        {
          q: 'هل تنفذون لوحات بحروف بارزة مضيئة؟',
          a: 'نعم، نصنّع لوحات الحروف البارزة المضيئة للواجهات، إضافة إلى اللوحات المضيئة الداخلية والخارجية.',
        },
        {
          q: 'هل تنفذون اللوحات الإرشادية للمباني والمشاريع؟',
          a: 'نعم، نصنّع اللوحات الإرشادية والتعريفية للمباني والمجمعات والمشاريع، ولوحات الأكريليك للمكاتب الجديدة.',
        },
        {
          q: 'كيف أحصل على عرض سعر للوحة؟',
          a: 'أرسلوا عبر واتساب صورة الواجهة ومقاساتها التقريبية والشعار، ونرد بالخيارات المناسبة وعرض السعر.',
        },
      ],
    },
    en: {
      name: 'Shop Signs & Illuminated Signage',
      short: 'Indoor and outdoor illuminated signs with raised letters, steel structures, and wayfinding signs for buildings and projects.',
      title: 'Shop Signs & Illuminated Signage in Dammam — Made & Installed | Art Zone',
      description: 'Illuminated signage made and installed in Dammam: shop signs with raised illuminated letters, steel structures, wayfinding signs for buildings and projects, and acrylic office signs.',
      h1: 'Illuminated signs and shop signage in Dammam',
      summary: 'The signage division at Art Zone Printing in Dammam makes indoor and outdoor illuminated signs, including shop signs with raised illuminated letters, and an experienced crew installs them. It also builds steel structures, wayfinding signs for projects, buildings and roads, and acrylic wall signs and nameplates for offices.',
      options: [
        'Shop signs with raised illuminated letters',
        'Indoor and outdoor lightbox signs',
        'Steel structures for large signs',
        'Wayfinding signs for buildings, projects and roads',
        'Acrylic wall signs and office nameplates',
      ],
      materials: ['Acrylic and rigid media', 'LED lighting', 'Steel and stainless-steel structures', 'Façade vinyl'],
      audience: [
        'Cafés, restaurants and shops',
        'Companies fitting out new offices',
        'Construction projects and compounds',
        'Exhibitions and events',
      ],
      faq: [
        {
          q: 'Do you install the signs?',
          a: 'Yes. Our specialist crew makes the sign and installs it on site.',
        },
        {
          q: 'Do you make illuminated raised-letter signs?',
          a: 'Yes, for façades, alongside indoor and outdoor lightbox signs.',
        },
        {
          q: 'Do you make wayfinding signs for buildings and projects?',
          a: 'Yes. We make wayfinding and identification signs for buildings, compounds and projects, and acrylic signs for new offices.',
        },
        {
          q: 'How do I get a quote for a sign?',
          a: 'Send a photo of the façade, rough measurements and your logo on WhatsApp, and we will reply with suitable options and a quote.',
        },
      ],
    },
  },

  {
    slug: 'project-hoardings',
    capTag: null,
    b2b: true,
    images: ['wide-format-printer-plant', 'rue-du-rhone-illuminated-sign', 'large-format-printer-operator'],
    related: ['signage', 'banners', 'company-print'],
    ar: {
      name: 'أسوار المشاريع (الهوردنق) واللوحات الإرشادية',
      short: 'تنفيذ أسوار المشاريع الإنشائية والخشبية وطباعة تغطياتها وتركيبها، مع اللوحات الإرشادية والتعريفية للمباني والمواقع.',
      title: 'أسوار مشاريع (هوردنق) ولوحات إرشادية في الدمام — تنفيذ وتركيب | آرت زون',
      description: 'تنفيذ أسوار المشاريع الإنشائية والخشبية (الهوردنق) في الدمام مع طباعة التغطيات وتركيبها، وتصنيع اللوحات الإرشادية والتعريفية للمباني والمجمعات والطرق، ولوحات المكاتب.',
      h1: 'أسوار المشاريع واللوحات الإرشادية في الدمام',
      summary: 'ينفّذ آرت زون للطباعة في الدمام أسوار المشاريع الإنشائية والخشبية (الهوردنق)، ويطبع تغطياتها على خط الطباعة العريضة ويركّبها في الموقع. ويصنّع أيضاً اللوحات الإرشادية والتعريفية للمباني والمجمعات والمشاريع والطرق، والهياكل المعدنية، ولوحات الأكريليك والأسماء للمكاتب، فيحصل المشروع على السور واللوحات من جهة واحدة.',
      options: [
        'أسوار المشاريع الإنشائية والخشبية',
        'طباعة تغطيات الأسوار وتركيبها في الموقع',
        'لوحات إرشادية للمباني والمجمعات والمشاريع والطرق',
        'لوحات تعريفية للأدوار والأقسام والمكاتب',
        'هياكل معدنية للوحات الكبيرة',
        'لوحات أكريليك جدارية ولوحات أسماء',
      ],
      picker: {
        title: 'ما الذي يحتاجه مشروعكم في كل مرحلة؟',
        intro: 'تختلف المطبوعات واللوحات من بدء الأعمال حتى التسليم. اختاروا ما يناسب مرحلتكم الحالية.',
        items: [
          { use: 'بدء الأعمال في الموقع', pick: 'سور المشروع بتغطية مطبوعة تحمل هوية المطوّر والمقاول.' },
          { use: 'أثناء التنفيذ', pick: 'بنرات للموقع، واستبدال تغطيات السور عند تحديث التصميم.', slug: 'banners' },
          { use: 'قبل تسليم المبنى', pick: 'لوحات إرشادية للمداخل والأدوار والمواقف، ولوحات تعريفية للأقسام والمكاتب.' },
          { use: 'عند الافتتاح', pick: 'لوحة الواجهة المضيئة بحروف بارزة.', slug: 'signage' },
        ],
      },
      local: {
        title: 'تنفيذ أسوار المشاريع في المنطقة الشرقية',
        intro: 'تُطبع التغطيات وتُصنَّع اللوحات في مصنع آرت زون للطباعة بحي البادية في الدمام، ثم يركّبها الفريق الفني في الموقع.',
        items: [
          { use: 'موقع المصنع', pick: 'شارع 18، حي البادية، الدمام 32243.', map: true },
          { use: 'ساعات العمل', pick: 'من السبت إلى الخميس، من 9 صباحاً حتى 9 مساءً.' },
          { use: 'المنطقة الشرقية', pick: 'نخدم المشاريع في الدمام والخبر والظهران والقطيف والجبيل والأحساء.' },
          { use: 'خارج المنطقة الشرقية', pick: 'أرسلوا موقع المشروع عبر واتساب لنؤكد إمكانية التركيب وموعده.' },
        ],
      },
      materials: [
        'هياكل خشبية للأسوار',
        'هياكل من الحديد والستانلس ستيل للوحات',
        'فينيل وبنرات مطبوعة على خط الطباعة العريضة',
        'أكريليك وخامات صلبة للوحات',
      ],
      audience: [
        'شركات المقاولات والمطوّرون العقاريون',
        'مديرو المشاريع والمرافق',
        'المجمعات السكنية والتجارية والمباني المكتبية',
        'الشركات التي تجهّز مقراً جديداً',
      ],
      faq: [
        {
          q: 'هل تنفذون سور المشروع كاملاً أم الطباعة فقط؟',
          a: 'ننفّذ أسوار المشاريع الإنشائية والخشبية، ونطبع تغطياتها ونركّبها. وإذا كان السور قائماً، نطبع التغطية ونركّبها عليه بعد معرفة مقاساته.',
        },
        {
          q: 'ما المعلومات المطلوبة لعرض سعر السور؟',
          a: 'طول السور وارتفاعه، وموقع المشروع، وصور للموقع، والتصميم أو الشعارات المطلوبة، وأي اشتراطات من البلدية أو المطوّر، والموعد المطلوب.',
        },
        {
          q: 'هل تصنّعون اللوحات الإرشادية للمباني والمجمعات؟',
          a: 'نعم، نصنّع اللوحات الإرشادية والتعريفية للمباني والمجمعات والمشاريع والطرق. أرسلوا المخطط أو قائمة اللوحات المطلوبة لتسعيرها.',
        },
        {
          q: 'هل يشمل العمل التركيب؟',
          a: 'نعم، يركّب الفريق الفني الأسوار واللوحات في الموقع. وللمواقع خارج المنطقة الشرقية نؤكد إمكانية التركيب وموعده مع عرض السعر.',
        },
        {
          q: 'هل يمكن تنفيذ السور واللوحات في طلب واحد؟',
          a: 'نعم، يمكن جمع السور وتغطياته واللوحات الإرشادية ولوحة الواجهة في طلب واحد بهوية موحّدة.',
        },
      ],
    },
    en: {
      name: 'Project Hoardings & Wayfinding Signs',
      short: 'Construction and timber hoardings with printed graphics, installed on site, plus wayfinding and identification signs for buildings and projects.',
      title: 'Construction Hoardings & Wayfinding Signs in Dammam — Installed | Art Zone',
      description: 'Construction and timber hoardings built in Dammam with printed graphics installed on site, plus wayfinding and identification signs for buildings, compounds, projects and roads.',
      h1: 'Construction hoardings and wayfinding signs in Dammam',
      summary: 'Art Zone Printing builds construction and timber project hoardings in Dammam, prints their graphics on its wide-format line and installs them on site. It also makes wayfinding and identification signs for buildings, compounds, projects and roads, steel structures, and acrylic signs and nameplates for offices, so a project gets its hoarding and its signs from one supplier.',
      options: [
        'Construction and timber project hoardings',
        'Printed hoarding graphics, installed on site',
        'Wayfinding signs for buildings, compounds, projects and roads',
        'Floor, zone and office identification signs',
        'Steel structures for large signs',
        'Acrylic wall signs and nameplates',
      ],
      picker: {
        title: 'What does your project need at each stage?',
        intro: 'The print and signs a project needs change from site start to handover. Pick what fits your current stage.',
        items: [
          { use: 'Site start', pick: 'A project hoarding with printed graphics carrying the developer and contractor branding.' },
          { use: 'During construction', pick: 'Site banners, and new hoarding graphics when the design changes.', slug: 'banners' },
          { use: 'Before handover', pick: 'Wayfinding signs for entrances, floors and parking, and identification signs for zones and offices.' },
          { use: 'Opening', pick: 'An illuminated façade sign with raised letters.', slug: 'signage' },
        ],
      },
      local: {
        title: 'Project hoardings in the Eastern Province',
        intro: 'Graphics are printed and signs are made at the Art Zone Printing plant in Al Badiyah, Dammam, then our crew installs them on site.',
        items: [
          { use: 'Plant location', pick: '18th Street, Al Badiyah, Dammam 32243.', map: true },
          { use: 'Working hours', pick: 'Saturday to Thursday, 9 am to 9 pm.' },
          { use: 'Eastern Province', pick: 'We serve projects in Dammam, Al Khobar, Dhahran, Qatif, Jubail and Al Ahsa.' },
          { use: 'Outside the Eastern Province', pick: 'Send the project location on WhatsApp and we will confirm whether and when we can install.' },
        ],
      },
      materials: [
        'Timber frames for hoardings',
        'Steel and stainless-steel structures for signs',
        'Vinyl and banners from the wide-format line',
        'Acrylic and rigid media for signs',
      ],
      audience: [
        'Contractors and property developers',
        'Project and facility managers',
        'Residential and commercial compounds and office buildings',
        'Companies fitting out new offices',
      ],
      faq: [
        {
          q: 'Do you build the whole hoarding or only print it?',
          a: 'We build construction and timber hoardings, and print and install their graphics. If the hoarding is already standing, we print the graphics to its measurements and install them on it.',
        },
        {
          q: 'What do you need for a hoarding quote?',
          a: 'The length and height, the project location, photos of the site, the design or logos, any municipality or developer requirements, and your deadline.',
        },
        {
          q: 'Do you make floor and zone identification signs?',
          a: 'Yes. We make wayfinding and identification signs for buildings, compounds, projects and roads. Send the floor plan or the list of signs you need and we will price it.',
        },
        {
          q: 'Is installation included?',
          a: 'Yes. Our crew installs hoardings and signs on site. For sites outside the Eastern Province we confirm availability and timing with the quote.',
        },
        {
          q: 'Can the hoarding and the signs go in one order?',
          a: 'Yes. The hoarding, its graphics, the wayfinding signs and the façade sign can be one order in one brand.',
        },
      ],
    },
  },

  {
    slug: 'banners',
    capTag: null,
    images: ['large-format-printer-operator', 'wide-format-printer-plant', 'canvas-art-print-heron'],
    related: ['project-hoardings', 'signage', 'stickers-labels'],
    ar: {
      name: 'طباعة البنرات والطباعة العريضة',
      short: 'طباعة البنرات وتركيبها، أسوار المشاريع، وطباعة الكانفاس والأقمشة على خط الطباعة العريضة.',
      title: 'طباعة بنرات ورول أب وباك دروب في الدمام — مع التركيب | آرت زون',
      description: 'طباعة البنرات في الدمام على خط الطباعة العريضة مع التركيب: بنرات فليكس للواجهات، رول أب للمعارض، باك دروب للمسارح والفعاليات، أسوار المشاريع، ولوحات الكانفاس. شحن لكافة مدن المملكة.',
      h1: 'طباعة البنرات والطباعة العريضة في الدمام',
      summary: 'يطبع مصنع آرت زون للطباعة في الدمام البنرات على خط الطباعة العريضة ويتولى تركيبها، ويجهّز بنرات الرول أب وخلفيات الباك دروب للمعارض والمسارح والفعاليات، وينفّذ أسوار المشاريع الإنشائية والخشبية، ولوحات الكانفاس والأقمشة الجدارية، وملصقات الواجهات الزجاجية.',
      options: [
        'بنرات فليكس للواجهات والمحلات والفعاليات مع التركيب',
        'بنرات رول أب للمعارض والمكاتب ونقاط البيع',
        'خلفيات باك دروب للمسارح والمؤتمرات والفعاليات',
        'أسوار المشاريع الإنشائية والخشبية',
        'لوحات كانفاس وأقمشة جدارية',
        'ملصقات الواجهات الزجاجية',
        'مطبوعات المعارض والفعاليات',
      ],
      materials: ['كانفاس وأقمشة', 'فينيل شفاف وأبيض', 'خامات صلبة للتثبيت'],
      audience: [
        'المحلات والمطاعم عند الافتتاح والعروض',
        'شركات المقاولات والمشاريع الإنشائية',
        'منظمو المعارض والفعاليات',
        'المنازل والمكاتب (لوحات الكانفاس)',
      ],
      faq: [
        {
          q: 'هل تشمل الخدمة تركيب البنر؟',
          a: 'نعم، نطبع البنرات ونتولى تركيبها في الموقع.',
        },
        {
          q: 'هل تنفذون أسوار المشاريع؟',
          a: 'نعم، ننفّذ أسوار المشاريع الإنشائية والخشبية مع طباعة التغطيات وتركيبها.',
        },
        {
          q: 'هل تطبعون رول أب وباك دروب للمعارض والفعاليات؟',
          a: 'نعم، نطبع بنرات الرول أب وخلفيات الباك دروب للمسارح والمؤتمرات والمعارض بألوان ثابتة وواضحة. أرسلوا المقاس وموعد الفعالية عبر واتساب لنؤكد موعد التسليم.',
        },
        {
          q: 'ما المعلومات المطلوبة لعرض سعر البنر؟',
          a: 'المقاس المطلوب، ومكان التركيب (داخلي أو خارجي)، والتصميم أو الشعار، والكمية. أرسلوها عبر واتساب ونرد بعرض السعر.',
        },
      ],
    },
    en: {
      name: 'Banner & Wide-Format Printing',
      short: 'Banner printing and installation, project hoardings, and canvas and fabric printing on the wide-format line.',
      title: 'Banner, Roll-Up & Backdrop Printing in Dammam — Installed | Art Zone',
      description: 'Banner printing in Dammam on our wide-format line: flex banners for shopfronts, roll-up banners for exhibitions, stage and event backdrops, project hoarding boards and canvas, installed on site.',
      h1: 'Banner and wide-format printing in Dammam',
      summary: 'Art Zone Printing prints banners on its wide-format line in Dammam and installs them, makes roll-up banners and stage and event backdrops for exhibitions and conferences, builds construction and timber project hoardings, and prints canvas and fabric wall art and window graphics.',
      options: [
        'Flex banners for shopfronts, shops and events, installed',
        'Roll-up banners for exhibitions, offices and points of sale',
        'Stage, conference and event backdrops',
        'Construction and timber project hoarding boards',
        'Canvas and fabric wall prints',
        'Window graphics',
        'Exhibition and event print',
      ],
      materials: ['Canvas and fabric', 'Clear and white vinyl', 'Rigid mounting media'],
      audience: [
        'Shops and restaurants for openings and promotions',
        'Contractors and construction projects',
        'Exhibition and event organisers',
        'Homes and offices (canvas art)',
      ],
      faq: [
        { q: 'Do you install banners?', a: 'Yes. We print the banner and install it on site.' },
        {
          q: 'Do you build project hoardings?',
          a: 'Yes. We build construction and timber hoardings, and print and install their graphics.',
        },
        {
          q: 'Do you print roll-up banners and backdrops for events?',
          a: 'Yes. We print roll-up banners and stage, conference and exhibition backdrops in sharp, lasting colour. Send the size and your event date on WhatsApp and we will confirm delivery.',
        },
        {
          q: 'What do you need for a banner quote?',
          a: 'The size, where it goes (indoor or outdoor), the design or logo, and the quantity. Send them on WhatsApp and we will reply with a quote.',
        },
      ],
    },
  },

  {
    slug: 'corporate-gifts',
    capTag: '08',
    images: ['corporate-usb-gift-tins', 'usb-keychain-gifts-display', 'usb-gift-tins-display'],
    related: ['boxes', 'business-cards', 'stickers-labels'],
    ar: {
      name: 'الهدايا الدعائية والترويجية للشركات',
      short: 'صناديق إهداء، وحدات USB، أجندات وأقلام وأكواب حرارية، وطباعة وتطريز الملابس الموحدة.',
      title: 'هدايا دعائية للشركات في الدمام — USB وأجندات وتطريز | آرت زون',
      description: 'هدايا دعائية وترويجية للشركات في الدمام مطبوعة بالشعار: صناديق إهداء فاخرة، وحدات تخزين USB، أجندات، أقلام، أكواب حرارية، وطباعة وتطريز الملابس الموحدة.',
      h1: 'الهدايا الدعائية والترويجية للشركات في الدمام',
      summary: 'يوفر قسم الهدايا في مصنع آرت زون للطباعة بالدمام حلولاً متكاملة للهدايا المؤسسية المطبوعة بشعار الشركة: صناديق الإهداء الفاخرة، ووحدات التخزين (USB)، والأجندات، والأقلام، والأكواب الحرارية، إضافة إلى الطباعة والتطريز المباشر على الملابس الموحدة والحقائب القماشية.',
      options: [
        'صناديق إهداء فاخرة بهوية الشركة',
        'وحدات تخزين USB في علب معدنية',
        'أجندات وأقلام مطبوعة بالشعار',
        'أكواب حرارية وأكواب مطبوعة',
        'طباعة وتطريز الملابس الموحدة والتيشيرتات',
        'حقائب قماشية مطبوعة',
      ],
      local: {
        title: 'هدايا الشركات من الدمام إلى كافة مدن المملكة',
        intro: 'تُجهَّز الهدايا الدعائية وتُطبع أو تُطرَّز بشعار شركتكم في مصنع آرت زون للطباعة بحي البادية في الدمام، ثم تُسلَّم في المنطقة الشرقية أو تُشحن إلى بقية مدن المملكة.',
        items: [
          { use: 'موقع المصنع', pick: 'شارع 18، حي البادية، الدمام 32243.', map: true },
          { use: 'ساعات العمل', pick: 'من السبت إلى الخميس، من 9 صباحاً حتى 9 مساءً.' },
          { use: 'المنطقة الشرقية', pick: 'نجهّز هدايا الشركات والجهات في الدمام والخبر والظهران والقطيف والجبيل والأحساء.' },
          { use: 'بقية مدن المملكة', pick: 'نشحن الهدايا إلى الرياض وجدة وكافة المدن، مع رقم تتبع لكل شحنة.' },
        ],
      },
      materials: ['قطن وأنسجة منسوجة', 'طباعة وتطريز مباشر على الملابس', 'علب معدنية وصناديق إهداء'],
      audience: [
        'الشركات والمؤسسات',
        'المؤتمرات والمعارض',
        'فرق العمل والموظفون',
        'الفعاليات والمناسبات',
      ],
      faq: [
        {
          q: 'هل يمكن تجهيز طقم هدايا متكامل في صندوق واحد؟',
          a: 'نعم، نجهّز صناديق إهداء فاخرة تضم عدة منتجات مطبوعة بهوية الشركة، مثل الأجندة والقلم ووحدة USB.',
        },
        {
          q: 'هل تطرزون الشعار على الملابس؟',
          a: 'نعم، نوفر الطباعة والتطريز المباشر على الملابس الموحدة والتيشيرتات.',
        },
        {
          q: 'كيف أحصل على عرض سعر للهدايا؟',
          a: 'أرسلوا عبر واتساب المنتجات المطلوبة والكمية والمناسبة وموعد التسليم، ونرد بالخيارات وعرض السعر.',
        },
        {
          q: 'هل توصلون هدايا الشركات خارج الدمام؟',
          a: 'نعم، نسلّم الطلبات في الخبر والظهران وبقية مدن المنطقة الشرقية، ونشحن إلى كافة مدن ومحافظات المملكة مع رقم تتبع لكل شحنة.',
        },
      ],
    },
    en: {
      name: 'Corporate & Promotional Gifts',
      short: 'Gift boxes, USB drives, planners, pens and thermal mugs, plus uniform printing and embroidery.',
      title: 'Corporate Gifts in Dammam — Branded USBs, Planners & Embroidery | Art Zone',
      description: 'Branded corporate and promotional gifts in Dammam: premium gift boxes, USB drives, planners, pens, thermal mugs, and printing and embroidery on uniforms.',
      h1: 'Corporate and promotional gifts in Dammam',
      summary: 'The gifts division at Art Zone Printing in Dammam supplies corporate gifts branded with your logo: premium gift boxes, USB drives, planners, pens and thermal mugs, plus direct printing and embroidery on uniforms and tote bags.',
      options: [
        'Premium branded gift boxes',
        'USB drives in metal tins',
        'Branded planners and pens',
        'Thermal and printed mugs',
        'Uniform and t-shirt printing and embroidery',
        'Printed tote bags',
      ],
      local: {
        title: 'Corporate gifts from Dammam, delivered across Saudi Arabia',
        intro: 'Promotional gifts are prepared and printed or embroidered with your company logo at the Art Zone Printing plant in Al Badiyah, Dammam, then delivered across the Eastern Province or shipped to the rest of Saudi Arabia.',
        items: [
          { use: 'Plant location', pick: '18th Street, Al Badiyah, Dammam 32243.', map: true },
          { use: 'Working hours', pick: 'Saturday to Thursday, 9 am to 9 pm.' },
          { use: 'Eastern Province', pick: 'We prepare corporate gifts for companies and organisations in Dammam, Al Khobar, Dhahran, Qatif, Jubail and Al Ahsa.' },
          { use: 'Rest of Saudi Arabia', pick: 'We ship gifts to Riyadh, Jeddah and every other city, with tracking on every shipment.' },
        ],
      },
      materials: ['Cotton and woven fabrics', 'Direct print and embroidery on clothing', 'Metal tins and gift boxes'],
      audience: [
        'Companies and institutions',
        'Conferences and exhibitions',
        'Teams and staff',
        'Events and occasions',
      ],
      faq: [
        {
          q: 'Can you put together a complete gift set in one box?',
          a: 'Yes. We assemble premium gift boxes with several branded items, such as a planner, pen and USB drive.',
        },
        { q: 'Do you embroider logos on clothing?', a: 'Yes, we print and embroider directly on uniforms and t-shirts.' },
        {
          q: 'How do I get a quote for gifts?',
          a: 'Send the items, quantity, occasion and delivery date on WhatsApp and we will reply with options and a quote.',
        },
        {
          q: 'Do you deliver corporate gifts outside Dammam?',
          a: 'Yes. We deliver across Al Khobar, Dhahran and the rest of the Eastern Province, and ship to every city in Saudi Arabia with tracking on every shipment.',
        },
      ],
    },
  },
]

export const SERVICE_SLUGS = SERVICES.map((s) => s.slug)

export function getService(slug) {
  return SERVICES.find((s) => s.slug === slug) || null
}

/* home capabilities card tag -> service slug */
export const SLUG_BY_CAP = Object.fromEntries(
  SERVICES.filter((s) => s.capTag).map((s) => [s.capTag, s.slug]),
)
