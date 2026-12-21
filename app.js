(() => {
  'use strict';

  const THEME_KEY = 'h2-v9-theme';
  const LANG_KEY = 'h2-v9-lang';
  const WHATSAPP_NUMBER = '989375732165';

  /* ========================================================================
     1. Complete Trilingual Dictionary (FA | EN | AR)
     ======================================================================== */
  const I18N = {
    fa: {
      pageTitle: 'H2 STUDIO — ایده‌ات را بساز',
      skip: 'پرش به محتوای اصلی',
      'brand.aria': 'H2 Studio — بازگشت به بالا',
      'nav.aria': 'ناوبری اصلی',
      'nav.projects': 'پروژه‌ها',
      'nav.webapps': 'وب‌اپ‌ها',
      'nav.motion': 'ویدیو و موشن',
      'nav.services': 'خدمات',
      'nav.about': 'درباره',
      'lang.aria': 'انتخاب زبان',
      'theme.aria': 'تغییر تم صفحه',
      'theme.toLight': 'تغییر به تم روشن',
      'theme.toDark': 'تغییر به تم تاریک',
      'header.cta': 'شروع گفتگو',
      'hero.eyebrow': 'H2 STUDIO · DIGITAL CRAFT & AI CINEMA',
      'hero.title': 'ایده‌ات را بساز',
      'hero.subtitle': 'تجربه‌های دیجیتال، نمایشگاه‌های تعاملی سه‌بعدی، ویدیوهای سینمایی هوش مصنوعی و اپلیکیشن‌های اختصاصی؛ مهندسی‌شده برای عمق، سرعت و ماندگاری.',
      'hero.ctaProjects': 'مشاهده پروژه‌ها',
      'hero.ctaBrief': 'ثبت خلاصه پروژه',
      'hero.scrollCue': 'SCROLL TO EXPLORE',
      'orbit.heading': 'منظومه آثار',
      'orbit.hint': 'اسکرول کنید تا مدار سه‌بعدی بچرخد · بین تب‌ها جابه‌جا شوید',
      'orbit.tabsAria': 'دسته‌بندی آثار',
      'orbit.tabProjects': 'سایت‌ها و دموها',
      'orbit.tabWebapps': 'اپ‌ها و وب‌اپ‌ها',
      'orbit.tabMotion': 'ویدیو و موشن‌گرافیک',
      'orbit.play': 'پخش پیش‌نمایش',
      'orbit.live': 'مشاهده سایت زنده ↗',
      'orbit.openApp': 'اجرای وب‌اپ ↗',
      'orbit.dotsAria': 'انتخاب سریع پروژه',
      'prism.eyebrow': 'H2 CORE · TRANSITION',
      'prism.heading': 'بخش گذار · از ایده تا آفرینش',
      'prism.sub': 'H2 STUDIO CREATIVE ENGINE',
      'services.eyebrow': 'CAPABILITIES · 04',
      'services.heading': 'خدمات استودیو',
      'services.s1.title': 'طراحی سایت سینمایی و نمایشگاه اسکرولی',
      'services.s1.desc': 'طراحی و پیاده‌سازی وب‌سایت‌های تعاملی، لندینگ‌پیج‌های داستانی و نمایشگاه‌های سه‌بعدی که بدون سنگین‌کردن گوشی مخاطب، محصول یا برند شما را به شکل متمایز و ماندگار معرفی می‌کنند.',
      'services.s2.title': 'ویدیوسازی با AI',
      'services.s2.desc': 'تولید تیزرهای تبلیغاتی، معرفی محصول و ریلزهای سینمایی با ترکیب مدل‌های نسل جدید هوش مصنوعی، کارگردانی بصری دقیق، تدوین حرفه‌ای و صداگذاری هماهنگ با هویت برند.',
      'services.s3.title': 'توسعه اپلیکیشن و باشگاه مشتریان',
      'services.s3.desc': 'ساخت وب‌اپلیکیشن‌های سریع، منوهای دیجیتال تعاملی، سیستم‌های سفارش آنلاین و سامانه‌های اختصاصی باشگاه مشتریان برای افزایش خرید مجدد و ارتباط مستقیم با مشتری.',
      'services.s4.title': 'همکاری وایت‌لیبل تحت NDA',
      'services.s4.desc': 'همکاری محرمانه با آژانس‌های خلاقیت، استودیوها و تیم‌های محصول برای اجرای بخش‌های تخصصی طراحی تعاملی، فرانت‌اند سینمایی یا تولید محتوای ویدیویی با تحویل تمیز و استاندارد.',
      'founder.eyebrow': 'FOUNDER · CREATIVE TECHNOLOGIST',
      'founder.alt': 'حامد حسینی — بنیان‌گذار H2 Studio',
      'founder.name': 'حامد حسینی',
      'founder.role': 'بنیان‌گذار H2 Studio',
      'founder.bio': 'تلفیق مهندسی وب، طراحی تعاملی و کارگردانی تصویر با هوش مصنوعی؛ هدف در H2 Studio ساخت تجربه‌هایی است که هم در نگاه اول چشم‌گیر باشند و هم در استفاده روزمره روی موبایل سبک، سریع و دقیق کار کنند.',
      'founder.ctaBrief': 'ثبت خلاصه پروژه',
      'founder.ctaWa': 'پیام مستقیم در واتساپ',
      'founder.ctaIg': 'صفحه اینستاگرام',
      'footer.note': 'طراحی‌شده با تمرکز بر سرعت، سادگی و جزئیات سینمایی',
      'lightbox.close': 'بستن پیش‌نمایش',
      'brief.eyebrow': 'PROJECT BRIEF',
      'brief.title': 'ثبت خلاصه پروژه',
      'brief.close': 'بستن فرم خلاصه پروژه',
      'brief.nameLabel': 'نام یا نام برند',
      'brief.namePh': 'مثلاً: علی رضایی / کافه نوژه',
      'brief.typeLabel': 'نوع پروژه',
      'brief.opt1': 'طراحی سایت سینمایی و نمایشگاه اسکرولی',
      'brief.opt2': 'ویدیوسازی و تیزر تبلیغاتی با AI',
      'brief.opt3': 'توسعه اپلیکیشن و باشگاه مشتریان',
      'brief.opt4': 'همکاری وایت‌لیبل تحت NDA',
      'brief.detailsLabel': 'توضیح کوتاه پروژه و زمان‌بندی مدنظر',
      'brief.detailsPh': 'ایده، هدف پروژه یا لینک نمونه مورد نظرتان را کوتاه بنویسید...',
      'brief.submitWa': 'ارسال خلاصه در واتساپ',
      'brief.copyBtn': 'کپی متن خلاصه',
      'brief.statusWa': 'پنجره واتساپ با متن خلاصه پروژه باز شد.',
      'brief.statusCopied': 'متن خلاصه پروژه در کلیپ‌بورد کپی شد.',
      'brief.statusCopyFail': 'امکان کپی خودکار نبود؛ می‌توانید مستقیم در واتساپ ارسال کنید.',
      'brief.waHeader': 'سلام حامد جان، خلاصه پروژه از سایت H2 Studio:',
      'brief.waName': 'نام / برند',
      'brief.waType': 'نوع پروژه',
      'brief.waDetails': 'توضیحات',
      items: {
        projects: {
          hyperhelz: {
            title: 'هایپر هلس',
            short: 'هایپر هلس',
            tag: 'INTERACTIVE WEB · 3D STOREFRONT',
            desc: 'نمایشگاه و فروشگاه آنلاین با فضای آبرنگی، چیدمان قفسه‌ای روان و سبد خرید مستقیم واتساپی'
          },
          aria: {
            title: 'تأسیسات آریا',
            short: 'تأسیسات آریا',
            tag: 'SCROLL SHOWCASE · 3D INDUSTRIAL',
            desc: 'نمایشگاه اسکرولی سه‌بعدی تجهیزات و سیستم‌های تأسیسات ساختمان با روایت مرحله‌به‌مرحله'
          },
          ramin: {
            title: 'رامی برگر',
            short: 'رامی برگر',
            tag: 'CINEMATIC MENU · MOTION WEB',
            desc: 'وب‌سایت سینمایی رستوران با منوی تعاملی، سازنده برگر اسکرولی و سفارش مستقیم در واتساپ'
          },
          coffeenozhe: {
            title: 'سایت کافه نوژه',
            short: 'کافه نوژه',
            tag: 'CINEMATIC WEB · COFFEE HOUSE',
            desc: 'وب‌سایت اختصاصی کافه نوژه با تم سبز نعنایی، منوی عکس‌دار تعاملی و هیروی ویدیویی'
          },
          noir: {
            title: 'فروشگاه مد NOIR',
            short: 'NOIR',
            tag: 'CINEMATIC STORE · BILINGUAL',
            desc: 'فروشگاه پوشاک مردانه با هویت استودیویی مشکی‌ـ‌طلایی، استایل‌های اختصاصی و رابط دوزبانه'
          },
          gym: {
            title: 'باشگاه بدنسازی',
            short: 'باشگاه بدنسازی',
            tag: 'CINEMATIC WEB · FITNESS SHOWCASE',
            desc: 'مسیر سینمایی از ورودی تا ایستگاه‌های تمرینی همراه با سیستم رزرو چندروزه با ارسال در واتساپ'
          },
          satpa: {
            title: 'پرتو آفرین سپهر روشن',
            short: 'پرتو آفرین',
            tag: 'CORPORATE HERO · SOLAR EPC',
            desc: 'صفحه معرفی شرکت پیمانکاری EPC نیروگاه‌های خورشیدی با هیروی بصری متحرک و ساختار مهندسی'
          },
          parsgold: {
            title: 'طلافروشی پارس — وردپرس',
            short: 'طلای پارس',
            tag: 'WORDPRESS STORE · JEWELRY',
            desc: 'فروشگاه طلای وردپرسی با سبد خرید، رزرو مشاوره، مجله و پنل مدیریت آسان فارسی'
          }
        },
        webapps: {
          loyalty: {
            title: 'باشگاه مشتریان دیجیتال',
            short: 'باشگاه مشتریان',
            tag: 'WEB APP · DIGITAL STAMP CARD',
            desc: 'کارت مُهر دیجیتال بدون نیاز به نصب اپ همراه با پنل ساده فروشنده؛ ۸ مُهر معادل یک جایزه'
          },
          hala: {
            title: 'هالا — تحلیل فوتبال',
            short: 'هالا فوتبال',
            tag: 'WEB APP · SPORTS ANALYTICS',
            desc: 'وب‌اپ سه‌زبانه و آفلاین آمار فوتبال: ۵ لیگ معتبر اروپا و لیگ قهرمانان، مقایسه رودررو و جدول گلزنان'
          },
          nozheapp: {
            title: 'منوی دیجیتال کافه نوژه',
            short: 'منوی نوژه',
            tag: 'WEB APP · QR DIGITAL MENU',
            desc: 'نسخه اپلیکیشنی و فوق‌سبک منوی کافه نوژه، بهینه‌شده برای باز شدن آنی با اسکن QR روی میز'
          },
          ramiclub: {
            title: 'باشگاه و سفارش رامی برگر',
            short: 'باشگاه رامی',
            tag: 'WEB APP · ORDER & LOYALTY',
            desc: 'وب‌اپ سفارش آنلاین و امتیازدهی مشتریان رستوران با رابط کاربری ساده و سریع روی موبایل'
          },
          rakht: {
            title: 'رخت — استایل‌ساز تعاملی',
            short: 'اپ رخت',
            tag: 'WEB APP · VIRTUAL STYLING',
            desc: 'اپلیکیشن تعاملی انتخاب و ست‌کردن لباس با تغییر آنی ترکیب آیتم‌ها روی مرورگر موبایل'
          }
        },
        motion: {
          qatre: {
            title: 'قطره',
            short: 'قطره',
            tag: 'AI COMMERCIAL · MOTION EDIT',
            desc: 'فیلم کوتاه ۵۶ ثانیه‌ای آبرنگی ساخته‌شده با هوش مصنوعی همراه با نریشن فارسی و موسیقی'
          },
          banger: {
            title: 'مونتاژ برگر',
            short: 'مونتاژ برگر',
            tag: 'PRODUCT TEASER · DYNAMIC CUT',
            desc: 'تیزر تبلیغاتی ۱۰ ثانیه‌ای؛ مونتاژ فوتورئال برگر از صفر تا سرو هماهنگ با ضرب‌آهنگ موسیقی'
          },
          nozhe: {
            title: 'سفر قهوه — کافه نوژه',
            short: 'کافه نوژه',
            tag: 'BRAND FILM · ATMOSPHERE',
            desc: 'از دانه تا فنجان؛ نماهای ماکروی سینمایی و اصلاح رنگ گرم اختصاصی برای کافه نوژه'
          },
          parfum: {
            title: 'عطر H2 PARFUM',
            short: 'پارفوم',
            tag: 'LUXURY SPOT · AI CINEMA',
            desc: 'تیزر ۳۸ ثانیه‌ای عطر با شبیه‌سازی نور، انفجار غبار طلایی و قاب نهایی بطری'
          },
          prism: {
            title: 'عطر H2 PRISM',
            short: 'پریسم',
            tag: 'MOTION EDIT · PRISMATIC LOOK',
            desc: 'تبلیغ ۲۳ ثانیه‌ای با گرداب نور منشوری صورتی، طلایی و سبزآبی تا نمایش بطری قرمز'
          },
          gta: {
            title: 'GTA — تریلر سینمایی',
            short: 'GTA',
            tag: 'AI CINEMA · GAME WORLD EDIT',
            desc: 'تولید و کارگردانی سکانس‌های اکشن و اتمسفریک الهام‌گرفته از دنیای بازی با AI'
          },
          wpadmin: {
            title: 'آموزش پنل وردپرس',
            short: 'آموزش وردپرس',
            tag: 'ACADEMY · OWNER WALKTHROUGH',
            desc: 'ویدیوی ۳۸ ثانیه‌ای راهنمای صاحبان سایت برای مدیریت سفارش‌ها، رزروها و انتشار مقاله بدون کدنویسی'
          }
        }
      }
    },

    en: {
      pageTitle: 'H2 STUDIO — Build Your Idea',
      skip: 'Skip to main content',
      'brand.aria': 'H2 Studio — Back to top',
      'nav.aria': 'Primary navigation',
      'nav.projects': 'Projects',
      'nav.webapps': 'Web Apps',
      'nav.motion': 'Video & Motion',
      'nav.services': 'Services',
      'nav.about': 'About',
      'lang.aria': 'Select language',
      'theme.aria': 'Toggle color theme',
      'theme.toLight': 'Switch to light theme',
      'theme.toDark': 'Switch to dark theme',
      'header.cta': "Let's Talk",
      'hero.eyebrow': 'H2 STUDIO · DIGITAL CRAFT & AI CINEMA',
      'hero.title': 'Build Your Idea',
      'hero.subtitle': 'Interactive 3D web experiences, scroll-driven showcases, AI cinema commercials, and custom loyalty web apps — engineered for depth, speed, and lasting impact.',
      'hero.ctaProjects': 'Explore Works',
      'hero.ctaBrief': 'Project Brief',
      'hero.scrollCue': 'SCROLL TO EXPLORE',
      'orbit.heading': 'Orbital Showcase',
      'orbit.hint': 'Scroll to rotate the 3D orbit · Switch tabs in space',
      'orbit.tabsAria': 'Showcase categories',
      'orbit.tabProjects': 'Sites & Demos',
      'orbit.tabWebapps': 'Web Apps',
      'orbit.tabMotion': 'Video & Motion',
      'orbit.play': 'Watch Preview',
      'orbit.live': 'View Live Site ↗',
      'orbit.openApp': 'Open Web App ↗',
      'orbit.dotsAria': 'Quick jump to item',
      'prism.eyebrow': 'H2 CORE · TRANSITION',
      'prism.heading': 'Transition · From Idea to Creation',
      'prism.sub': 'H2 STUDIO CREATIVE ENGINE',
      'services.eyebrow': 'CAPABILITIES · 04',
      'services.heading': 'Studio Services',
      'services.s1.title': 'Cinematic Web & Scroll Showcases',
      'services.s1.desc': 'Interactive websites, story-driven landing pages, and lightweight 3D product showcases crafted to stand out while staying effortless on mobile.',
      'services.s2.title': 'AI Film Production & Motion',
      'services.s2.desc': 'Commercial teasers, product spots, and cinematic reels combining generative AI visuals, art direction, crisp editing, and custom sound design.',
      'services.s3.title': 'Web Apps & Loyalty Platforms',
      'services.s3.desc': 'Fast web applications, interactive digital menus, direct ordering flows, and smart customer loyalty stamp platforms built for repeat visits.',
      'services.s4.title': 'White-Label Collaboration (NDA)',
      'services.s4.desc': 'Confidential execution partnerships with creative agencies and product teams for specialized WebGL interactions, motion front-end, or AI video.',
      'founder.eyebrow': 'FOUNDER · CREATIVE TECHNOLOGIST',
      'founder.alt': 'Hamed Hosseini — Founder of H2 Studio',
      'founder.name': 'Hamed Hosseini',
      'founder.role': 'Founder of H2 Studio',
      'founder.bio': 'Blending web engineering, interactive design, and AI cinematography; H2 Studio builds digital experiences that captivate at first glance and run light, fast, and crisp on mobile.',
      'founder.ctaBrief': 'Start a Brief',
      'founder.ctaWa': 'Message on WhatsApp',
      'founder.ctaIg': 'Instagram',
      'footer.note': 'Crafted with a focus on speed, clarity, and cinematic detail',
      'lightbox.close': 'Close preview',
      'brief.eyebrow': 'PROJECT BRIEF',
      'brief.title': 'Start a Project Brief',
      'brief.close': 'Close project brief dialog',
      'brief.nameLabel': 'Name or Brand',
      'brief.namePh': 'e.g. Alex / Studio Nova',
      'brief.typeLabel': 'Project Type',
      'brief.opt1': 'Cinematic Web & Scroll Showcase',
      'brief.opt2': 'AI Film & Commercial Motion',
      'brief.opt3': 'Web App & Loyalty Platform',
      'brief.opt4': 'White-Label Partnership (NDA)',
      'brief.detailsLabel': 'Short Project Overview & Timeline',
      'brief.detailsPh': 'Share your goal, reference link, or target launch window...',
      'brief.submitWa': 'Send Brief via WhatsApp',
      'brief.copyBtn': 'Copy Brief Text',
      'brief.statusWa': 'WhatsApp opened with your project brief.',
      'brief.statusCopied': 'Project brief copied to clipboard.',
      'brief.statusCopyFail': 'Could not copy automatically — please send directly via WhatsApp.',
      'brief.waHeader': 'Hi Hamed, project brief from H2 Studio website:',
      'brief.waName': 'Name / Brand',
      'brief.waType': 'Project Type',
      'brief.waDetails': 'Details',
      items: {
        projects: {
          hyperhelz: {
            title: 'Hyper Helz',
            short: 'Hyper Helz',
            tag: 'INTERACTIVE WEB · 3D STOREFRONT',
            desc: 'Watercolor-styled interactive storefront with smooth shelf browsing and direct WhatsApp checkout'
          },
          aria: {
            title: 'Tasisat Aria',
            short: 'Tasisat Aria',
            tag: 'SCROLL SHOWCASE · 3D INDUSTRIAL',
            desc: 'Scroll-driven 3D architectural showroom highlighting building systems and mechanical products'
          },
          ramin: {
            title: 'Rami Burger',
            short: 'Rami Burger',
            tag: 'CINEMATIC MENU · MOTION WEB',
            desc: 'Cinematic restaurant website with interactive scroll-assembled burger menu and WhatsApp ordering'
          },
          coffeenozhe: {
            title: 'Cafe Nozhe Website',
            short: 'Cafe Nozhe',
            tag: 'CINEMATIC WEB · COFFEE HOUSE',
            desc: 'Mint-themed coffee house experience featuring a clickable visual menu and AI-crafted hero film'
          },
          noir: {
            title: 'NOIR Fashion House',
            short: 'NOIR',
            tag: 'CINEMATIC STORE · BILINGUAL',
            desc: 'Bilingual menswear showcase with dark-and-gold studio direction and bespoke editorial styling'
          },
          gym: {
            title: 'Gym Showcase',
            short: 'Gym Site',
            tag: 'CINEMATIC WEB · FITNESS SHOWCASE',
            desc: 'Interactive fitness scroll journey from entrance to training stations with WhatsApp booking'
          },
          satpa: {
            title: 'Parto Afarin Solar',
            short: 'Parto Afarin',
            tag: 'CORPORATE HERO · SOLAR EPC',
            desc: 'Engineering corporate hero showcase for a solar power plant EPC contractor'
          },
          parsgold: {
            title: 'Pars Gold — WordPress',
            short: 'Pars Gold',
            tag: 'WORDPRESS STORE · JEWELRY',
            desc: 'Full WordPress gold jewelry storefront with cart, consultation booking, blog, and easy Persian admin'
          }
        },
        webapps: {
          loyalty: {
            title: 'Digital Loyalty Club',
            short: 'Loyalty Club',
            tag: 'WEB APP · DIGITAL STAMP CARD',
            desc: 'No-install digital stamp card for cafes and shops paired with a simple merchant stamp panel'
          },
          hala: {
            title: 'Hala — Football Analytics',
            short: 'Hala Football',
            tag: 'WEB APP · SPORTS ANALYTICS',
            desc: 'Trilingual offline football analytics web app covering 5 top European leagues, UCL, H2H, and scorers'
          },
          nozheapp: {
            title: 'Cafe Nozhe Digital Menu',
            short: 'Nozhe Menu',
            tag: 'WEB APP · QR DIGITAL MENU',
            desc: 'Ultra-light mobile web menu tailored for instant table QR scanning and fast browsing'
          },
          ramiclub: {
            title: 'Rami Burger Club & Order',
            short: 'Rami Club',
            tag: 'WEB APP · ORDER & LOYALTY',
            desc: 'Mobile-first restaurant ordering and loyalty points web app with streamlined checkout'
          },
          rakht: {
            title: 'Rakht — Outfit Builder',
            short: 'Rakht App',
            tag: 'WEB APP · VIRTUAL STYLING',
            desc: 'Interactive mobile outfit mixer allowing shoppers to pair tops and styles in real time'
          }
        },
        motion: {
          qatre: {
            title: 'Qatre',
            short: 'Qatre',
            tag: 'AI COMMERCIAL · MOTION EDIT',
            desc: '56-second watercolor AI short film with Persian voiceover and custom musical score'
          },
          banger: {
            title: 'Burger Montage',
            short: 'Burger Ad',
            tag: 'PRODUCT TEASER · DYNAMIC CUT',
            desc: '10-second photoreal burger assembly spot driven by beat-synced rhythmic cuts'
          },
          nozhe: {
            title: 'Coffee Journey — Nozhe',
            short: 'Cafe Nozhe',
            tag: 'BRAND FILM · ATMOSPHERE',
            desc: 'Bean-to-cup macro cinema film crafted for Cafe Nozhe with warm color grading'
          },
          parfum: {
            title: 'H2 PARFUM Spot',
            short: 'Parfum',
            tag: 'LUXURY SPOT · AI CINEMA',
            desc: '38-second luxury fragrance spot featuring volumetric light swirl and golden dust reveal'
          },
          prism: {
            title: 'H2 PRISM Spot',
            short: 'Prism',
            tag: 'MOTION EDIT · PRISMATIC LOOK',
            desc: '23-second commercial with pink, gold, and teal prismatic light vortex around the red bottle'
          },
          gta: {
            title: 'GTA — Cinematic Edit',
            short: 'GTA',
            tag: 'AI CINEMA · GAME WORLD EDIT',
            desc: 'AI-directed atmospheric action sequence inspired by open-world neon cinema aesthetics'
          },
          wpadmin: {
            title: 'WordPress Admin Guide',
            short: 'WP Academy',
            tag: 'ACADEMY · OWNER WALKTHROUGH',
            desc: '38-second practical walkthrough showing clients how to manage orders, bookings, and blog posts'
          }
        }
      }
    },

    ar: {
      pageTitle: 'H2 STUDIO — اصنع فكرتك',
      skip: 'الانتقال إلى المحتوى الرئيسي',
      'brand.aria': 'H2 Studio — العودة للأعلى',
      'nav.aria': 'التنقل الرئيسي',
      'nav.projects': 'المشاريع',
      'nav.webapps': 'تطبيقات ويب',
      'nav.motion': 'فيديو وموشن',
      'nav.services': 'الخدمات',
      'nav.about': 'عني',
      'lang.aria': 'اختر اللغة',
      'theme.aria': 'تبديل المظهر',
      'theme.toLight': 'التبديل إلى المظهر الفاتح',
      'theme.toDark': 'التبديل إلى المظهر الداكن',
      'header.cta': 'ابدأ حواراً',
      'hero.eyebrow': 'H2 STUDIO · DIGITAL CRAFT & AI CINEMA',
      'hero.title': 'اصنع فكرتك',
      'hero.subtitle': 'تجارب ويب تفاعلية ثلاثية الأبعاد، معارض تمرير سينمائية، إنتاج فيديو بالذكاء الاصطناعي وتطبيقات ولاء مخصصة — مصممة للعمق والسرعة والأثر الدائم.',
      'hero.ctaProjects': 'استعرض الأعمال',
      'hero.ctaBrief': 'ملخص المشروع',
      'hero.scrollCue': 'SCROLL TO EXPLORE',
      'orbit.heading': 'منظومة الأعمال',
      'orbit.hint': 'مرّر لتدوير المدار ثلاثي الأبعاد · بدّل بين التبويبات في الفضاء',
      'orbit.tabsAria': 'تصنيفات الأعمال',
      'orbit.tabProjects': 'المشاريع والعروض',
      'orbit.tabWebapps': 'تطبيقات الويب',
      'orbit.tabMotion': 'فيديو وموشن جرافيك',
      'orbit.play': 'مشاهدة المعاينة',
      'orbit.live': 'زيارة الموقع المباشر ↗',
      'orbit.openApp': 'فتح التطبيق ↗',
      'orbit.dotsAria': 'انتقال سريع للعمل',
      'prism.eyebrow': 'H2 CORE · TRANSITION',
      'prism.heading': 'محطة العبور · من الفكرة إلى الإبداع',
      'prism.sub': 'H2 STUDIO CREATIVE ENGINE',
      'services.eyebrow': 'CAPABILITIES · 04',
      'services.heading': 'خدمات الاستوديو',
      'services.s1.title': 'تصميم مواقع سينمائية ومعارض تفاعلية',
      'services.s1.desc': 'بناء مواقع تفاعلية وصفحات عرض ثلاثية الأبعاد تروي قصة علامتك التجارية بأسلوب مميز مع أداء خفيف وسريع على الهواتف.',
      'services.s2.title': 'إنتاج الفيديو بالذكاء الاصطناعي',
      'services.s2.desc': 'إنتاج إعلانات تجارية ومقاطع ترويجية سينمائية بدمج أحدث نماذج الذكاء الاصطناعي مع الإخراج البصري والمونتاج الاحترافي.',
      'services.s3.title': 'تطوير التطبيقات وبرامج الولاء',
      'services.s3.desc': 'تطوير تطبيقات ويب سريعة، قوائم طعام رقمية تفاعلية، وأنظمة ولاء عملاء ذكية لتعزيز المبيعات المتكررة.',
      'services.s4.title': 'شراكات وايت ليبل تحت NDA',
      'services.s4.desc': 'تعاون سري مع الوكالات الإبداعية وفرق المنتجات لتنفيذ الواجهات التفاعلية المتقدمة أو المحتوى السينمائي بمعايير احترافية.',
      'founder.eyebrow': 'FOUNDER · CREATIVE TECHNOLOGIST',
      'founder.alt': 'حامد حسيني — مؤسس H2 Studio',
      'founder.name': 'حامد حسيني',
      'founder.role': 'مؤسس H2 Studio',
      'founder.bio': 'مزج هندسة الويب والتصميم التفاعلي والإخراج السينمائي بالذكاء الاصطناعي؛ هدفنا في H2 Studio تقديم تجارب مبهرة بصرياً وسلسة وسريعة في الاستخدام اليومي على الجوال.',
      'founder.ctaBrief': 'أرسل ملخص مشروعك',
      'founder.ctaWa': 'مراسلة مباشرة عبر واتساب',
      'founder.ctaIg': 'إنستغرام',
      'footer.note': 'مصمم بتركيز على السرعة والبساطة والتفاصيل السينمائية',
      'lightbox.close': 'إغلاق المعاينة',
      'brief.eyebrow': 'PROJECT BRIEF',
      'brief.title': 'ملخص المشروع',
      'brief.close': 'إغلاق نافذة ملخص المشروع',
      'brief.nameLabel': 'الاسم أو اسم العلامة التجارية',
      'brief.namePh': 'مثال: أحمد علي / كافيه نوجة',
      'brief.typeLabel': 'نوع المشروع',
      'brief.opt1': 'موقع سينمائي ومعرض تفاعلي',
      'brief.opt2': 'فيديو وإعلان بالذكاء الاصطناعي',
      'brief.opt3': 'تطبيق ويب ونظام ولاء العملاء',
      'brief.opt4': 'تعاون وايت ليبل تحت NDA',
      'brief.detailsLabel': 'وصف مختصر والجدول الزمني المتوقع',
      'brief.detailsPh': 'اكتب فكرة المشروع، هدفه، أو رابطاً مرجعياً باختصار...',
      'brief.submitWa': 'إرسال الملخص عبر واتساب',
      'brief.copyBtn': 'نسخ نص الملخص',
      'brief.statusWa': 'تم فتح واتساب مع نص ملخص المشروع.',
      'brief.statusCopied': 'تم نسخ ملخص المشروع إلى الحافظة.',
      'brief.statusCopyFail': 'تعذر النسخ التلقائي؛ يمكنك الإرسال مباشرة عبر واتساب.',
      'brief.waHeader': 'مرحباً حامد، هذا ملخص مشروع من موقع H2 Studio:',
      'brief.waName': 'الاسم / العلامة',
      'brief.waType': 'نوع المشروع',
      'brief.waDetails': 'التفاصيل',
      items: {
        projects: {
          hyperhelz: {
            title: 'هايبر هيلث',
            short: 'هايبر هيلث',
            tag: 'INTERACTIVE WEB · 3D STOREFRONT',
            desc: 'معرض ومتجر إلكتروني تفاعلي بطابع مائي وسلة طلب مباشرة عبر واتساب'
          },
          aria: {
            title: 'تأسيسات آريا',
            short: 'تأسيسات آريا',
            tag: 'SCROLL SHOWCASE · 3D INDUSTRIAL',
            desc: 'معرض تمرير ثلاثي الأبعاد لتجهيزات وأنظمة المباني بأسلوب معماري حديث'
          },
          ramin: {
            title: 'رامي برغر',
            short: 'رامي برغر',
            tag: 'CINEMATIC MENU · MOTION WEB',
            desc: 'موقع مطعم سينمائي مع قائمة تفاعلية وتجميع البرغر بالتمرير وطلب مباشر عبر واتساب'
          },
          coffeenozhe: {
            title: 'موقع كافيه نوجة',
            short: 'كافيه نوجة',
            tag: 'CINEMATIC WEB · COFFEE HOUSE',
            desc: 'موقع مقهى تفاعلي بهوية خضراء نعناعية وقائمة مصورة وفيديو تعريفي بالذكاء الاصطناعي'
          },
          noir: {
            title: 'دار أزياء NOIR',
            short: 'NOIR',
            tag: 'CINEMATIC STORE · BILINGUAL',
            desc: 'متجر أزياء رجالية بهوية سوداء وذهبية وتنسيقات مخصصة وواجهة ثنائية اللغة'
          },
          gym: {
            title: 'موقع النادي الرياضي',
            short: 'موقع النادي',
            tag: 'CINEMATIC WEB · FITNESS SHOWCASE',
            desc: 'رحلة تمرير سينمائية من مدخل النادي حتى المحطات الرياضية مع حجز عبر واتساب'
          },
          satpa: {
            title: 'بارتو آفرين — الطاقة الشمسية',
            short: 'بارتو آفرين',
            tag: 'CORPORATE HERO · SOLAR EPC',
            desc: 'واجهة تعريفية هندسية لشركة مقاولات محطات الطاقة الشمسية بحركة بصرية متزنة'
          },
          parsgold: {
            title: 'مجوهرات بارس — ووردبريس',
            short: 'مجوهرات بارس',
            tag: 'WORDPRESS STORE · JEWELRY',
            desc: 'متجر ذهب ومجوهرات متكامل على ووردبريس مع سلة شراء وحجز استشارة ولوحة إدارة سهلة'
          }
        },
        webapps: {
          loyalty: {
            title: 'نظام ولاء العملاء الرقمي',
            short: 'نادي العملاء',
            tag: 'WEB APP · DIGITAL STAMP CARD',
            desc: 'بطاقة أختام رقمية للمقاهي والمتاجر دون تثبيت تطبيق مع لوحة تحكم بسيطة للبائع'
          },
          hala: {
            title: 'هالا — تحليلات كرة القدم',
            short: 'هالا كرة القدم',
            tag: 'WEB APP · SPORTS ANALYTICS',
            desc: 'تطبيق ويب ثلاثي اللغات يعمل دون إنترنت لإحصاءات الدوريات الأوروبية الخمسة ودوري الأبطال'
          },
          nozheapp: {
            title: 'قائمة كافيه نوجة الرقمية',
            short: 'قائمة نوجة',
            tag: 'WEB APP · QR DIGITAL MENU',
            desc: 'تطبيق قائمة رقمية فائق الخفة مصمم للفتح الفوري عبر مسح رمز QR على الطاولة'
          },
          ramiclub: {
            title: 'نادي وطلبات رامي برغر',
            short: 'نادي رامي',
            tag: 'WEB APP · ORDER & LOYALTY',
            desc: 'تطبيق ويب للطلب عبر الإنترنت وتجميع نقاط الولاء بواجهة سريعة ومريحة على الجوال'
          },
          rakht: {
            title: 'رخت — منسق الأزياء التفاعلي',
            short: 'تطبيق رخت',
            tag: 'WEB APP · VIRTUAL STYLING',
            desc: 'تطبيق ويب تفاعلي لتجربة وتنسيق قطع الملابس مباشرة من متصفح الهاتف'
          }
        },
        motion: {
          qatre: {
            title: 'قطرة',
            short: 'قطرة',
            tag: 'AI COMMERCIAL · MOTION EDIT',
            desc: 'فيلم قصير بطابع مائي مدته 56 ثانية بالذكاء الاصطناعي مع تعليق صوتي وموسيقى خاصة'
          },
          banger: {
            title: 'مونتاج برغر',
            short: 'إعلان برغر',
            tag: 'PRODUCT TEASER · DYNAMIC CUT',
            desc: 'إعلان قصير مدته 10 ثوانٍ لتجميع البرغر بواقعية عالية ومونتاج متزامن مع الإيقاع'
          },
          nozhe: {
            title: 'رحلة القهوة — كافيه نوجة',
            short: 'كافيه نوجة',
            tag: 'BRAND FILM · ATMOSPHERE',
            desc: 'من الحبة إلى الفنجان؛ لقطات ماكرو سينمائية وألوان دافئة مصممة خصيصاً لكافيه نوجة'
          },
          parfum: {
            title: 'عطر H2 PARFUM',
            short: 'بارفان',
            tag: 'LUXURY SPOT · AI CINEMA',
            desc: 'إعلان عطور مدته 38 ثانية مع محاكاة الإضاءة وتناثر الغبار الذهبي'
          },
          prism: {
            title: 'عطر H2 PRISM',
            short: 'بريزم',
            tag: 'MOTION EDIT · PRISMATIC LOOK',
            desc: 'إعلان مدته 23 ثانية بدوامة ضوء منشورية بالوردي والذهبي والتركواز حول الزجاجة الحمراء'
          },
          gta: {
            title: 'GTA — مونتاج سينمائي',
            short: 'GTA',
            tag: 'AI CINEMA · GAME WORLD EDIT',
            desc: 'مشاهد أكشن وأجواء ليلية مستوحاة من عالم الألعاب بإخراج الذكاء الاصطناعي'
          },
          wpadmin: {
            title: 'شرح لوحة إدارة ووردبريس',
            short: 'أكاديمية ووردبريس',
            tag: 'ACADEMY · OWNER WALKTHROUGH',
            desc: 'دليل مرئي مدته 38 ثانية لأصحاب المواقع لإدارة الطلبات والحجوزات والمقالات دون برمجة'
          }
        }
      }
    }
  };

  window.H2I18N = I18N;

  /* ========================================================================
     2. Language & Locked Dark Theme State Management
     ======================================================================== */
  const root = document.documentElement;
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeColorMeta = document.getElementById('theme-color-meta');
  const langBtns = [...document.querySelectorAll('.lang-btn[data-lang-set]')];

  root.dataset.theme = 'dark';
  if (colorSchemeMeta) colorSchemeMeta.content = 'dark';
  if (themeColorMeta) themeColorMeta.content = '#050507';
  try {
    localStorage.removeItem(THEME_KEY);
    localStorage.removeItem('h2-v9-typo');
  } catch (_) {}

  let currentLang = root.dataset.lang;
  if (currentLang !== 'fa' && currentLang !== 'en' && currentLang !== 'ar') {
    currentLang = 'fa';
  }

  window.H2GetLang = () => currentLang;

  function applyLang(lang, persist) {
    const next = lang === 'en' || lang === 'ar' ? lang : 'fa';
    currentLang = next;
    const dict = I18N[next];

    root.lang = next;
    root.dir = next === 'en' ? 'ltr' : 'rtl';
    root.dataset.lang = next;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    langBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.langSet === next ? 'true' : 'false');
    });

    if (persist) {
      try {
        localStorage.setItem(LANG_KEY, next);
      } catch (_) {}
    }

    window.dispatchEvent(new CustomEvent('h2:lang', { detail: { lang: next } }));
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLang(btn.dataset.langSet, true);
    });
  });

  const brandLink = document.querySelector('.brand');
  if (brandLink) {
    brandLink.addEventListener('click', (event) => {
      if (window.H2Lenis) return;
      event.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  document.querySelectorAll('[data-nav-tab]').forEach((link) => {
    link.addEventListener('click', () => {
      const tab = link.dataset.navTab;
      if (tab) {
        window.dispatchEvent(new CustomEvent('h2:switch-tab', { detail: { tab } }));
      }
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === LANG_KEY && (event.newValue === 'fa' || event.newValue === 'en' || event.newValue === 'ar')) {
      applyLang(event.newValue, false);
    }
  });

  // Apply initial language right away
  applyLang(currentLang, false);

  /* ========================================================================
     3. Native Modal Dialog Light-Dismiss Fallback (Safari / Older Browsers)
     ======================================================================== */
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    });
  }

  /* ========================================================================
     4. Video Lightbox Modal
     ======================================================================== */
  const lightboxDialog = document.getElementById('lightbox-dialog');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxTag = document.getElementById('lightbox-tag');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxLive = document.getElementById('lightbox-live');

  function lockPageScroll() {
    document.documentElement.style.overflow = 'hidden';
    if (window.H2Lenis && typeof window.H2Lenis.stop === 'function') {
      window.H2Lenis.stop();
    }
  }

  function unlockPageScroll() {
    if (lightboxDialog?.open || briefDialog?.open) return;
    document.documentElement.style.overflow = '';
    if (window.H2Lenis && typeof window.H2Lenis.start === 'function') {
      window.H2Lenis.start();
    }
  }

  function preventBackdropWheel(dialog) {
    if (!dialog) return;
    dialog.addEventListener(
      'wheel',
      (e) => {
        if (e.target === dialog || !dialog.querySelector('.modal-shell')?.contains(e.target)) {
          e.preventDefault();
        }
      },
      { passive: false }
    );
  }

  function openLightboxData(data) {
    if (!lightboxDialog || !lightboxVideo || !data) return;

    const { title, tag, desc, video, poster, live, preload } = data;
    lightboxTitle.textContent = title || '';
    lightboxTag.textContent = tag || '';
    lightboxDesc.textContent = desc || '';

    const safeLive = typeof live === 'string' && /^https:\/\//i.test(live.trim()) ? live.trim() : '';
    if (safeLive) {
      lightboxLive.href = safeLive;
      lightboxLive.target = '_blank';
      lightboxLive.rel = 'noopener noreferrer';
      lightboxLive.hidden = false;
    } else {
      lightboxLive.hidden = true;
      lightboxLive.removeAttribute('href');
      lightboxLive.removeAttribute('target');
      lightboxLive.removeAttribute('rel');
    }

    if (poster) {
      lightboxVideo.poster = poster;
    } else {
      lightboxVideo.removeAttribute('poster');
    }

    lightboxVideo.preload = preload || 'none';
    lightboxVideo.src = video || '';
    lightboxVideo.load();
    lockPageScroll();
    lightboxDialog.showModal();
    lightboxVideo.play().catch(() => {});
  }

  window.H2OpenLightbox = openLightboxData;

  document.querySelectorAll('[data-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => openLightboxData(btn.dataset));
  });

  if (lightboxDialog && lightboxVideo) {
    preventBackdropWheel(lightboxDialog);
    lightboxDialog.addEventListener('close', () => {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute('src');
      lightboxVideo.removeAttribute('poster');
      lightboxVideo.load();
      lightboxDialog.returnValue = '';
      unlockPageScroll();
    });
  }

  /* ========================================================================
     5. Project Brief Modal + Trilingual WhatsApp Submission
     ======================================================================== */
  const briefDialog = document.getElementById('brief-dialog');
  const briefForm = document.getElementById('brief-form');
  const briefCopyBtn = document.getElementById('brief-copy-btn');
  const briefStatus = document.getElementById('brief-status');

  document.querySelectorAll('[data-open-brief]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!briefDialog) return;
      if (briefStatus) briefStatus.textContent = '';
      lockPageScroll();
      briefDialog.showModal();
    });
  });

  function buildBriefMessage() {
    const dict = I18N[currentLang] || I18N.fa;
    const name = document.getElementById('brief-name')?.value.trim() || '';
    const select = document.getElementById('brief-type');
    const typeText = select && select.selectedIndex >= 0 ? select.options[select.selectedIndex].textContent : '';
    const details = document.getElementById('brief-details')?.value.trim() || '';
    return `${dict['brief.waHeader']}\n${dict['brief.waName']}: ${name}\n${dict['brief.waType']}: ${typeText}\n${dict['brief.waDetails']}: ${details}`;
  }

  if (briefForm) {
    briefForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!briefForm.reportValidity()) return;
      const dict = I18N[currentLang] || I18N.fa;
      const msg = buildBriefMessage();
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      if (briefStatus) briefStatus.textContent = dict['brief.statusWa'];
    });
  }

  if (briefCopyBtn) {
    briefCopyBtn.addEventListener('click', async () => {
      if (!briefForm || !briefForm.reportValidity()) return;
      const dict = I18N[currentLang] || I18N.fa;
      const msg = buildBriefMessage();
      try {
        await navigator.clipboard.writeText(msg);
        if (briefStatus) briefStatus.textContent = dict['brief.statusCopied'];
      } catch (_) {
        if (briefStatus) briefStatus.textContent = dict['brief.statusCopyFail'];
      }
    });
  }

  if (briefDialog) {
    preventBackdropWheel(briefDialog);
    briefDialog.addEventListener('close', () => {
      briefDialog.returnValue = '';
      unlockPageScroll();
    });
  }

  /* ========================================================================
     6. Services Ambient Tint & Desktop 3D Glass Tilt
     ======================================================================== */
  const SERVICE_PALETTES = [
    { hex: '#22d3ee', rgb: '34, 211, 238' },
    { hex: '#c084fc', rgb: '192, 132, 252' },
    { hex: '#34d399', rgb: '52, 211, 153' },
    { hex: '#60a5fa', rgb: '96, 165, 250' },
  ];

  const servicesSection = document.getElementById('services');
  const servicesPanel = document.querySelector('.services-accordion');
  const serviceRows = Array.from(document.querySelectorAll('.services-accordion .service-row'));
  const founderCard = document.querySelector('.founder-card');

  function applyServiceAccent(idx) {
    const safeIdx = idx >= 0 && idx < SERVICE_PALETTES.length ? idx : 0;
    const palette = SERVICE_PALETTES[safeIdx];
    if (servicesSection) {
      servicesSection.style.setProperty('--service-accent-rgb', palette.rgb);
      servicesSection.style.setProperty('--service-accent-hex', palette.hex);
    }
    if (servicesPanel) {
      servicesPanel.style.setProperty('--panel-accent-rgb', palette.rgb);
    }
    window.H2ActiveService = palette;
    window.dispatchEvent(new CustomEvent('h2:service', { detail: { index: safeIdx, ...palette } }));
  }

  if (serviceRows.length) {
    const initialOpenIdx = Math.max(0, serviceRows.findIndex((r) => r.hasAttribute('open')));
    applyServiceAccent(initialOpenIdx);

    serviceRows.forEach((row, idx) => {
      row.addEventListener('toggle', () => {
        if (!row.open) return;
        serviceRows.forEach((other, otherIdx) => {
          if (otherIdx !== idx && other.open) other.open = false;
        });
        applyServiceAccent(idx);
      });
    });
  } else {
    applyServiceAccent(0);
  }

  function attachGlassTilt(el, maxTiltDeg) {
    if (!el) return;
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const canTilt = () => window.innerWidth > 768 && hoverQuery.matches && !motionQuery.matches;

    const current = { rx: 0, ry: 0, gx: 50, gy: 0, go: 0 };
    const target = { rx: 0, ry: 0, gx: 50, gy: 0, go: 0 };
    let rafId = 0;

    const clearStyles = () => {
      el.style.removeProperty('--tilt-x');
      el.style.removeProperty('--tilt-y');
      el.style.removeProperty('--glare-x');
      el.style.removeProperty('--glare-y');
      el.style.removeProperty('--glare-o');
      current.rx = 0;
      current.ry = 0;
      current.gx = 50;
      current.gy = 0;
      current.go = 0;
      target.rx = 0;
      target.ry = 0;
      target.gx = 50;
      target.gy = 0;
      target.go = 0;
    };

    const step = () => {
      rafId = 0;
      if (!canTilt()) {
        clearStyles();
        return;
      }
      const k = 0.14;
      current.rx += (target.rx - current.rx) * k;
      current.ry += (target.ry - current.ry) * k;
      current.gx += (target.gx - current.gx) * k;
      current.gy += (target.gy - current.gy) * k;
      current.go += (target.go - current.go) * k;

      el.style.setProperty('--tilt-x', `${current.rx.toFixed(3)}deg`);
      el.style.setProperty('--tilt-y', `${current.ry.toFixed(3)}deg`);
      el.style.setProperty('--glare-x', `${current.gx.toFixed(2)}%`);
      el.style.setProperty('--glare-y', `${current.gy.toFixed(2)}%`);
      el.style.setProperty('--glare-o', current.go.toFixed(3));

      const settled =
        Math.abs(target.rx - current.rx) < 0.01 &&
        Math.abs(target.ry - current.ry) < 0.01 &&
        Math.abs(target.gx - current.gx) < 0.05 &&
        Math.abs(target.gy - current.gy) < 0.05 &&
        Math.abs(target.go - current.go) < 0.01;

      if (!settled || target.go > 0.01) {
        rafId = requestAnimationFrame(step);
      }
    };

    const scheduleStep = () => {
      if (!rafId) rafId = requestAnimationFrame(step);
    };

    el.addEventListener('pointermove', (e) => {
      if (!canTilt()) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      const py = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
      target.ry = px * maxTiltDeg * 2;
      target.rx = -py * maxTiltDeg * 2;
      target.gx = (px + 0.5) * 100;
      target.gy = (py + 0.5) * 100;
      target.go = 1;
      scheduleStep();
    });

    el.addEventListener('pointerleave', () => {
      target.rx = 0;
      target.ry = 0;
      target.go = 0;
      scheduleStep();
    });

    window.addEventListener('resize', () => {
      if (!canTilt()) clearStyles();
    }, { passive: true });
  }

  attachGlassTilt(servicesPanel, 2.0);
  attachGlassTilt(founderCard, 2.6);
})();
