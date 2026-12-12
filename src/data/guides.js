/* ===================================================================
   Guides (/guides/<slug>/) — evergreen buyer guides.
   Plain data (no React) so the router and prerender script can use it.

   Content rules:
   - General print-industry knowledge, stated as typical / common
     practice. Never present a number as Art Zone's own spec, MOQ or
     price; route those questions to WhatsApp.
   - Arabic in the formal register; colloquial search term once in
     brackets where it helps.
   - Body is a list of blocks: { h } heading, { p } paragraph,
     { ul } bullet list, { table: { head, rows } },
     { cta: { title, text, button, slug } } call-to-action box with a
     WhatsApp quote button and a link to service <slug>.
   - `cover` is an illustrative (AI-generated) photo in /img/guides/<file>.webp
     plus a -768 variant; it is captioned as illustrative on the page, never
     presented as the Art Zone plant or a client job.
   =================================================================== */

export const GUIDES = [
  {
    slug: 'ramadan-corporate-gifts',
    published: '2026-12-12',
    updated: '2026-12-12',
    services: ['corporate-gifts', 'boxes', 'paper-bags', 'banners'],
    cover: {
      file: 'ramadan-corporate-gifts',
      alt: { ar: 'صندوق هدايا فاخر كحلي اللون مفتوح بجانب صندوق مغلق على طاولة', en: 'An open navy rigid gift box beside a closed one on a table' },
    },
    ar: {
      title: 'هدايا رمضان للشركات وتوزيعات يوم التأسيس 2027: دليل التجهيز قبل الموسم | آرت زون',
      description: 'دليل تجهيز هدايا رمضان للشركات وتوزيعات يوم التأسيس لعام 2027: مواعيد الموسم، أفكار صناديق الإهداء والهدايا المطبوعة بالشعار، خطوات الطلب من التصميم حتى التوصيل للفروع، وما تحتاجونه لطلب عرض السعر.',
      h1: 'هدايا رمضان للشركات وتوزيعات يوم التأسيس: دليل التجهيز قبل موسم 2027',
      summary: 'يبدأ شهر رمضان 1448 نحو 8 فبراير 2027 بحسب تقويم أم القرى، ويوافق يوم التأسيس 22 فبراير، ويأتي عيد الفطر نحو 9 مارس. ولأن هدايا الشركات تمر بمراحل التصميم والبروفة والإنتاج والتوصيل، ويزداد الطلب على المطابع قبل رمضان، فالأفضل تحديد الهدايا والكميات واعتماد التصاميم خلال يناير. ويجمع هذا الدليل أفكار الهدايا المطبوعة بالشعار وخطوات الطلب وما يلزم لعرض السعر.',
      blocks: [
        { h: 'مواعيد موسم 2027' },
        {
          table: {
            head: ['المناسبة', 'الموعد', 'ملاحظة'],
            rows: [
              ['بداية رمضان 1448', 'نحو 8 فبراير 2027', 'بحسب تقويم أم القرى، ويُعلن رسمياً برؤية الهلال'],
              ['يوم التأسيس', '22 فبراير 2027', 'يقع في منتصف رمضان هذا العام'],
              ['عيد الفطر', 'نحو 9 مارس 2027', 'تُوزَّع هدايا العيد عادةً في الأيام الأخيرة من رمضان'],
            ],
          },
        },
        {
          p: 'يقع يوم التأسيس هذا العام داخل شهر رمضان، فيمكن لكثير من الشركات تجهيز هدايا رمضان وتوزيعات يوم التأسيس في طلب واحد بهوية متناسقة، بدلاً من طلبين منفصلين.',
        },
        { h: 'أفكار هدايا الشركات المطبوعة بالشعار' },
        {
          table: {
            head: ['الهدية', 'لمن تناسب', 'خيارات الطباعة والتشطيب'],
            rows: [
              ['صندوق إهداء فاخر (هارد كفر)', 'كبار العملاء والشركاء', 'شعار بالبصمة الذهبية أو الفضية، سلوفان مخملي، وقاعدة داخلية بمقاس المحتوى'],
              ['طقم مكتبي: أجندة وقلم', 'الموظفون والعملاء', 'طباعة الشعار، وتغليف بهوية الشركة'],
              ['كوب حراري', 'الموظفون والفرق الميدانية', 'طباعة الشعار وعبارة رمضانية'],
              ['وحدة تخزين USB', 'العملاء والشركاء', 'طباعة الشعار، ويمكن وضعها داخل صندوق الإهداء'],
              ['أكياس هدايا بمقابض', 'كل التوزيعات', 'كيس ورقي بهوية الشركة يطابق ألوان الصندوق'],
              ['بطاقات تهنئة وملصقات إغلاق', 'كل الهدايا', 'بطاقة بعبارة رمضانية أو بمناسبة يوم التأسيس، وملصق بالشعار لإغلاق العلبة'],
            ],
          },
        },
        {
          p: 'وإن رغبتم في تعبئة الصندوق بالتمور أو القهوة، فأرسلوا مقاس العبوات التي ستضعونها فيه، لتُصمَّم القاعدة الداخلية بمقاسها.',
        },
        { h: 'التصميم: عبارة رمضانية أم هوية يوم التأسيس؟' },
        {
          ul: [
            'اجعلوا شعار الشركة واضحاً، وأضيفوا عبارة تهنئة قصيرة مثل «رمضان كريم» أو «كل عام وأنتم بخير».',
            'إن استخدمتم شعار يوم التأسيس أو عناصر هويته، فراجعوا دليل استخدامه الرسمي قبل إرسال التصميم.',
            'صمّموا نسخة رمضان ونسخة العيد معاً إن احتجتم إليهما، لتعتمدوهما في جولة بروفة واحدة.',
            'استخدموا ألوان هوية الشركة نفسها على الصندوق والكيس والبطاقة، حتى تبدو الهدية متكاملة.',
          ],
        },
        { h: 'خطوات الطلب من الفكرة حتى التوصيل' },
        {
          ul: [
            'حدّدوا فئات المستلمين (كبار العملاء، الموظفون، الشركاء) وعدد كل فئة.',
            'اختاروا الهدية لكل فئة وميزانيتها التقريبية.',
            'أرسلوا الشعار والكميات وموعد التسليم المطلوب لطلب عرض السعر.',
            'راجعوا البروفة الرقمية واعتمدوها، واطلبوا عينة من صندوق الإهداء إن كانت الكمية كبيرة.',
            'يبدأ الإنتاج بعد اعتماد البروفة، ثم تُسلَّم الهدايا أو تُشحن إلى المدن والفروع المطلوبة.',
          ],
        },
        { h: 'ما تحتاجونه لطلب عرض السعر' },
        {
          ul: [
            'قائمة الهدايا والكمية لكل منها.',
            'شعار الشركة بصيغة متجهة (AI أو PDF) وألوان الهوية.',
            'عبارة التهنئة إن وُجدت.',
            'المدن أو الفروع التي ستصلها الهدايا.',
            'موعد التسليم المطلوب.',
          ],
        },
        {
          cta: {
            title: 'جهّزوا هدايا رمضان مبكراً',
            text: 'يجهّز مصنع آرت زون للطباعة في الدمام صناديق الإهداء والهدايا الدعائية المطبوعة والمطرّزة بشعار الشركة، مع بروفة رقمية قبل الإنتاج وشحن لكافة مدن المملكة.',
            button: 'اطلبوا عرض سعر لهدايا رمضان عبر واتساب',
            slug: 'corporate-gifts',
          },
        },
      ],
      faq: [
        {
          q: 'متى أطلب هدايا رمضان للشركات؟',
          a: 'يبدأ رمضان 1448 نحو 8 فبراير 2027، والأفضل تحديد الهدايا والكميات واعتماد التصاميم خلال يناير، لأن الهدايا تمر بالتصميم والبروفة والإنتاج والتوصيل، ويزداد الطلب على المطابع قبل الموسم.',
        },
        {
          q: 'هل يمكن تجهيز هدايا رمضان وتوزيعات يوم التأسيس معاً؟',
          a: 'نعم، يوافق يوم التأسيس 22 فبراير 2027 منتصف رمضان، فيمكن تجهيز الهديتين في طلب واحد بهوية متناسقة واعتماد تصاميمهما في جولة بروفة واحدة.',
        },
        {
          q: 'هل توصلون الهدايا إلى فروع الشركة في مدن أخرى؟',
          a: 'نعم، نشحن إلى كافة مدن المملكة مع رقم تتبع لكل شحنة. أرسلوا قائمة المدن والفروع مع الطلب.',
        },
        {
          q: 'ما الهدايا التي يجهّزها مصنع آرت زون؟',
          a: 'صناديق الإهداء الفاخرة، ووحدات USB، والأجندات، والأقلام، والأكواب الحرارية، وأكياس الهدايا والبطاقات، إضافة إلى الطباعة والتطريز على الملابس الموحدة. ولأسئلة الكمية والسعر ومدة التنفيذ تواصلوا مع الفريق عبر واتساب.',
        },
      ],
    },
    en: {
      title: 'Ramadan Corporate Gifts & Founding Day Giveaways 2027: Planning Guide | Art Zone',
      description: 'Plan Ramadan corporate gifts and Founding Day giveaways for 2027: season dates, branded gift box and giveaway ideas, ordering steps from design to branch delivery, and what to send for a quote.',
      h1: 'Ramadan corporate gifts and Founding Day giveaways: a planning guide for 2027',
      summary: 'Ramadan 1448 is expected to begin around 8 February 2027 on the Umm al-Qura calendar, Founding Day falls on 22 February, and Eid al-Fitr is expected around 9 March. Corporate gifts go through design, proofing, production and delivery, and printers get busy before Ramadan, so it is best to settle items and quantities and approve designs during January. This guide covers branded gift ideas, the ordering steps and what you need for a quote.',
      blocks: [
        { h: 'Key dates for the 2027 season' },
        {
          table: {
            head: ['Occasion', 'Date', 'Note'],
            rows: [
              ['Start of Ramadan 1448', 'Around 8 February 2027', 'Umm al-Qura calendar; confirmed by moon sighting'],
              ['Founding Day', '22 February 2027', 'Falls in the middle of Ramadan this year'],
              ['Eid al-Fitr', 'Around 9 March 2027', 'Eid gifts usually go out in the last days of Ramadan'],
            ],
          },
        },
        {
          p: 'Because Founding Day falls inside Ramadan this year, many companies can prepare Ramadan gifts and Founding Day giveaways in one order with a matching look, instead of two separate orders.',
        },
        { h: 'Branded corporate gift ideas' },
        {
          table: {
            head: ['Gift', 'Best for', 'Print and finish options'],
            rows: [
              ['Premium rigid gift box', 'Key clients and partners', 'Logo in gold or silver foil, soft-touch lamination, and an insert sized to the contents'],
              ['Desk set: planner and pen', 'Staff and clients', 'Printed logo, packed in your brand colours'],
              ['Thermal mug', 'Staff and field teams', 'Logo and a Ramadan greeting'],
              ['USB drive', 'Clients and partners', 'Printed logo; can sit inside the gift box'],
              ['Gift bags with handles', 'All giveaways', 'Branded paper bag matched to the box colours'],
              ['Greeting cards and seal stickers', 'All gifts', 'A Ramadan or Founding Day card, and a logo sticker to seal the box'],
            ],
          },
        },
        {
          p: 'If you plan to fill the box with dates or coffee, send the size of the packs you will use so the insert can be made to fit them.',
        },
        { h: 'Design: a Ramadan greeting or Founding Day identity?' },
        {
          ul: [
            'Keep the company logo clear and add a short greeting such as “Ramadan Kareem”.',
            'If you use the Founding Day logo or its visual identity, check its official usage guidelines before sending the design.',
            'If you need both a Ramadan and an Eid version, design them together so both are approved in one proof round.',
            'Use the same brand colours on the box, bag and card so the gift looks like one set.',
          ],
        },
        { h: 'Ordering steps, from idea to delivery' },
        {
          ul: [
            'Group your recipients (key clients, staff, partners) and count each group.',
            'Choose a gift and a rough budget for each group.',
            'Send your logo, quantities and required delivery date for a quote.',
            'Review and approve the digital proof, and ask for a sample gift box on large orders.',
            'Production starts after proof approval; gifts are then delivered or shipped to your cities and branches.',
          ],
        },
        { h: 'What to send for a quote' },
        {
          ul: [
            'The list of gifts and the quantity of each.',
            'Your logo in vector format (AI or PDF) and your brand colours.',
            'Your greeting text, if any.',
            'The cities or branches the gifts must reach.',
            'Your required delivery date.',
          ],
        },
        {
          cta: {
            title: 'Get your Ramadan gifts ready early',
            text: 'Art Zone Printing in Dammam prepares gift boxes and promotional gifts printed or embroidered with your company logo, with a digital proof before production and delivery across Saudi Arabia.',
            button: 'Get a Ramadan gift quote on WhatsApp',
            slug: 'corporate-gifts',
          },
        },
      ],
      faq: [
        {
          q: 'When should I order Ramadan corporate gifts?',
          a: 'Ramadan 1448 is expected to begin around 8 February 2027. It is best to settle gifts and quantities and approve designs during January, because gifts go through design, proofing, production and delivery, and printers get busy before the season.',
        },
        {
          q: 'Can Ramadan gifts and Founding Day giveaways be prepared together?',
          a: 'Yes. Founding Day, 22 February 2027, falls in the middle of Ramadan, so both can be prepared in one order with a matching look and approved in one proof round.',
        },
        {
          q: 'Can you deliver gifts to our branches in other cities?',
          a: 'Yes. We ship to every city in Saudi Arabia with tracking on every shipment. Send the list of cities and branches with your order.',
        },
        {
          q: 'Which gifts does Art Zone make?',
          a: 'Premium gift boxes, USB drives, planners, pens, thermal mugs, gift bags and cards, plus printing and embroidery on uniforms. For quantities, prices and lead times, message the team on WhatsApp.',
        },
      ],
    },
  },
  {
    slug: 'ramadan-packaging',
    published: '2026-12-12',
    updated: '2026-12-12',
    services: ['boxes', 'stickers-labels', 'paper-bags', 'paper-cups'],
    cover: {
      file: 'ramadan-packaging',
      alt: { ar: 'علب كرافت للمخبوزات والحلويات بينها علبة بنافذة شفافة على طاولة محل', en: 'Kraft pastry and dessert boxes, one with a clear window, on a shop counter' },
    },
    ar: {
      title: 'تغليف رمضان والعيد لمحلات التمور والحلويات والمقاهي: دليل التجهيز 2027 | آرت زون',
      description: 'دليل تجهيز تغليف رمضان والعيد لمحلات التمور والحلويات والمقاهي: علب التمور والحلويات، ملصقات المنتجات، أكياس الهدايا، والأكواب بتصميم الموسم، مع نصائح التصميم والمواد الغذائية ومواعيد الطلب.',
      h1: 'تغليف رمضان والعيد لمحلات التمور والحلويات والمقاهي: دليل التجهيز لموسم 2027',
      summary: 'رمضان والعيد أكبر موسم لمحلات التمور والحلويات والمقاهي، والتغليف بتصميم الموسم يجعل المنتج هدية جاهزة. ويبدأ رمضان 1448 نحو 8 فبراير 2027 ويأتي عيد الفطر نحو 9 مارس، لذا يُفضَّل اعتماد تصاميم علب الموسم وملصقاته في يناير، وطباعة نسختي رمضان والعيد معاً. ويجمع هذا الدليل قطع التغليف الأكثر طلباً في الموسم ونصائح تصميمها وتجهيزها.',
      blocks: [
        { h: 'قطع التغليف الأكثر طلباً في رمضان والعيد' },
        {
          table: {
            head: ['القطعة', 'لمن تناسب', 'ما يُراعى فيها'],
            rows: [
              ['علب التمور الفاخرة (هارد كفر)', 'محلات التمور والهدايا', 'قاعدة داخلية أو تقسيمات بمقاس التمر، وشعار بالبصمة الذهبية'],
              ['علب الحلويات والمعمول (البوكسات)', 'محلات الحلويات والمخابز', 'خامات مخصصة لملامسة الطعام، ونافذة شفافة عند الحاجة'],
              ['ملصقات المنتجات (ليبل رول)', 'التمور والحلويات والقهوة', 'اسم المنتج ووزنه، وملصق إغلاق بتصميم الموسم'],
              ['أكياس هدايا بمقابض', 'كل المحلات', 'كيس بتصميم رمضاني يطابق العلبة'],
              ['أكواب بتصميم الموسم', 'المقاهي', 'نسخة رمضانية من كوب المقهى بأحبار آمنة لعبوات الأغذية'],
              ['بنرات ورول أب', 'واجهة المحل وخيام رمضان', 'عروض الموسم وأوقات العمل الرمضانية'],
            ],
          },
        },
        { h: 'نصائح تصميم تغليف الموسم' },
        {
          ul: [
            'حافظوا على شعار المحل وألوانه، وأضيفوا عناصر رمضانية كالهلال والفانوس والعبارات القصيرة.',
            'صمّموا نسخة رمضان ونسخة العيد معاً، واعتمدوهما في جولة بروفة واحدة.',
            'إن أردتم استخدام العلب بعد الموسم، فاجعلوا التصميم الأساسي ثابتاً وضعوا عبارة الموسم على ملصق أو شريط يُستبدل.',
            'اختاروا مقاس العلبة حسب أوزان البيع الفعلية، وأرسلوا عينة أو مقاسات المنتج قبل التصميم.',
          ],
        },
        { h: 'المواد الملامسة للطعام' },
        {
          p: 'تحتاج علب التمور والحلويات التي يلامسها الطعام مباشرة إلى خامات مخصصة للتغليف الغذائي، وتُطبع الأكواب بأحبار آمنة لعبوات الأغذية. واذكروا عند الطلب إن كان المنتج سيوضع مباشرة في العلبة أم داخل عبوة أو ورق تغليف.',
        },
        { h: 'متى تبدؤون الطلب؟' },
        {
          p: 'تمر علب الموسم بمراحل التصميم وصنع قالب القص (الدايكت) والبروفة والإنتاج، ويزداد الطلب على مطابع التغليف قبل رمضان. لذلك يُفضَّل تحديد القطع والكميات في ديسمبر ويناير، واعتماد البروفات قبل بداية فبراير، مع ترك كمية إضافية لطلبات العيد.',
        },
        { h: 'ما تحتاجونه لطلب عرض السعر' },
        {
          ul: [
            'قائمة القطع: العلب والملصقات والأكياس والأكواب.',
            'مقاس كل علبة أو مقاسات المنتج والوزن.',
            'الكمية التقريبية لكل قطعة، ولرمضان والعيد كلٍّ على حدة.',
            'الشعار وألوان الهوية وعبارة الموسم.',
            'موعد التسليم والمدينة.',
          ],
        },
        {
          cta: {
            title: 'جهّزوا علب الموسم قبل الزحام',
            text: 'يصمّم مصنع آرت زون للطباعة في الدمام علب التمور والحلويات وقوالب قصّها ويطبعها مع الملصقات والأكياس والأكواب بهوية واحدة، مع بروفة رقمية قبل الإنتاج وشحن لكافة مدن المملكة.',
            button: 'اطلبوا عرض سعر لتغليف رمضان عبر واتساب',
            slug: 'boxes',
          },
        },
      ],
      faq: [
        {
          q: 'متى أطلب علب رمضان والعيد؟',
          a: 'يبدأ رمضان 1448 نحو 8 فبراير 2027، والأفضل تحديد القطع والكميات في ديسمبر ويناير واعتماد البروفات قبل بداية فبراير، لأن العلب تمر بتصميم قالب القص والبروفة والإنتاج، ويزداد الطلب قبل الموسم.',
        },
        {
          q: 'هل يمكن طباعة نسختي رمضان والعيد معاً؟',
          a: 'نعم، ويُفضَّل تصميمهما معاً واعتمادهما في جولة بروفة واحدة، ثم تحديد كمية كل نسخة حسب توقعات البيع.',
        },
        {
          q: 'هل الخامات مناسبة للتمور والحلويات؟',
          a: 'تُستخدم في علب الطعام خامات مخصصة للتغليف الغذائي، وتُطبع الأكواب بأحبار آمنة لعبوات الأغذية. اذكروا عند الطلب إن كان المنتج سيوضع مباشرة في العلبة.',
        },
        {
          q: 'هل تطبعون العلب والملصقات والأكياس في طلب واحد؟',
          a: 'نعم، تُنتج العلب والملصقات والأكياس والأكواب في مصنع آرت زون بالدمام، فتصلكم بهوية متطابقة الألوان في طلب واحد. ولأسئلة الكمية والسعر ومدة التنفيذ تواصلوا مع الفريق عبر واتساب.',
        },
      ],
    },
    en: {
      title: 'Ramadan & Eid Packaging for Date, Sweet Shops & Cafés: 2027 Guide | Art Zone',
      description: 'Plan Ramadan and Eid packaging for date shops, sweet shops and cafés: date and dessert boxes, product labels, gift bags and seasonal cups, with design tips, food-contact materials and when to order.',
      h1: 'Ramadan and Eid packaging for date shops, sweet shops and cafés: a 2027 planning guide',
      summary: 'Ramadan and Eid are the biggest season for date shops, sweet shops and cafés, and seasonal packaging turns a product into a ready-made gift. Ramadan 1448 is expected to begin around 8 February 2027 and Eid al-Fitr around 9 March, so it is best to approve seasonal box and label designs in January and print the Ramadan and Eid versions together. This guide covers the most-ordered seasonal packaging and how to design and prepare it.',
      blocks: [
        { h: 'The most-ordered Ramadan and Eid packaging' },
        {
          table: {
            head: ['Item', 'Best for', 'What to consider'],
            rows: [
              ['Premium rigid date boxes', 'Date and gift shops', 'An insert or dividers sized to the dates, and a gold-foil logo'],
              ['Dessert and maamoul boxes', 'Sweet shops and bakeries', 'Food-contact materials, and a clear window where useful'],
              ['Product roll labels', 'Dates, sweets and coffee', 'Product name and weight, plus a seasonal seal sticker'],
              ['Gift bags with handles', 'Every shop', 'A Ramadan design matched to the box'],
              ['Seasonal cups', 'Cafés', 'A Ramadan edition of your cup, printed with food-safe inks'],
              ['Banners and roll-ups', 'Shop fronts and Ramadan tents', 'Seasonal offers and Ramadan opening hours'],
            ],
          },
        },
        { h: 'Design tips for seasonal packaging' },
        {
          ul: [
            'Keep your logo and brand colours, and add Ramadan elements such as the crescent, lanterns and a short greeting.',
            'Design the Ramadan and Eid versions together and approve both in one proof round.',
            'If you want to keep using the boxes after the season, keep the main design neutral and put the seasonal greeting on a replaceable sticker or band.',
            'Size boxes to your actual selling weights, and send a sample or product dimensions before design.',
          ],
        },
        { h: 'Food-contact materials' },
        {
          p: 'Date and dessert boxes that touch food directly need food-grade packaging board, and cups are printed with food-safe inks. When you order, say whether the product goes straight into the box or inside a tray or wrapper.',
        },
        { h: 'When to start ordering' },
        {
          p: 'Seasonal boxes go through design, a cutting die, proofing and production, and packaging printers get busy before Ramadan. So it is best to settle items and quantities in December and January, approve proofs before early February, and keep extra stock in mind for Eid orders.',
        },
        { h: 'What to send for a quote' },
        {
          ul: [
            'The list of items: boxes, labels, bags and cups.',
            'The size of each box, or the product dimensions and weight.',
            'Rough quantities for each item, separately for Ramadan and Eid.',
            'Your logo, brand colours and seasonal greeting.',
            'Your delivery date and city.',
          ],
        },
        {
          cta: {
            title: 'Get your seasonal boxes ready before the rush',
            text: 'Art Zone Printing in Dammam designs date and dessert boxes and their cutting dies, and prints them with labels, bags and cups in one brand, with a digital proof before production and delivery across Saudi Arabia.',
            button: 'Get a Ramadan packaging quote on WhatsApp',
            slug: 'boxes',
          },
        },
      ],
      faq: [
        {
          q: 'When should I order Ramadan and Eid boxes?',
          a: 'Ramadan 1448 is expected to begin around 8 February 2027. It is best to settle items and quantities in December and January and approve proofs before early February, because boxes need a cutting die, proofing and production, and demand rises before the season.',
        },
        {
          q: 'Can the Ramadan and Eid versions be printed together?',
          a: 'Yes. Design both together, approve them in one proof round, then set the quantity of each version from your sales forecast.',
        },
        {
          q: 'Are the materials suitable for dates and sweets?',
          a: 'Food boxes use food-grade packaging materials, and cups are printed with food-safe inks. Tell us when you order whether the product goes straight into the box.',
        },
        {
          q: 'Can you print boxes, labels and bags in one order?',
          a: 'Yes. Boxes, labels, bags and cups are all made at the Art Zone plant in Dammam, so they arrive colour-matched in one order. For quantities, prices and lead times, message the team on WhatsApp.',
        },
      ],
    },
  },
  {
    slug: 'choose-printer-dammam',
    published: '2026-12-12',
    updated: '2026-12-12',
    services: ['boxes', 'paper-cups', 'business-cards', 'signage'],
    cover: {
      file: 'choose-printer-dammam',
      alt: { ar: 'صالة طباعة فيها ماكينة أوفست وماكينة طباعة رقمية وطاولة عليها نماذج مطبوعة', en: 'A print floor with an offset press, a digital press and a table of printed samples' },
    },
    ar: {
      title: 'أفضل مطبعة في الدمام: كيف تختار المطبعة المناسبة لطلبك؟ | آرت زون',
      description: 'كيف تختار أفضل مطبعة في الدمام لطلبك؟ ثمانية معايير قبل طلب عرض السعر: نوع العمل، المصنع أم الوسيط، البروفة، تقنية الطباعة، التشطيبات، تفاصيل عرض السعر، التقييمات، والتوصيل.',
      h1: 'أفضل مطبعة في الدمام: كيف تختار المطبعة المناسبة لطلبك؟',
      summary: 'لا توجد مطبعة واحدة هي الأفضل لكل الطلبات؛ فالمطبعة المناسبة لكروت العمل قد لا تكون المناسبة لعلب الطعام أو لوحة المحل. وأفضل مطبعة لطلبك هي التي تنفّذ هذا النوع من العمل داخل مصنعها، وترسل بروفة قبل الطباعة، وتقدّم عرض سعر مفصّلاً، ولها تقييمات حديثة من عملاء طلبوا العمل نفسه. وفيما يلي ثمانية معايير تساعدكم على المقارنة بين مطابع الدمام قبل اعتماد الطلب.',
      blocks: [
        { h: '1. حدّدوا نوع العمل قبل البحث عن المطبعة' },
        {
          p: 'تختلف المعدات والخبرة المطلوبة باختلاف المطبوع، لذلك ابدؤوا بتحديد ما تحتاجونه، ثم اسألوا المطبعة عن هذا النوع تحديداً واطلبوا صوراً لأعمال مماثلة نفّذتها.',
        },
        {
          table: {
            head: ['نوع الطلب', 'ما تسألون عنه'],
            rows: [
              ['الكروت والبروشورات والمطبوعات المكتبية', 'توفر الطباعة الرقمية للكميات الصغيرة والأوفست للكميات الكبيرة، والتشطيبات كالبصمة واليوﭬي'],
              ['العلب والبوكسات', 'تصميم قالب القص (الدايكت) وتنفيذه داخلياً، وإمكانية عمل عينة قبل الإنتاج'],
              ['الأكواب الورقية وتغليف المقاهي', 'خبرة الطباعة على الأكواب بجدار مفرد ومزدوج، ومناسبة المواد لملامسة الطعام والمشروبات'],
              ['الأكياس الورقية', 'أنواع الورق والمقابض المتاحة، وتنفيذ المقاسات الخاصة'],
              ['اللوحات والحروف المضيئة', 'التصنيع والتركيب من الجهة نفسها، ونوع الإضاءة والضمان'],
              ['البنرات والرول أب', 'توفر ماكينات الطباعة كبيرة الحجم، وخامات الاستخدام الداخلي والخارجي'],
            ],
          },
        },
        { h: '2. مصنع يطبع بنفسه أم وسيط يرسل الطلب إلى غيره؟' },
        {
          p: 'تستقبل بعض المحلات الطلب ثم ترسله إلى مطبعة أخرى للتنفيذ. ولا عيب في ذلك، لكن الطباعة داخل المصنع نفسه تعني تحكماً أكبر في الألوان والمواعيد، وسرعة أكبر في تصحيح أي خطأ. واسألوا مباشرة: أين يُطبع الطلب؟ وهل يُصنع قالب القص والتشطيب داخلياً؟ وهل يمكن زيارة موقع الإنتاج؟',
        },
        { h: '3. البروفة قبل الطباعة' },
        {
          p: 'تُرسل المطبعة الجيدة بروفة رقمية توضح التصميم بالمقاس والألوان وخط القص، ولا تبدأ الإنتاج قبل اعتمادكم لها كتابياً. وفي الطلبات الكبيرة أو العلب ذات المقاس الخاص، اسألوا عن إمكانية عمل عينة فعلية قبل طباعة الكمية كاملة.',
        },
        { h: '4. تقنية الطباعة المناسبة للكمية' },
        {
          p: 'الطباعة الرقمية (الديجيتال) أنسب للكميات الصغيرة والطلبات العاجلة، والأوفست أوفر للكميات الكبيرة مع ثبات أعلى في الألوان. والمطبعة التي توفر التقنيتين تستطيع أن تقترح الأنسب لكميتكم بدلاً من أن تفرض تقنية واحدة. ولمزيد من التفاصيل راجعوا دليل الفرق بين الأوفست والطباعة الرقمية.',
        },
        { h: '5. التشطيبات المتاحة داخلياً' },
        {
          p: 'البصمة الحرارية (الذهبي والفضي) واليوﭬي الموضعي والسلوفان المطفي والمخملي والقص بالقالب هي ما يميّز المطبوع الفاخر. واسألوا هل تُنفَّذ هذه التشطيبات داخل المطبعة أم خارجها، فالتنفيذ الداخلي يختصر الوقت ويقلّل احتمال التلف أثناء النقل.',
        },
        { h: '6. عرض سعر مفصّل يمكن مقارنته' },
        {
          p: 'لا تقارنوا الأسعار قبل أن تتأكدوا أن العروض تصف المنتج نفسه. ويتضمن عرض السعر الواضح عادةً:',
        },
        {
          ul: [
            'الكمية والمقاس النهائي.',
            'نوع الورق أو الخامة ووزنها (الجرام).',
            'عدد الألوان والطباعة على وجه واحد أو وجهين.',
            'التشطيبات المطلوبة بالتحديد.',
            'تكلفة البروفة أو العينة إن وُجدت، وتكلفة التصميم إن طُلب.',
            'مدة التنفيذ بعد اعتماد البروفة، وطريقة التوصيل وتكلفته.',
            'شمول السعر لضريبة القيمة المضافة من عدمه.',
          ],
        },
        { h: '7. التقييمات: العدد والحداثة لا النجوم وحدها' },
        {
          p: 'تفيد تقييمات خرائط Google في المقارنة، لكن اقرؤوا ما وراء متوسط النجوم: كم عدد التقييمات؟ وهل هي حديثة؟ وهل يذكر أصحابها نوع الطلب الذي تحتاجونه، كالعلب أو الأكواب أو اللوحات؟ فخمس نجوم من عملاء طبعوا كروتاً لا تكفي للحكم على جودة العلب.',
        },
        { h: '8. الموقع والتوصيل' },
        {
          p: 'تتركّز كثير من مطابع الدمام في أحياء العدامة والبادية والقزاز. وإذا كنتم في الخبر أو الظهران أو الجبيل أو خارج المنطقة الشرقية، فاسألوا عن التوصيل ومدته وتكلفته، وعن رقم تتبع للشحنة.',
        },
        { h: 'قائمة أسئلة قبل اعتماد الطلب' },
        {
          ul: [
            'هل نفّذتم هذا النوع من المطبوعات من قبل؟ وهل يمكن رؤية نماذج منه؟',
            'هل يُطبع الطلب ويُشطَّب داخل مصنعكم؟',
            'هل ترسلون بروفة قبل الطباعة؟ وهل يمكن عمل عينة؟',
            'ما التقنية التي تقترحونها لهذه الكمية، ولماذا؟',
            'ما الذي يشمله السعر بالتحديد؟',
            'كم مدة التنفيذ بعد اعتماد البروفة؟ وكيف يصل الطلب إلينا؟',
          ],
        },
        { h: 'كيف يجيب مصنع آرت زون عن هذه الأسئلة؟' },
        {
          p: 'يقع مصنع آرت زون للطباعة في شارع 18 بحي البادية في الدمام، ويستقبل الزوار من السبت إلى الخميس من 9 صباحاً حتى 9 مساءً. ويُنفَّذ التصميم وقوالب القص والطباعة الرقمية والأوفست والتشطيب داخل المصنع، وتُرسل بروفة رقمية لاعتمادها قبل الإنتاج، وتُشحن الطلبات إلى كافة مدن المملكة مع رقم تتبع. ولأسئلة الكمية والسعر ومدة التنفيذ لطلبكم تحديداً، تواصلوا مع الفريق عبر واتساب.',
        },
      ],
      faq: [
        {
          q: 'ما هي أفضل مطبعة في الدمام؟',
          a: 'يعتمد ذلك على نوع طلبكم. اختاروا مطبعة تنفّذ هذا النوع داخل مصنعها، وترسل بروفة قبل الطباعة، وتقدّم عرض سعر مفصّلاً، ولها تقييمات حديثة تذكر العمل نفسه. واطلبوا عرضين أو ثلاثة للمقارنة.',
        },
        {
          q: 'كيف أعرف أن المطبعة تطبع داخل مصنعها؟',
          a: 'اسألوا مباشرة أين يُطبع الطلب ويُشطَّب، واطلبوا زيارة موقع الإنتاج أو صوراً للماكينات وللأعمال المنفّذة. والمطبعة التي تملك مصنعها تجيب عن ذلك بوضوح.',
        },
        {
          q: 'هل تكفي البروفة الرقمية؟',
          a: 'تكفي في أغلب المطبوعات المسطحة كالكروت والبروشورات. أما العلب ذات المقاس الخاص والكميات الكبيرة، فيُفضَّل طلب عينة فعلية قبل الإنتاج.',
        },
        {
          q: 'هل يمكن زيارة مصنع آرت زون؟',
          a: 'نعم، المصنع في شارع 18 بحي البادية في الدمام، ويستقبل الزوار من السبت إلى الخميس من 9 صباحاً حتى 9 مساءً. ويمكن أيضاً إرسال الطلب كاملاً عبر واتساب دون زيارة.',
        },
      ],
    },
    en: {
      title: 'Best Printing Company in Dammam: How to Choose the Right Printer | Art Zone',
      description: 'How to choose the best printer in Dammam for your job: eight things to check before you ask for a quote, from in-house production and proofs to finishes, quote details, reviews and delivery.',
      h1: 'Best printing company in Dammam: how to choose the right printer for your job',
      summary: 'No single printer is best for every job: the right shop for business cards may not be the right one for food boxes or a shop sign. The best printer for your job makes that kind of work in its own plant, sends a proof before printing, gives a detailed quote, and has recent reviews from customers who ordered the same thing. These eight checks help you compare printers in Dammam before you commit.',
      blocks: [
        { h: '1. Define the job before you choose the printer' },
        {
          p: 'Different print jobs need different machines and skills. Start with what you need, then ask each printer about that product specifically and for photos of similar work they have made.',
        },
        {
          table: {
            head: ['Job', 'What to ask about'],
            rows: [
              ['Business cards, brochures and stationery', 'Digital printing for short runs and offset for large runs, plus finishes such as foil and spot UV'],
              ['Boxes', 'Cutting dies designed and made in-house, and a sample before production'],
              ['Paper cups and café packaging', 'Experience printing single- and double-wall cups, and materials suited to food and drink contact'],
              ['Paper bags', 'The paper and handle options available, and custom sizes'],
              ['Shop signs and illuminated letters', 'Fabrication and installation by the same company, the lighting used, and the warranty'],
              ['Banners and roll-ups', 'Wide-format printers, and materials for indoor and outdoor use'],
            ],
          },
        },
        { h: '2. A printer with its own plant, or a reseller?' },
        {
          p: 'Some shops take your order and send it to another printer. That is not wrong in itself, but printing in the same plant gives more control over colour and timing, and faster fixes if something goes wrong. Ask directly: where will this be printed? Are the dies and finishing done in-house? Can we visit the production floor?',
        },
        { h: '3. A proof before printing' },
        {
          p: 'A good printer sends a digital proof showing the design at size, with colours and cut lines, and does not start production until you approve it in writing. For large runs or custom-size boxes, ask whether a physical sample can be made before the full run.',
        },
        { h: '4. The right printing method for the quantity' },
        {
          p: 'Digital printing suits short runs and urgent jobs; offset is cheaper at volume and holds colour more consistently. A printer that offers both can recommend the better fit for your quantity instead of pushing one method. Our guide to offset vs digital printing explains the difference in detail.',
        },
        { h: '5. Finishes done in-house' },
        {
          p: 'Hot foil in gold or silver, spot UV, matte and soft-touch lamination and die-cutting are what make premium print stand out. Ask whether these finishes are done in the same plant: in-house finishing saves time and lowers the risk of damage in transit.',
        },
        { h: '6. A detailed quote you can compare' },
        {
          p: 'Do not compare prices until you are sure the quotes describe the same product. A clear quote usually states:',
        },
        {
          ul: [
            'The quantity and finished size.',
            'The paper or material and its weight (gsm).',
            'The number of colours, and single- or double-sided printing.',
            'The exact finishes.',
            'The cost of a proof or sample, if any, and of design work if you need it.',
            'The lead time after proof approval, and how delivery works and costs.',
            'Whether VAT is included.',
          ],
        },
        { h: '7. Reviews: count and recency, not just stars' },
        {
          p: 'Google Maps reviews help, but look past the average: how many reviews are there, how recent are they, and do they mention the kind of job you need, such as boxes, cups or signs? Five stars from customers who printed business cards say little about box quality.',
        },
        { h: '8. Location and delivery' },
        {
          p: 'Many of Dammam’s printers are in Al Adamah, Al Badiyah and Al Qazaz. If you are in Al Khobar, Dhahran, Jubail or outside the Eastern Province, ask about delivery time and cost, and whether shipments are tracked.',
        },
        { h: 'Questions to ask before you order' },
        {
          ul: [
            'Have you made this kind of product before, and can we see examples?',
            'Is the job printed and finished in your own plant?',
            'Do you send a proof before printing, and can you make a sample?',
            'Which printing method do you recommend for this quantity, and why?',
            'What exactly does the price include?',
            'What is the lead time after proof approval, and how will the order reach us?',
          ],
        },
        { h: 'How Art Zone answers these questions' },
        {
          p: 'The Art Zone Printing plant is on 18th Street in Al Badiyah, Dammam, open to visitors Saturday to Thursday from 9 am to 9 pm. Design, cutting dies, digital and offset printing and finishing are all done in the plant; you approve a digital proof before production; and orders ship to every city in Saudi Arabia with tracking. For quantities, prices and lead times on your job, message the team on WhatsApp.',
        },
      ],
      faq: [
        {
          q: 'What is the best printing company in Dammam?',
          a: 'It depends on your job. Choose a printer that makes that kind of product in its own plant, sends a proof before printing, gives a detailed quote, and has recent reviews that mention the same work. Get two or three quotes to compare.',
        },
        {
          q: 'How can I tell whether a printer prints in-house?',
          a: 'Ask where the job will be printed and finished, and ask to visit the production floor or see photos of the machines and finished work. A printer with its own plant will answer clearly.',
        },
        {
          q: 'Is a digital proof enough?',
          a: 'For most flat print, such as business cards and brochures, yes. For custom-size boxes and large runs, ask for a physical sample before production.',
        },
        {
          q: 'Can I visit the Art Zone plant?',
          a: 'Yes. The plant is on 18th Street in Al Badiyah, Dammam, open Saturday to Thursday from 9 am to 9 pm. You can also place the whole order on WhatsApp without visiting.',
        },
      ],
    },
  },
  {
    slug: 'paper-cup-sizes',
    published: '2026-10-25',
    updated: '2026-11-13',
    services: ['paper-cups', 'cafe-packaging'],
    cover: {
      file: 'paper-cup-sizes',
      alt: { ar: 'أربعة أكواب ورقية بمقاسات متدرجة من الإسبريسو حتى 16 أونز على طاولة مقهى', en: 'Four paper cups in ascending sizes, from espresso to 16 oz, on a café counter' },
    },
    ar: {
      title: 'مقاسات الأكواب الورقية بالأونز والمليلتر: دليل اختيار مقاس الكوب | آرت زون',
      description: 'جدول مقاسات الأكواب الورقية (قياسات وأحجام الأكواب) بالأونز والمليلتر من 4 إلى 20 أونز، مع القطر والارتفاع التقريبي، ومقاسات الأكواب الباردة، والفرق بين السنقل والدبل، وتجهيز تصميم الكوب للطباعة.',
      h1: 'مقاسات الأكواب الورقية بالأونز والمليلتر: أي مقاس يناسب مقهاك؟',
      summary: 'تُقاس الأكواب الورقية (وتُسمّى أيضاً قياسات أو أحجام الأكواب) عادةً بالأونصة (oz)، والأونصة تعادل نحو 30 مل. الأكثر شيوعاً في المقاهي أربعة مقاسات: 4 أونز (نحو 120 مل) للإسبريسو، و8 أونز (نحو 240 مل) للكابتشينو والفلات وايت، و12 أونز (نحو 355 مل) للاتيه والمشروبات المعتادة، و16 أونز (نحو 475 مل) للأحجام الكبيرة. ويكفي معظم المقاهي مقاسان أو ثلاثة فقط.',
      blocks: [
        { h: 'جدول مقاسات الأكواب الورقية بالمليلتر' },
        {
          p: 'يشير مقاس الكوب إلى سعته حتى الحافة تقريباً، لذلك تكون كمية المشروب المقدَّم أقل قليلاً من السعة المكتوبة. وتختلف السعة الفعلية بفارق بسيط بين مصنّع وآخر، فالأرقام التالية تقريبية.',
        },
        {
          table: {
            head: ['المقاس', 'السعة التقريبية', 'الاستخدام الشائع'],
            rows: [
              ['4 أونز', 'نحو 120 مل', 'الإسبريسو، القهوة السعودية، عينات التذوق'],
              ['6 أونز', 'نحو 180 مل', 'الكورتادو والمشروبات الصغيرة في المقاهي المختصة'],
              ['8 أونز', 'نحو 240 مل', 'الكابتشينو، الفلات وايت، الشاي'],
              ['12 أونز', 'نحو 355 مل', 'اللاتيه، الأمريكانو، المشروب الساخن المعتاد (المقاس الوسط)'],
              ['16 أونز', 'نحو 475 مل', 'الأحجام الكبيرة من اللاتيه والموكا'],
              ['20 أونز', 'نحو 590 مل', 'الأحجام الكبيرة جداً، والمشروبات الباردة'],
            ],
          },
        },
        {
          cta: {
            title: 'اخترتم المقاس؟ نطبع أكوابكم بشعاركم',
            text: 'يطبع مصنع آرت زون للطباعة في الدمام الأكواب الورقية السنقل والدبل والأكواب البلاستيكية الشفافة بشعار مقهاكم وبكافة الأحجام، مع بروفة رقمية قبل الطباعة وشحن لكافة مدن المملكة.',
            button: 'اطلبوا عرض سعر للأكواب عبر واتساب',
            slug: 'paper-cups',
          },
        },
        { h: 'أبعاد الكوب: القطر والارتفاع' },
        {
          p: 'عند السؤال عن «مقاس الكوب» يُقصد أحياناً أبعاده لا سعته، وهي مهمة لاختيار الغطاء والكمّ وحامل الأكواب. الأبعاد التالية شائعة في السوق لكنها تختلف بين المصنّعين، فاطلبوا المواصفات الدقيقة قبل الطلب.',
        },
        {
          table: {
            head: ['المقاس', 'قطر الحافة (تقريبي)', 'الارتفاع (تقريبي)'],
            rows: [
              ['4 أونز', 'نحو 62 ملم', 'نحو 60 ملم'],
              ['8 أونز', 'نحو 80 ملم', 'نحو 92 ملم'],
              ['12 أونز', 'نحو 90 ملم', 'نحو 110 ملم'],
              ['16 أونز', 'نحو 90 ملم', 'نحو 135 ملم'],
            ],
          },
        },
        {
          p: 'لاحظوا أن كوبي 12 و16 أونز يشتركان غالباً في قطر الحافة نفسه، فيمكن أن يستخدما الغطاء نفسه، وهذا يبسّط المخزون.',
        },
        { h: 'مقاسات أكواب المشروبات الباردة' },
        {
          p: 'تُقدَّم المشروبات الباردة غالباً في أكواب بلاستيكية شفافة بمقاسات أكبر، أشيعها 12 و16 و20 أونز، مع غطاء مسطح للمشروبات العادية أو غطاء مقبب للمشروبات التي تعلوها الكريمة. ويُختار مقاس أكبر من المشروب الساخن المقابل لأن الثلج يشغل جزءاً من السعة.',
        },
        { h: 'الكوب السنقل أم الدبل؟' },
        {
          ul: [
            'الكوب السنقل (جدار مفرد): ورقة واحدة، أقل تكلفة، ويحتاج غالباً إلى كمّ عازل عند تقديم المشروبات الساخنة.',
            'الكوب الدبل (جدار مزدوج): طبقتان بينهما فراغ يعزل الحرارة، فيُمسك مباشرة دون كمّ، ويعطي ملمساً أمتن ومظهراً أفخم.',
            'الكوب البلاستيكي الشفاف: للمشروبات الباردة، ويُظهر ألوان المشروب، ويُطبع عليه الشعار عادةً بلون واحد أو لونين.',
          ],
        },
        { h: 'كيف تختار المقاسات لقائمتك؟' },
        {
          ul: [
            'ابدأ من قائمة المشروبات: حدّد المشروب الأكثر مبيعاً واختر مقاسه أولاً.',
            'قلّل عدد المقاسات: مقاسان أو ثلاثة تكفي غالباً، وتقلّل تكلفة الطباعة والتخزين.',
            'وحّد الأغطية قدر الإمكان: بعض المقاسات المتقاربة تشترك في قطر الحافة نفسه، فاسأل عن ذلك قبل الطلب.',
            'فكّر في الطلبات الخارجية: الكوب الدبل يحافظ على حرارة المشروب ويحمي يد العميل أثناء التوصيل.',
          ],
        },
        { h: 'تجهيز تصميم الكوب للطباعة' },
        {
          p: 'لا يُطبع الكوب وهو مجسم، بل تُطبع ورقته وهي مسطحة على شكل مروحة منحنية ثم تُشكَّل. لذلك يحتاج التصميم إلى قالب (ديلاين) خاص بكل مقاس، مع مراعاة خط اللحام حيث يلتقي طرفا الورقة، وتجنّب وضع الشعار أو النصوص المهمة عليه.',
        },
        {
          ul: [
            'اطلبوا قالب المقاس من المطبعة قبل بدء التصميم.',
            'أبقوا الشعار والنصوص بعيداً عن خط اللحام وعن الحافة العلوية والسفلية.',
            'أرسلوا الشعار بصيغة متجهة (PDF أو AI أو EPS) مع أكواد ألوان الهوية.',
            'اعتمدوا البروفة الرقمية قبل بدء الإنتاج.',
          ],
        },
      ],
      faq: [
        {
          q: 'كم مليلتر في الكوب 8 أونز؟',
          a: 'الأونصة السائلة تعادل نحو 29.6 مل، فيتسع الكوب 8 أونز لنحو 240 مل حتى الحافة، ويُقدَّم فيه عادةً أقل من ذلك قليلاً.',
        },
        {
          q: 'كم مليلتر في الكوب 12 أونز؟',
          a: 'يتسع الكوب 12 أونز لنحو 355 مل حتى الحافة، وهو المقاس الوسط الأكثر استخداماً للاتيه والأمريكانو.',
        },
        {
          q: 'ما مقاسات الكوب الصغير والوسط والكبير؟',
          a: 'في أغلب المقاهي يكون الصغير 8 أونز (نحو 240 مل)، والوسط 12 أونز (نحو 355 مل)، والكبير 16 أونز (نحو 475 مل). ولا يوجد معيار موحّد، فكل مقهى يحدد أحجامه حسب قائمته.',
        },
        {
          q: 'ما المقاس المناسب للقهوة السعودية؟',
          a: 'تُقدَّم القهوة السعودية بكميات صغيرة، لذلك تُستخدم لها عادةً الأكواب الصغيرة بمقاس 4 أونز أو أقل.',
        },
        {
          q: 'هل يصلح الكوب الورقي للمشروبات الباردة؟',
          a: 'الأكواب الورقية مصممة أساساً للمشروبات الساخنة، وتُستخدم للمشروبات الباردة عادةً أكواب بلاستيكية شفافة أو أكواب ورقية مخصصة للبارد مقاومة للتكثّف.',
        },
        {
          q: 'ما أقل كمية لطباعة الأكواب في آرت زون؟',
          a: 'تختلف حسب نوع الكوب ومقاسه وطريقة الطباعة. أرسلوا المقاس والكمية التقريبية عبر واتساب ونرد بالحد الأدنى وعرض السعر خلال ساعات العمل.',
        },
      ],
    },
    en: {
      title: 'Paper Cup Sizes in oz and ml: Chart, Dimensions & How to Choose | Art Zone',
      description: 'A paper cup size chart in ounces and millilitres from 4 to 20 oz, with typical rim diameter and height, cold cup sizes, single vs double wall, and how to prepare cup artwork for print.',
      h1: 'Paper cup sizes in oz and ml: which size suits your café?',
      summary: 'Paper cups are usually sized in fluid ounces (oz); one ounce is about 30 ml. Four sizes cover most cafés: 4 oz (about 120 ml) for espresso, 8 oz (about 240 ml) for cappuccino and flat white, 12 oz (about 355 ml) for lattes and regular drinks, and 16 oz (about 475 ml) for large drinks. Most cafés need only two or three of them.',
      blocks: [
        { h: 'Paper cup size chart in ml' },
        {
          p: 'A cup size refers to its capacity filled roughly to the brim, so the drink you serve is a little less than the stated size. Actual capacity also varies slightly between manufacturers, so treat these figures as approximate.',
        },
        {
          table: {
            head: ['Size', 'Approx. capacity', 'Typical use'],
            rows: [
              ['4 oz', 'about 120 ml', 'Espresso, Saudi coffee, tasting samples'],
              ['6 oz', 'about 180 ml', 'Cortado and small specialty drinks'],
              ['8 oz', 'about 240 ml', 'Cappuccino, flat white, tea'],
              ['12 oz', 'about 355 ml', 'Latte, americano, the regular (medium) hot drink'],
              ['16 oz', 'about 475 ml', 'Large lattes and mochas'],
              ['20 oz', 'about 590 ml', 'Extra-large drinks and cold drinks'],
            ],
          },
        },
        {
          cta: {
            title: 'Picked your sizes? We print them with your logo',
            text: 'Art Zone Printing prints single-wall, double-wall and clear cold cups with your café logo at its plant in Dammam, in every size, with a digital proof before printing and delivery across Saudi Arabia.',
            button: 'Get a cup quote on WhatsApp',
            slug: 'paper-cups',
          },
        },
        { h: 'Cup dimensions: rim diameter and height' },
        {
          p: '“Cup size” sometimes means the dimensions rather than the capacity, and they matter when you choose lids, sleeves and carriers. The figures below are common in the market but vary between manufacturers, so ask for the exact specification before you order.',
        },
        {
          table: {
            head: ['Size', 'Rim diameter (approx.)', 'Height (approx.)'],
            rows: [
              ['4 oz', 'about 62 mm', 'about 60 mm'],
              ['8 oz', 'about 80 mm', 'about 92 mm'],
              ['12 oz', 'about 90 mm', 'about 110 mm'],
              ['16 oz', 'about 90 mm', 'about 135 mm'],
            ],
          },
        },
        {
          p: 'Note that 12 oz and 16 oz cups often share the same rim diameter, so they can use the same lid, which keeps stock simple.',
        },
        { h: 'Cold cup sizes' },
        {
          p: 'Cold drinks usually go into clear plastic cups in larger sizes, most often 12, 16 and 20 oz, with a flat lid for regular drinks or a dome lid for drinks topped with cream. Pick a size up from the matching hot drink, because ice takes up part of the volume.',
        },
        { h: 'Single wall or double wall?' },
        {
          ul: [
            'Single wall: one layer of paper, lower cost, usually needs a sleeve for hot drinks.',
            'Double wall: two layers with an insulating gap, held without a sleeve, sturdier and more premium in the hand.',
            'Clear plastic: for cold drinks; shows off the drink and usually carries a one- or two-colour logo.',
          ],
        },
        { h: 'How to choose sizes for your menu' },
        {
          ul: [
            'Start from the menu: pick the size of your best-selling drink first.',
            'Keep the range small: two or three sizes are usually enough and lower printing and storage costs.',
            'Share lids where you can: some neighbouring sizes use the same rim diameter, so ask before you order.',
            'Think about delivery: double-wall cups keep drinks hot and protect the customer’s hand in transit.',
          ],
        },
        { h: 'Preparing cup artwork for print' },
        {
          p: 'A cup is not printed in 3D: its paper is printed flat as a curved fan shape and then formed. Each size needs its own template (die-line), and the artwork must allow for the seam where the two ends of the paper overlap — keep logos and key text away from it.',
        },
        {
          ul: [
            'Ask the printer for the template of your size before you start designing.',
            'Keep the logo and text away from the seam and the top and bottom edges.',
            'Send the logo as a vector file (PDF, AI or EPS) with your brand colour codes.',
            'Approve the digital proof before production starts.',
          ],
        },
      ],
      faq: [
        {
          q: 'How many ml is an 8 oz cup?',
          a: 'One fluid ounce is about 29.6 ml, so an 8 oz cup holds about 240 ml to the brim and is usually served a little below that.',
        },
        {
          q: 'How many ml is a 12 oz cup?',
          a: 'A 12 oz cup holds about 355 ml to the brim. It is the most common medium size, used for lattes and americanos.',
        },
        {
          q: 'What are small, medium and large cup sizes?',
          a: 'In most cafés small is 8 oz (about 240 ml), medium is 12 oz (about 355 ml) and large is 16 oz (about 475 ml). There is no fixed standard; each café sets its sizes around its menu.',
        },
        {
          q: 'Which size is used for Saudi coffee?',
          a: 'Saudi coffee is served in small amounts, so small cups of 4 oz or less are typically used.',
        },
        {
          q: 'Can paper cups be used for cold drinks?',
          a: 'Paper cups are designed mainly for hot drinks. Cold drinks usually go into clear plastic cups, or paper cups made for cold drinks that resist condensation.',
        },
        {
          q: 'What is the minimum cup order at Art Zone?',
          a: 'It depends on the cup type, size and print method. Send the size and rough quantity on WhatsApp and we will reply with the minimum and a quote during working hours.',
        },
      ],
    },
  },

  {
    slug: 'offset-vs-digital-printing',
    published: '2026-10-25',
    updated: '2026-11-13',
    services: ['business-cards', 'boxes', 'stickers-labels', 'banners'],
    cover: {
      file: 'offset-vs-digital',
      alt: { ar: 'ماكينة طباعة أوفست إلى جانب ماكينة طباعة رقمية في مطبعة حديثة', en: 'An offset press beside a digital production printer in a modern print shop' },
    },
    ar: {
      title: 'طباعة الأوفست والطباعة الرقمية (الديجيتال): ما الفرق ومتى تختار كلاً منهما؟ | آرت زون',
      description: 'ما هي طباعة الأوفست؟ وما هي الطباعة الرقمية (الديجيتال)؟ شرح طريقة عمل كل منهما، ومقارنة في التكلفة والسرعة والجودة ومطابقة الألوان، ومتى تختار كلاً منهما للكروت والبروشورات والعلب.',
      h1: 'طباعة الأوفست أم الطباعة الرقمية (الديجيتال)؟ الفرق ومتى تختار كلاً منهما',
      summary: 'طباعة الأوفست تنقل الحبر من ألواح معدنية إلى أسطوانة مطاطية ثم إلى الورق، فتحتاج إلى تجهيز مسبق، لكن تكلفة القطعة تنخفض كلما زادت الكمية مع ثبات أعلى في الألوان، فهي الأنسب للكميات الكبيرة. أما الطباعة الرقمية (الديجيتال) فتطبع مباشرة من الملف دون ألواح، فهي الأنسب للكميات الصغيرة والطلبات العاجلة والطباعة المخصصة لكل نسخة.',
      blocks: [
        { h: 'ما هي طباعة الأوفست؟' },
        {
          p: 'طباعة الأوفست (وتُكتب أحياناً «اوفسيت») هي الطريقة الأكثر استخداماً لطباعة الكميات التجارية الكبيرة من الورق والكرتون. تقوم على مبدأ أن الماء والحبر الزيتي لا يمتزجان: تُنقل صورة كل لون إلى لوح معدني مسطح يُعالَج بحيث تجذب مناطق التصميم الحبر وتجذب بقية المساحة الماء، فيلتصق الحبر بمناطق التصميم فقط، ثم ينتقل من اللوح إلى أسطوانة مطاطية (البطانية) ومنها إلى الورق. ومن هنا جاء اسمها، فكلمة «أوفست» تعني الإزاحة أو النقل غير المباشر، لأن الحبر لا ينتقل من اللوح إلى الورق مباشرة.',
        },
        {
          p: 'تُطبع معظم الألوان في الأوفست بأربعة ألواح للألوان الأساسية (CMYK)، ويمكن إضافة لوح خامس للون خاص من ألوان الهوية (بانتون) عندما تكون دقة اللون مهمة.',
        },
        { h: 'ما هي الطباعة الرقمية (الديجيتال)؟' },
        {
          p: 'الطباعة الرقمية تنقل التصميم من ملف الحاسب إلى الورق مباشرة، دون ألواح أو تجهيز مسبق للماكينة. وتعمل المطابع الرقمية إما بالحبر الجاف (التونر) بتقنية قريبة من الطابعات الليزرية، أو بالحبر السائل بتقنية النفث (إنكجت). ولأن كل نسخة تُطبع من الملف مباشرة، يمكن أن تختلف كل نسخة عن الأخرى، كطباعة اسم أو رقم مختلف على كل بطاقة.',
        },
        { h: 'الفرق بين طباعة الأوفست والطباعة الرقمية: مقارنة سريعة' },
        {
          table: {
            head: ['المعيار', 'الطباعة الرقمية (الديجيتال)', 'الأوفست'],
            rows: [
              ['التجهيز قبل الطباعة', 'لا يحتاج إلى ألواح', 'ألواح وضبط للماكينة'],
              ['تكلفة القطعة', 'ثابتة تقريباً مهما زادت الكمية', 'تنخفض كلما زادت الكمية'],
              ['الكميات المناسبة', 'صغيرة ومتوسطة', 'متوسطة وكبيرة'],
              ['السرعة للطلبات الصغيرة', 'أسرع', 'أبطأ بسبب التجهيز'],
              ['تخصيص كل نسخة (أسماء، أرقام)', 'ممكن بسهولة', 'غير عملي'],
              ['مطابقة ألوان الهوية (بانتون)', 'تقريبية', 'دقيقة بألوان خاصة'],
              ['تنوع الورق والمقاسات', 'محدود نسبياً', 'أوسع'],
            ],
          },
        },
        { h: 'متى تختار الطباعة الرقمية؟' },
        {
          ul: [
            'كمية صغيرة من بطاقات الأعمال (الكروت الشخصية) أو طلب عاجل.',
            'دعوات أو بطاقات تحمل اسماً أو رقماً مختلفاً في كل نسخة.',
            'نموذج أولي أو عينة قبل الطباعة بكمية كبيرة.',
          ],
        },
        { h: 'متى تختار الأوفست؟' },
        {
          ul: [
            'كميات كبيرة من البروشورات والكتالوجات والأوراق الرسمية.',
            'هوية تعتمد على لون محدد يجب أن يتطابق في كل الطلبات.',
            'العلب والمطبوعات التي تحتاج إلى ورق خاص أو مقاسات كبيرة.',
          ],
        },
        { h: 'وماذا عن الطباعة العريضة؟' },
        {
          p: 'للبنرات واللوحات والملصقات الكبيرة تُستخدم ماكينات الطباعة العريضة التي تطبع على الفينيل والأقمشة والكانفاس بعروض كبيرة. وفي مصنع آرت زون بالدمام تُوزَّع الطلبات حسب طبيعتها: الأوفست للكميات الكبيرة، والرقمية للسرعة، والطباعة العريضة للمساحات الكبيرة.',
        },
        { h: 'نقطة التعادل بين الطريقتين' },
        {
          p: 'لا توجد كمية واحدة تفصل بين الطريقتين، فنقطة التعادل تختلف حسب نوع المنتج والمقاس وعدد الألوان والتشطيبات. لذلك أرسلوا المنتج والكمية والموعد، ونقترح الطريقة الأوفر لطلبكم.',
        },
      ],
      faq: [
        {
          q: 'هل جودة الطباعة الرقمية أقل من الأوفست؟',
          a: 'جودة الطباعة الرقمية الحديثة عالية جداً وتناسب معظم المطبوعات التجارية، ويبقى للأوفست تفوّق في مطابقة ألوان الهوية الخاصة (بانتون) وثباتها في الكميات الكبيرة.',
        },
        {
          q: 'أيهما أرخص لطباعة 500 بطاقة أعمال؟',
          a: 'يعتمد ذلك على الورق والتشطيب، لكن الكميات الصغيرة تكون غالباً أوفر بالطباعة الرقمية لأنها لا تحتاج إلى تجهيز ألواح. أرسلوا التفاصيل عبر واتساب لنقارن لكم.',
        },
        {
          q: 'ما معنى كلمة أوفست في الطباعة؟',
          a: 'تعني الإزاحة أو النقل غير المباشر: ينتقل الحبر من اللوح المعدني إلى أسطوانة مطاطية أولاً ثم إلى الورق، بدلاً من أن يلامس اللوح الورق مباشرة.',
        },
        {
          q: 'هل تُطبع العلب والبوكسات بالأوفست أم بالطباعة الرقمية؟',
          a: 'تُطبع علب الكرتون بالكميات التجارية عادةً بالأوفست لثبات الألوان وانخفاض تكلفة القطعة، بينما تناسب الطباعة الرقمية العينات والكميات الصغيرة جداً. ونقترح لكم الطريقة الأنسب حسب الكمية والتشطيب.',
        },
        {
          q: 'ما المقصود بالمطابع الرقمية؟',
          a: 'هي ماكينات طباعة إنتاجية تطبع من الملف مباشرة بالحبر الجاف (التونر) أو الحبر السائل، دون ألواح، وتُستخدم للكميات الصغيرة والمتوسطة والطلبات العاجلة والمطبوعات المخصصة لكل نسخة.',
        },
      ],
    },
    en: {
      title: 'Offset vs Digital Printing: What Each Is and When to Use It | Art Zone',
      description: 'What is offset printing, and what is digital printing? How each method works, compared on cost, speed, quality and colour matching, with when to choose each for business cards, brochures and boxes.',
      h1: 'Offset vs digital printing: the difference and when to use each',
      summary: 'Offset printing transfers ink from metal plates to a rubber blanket and then onto paper. It needs setup, but the cost per piece falls as quantity rises and colour stays more consistent, so it suits large runs. Digital printing prints straight from the file with no plates, so it suits short runs, urgent jobs and personalised copies.',
      blocks: [
        { h: 'What is offset printing?' },
        {
          p: 'Offset printing (offset lithography) is the most widely used method for large commercial runs on paper and board. It relies on oil-based ink and water not mixing: each colour is transferred to a flat metal plate treated so that the image areas attract ink and the rest attracts water. The inked image then moves from the plate to a rubber blanket and from the blanket to the paper. That indirect transfer is where the name comes from: the plate never touches the paper.',
        },
        {
          p: 'Most offset work uses four plates for the process colours (CMYK). A fifth plate can carry a special brand colour (Pantone) when exact colour matters.',
        },
        { h: 'What is digital printing?' },
        {
          p: 'Digital printing sends the design from the computer file straight to paper, with no plates or press setup. Digital presses use either dry toner, much like a laser printer, or liquid ink (inkjet). Because every copy is printed from the file, each one can be different, such as a different name or number on every card.',
        },
        { h: 'Offset vs digital: quick comparison' },
        {
          table: {
            head: ['Factor', 'Digital', 'Offset'],
            rows: [
              ['Setup before printing', 'No plates', 'Plates and press makeready'],
              ['Cost per piece', 'Roughly flat at any quantity', 'Falls as quantity rises'],
              ['Best run length', 'Short to medium', 'Medium to long'],
              ['Speed on small jobs', 'Faster', 'Slower, due to setup'],
              ['Per-copy personalisation', 'Easy', 'Impractical'],
              ['Brand colour (Pantone) match', 'Approximate', 'Precise, with spot colours'],
              ['Paper and size range', 'More limited', 'Wider'],
            ],
          },
        },
        { h: 'When to choose digital' },
        {
          ul: [
            'A small batch of business cards, or an urgent order.',
            'Invitations or cards with a different name or number on each copy.',
            'A prototype or sample before a large run.',
          ],
        },
        { h: 'When to choose offset' },
        {
          ul: [
            'Large runs of brochures, catalogues and stationery.',
            'A brand colour that must match exactly across every order.',
            'Boxes and print that need special stock or large sheet sizes.',
          ],
        },
        { h: 'And wide-format?' },
        {
          p: 'Banners, signs and large graphics are printed on wide-format machines that handle vinyl, fabric and canvas at large widths. At the Art Zone plant in Dammam, jobs are routed by their nature: offset for volume, digital for speed, and wide-format for scale.',
        },
        { h: 'The break-even point' },
        {
          p: 'There is no single quantity that separates the two; the break-even point depends on the product, size, number of colours and finishes. Send the product, quantity and deadline and we will recommend the more economical method for your job.',
        },
      ],
      faq: [
        {
          q: 'Is digital print quality lower than offset?',
          a: 'Modern digital print quality is very high and suits most commercial print. Offset still leads on matching special brand colours (Pantone) and keeping them consistent over long runs.',
        },
        {
          q: 'Which is cheaper for 500 business cards?',
          a: 'It depends on stock and finish, but small quantities are usually cheaper digitally because there are no plates to set up. Send the details on WhatsApp and we will compare for you.',
        },
        {
          q: 'What does “offset” mean in printing?',
          a: 'It means indirect transfer: ink moves from the metal plate to a rubber blanket first and then onto the paper, instead of the plate touching the paper directly.',
        },
        {
          q: 'Are boxes printed offset or digitally?',
          a: 'Commercial runs of cartons are usually printed offset for consistent colour and a lower cost per piece, while digital suits samples and very short runs. We suggest the right method for your quantity and finish.',
        },
        {
          q: 'What is a digital press?',
          a: 'A production printing machine that prints straight from the file with toner or liquid ink and no plates, used for short and medium runs, urgent jobs and personalised print.',
        },
      ],
    },
  },

  {
    slug: 'print-ready-files',
    published: '2026-10-25',
    updated: '2026-10-25',
    services: ['business-cards', 'banners', 'boxes'],
    cover: {
      file: 'print-ready-files',
      alt: { ar: 'مكتب مصمم عليه شاشة تعرض تصميماً بخطوط القص ومروحة ألوان CMYK وبروفة مطبوعة', en: 'A designer’s desk with a print layout showing crop marks, a CMYK swatch fan and a printed proof' },
    },
    ar: {
      title: 'كيف تجهّز ملف التصميم للطباعة؟ قائمة تدقيق قبل الإرسال | آرت زون',
      description: 'قائمة تدقيق لتجهيز ملف التصميم للطباعة: نظام الألوان CMYK، الدقة 300 نقطة لكل إنش، هوامش القص (النزف) 3 مم، تحويل الخطوط، وتجهيز طبقات البصمة واليوﭬي وخط القص.',
      h1: 'كيف تجهّز ملف التصميم للطباعة؟ قائمة تدقيق قبل الإرسال',
      summary: 'الملف الجاهز للطباعة يكون غالباً بنظام ألوان CMYK، وبدقة 300 نقطة لكل إنش بالمقاس الفعلي، مع هامش قص (نزف) بنحو 3 مم من كل جانب، وخطوط محوّلة أو مضمّنة، ويُصدَّر بصيغة PDF. وتحتاج التشطيبات الخاصة كالبصمة واليوﭬي وخط القص إلى طبقات منفصلة.',
      blocks: [
        { h: '1. نظام الألوان: CMYK وليس RGB' },
        {
          p: 'تعرض الشاشات الألوان بنظام RGB، بينما تطبع الماكينات بأربعة أحبار CMYK. لذلك صمّموا الملف بنظام CMYK أو حوّلوه قبل الإرسال، وتوقعوا اختلافاً بسيطاً في الألوان الزاهية جداً. وإذا كانت للهوية ألوان محددة فأرسلوا أكواد البانتون الخاصة بها.',
        },
        { h: '2. الدقة: 300 نقطة لكل إنش بالمقاس الفعلي' },
        {
          p: 'تحتاج الصور في المطبوعات القريبة من العين، كالكروت والبروشورات والعلب، إلى دقة 300 نقطة لكل إنش (dpi) بمقاسها الفعلي في التصميم. أما البنرات واللوحات الكبيرة التي تُشاهد من مسافة فتكفيها دقة أقل عادةً. وتكبير صورة صغيرة لا يرفع جودتها.',
        },
        { h: '3. هامش القص (النزف) والمنطقة الآمنة' },
        {
          ul: [
            'مدّوا الخلفيات والصور خارج حدود التصميم بنحو 3 مم من كل جانب، حتى لا تظهر حواف بيضاء بعد القص.',
            'أبقوا النصوص والشعار داخل المنطقة الآمنة، على بعد 3 إلى 5 مم على الأقل من خط القص.',
            'لا تضعوا إطاراً رفيعاً ملاصقاً لحافة التصميم، فأي انحراف بسيط في القص يُظهره غير متساوٍ.',
          ],
        },
        { h: '4. الخطوط والشعار' },
        {
          ul: [
            'حوّلوا الخطوط إلى منحنيات (Outlines) أو ضمّنوها في ملف PDF، خاصة الخطوط العربية.',
            'أرسلوا الشعار بصيغة متجهة (AI أو EPS أو PDF) لا كصورة.',
            'استخدموا الأسود الصافي (100% K) للنصوص الصغيرة حتى تُطبع حادة وواضحة.',
          ],
        },
        { h: '5. التشطيبات الخاصة وخط القص' },
        {
          p: 'تحتاج البصمة الحرارية واليوﭬي الموضعي إلى طبقة منفصلة تحتوي فقط على العناصر المطلوب تشطيبها، بلون واحد متجه. وبالمثل يوضع خط القص (الدايكت) للعلب والملصقات المشكّلة في طبقة مستقلة بلون خاص، دون أن يُطبع.',
        },
        { h: '6. صيغة الملف' },
        {
          table: {
            head: ['الصيغة', 'متى تستخدم'],
            rows: [
              ['PDF', 'الصيغة المفضلة للملف النهائي، مع تضمين الخطوط والصور'],
              ['AI / EPS', 'الشعارات والتصاميم المتجهة'],
              ['PSD', 'التصاميم المعتمدة على الصور، بدقة عالية وبالمقاس الفعلي'],
            ],
          },
        },
        {
          p: 'يقبل مصنع آرت زون ملفات PDF وAI وPSD وEPS عالية الدقة، ويراجع فريق التدقيق الفني كل ملف ويرسل بروفة رقمية لاعتمادها قبل الطباعة. وإن لم يكن لديكم ملف جاهز، فيكفي إرسال الشعار والفكرة ليجهّز الفريق الملف.',
        },
      ],
      faq: [
        {
          q: 'ماذا يحدث إذا أرسلت الملف بنظام RGB؟',
          a: 'يُحوَّل الملف إلى CMYK قبل الطباعة، وقد تبدو بعض الألوان الزاهية أهدأ قليلاً. لذلك نرسل بروفة رقمية لتعتمدوا الألوان قبل الإنتاج.',
        },
        {
          q: 'كم يكون هامش النزف؟',
          a: 'المتعارف عليه نحو 3 مم من كل جانب، وقد يختلف لبعض المنتجات كالعلب والأكواب التي لها قوالب خاصة.',
        },
        {
          q: 'هل يمكن الطباعة من ملف Word أو صورة من الجوال؟',
          a: 'يمكن الاستفادة منهما كمرجع للفكرة، لكن فريق التدقيق الفني سيعيد تجهيز التصميم بالمقاس والدقة المناسبين قبل الطباعة.',
        },
      ],
    },
    en: {
      title: 'How to Prepare Print-Ready Files: Checklist Before You Send | Art Zone',
      description: 'A checklist for print-ready artwork: CMYK colour, 300 dpi at final size, 3 mm bleed, outlined fonts, and separate layers for foil, spot UV and die-lines.',
      h1: 'How to prepare a print-ready file: a checklist before you send',
      summary: 'A print-ready file is usually in CMYK, at 300 dpi at final size, with about 3 mm of bleed on every side and fonts outlined or embedded, exported as a PDF. Special finishes such as foil, spot UV and die-cut lines need their own separate layers.',
      blocks: [
        { h: '1. Colour: CMYK, not RGB' },
        {
          p: 'Screens display colour in RGB, while presses print with four CMYK inks. Design in CMYK or convert before sending, and expect very bright colours to shift slightly. If your brand uses specific colours, send their Pantone codes.',
        },
        { h: '2. Resolution: 300 dpi at final size' },
        {
          p: 'Images in print seen up close — cards, brochures, boxes — need 300 dots per inch at their actual size in the layout. Banners and large signs viewed from a distance usually need less. Enlarging a small image does not add detail.',
        },
        { h: '3. Bleed and safe zone' },
        {
          ul: [
            'Extend backgrounds and images about 3 mm past the trim on every side, so no white edges show after cutting.',
            'Keep text and logos inside the safe zone, at least 3–5 mm in from the trim line.',
            'Avoid thin borders hugging the edge; any small cutting tolerance makes them look uneven.',
          ],
        },
        { h: '4. Fonts and logos' },
        {
          ul: [
            'Convert fonts to outlines or embed them in the PDF — especially Arabic fonts.',
            'Send logos as vector files (AI, EPS or PDF), not images.',
            'Use pure black (100% K) for small text so it prints sharp.',
          ],
        },
        { h: '5. Special finishes and die-lines' },
        {
          p: 'Hot foil and spot UV need a separate layer containing only the elements to be finished, in a single vector colour. Likewise, the die-cut line for boxes and shaped stickers goes on its own layer in a spot colour and is not printed.',
        },
        { h: '6. File format' },
        {
          table: {
            head: ['Format', 'Use it for'],
            rows: [
              ['PDF', 'The preferred final file, with fonts and images embedded'],
              ['AI / EPS', 'Logos and vector artwork'],
              ['PSD', 'Image-based designs, high resolution at final size'],
            ],
          },
        },
        {
          p: 'Art Zone accepts high-resolution PDF, AI, PSD and EPS files. Our prepress team checks every file and sends a digital proof for approval before printing. If you have no print-ready file, send the logo and the idea and the team will prepare it.',
        },
      ],
      faq: [
        {
          q: 'What happens if I send an RGB file?',
          a: 'It is converted to CMYK before printing and some bright colours may look a little calmer, which is why we send a digital proof for you to approve the colours first.',
        },
        {
          q: 'How much bleed should I add?',
          a: 'About 3 mm on each side is standard; boxes and cups have their own templates and can differ.',
        },
        {
          q: 'Can you print from a Word file or a phone photo?',
          a: 'They are useful as a reference for the idea, but our prepress team will rebuild the design at the right size and resolution before printing.',
        },
      ],
    },
  },

  {
    slug: 'print-finishes',
    published: '2026-10-25',
    updated: '2026-10-25',
    services: ['business-cards', 'boxes', 'stickers-labels'],
    cover: {
      file: 'print-finishes',
      alt: { ar: 'بطاقات أعمال سوداء ببصمة ذهبية ويوﭬي موضعي لامع وعلبة هدايا فاخرة', en: 'Black business cards with gold foil and glossy spot UV, beside a premium gift box' },
    },
    ar: {
      title: 'دليل تشطيبات الطباعة: البصمة واليوﭬي الموضعي والسلوفان المخملي والقص | آرت زون',
      description: 'ما الفرق بين البصمة الحرارية (الفويل) واليوﭬي الموضعي والسلوفان اللامع والمطفي والمخملي والقص بالقالب (الدايكت)؟ متى تستخدم كل تشطيب وكيف تجهّز الملف له.',
      h1: 'دليل تشطيبات الطباعة: البصمة واليوﭬي الموضعي والسلوفان والقص',
      summary: 'التشطيبات خطوات تُنفَّذ بعد الطباعة لحماية المطبوع وإبراز الهوية. السلوفان يغلّف السطح كاملاً بلمسة لامعة أو مطفية أو مخملية، والبصمة الحرارية تضيف لمعة معدنية ذهبية أو فضية أو هولوغرافية، واليوﭬي الموضعي يضيف لمعة شفافة بارزة على عناصر محددة، والقص بالقالب (الدايكت) يمنح المطبوع شكلاً خاصاً.',
      blocks: [
        { h: 'التشطيبات بنظرة سريعة' },
        {
          table: {
            head: ['التشطيب', 'ماذا يفعل', 'الأنسب له'],
            rows: [
              ['السلوفان اللامع', 'طبقة شفافة لامعة تحمي السطح وتُبرز الألوان', 'المنيوهات، الأغلفة، المطبوعات كثيرة الاستخدام'],
              ['السلوفان المطفي', 'طبقة غير عاكسة بمظهر هادئ وأنيق', 'البروشورات وبطاقات الأعمال والأغلفة'],
              ['السلوفان المخملي (سوفت تاتش)', 'ملمس ناعم يشبه المخمل', 'بطاقات الأعمال الفاخرة وعلب الهدايا'],
              ['البصمة الحرارية (فويل)', 'رقاقة معدنية تُثبَّت بالحرارة والضغط بقالب', 'الشعارات والعناوين على الكروت والعلب'],
              ['اليوﭬي الموضعي (Spot UV)', 'طلاء شفاف لامع وبارز على عناصر محددة', 'إبراز الشعار فوق سطح مطفي أو مخملي'],
              ['القص بالقالب (دايكت)', 'قص المطبوع بشكل خاص بقالب', 'العلب، الملصقات المشكّلة، البطاقات ذات الحواف الخاصة'],
            ],
          },
        },
        { h: 'السلوفان: لامع أم مطفي أم مخملي؟' },
        {
          p: 'السلوفان طبقة رقيقة تُلصق على سطح المطبوع كاملاً، فتحميه من الرطوبة والخدوش وتطيل عمره. اللامع يُبرز الألوان ويعكس الضوء، والمطفي أهدأ وأسهل في القراءة تحت الإضاءة القوية، أما المخملي فيمنح ملمساً ناعماً فاخراً يلاحظه العميل بمجرد لمس البطاقة أو العلبة.',
        },
        {
          p: 'يُستحسن الانتباه إلى أن الأسطح المخملية الداكنة قد تُظهر آثار الأصابع والخدوش مع الاستخدام الكثيف، لذلك تناسب المطبوعات الفاخرة أكثر من المطبوعات كثيرة التداول.',
        },
        { h: 'البصمة الحرارية (الفويل)' },
        {
          p: 'تُنقل رقاقة معدنية رقيقة إلى الورق بقالب ساخن، فتظهر العناصر بلمعة ذهبية أو فضية أو هولوغرافية لا تحققها أحبار الطباعة العادية. تُستخدم عادةً للشعار والعناوين وأختام الضمان.',
        },
        {
          ul: [
            'جهّزوا عناصر البصمة كرسوم متجهة (Vector)، لا كصور.',
            'تجنّبوا الخطوط والنصوص الدقيقة جداً، فقد لا تُطبع البصمة فيها بوضوح.',
            'ضعوا عناصر البصمة في طبقة مستقلة بلون واحد.',
          ],
        },
        { h: 'اليوﭬي الموضعي (Spot UV)' },
        {
          p: 'طلاء شفاف لامع يُطبَّق على أجزاء محددة فقط من التصميم، ويجف بالأشعة فوق البنفسجية فيبدو بارزاً قليلاً عند اللمس. يظهر أجمل ما يكون فوق السلوفان المطفي أو المخملي، لأن التباين بين اللمعة والسطح الهادئ هو ما يلفت الانتباه.',
        },
        { h: 'القص بالقالب (الدايكت)' },
        {
          p: 'يُصنع قالب بحدود الشكل المطلوب ليقص المطبوع ويثنيه بدقة، وهو أساس تصنيع العلب والملصقات المشكّلة والبطاقات ذات الأشكال الخاصة. في الملصقات يمكن قص الملصق دون قص ورقة الظهر (القص النصفي) ليسهل نزعه.',
        },
        {
          ul: [
            'ارسموا خط القص في طبقة مستقلة بلون خاص، ولا يُطبع.',
            'اتركوا هامش نزف حول خط القص، وأبقوا النصوص بعيدة عنه.',
            'في العلب، اطلبوا القالب (الديلاين) الخاص بالمقاس قبل التصميم.',
          ],
        },
        { h: 'تشكيلات شائعة' },
        {
          ul: [
            'بطاقة أعمال فاخرة: سلوفان مخملي + يوﭬي موضعي على الشعار + بصمة ذهبية على الاسم.',
            'علبة هدايا: سلوفان مطفي + بصمة ذهبية للشعار + قص بالقالب.',
            'منيو مطعم: سلوفان لامع لحمايته من الاستخدام اليومي.',
          ],
        },
        {
          p: 'يضيف كل تشطيب مرحلة إنتاج إضافية، فيؤثر في التكلفة ومدة التنفيذ حسب الكمية. ولمعرفة تجهيز الملفات بالتفصيل راجعوا دليل تجهيز ملفات التصميم للطباعة.',
        },
      ],
      faq: [
        {
          q: 'هل يمكن الجمع بين البصمة واليوﭬي الموضعي على البطاقة نفسها؟',
          a: 'نعم، وهو من أكثر التشكيلات استخداماً للبطاقات الفاخرة، بشرط أن يكون لكل تشطيب طبقته المستقلة في الملف.',
        },
        {
          q: 'ما الفرق بين اليوﭬي الموضعي والسلوفان اللامع؟',
          a: 'السلوفان اللامع يغطي سطح المطبوع كاملاً، أما اليوﭬي الموضعي فيُطبَّق على عناصر مختارة فقط ويكون بارزاً قليلاً.',
        },
        {
          q: 'هل تزيد التشطيبات مدة التنفيذ؟',
          a: 'نعم، فكل تشطيب مرحلة إنتاج إضافية. نحدد لكم الموعد الدقيق مع عرض السعر حسب الكمية ونوع التشطيب.',
        },
      ],
    },
    en: {
      title: 'Print Finishes Guide: Foil, Spot UV, Soft-Touch & Die-Cutting | Art Zone',
      description: 'Hot foil, spot UV, gloss, matte and soft-touch lamination, and die-cutting explained: what each finish does, where to use it, and how to prepare the file.',
      h1: 'Print finishes explained: foil, spot UV, lamination and die-cutting',
      summary: 'Finishes are steps after printing that protect a piece and lift the brand. Lamination covers the whole surface in gloss, matte or soft-touch; hot foil adds metallic gold, silver or holographic shine; spot UV adds a raised clear gloss to selected elements; and die-cutting gives the piece a custom shape.',
      blocks: [
        { h: 'Finishes at a glance' },
        {
          table: {
            head: ['Finish', 'What it does', 'Best for'],
            rows: [
              ['Gloss lamination', 'Clear glossy film that protects and makes colour pop', 'Menus, covers, heavily handled print'],
              ['Matte lamination', 'Non-reflective film with a calm, refined look', 'Brochures, business cards, covers'],
              ['Soft-touch lamination', 'Velvety feel in the hand', 'Premium business cards and gift boxes'],
              ['Hot foil', 'Metallic foil fixed with a heated die', 'Logos and titles on cards and boxes'],
              ['Spot UV', 'Raised clear gloss on selected elements', 'A logo shining over a matte or soft-touch surface'],
              ['Die-cutting', 'Cuts the piece to a custom shape with a die', 'Boxes, shaped stickers, cards with special edges'],
            ],
          },
        },
        { h: 'Lamination: gloss, matte or soft-touch?' },
        {
          p: 'Lamination is a thin film bonded over the whole printed surface; it protects against moisture and scuffs and makes the piece last longer. Gloss makes colours pop and reflects light, matte is calmer and easier to read under strong light, and soft-touch gives a velvety feel customers notice the moment they pick up the card or box.',
        },
        {
          p: 'Dark soft-touch surfaces can show fingerprints and scuffs with heavy handling, so they suit premium pieces better than print that is passed around all day.',
        },
        { h: 'Hot foil' },
        {
          p: 'A thin metallic foil is transferred onto the paper with a heated die, giving gold, silver or holographic shine that ordinary inks cannot. It is typically used for logos, titles and security seals.',
        },
        {
          ul: [
            'Prepare foil elements as vector artwork, not images.',
            'Avoid very fine lines and tiny text; foil may not hold cleanly in them.',
            'Put foil elements on their own layer in a single colour.',
          ],
        },
        { h: 'Spot UV' },
        {
          p: 'A clear gloss coating applied only to chosen parts of the design and cured with ultraviolet light, so it feels slightly raised. It looks best over matte or soft-touch lamination: the contrast between gloss and the calm surface is what catches the eye.',
        },
        { h: 'Die-cutting' },
        {
          p: 'A die is made in the outline of the shape to cut and crease the piece precisely. It is the basis of boxes, shaped stickers and cards with custom shapes. For stickers, a kiss-cut cuts through the sticker but not the backing, so it peels off easily.',
        },
        {
          ul: [
            'Draw the cut line on its own layer in a spot colour; it is not printed.',
            'Leave bleed around the cut line and keep text away from it.',
            'For boxes, ask for the template (die-line) for your size before designing.',
          ],
        },
        { h: 'Popular combinations' },
        {
          ul: [
            'Premium business card: soft-touch + spot UV on the logo + gold foil on the name.',
            'Gift box: matte lamination + gold foil logo + die-cut.',
            'Restaurant menu: gloss lamination to survive daily handling.',
          ],
        },
        {
          p: 'Each finish adds a production step, which affects cost and lead time depending on quantity. For file preparation in detail, see the guide to preparing print-ready files.',
        },
      ],
      faq: [
        {
          q: 'Can foil and spot UV go on the same card?',
          a: 'Yes. It is one of the most popular premium combinations, as long as each finish has its own layer in the file.',
        },
        {
          q: 'What is the difference between spot UV and gloss lamination?',
          a: 'Gloss lamination covers the whole surface; spot UV is applied only to chosen elements and is slightly raised.',
        },
        {
          q: 'Do finishes add to the lead time?',
          a: 'Yes, each finish is an extra production step. We confirm the exact date with the quote, based on quantity and finish.',
        },
      ],
    },
  },

  {
    slug: 'paper-types-weights',
    published: '2026-10-25',
    updated: '2026-10-25',
    services: ['business-cards', 'paper-bags', 'boxes'],
    cover: {
      file: 'paper-types-weights',
      alt: { ar: 'أنواع من الورق: لامع ومطفي وكتان وكرافت وكرتون مضلّع مع دفتر عينات', en: 'Paper stocks fanned out: gloss, matte, linen, kraft and corrugated board with a swatch book' },
    },
    ar: {
      title: 'دليل أنواع الورق وأوزانه (جرام): أي ورق يناسب مطبوعتك؟ | آرت زون',
      description: 'دليل أوزان الورق بالجرام لكل متر مربع وأنواعه: الكوشيه اللامع والمطفي، الورق غير المطلي، ورق الكتان، الكرافت والكرتون. ما الوزن المناسب للكروت والبروشورات والعلب والأكياس؟',
      h1: 'دليل أنواع الورق وأوزانه: أي ورق يناسب مطبوعتك؟',
      summary: 'يُقاس وزن الورق بالجرام لكل متر مربع (جم/م²). الأوراق المكتبية نحو 80 جم، والبروشورات والنشرات بين 115 و170 جم، والأغلفة والمنيوهات بين 200 و300 جم، وبطاقات الأعمال غالباً 300 إلى 350 جم. ويحدد نوع الورق، مطلي أو غير مطلي أو كرافت، الملمس ومظهر الألوان بقدر ما يحدده الوزن.',
      blocks: [
        { h: 'ماذا يعني الوزن بالجرام؟' },
        {
          p: 'الرقم يعني وزن متر مربع واحد من الورق. كلما زاد الرقم كان الورق أثقل وأكثر صلابة غالباً، لكن السماكة الفعلية تختلف بين الأنواع: فالورق غير المطلي يبدو أسمك من الكوشيه بالوزن نفسه.',
        },
        { h: 'الأوزان الشائعة واستخداماتها' },
        {
          table: {
            head: ['الوزن التقريبي', 'الاستخدام الشائع'],
            rows: [
              ['80–120 جم', 'الأوراق الرسمية (الليترهيد)، صفحات المستندات، الأوراق الداخلية للدفاتر'],
              ['115–170 جم', 'النشرات (الفلايرات)، الصفحات الداخلية للبروشورات والكتالوجات'],
              ['200–300 جم', 'أغلفة البروشورات والكتالوجات، المنيوهات، البوسترات المقواة'],
              ['300–350 جم', 'بطاقات الأعمال (الكروت الشخصية)، بطاقات الدعوة، بطاقات التعليق'],
              ['كرتون مقوى', 'العلب الصغيرة وعلب المنتجات'],
              ['كرتون مضلّع', 'علب الشحن والتوصيل، ويُقاس بنوع التموج لا بالجرام فقط'],
            ],
          },
        },
        {
          p: 'هذه نطاقات تقريبية متعارف عليها في السوق، ويختلف الاختيار النهائي حسب الاستخدام والميزانية والملمس المطلوب.',
        },
        { h: 'أنواع الورق' },
        {
          ul: [
            'الكوشيه (الورق المطلي): سطح ناعم يُظهر الألوان زاهية وحادة، ويأتي لامعاً أو مطفياً. الأنسب للبروشورات والكتالوجات والنشرات.',
            'الورق غير المطلي: ملمس طبيعي ويسهل الكتابة عليه بالقلم، لذلك يُستخدم للأوراق الرسمية والدفاتر والنماذج.',
            'ورق الكتان المحبب: ملمس منقوش يمنح إحساساً فاخراً لبطاقات الأعمال والدعوات.',
            'الكرافت: ورق بني طبيعي غير مبيّض، شائع في الأكياس والعلب وبطاقات التعليق للعلامات التي تريد مظهراً طبيعياً.',
            'الكرتون: المقوى للعلب الصغيرة وعلب المنتجات، والمضلّع لعلب الشحن.',
            'الفينيل والورق اللاصق: للملصقات، ويتوفر شفافاً وأبيض ومقاوماً للماء.',
          ],
        },
        { h: 'الكوشيه اللامع أم المطفي؟' },
        {
          p: 'اللامع يجعل الصور والألوان أكثر حيوية، لكنه يعكس الضوء. المطفي أسهل في القراءة ويمنح مظهراً أهدأ وأرقى، ويُفضَّل للمطبوعات ذات النصوص الكثيرة.',
        },
        { h: 'نصائح قبل اختيار الورق' },
        {
          ul: [
            'الأثقل ليس دائماً الأفضل: الورق الثقيل يحتاج إلى تخطيط (ثني مسبق) قبل الطي حتى لا يتشقق عند خط الطي.',
            'فكّروا في الاستخدام: منيو يُمسك يومياً يحتاج ورقاً أقوى وسلوفاناً، ونشرة توزَّع مرة واحدة يكفيها وزن أخف.',
            'فكّروا في الشحن: الورق الأثقل يرفع وزن الشحنة وتكلفتها في الكميات الكبيرة.',
            'اطلبوا العينات: يوفر مصنع آرت زون عينات ملموسة من الخامات مع عرض السعر، لتلمسوا الورق قبل الطباعة.',
          ],
        },
      ],
      faq: [
        {
          q: 'ما وزن الورق المناسب لبطاقات الأعمال؟',
          a: 'الأكثر شيوعاً بين 300 و350 جم، وتُستخدم أوزان أثقل أو ورق كتان للبطاقات الفاخرة.',
        },
        {
          q: 'ما الفرق بين الكوشيه اللامع والمطفي؟',
          a: 'اللامع يُبرز الألوان والصور ويعكس الضوء، والمطفي أهدأ وأسهل في القراءة ويناسب النصوص الكثيرة.',
        },
        {
          q: 'هل يمكن رؤية عينات الورق قبل الطلب؟',
          a: 'نعم، يمكن طلب عينات ملموسة من الخامات مع عرض السعر عبر واتساب.',
        },
      ],
    },
    en: {
      title: 'Paper Types and Weights (GSM) Guide: Which Paper for Your Print? | Art Zone',
      description: 'A guide to paper weights in gsm and paper types: gloss and matte coated, uncoated, linen, kraft and board. Which weight for business cards, brochures, boxes and bags?',
      h1: 'Paper types and weights: which paper suits your print?',
      summary: 'Paper weight is measured in grams per square metre (gsm). Office paper is around 80 gsm, flyers and brochure pages 115–170 gsm, covers and menus 200–300 gsm, and business cards usually 300–350 gsm. The paper type — coated, uncoated or kraft — shapes the feel and how colour looks as much as the weight does.',
      blocks: [
        { h: 'What does gsm mean?' },
        {
          p: 'The number is the weight of one square metre of the paper. A higher number usually means a heavier, stiffer sheet, but actual thickness varies by type: uncoated paper feels thicker than coated paper of the same gsm.',
        },
        { h: 'Common weights and their uses' },
        {
          table: {
            head: ['Approx. weight', 'Typical use'],
            rows: [
              ['80–120 gsm', 'Letterheads, document pages, notebook inner pages'],
              ['115–170 gsm', 'Flyers, brochure and catalogue inner pages'],
              ['200–300 gsm', 'Brochure and catalogue covers, menus, stiff posters'],
              ['300–350 gsm', 'Business cards, invitations, hang tags'],
              ['Folding board', 'Small boxes and product packaging'],
              ['Corrugated board', 'Shipping and delivery boxes; graded by flute, not just gsm'],
            ],
          },
        },
        {
          p: 'These are typical market ranges; the final choice depends on use, budget and the feel you want.',
        },
        { h: 'Paper types' },
        {
          ul: [
            'Coated (art) paper: a smooth surface that keeps colours vivid and sharp, in gloss or matte. Best for brochures, catalogues and flyers.',
            'Uncoated paper: a natural feel that takes pen easily, so it is used for letterheads, notebooks and forms.',
            'Textured linen: an embossed feel that makes business cards and invitations feel premium.',
            'Kraft: natural, unbleached brown paper, common for bags, boxes and hang tags when a brand wants a natural look.',
            'Board: folding board for small and product boxes, corrugated board for shipping boxes.',
            'Vinyl and adhesive stock: for stickers, in clear, white and waterproof versions.',
          ],
        },
        { h: 'Gloss or matte coated?' },
        {
          p: 'Gloss makes photos and colours livelier but reflects light. Matte is easier to read and looks calmer and more refined, so it suits text-heavy pieces.',
        },
        { h: 'Tips before you choose' },
        {
          ul: [
            'Heavier is not always better: heavy stock needs scoring before folding, or it cracks along the fold.',
            'Think about use: a menu handled every day needs stronger stock and lamination; a one-off flyer can be lighter.',
            'Think about shipping: heavier paper adds weight and cost on large runs.',
            'Ask for swatches: Art Zone provides physical material swatches with the quote, so you can feel the paper before printing.',
          ],
        },
      ],
      faq: [
        {
          q: 'What paper weight suits business cards?',
          a: 'Most commonly 300–350 gsm; premium cards use heavier stock or textured linen.',
        },
        {
          q: 'What is the difference between gloss and matte coated paper?',
          a: 'Gloss brings out colours and photos and reflects light; matte is calmer, easier to read and suits text-heavy pieces.',
        },
        {
          q: 'Can I see paper samples before ordering?',
          a: 'Yes. You can request physical material swatches with your quote on WhatsApp.',
        },
      ],
    },
  },
]

export const GUIDE_SLUGS = GUIDES.map((g) => g.slug)

/* cover image paths + intrinsic size (all covers are 1280x720) */
export function guideCover(g) {
  const base = `/img/guides/${g.cover.file}`
  return { src: `${base}.webp`, small: `${base}-768.webp`, w: 1280, h: 720, alt: g.cover.alt }
}

export function getGuide(slug) {
  return GUIDES.find((g) => g.slug === slug) || null
}

/* guides that mention a service, for the "read more" link on service pages */
export function guidesForService(slug) {
  return GUIDES.filter((g) => g.services.includes(slug))
}
