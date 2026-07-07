'use strict';

/* ==========================================================================
   AMIRGEEK — script.js
   Vanilla JS only. Sections: i18n, header/nav, hero tilt, scroll reveal,
   stat counters, testimonials carousel, accordion, trace-line progress.
   ========================================================================== */

/* ---------------------------------------------------------------------- */
/* CONTACT FORM ENDPOINT                                                   */
/* ---------------------------------------------------------------------- */
/* Leave this EMPTY and the form falls back to opening the visitor's email
   app with everything pre-filled (works everywhere, zero setup, but the
   visitor has to click "send" themselves).
   To make the form send itself straight to amirgeektech@gmail.com with NO
   click required from the visitor, do this (2 minutes, free, no server
   needed — works today and later on a VPS too):
     1. Go to https://formspree.io and sign up free with amirgeektech@gmail.com
     2. Create a new form, confirm the verification email
     3. Copy the endpoint it gives you, e.g. https://formspree.io/f/abc1defg
     4. Paste it below between the quotes.
   That's it — no other code changes needed. */
const FORM_ENDPOINT = 'https://formspree.io/f/mojorqgp';

/* ---------------------------------------------------------------------- */
/* 1. INTERNATIONALIZATION                                                 */
/* ---------------------------------------------------------------------- */
/* Persian (fa) text already lives in the HTML as the default render.
   English (en) is fully translated below. Arabic (ar) currently covers
   navigation, hero, CTAs, section headers and footer — long-form copy
   (case studies, testimonials, FAQ answers) falls back to English until
   full Arabic copy is written, so nothing ever renders empty. */
const translations = {
  en: {
    'a11y.skip': 'Skip to main content',
    'nav.home': 'Home', 'nav.expertise': 'Expertise', 'nav.projects': 'Projects',
    'nav.lab': 'Lab', 'nav.journey': 'Journey', 'nav.contact': 'Contact', 'nav.cta': 'Start a Project',
    'nav.donate': 'Support',
    'hero.badge': 'Development · Security · Automation',
    'hero.title.l1': "I'm AmirGeek —",
    'hero.title.l2': 'engineer of complex solutions.',
    'hero.subtext': 'From backend architecture and AI to network security. I make impossible projects simple.',
    'hero.cta.primary': 'Request a Project', 'hero.cta.secondary': 'My Résumé',
    'stats.since': 'Active Since', 'stats.tech': 'Technologies Mastered', 'stats.quality': 'Security & Quality',
    'services.eyebrow': '// Services',
    'services.title': 'Expertise that shapes your business',
    'services.subtitle': 'Every project, from zero to final deployment, built to first-class engineering standards.',
    'services.web.title': 'Web & App Development',
    'services.web.desc': 'Designing and building fast, scalable, production-ready web apps — from frontend to backend and database.',
    'services.web.price': 'From ~$115',
    'services.uiux.title': 'UI/UX Design',
    'services.uiux.desc': 'Designing modern, engaging interfaces for web and mobile, focused on great user experience and high conversion.',
    'services.uiux.price': 'From ~$85',
    'services.net.title': 'Network & Server Security',
    'services.net.desc': 'Server configuration, security hardening, monitoring, and infrastructure resilience against real threats.',
    'services.net.price': 'Project-based',
    'services.ai.title': 'Automation & AI',
    'services.ai.desc': 'Telegram & WhatsApp bots, n8n automation pipelines, and AI model integration into real business workflows.',
    'services.ai.price': 'Negotiable',
    'services.cta.inquiry': 'Get a Quote', 'services.cta.start': 'Start a Project',
    'stack.eyebrow': '// Tech Ecosystem', 'stack.title': 'Everything it takes to build a complete product',
    'stack.subtitle': 'From programming languages to infrastructure, networking, security and AI — one engineer, one full ecosystem.',
    'stack.cat.lang': 'Programming Languages', 'stack.cat.backend': 'Backend & Frameworks',
    'stack.cat.frontend': 'Frontend & Design', 'stack.cat.db': 'Databases',
    'stack.cat.devops': 'DevOps & Infrastructure', 'stack.cat.network': 'Network & Security',
    'stack.cat.ai': 'AI & Automation', 'stack.cat.cloud': 'Cloud & Platforms',
    'cases.eyebrow': '// Case Studies', 'cases.title': 'From problem to measurable result',
    'cases.subtitle': 'A look at how real challenges got solved in recent projects.',
    'cases.problem': 'Problem', 'cases.solution': 'Solution', 'cases.result': 'Result',
    'cases.c1.tag': 'FinTech · Automation', 'cases.c1.title': 'Real-time transaction monitoring dashboard',
    'cases.c1.problem': 'Manual reporting caused hours of delay in flagging suspicious transactions.',
    'cases.c1.solution': 'A real-time pipeline in Go on Kubernetes, with automatic Telegram alerts.',
    'cases.c1.result': 'Detection time dropped from 4 hours to under 30 seconds.',
    'cases.c2.tag': 'Infrastructure · Security', 'cases.c2.title': 'Multi-server infrastructure hardening',
    'cases.c2.problem': 'Repeated brute-force attempts and inconsistent server configuration.',
    'cases.c2.solution': 'Standardized with Ansible, layered firewalling, and centralized monitoring.',
    'cases.c2.result': 'Zero successful breaches in the 9 months since rollout.',
    'cases.c3.tag': 'AI · Automation', 'cases.c3.title': 'Intelligent customer support bot',
    'cases.c3.problem': 'The support team was overwhelmed by high volumes of repetitive messages.',
    'cases.c3.solution': 'An LLM-powered Telegram bot connected to an internal knowledge base.',
    'cases.c3.result': '70% of repetitive questions now answered automatically.',
    'journey.eyebrow': '// Journey', 'journey.title': 'The path so far',
    'journey.t1.title': 'Entering the world of programming',
    'journey.t1.desc': 'Started learning programming and system administration seriously — from the basics to real projects.',
    'journey.t2.date': 'Growth', 'journey.t2.title': 'Mastering full-stack & Linux admin',
    'journey.t2.desc': 'Went deep into backend architecture, server management, and infrastructure automation.',
    'journey.t3.date': 'Corporate work', 'journey.t3.title': 'Roles at Ziba Tarh Faraz and Niro Motor',
    'journey.t3.desc': 'Full-stack development at Ziba Tarh Faraz (Bandar Abbas), and network & security ownership at Niro Motor (Tehran).',
    'journey.t4.date': 'Content', 'journey.t4.title': 'Launching a YouTube studio',
    'journey.t4.desc': 'Producing technical educational content for the Persian-speaking developer community.',
    'lab.eyebrow': '// Lab', 'lab.title': 'The Lab',
    'lab.subtitle': 'Open-source projects, Telegram bot scripts, and API routing systems.',
    'lab.r1.desc': 'A powerful Telegram bot with AI services, media downloaders, and multi-language support — including ChatGPT integration and real-time info tools.',
    'lab.r2.desc': 'A repository that aggregates and routes V2Ray configs for free access to the internet.',
    'lab.r3.desc': 'A worker script that collects, merges, and auto-routes subscription links.',
    'testi.eyebrow': '// Testimonials', 'testi.title': 'What clients say',
    'testi.t1.quote': '"Working with Amir means never worrying about infrastructure. Fast, precise, always one step ahead of the problem."',
    'testi.t1.name': 'Sina Radfar', 'testi.t1.role': 'CTO, FinTech Startup',
    'testi.t2.quote': '"After Amir hardened our servers, our security team finally sleeps at night. Documentation was excellent too."',
    'testi.t2.name': 'Maryam Kazemi', 'testi.t2.role': 'CEO, Digital Agency',
    'testi.t3.quote': '"The automation bot he built cut our repetitive tickets dramatically. Professional and deadline-committed."',
    'testi.t3.name': 'Ali Tavakoli', 'testi.t3.role': 'Founder, Online Store',
    'faq.eyebrow': '// FAQ', 'faq.title': 'Know this before we start',
    'faq.q1.q': "What's the process for starting a project?",
    'faq.q1.a': "After you fill out the contact form, we schedule a discovery call within 48 hours, then I send a technical proposal and timeline.",
    'faq.q2.q': 'Do you take on small projects?',
    'faq.q2.a': "Yes — from small automation scripts to complex multi-server infrastructure. Project size doesn't matter, execution quality does.",
    'faq.q3.q': 'What does post-delivery support look like?',
    'faq.q3.a': 'Every project ships with a free support window; after that, a monthly maintenance contract is available.',
    'faq.q4.q': 'Do you work remotely with teams outside Iran?',
    'faq.q4.a': "Yes, a large share of current projects run fully remote with reasonable timezone coordination.",
    'finalCta.title': 'Your next project is our next masterpiece.',
    'finalCta.subtitle': 'Fill out the smart form and hear back in under 48 hours.',
    'finalCta.button': 'Open the Smart Form',

    'companies.eyebrow': '// Collaborations',
    'companies.title': 'Companies and teams I have worked with',
    'companies.faraz.role': 'Full-stack development',
    'companies.niromotor.role': 'Network & security',
    'companies.amoozical.name': 'Amoozical Startup', 'companies.amoozical.role': 'Platform development',
    'companies.icyremix.role': 'Web development & automation',
    'companies.noband.role': 'Digital solutions',

    'portfolio.eyebrow': '// Video Portfolio', 'portfolio.title': 'A look at my web design projects',
    'portfolio.subtitle': 'Live demos of the UI and interactions from sites I have designed and built.',
    'portfolio.v1.title': 'Corporate website project', 'portfolio.v1.desc': 'Full UI/UX design + responsive frontend development',
    'portfolio.v2.title': 'Store landing page project', 'portfolio.v2.desc': 'Design + development + speed & SEO optimization',

    'pricing.eyebrow': '// Pricing', 'pricing.title': 'Website design & development pricing',
    'pricing.subtitle': 'Transparent plans, no hidden fees. For other projects (network, security, automation) request a quote via the contact form.',
    'pricing.from': 'From', 'pricing.popular': 'Most Popular', 'pricing.cta': 'Request This Plan',
    'pricing.starter.amount': '~$115', 'pricing.pro.amount': '~$200',
    'pricing.starter.name': 'Starter', 'pricing.starter.desc': 'For businesses that need a fast, professional website.',
    'pricing.starter.f1': 'Modern, fully responsive design', 'pricing.starter.f2': 'Up to 5 pages',
    'pricing.starter.f3': 'Basic on-page SEO', 'pricing.starter.f4': 'Working contact form',
    'pricing.starter.f5': '2 revision rounds', 'pricing.starter.f6': '1 month free support',
    'pricing.pro.name': 'Professional', 'pricing.pro.desc': 'For brands that want to stand out — fully custom design with advanced features.',
    'pricing.pro.f1': '100% custom UI/UX design', 'pricing.pro.f2': 'Up to 10 pages',
    'pricing.pro.f3': 'Technical SEO & speed optimization', 'pricing.pro.f4': 'Advanced animations & interactions',
    'pricing.pro.f5': 'API & payment gateway integration', 'pricing.pro.f6': '3 months free support',
    'pricing.custom.name': 'Custom', 'pricing.custom.amount': 'Variable',
    'pricing.custom.desc': 'For special projects: web apps, online stores, admin panels, network & security, AI automation, and more.',
    'pricing.custom.f1': 'Free initial consultation & analysis', 'pricing.custom.f2': 'Transparent, itemized quote',
    'pricing.custom.f3': 'Full-stack development', 'pricing.custom.f4': 'Security & performance testing',
    'pricing.custom.f5': 'Complete technical documentation', 'pricing.custom.f6': 'Long-term support',
    'pricing.note': '* USD prices are approximate, based on the current exchange rate. These rates apply to website design & development. For network, security, bot, and AI automation projects, request a quote via the contact form.',

    'contact.eyebrow': '// Contact', 'contact.title': "Let's start your next project",
    'contact.subtitle': 'Fill out the form below or reach me directly through these channels.',
    'contact.preferred': 'Preferred', 'contact.telegram': 'Telegram', 'contact.email': 'Email', 'contact.whatsapp': 'WhatsApp',
    'contact.note': "I usually reply within 48 hours. For urgent projects, Telegram is the fastest way to reach me.",

    'form.name': 'Full Name *', 'form.phone': 'Phone / WhatsApp *', 'form.email': 'Email',
    'form.type': 'Project Type *', 'form.choose': 'Choose...',
    'form.type.web': 'Web & App Development', 'form.type.uiux': 'UI/UX Design',
    'form.type.net': 'Network & Server Security', 'form.type.ai': 'Automation & AI', 'form.type.other': 'Other',
    'form.budget': 'Approximate Budget',
    'form.budget.b1': 'Under $115', 'form.budget.b2': '$115–$200',
    'form.budget.b3': 'Over $200', 'form.budget.b4': 'Not sure yet',
    'form.timeline': 'Preferred Timeline',
    'form.timeline.t1': 'ASAP', 'form.timeline.t2': 'Within 1 month',
    'form.timeline.t3': '1–3 months', 'form.timeline.t4': 'Flexible',
    'form.desc': 'Project Description *',
    'form.desc.ph': 'Please describe in full what you need and which features matter most to you...',
    'form.extra': 'Additional Notes (optional)',
    'form.extra.ph': 'Anything else you think is important? Write it here...',
    'form.nda': 'I would like an NDA (confidentiality agreement)',
    'form.hint': 'Your request goes straight to me. If you have files or documents, feel free to send them directly via Telegram or email.',
    'form.submit': 'Send Project Request ←',

    'footer.tagline': 'Full-stack developer, AI & automation engineer, network & security specialist.',
    'footer.sitemap': 'Sitemap', 'footer.social': 'Social', 'footer.support': 'Support Me',
    'resume.cover.name': 'Amir Mohammad Mohammadi',
    'resume.cover.roles': 'Software Engineer · Full-Stack Developer · AI & Automation Engineer · Linux Administrator · Network & Security Specialist',
    'resume.cover.quote': '"Building intelligent software, secure infrastructure, and scalable digital experiences."',
    'resume.cover.location': '📍 Iran',
    'resume.cover.download': 'Download PDF version',
    'resume.summary.eyebrow': '// About', 'resume.summary.title': 'Professional Summary',
    'resume.summary.p1': 'I am a software engineer specializing in full-stack development, artificial intelligence, automation, Linux infrastructure, and network security. My work spans the full software lifecycle — from system architecture and backend development to cloud deployment, infrastructure management, and intelligent process automation.',
    'resume.summary.p2': 'Over the past several years I have designed and built scalable web platforms, AI-powered automation systems, Telegram bot ecosystems, secure Linux infrastructures, and business-oriented software solutions.',
    'resume.summary.p3': 'Rather than focusing on a single technology, I approach engineering from a systems perspective — combining development, infrastructure, networking, and automation to build reliable, maintainable, future-ready digital products.',
    'resume.summary.p4': "I'm passionate about solving complex technical challenges, and I keep growing through real-world projects and internationally recognized training programs.",
    'resume.highlights.eyebrow': '// Highlights', 'resume.highlights.title': 'Career highlights at a glance',
    'resume.highlights.h1': '5+ years of programming experience', 'resume.highlights.h2': 'Full-stack software development',
    'resume.highlights.h3': 'AI & automation engineering', 'resume.highlights.h4': 'Linux infrastructure administration',
    'resume.highlights.h5': 'Network & security engineering', 'resume.highlights.h6': 'Telegram bot development',
    'resume.highlights.h7': 'Cloud infrastructure deployment', 'resume.highlights.h8': 'REST API development',
    'resume.highlights.h9': 'Open-source projects', 'resume.highlights.h10': 'Ready for remote collaboration',
    'resume.chain.eyebrow': '// Career Path', 'resume.chain.title': 'From 2020 to today',
    'resume.chain.c1': '2020 / Started programming', 'resume.chain.c2': 'Frontend development',
    'resume.chain.c3': 'Backend development', 'resume.chain.c4': 'Linux administration',
    'resume.chain.c5': 'Networking', 'resume.chain.c6': 'Cloud infrastructure',
    'resume.chain.c7': 'Artificial intelligence', 'resume.chain.c8': 'Automation systems',
    'resume.chain.c9': 'Software engineering', 'resume.chain.arrow': '→',
    'resume.skills.eyebrow': '// Technical Knowledge', 'resume.skills.title': 'Technical Expertise',
    'resume.skills.cat.human': 'Human Languages',
    'resume.skills.lang.fa': 'Persian — Native', 'resume.skills.lang.en': 'English — B2', 'resume.skills.lang.ar': 'Arabic — Intermediate',
    'resume.exp.eyebrow': '// Work History', 'resume.exp.title': 'Professional Experience',
    'resume.exp.project': 'Project-based',
    'resume.exp.e1.role': 'Full-Stack Developer', 'resume.exp.e1.date': '2024 — Present',
    'resume.exp.e1.org': 'Ziba Tarh Faraz · Bandar Abbas',
    'resume.exp.e1.desc': 'Designing and developing scalable business platforms, custom web applications, admin panels, and modern websites, with a focus on performance, security, maintainability, and user experience.',
    'resume.exp.e2.role': 'Network & Security Specialist', 'resume.exp.e2.date': '2023',
    'resume.exp.e2.org': 'Niro Motor · Tehran',
    'resume.exp.e2.desc': 'Responsible for Linux server management, network infrastructure, VPN implementation, security hardening, and enterprise network maintenance.',
    'resume.exp.e3.role': 'Software Developer & Designer',
    'resume.exp.e3.org': 'Noband Sabz Institute · Bandar Abbas',
    'resume.exp.e3.desc': 'Designed and developed websites, internal management systems, and digital solutions tailored to organizational needs.',
    'resume.exp.e4.role': 'Platform Developer',
    'resume.exp.e4.desc': 'Participated in the architecture and implementation of a startup platform, including frontend, backend, APIs, and database design.',
    'resume.exp.e5.role': 'Automation Engineer',
    'resume.exp.e5.org': 'ICY Remix',
    'resume.exp.e5.desc': 'Designed automation systems, Telegram bot infrastructure, and workflow-automation solutions to improve operational efficiency.',
    'resume.projects.eyebrow': '// Selected Projects', 'resume.projects.title': 'Categories of completed work',
    'resume.projects.p1.title': 'Enterprise web platforms',
    'resume.projects.p1.desc': 'Developing corporate websites and scalable management systems focused on SEO, performance, and maintainability.',
    'resume.projects.p2.title': 'AI automation systems',
    'resume.projects.p2.desc': 'Building intelligent automation workflows powered by modern AI technologies to reduce repetitive manual work.',
    'resume.projects.p3.title': 'Telegram bot ecosystem',
    'resume.projects.p3.desc': 'Building production-ready Telegram bots with user management, API integrations, payments, and admin panels.',
    'resume.projects.p4.title': 'Linux infrastructure',
    'resume.projects.p4.desc': 'Deploying and maintaining Linux servers, Docker environments, reverse proxies, and cloud-based services.',
    'resume.projects.p5.title': 'Network security solutions',
    'resume.projects.p5.desc': 'Designing and implementing secure networking solutions, VPN infrastructure, DNS management, and infrastructure monitoring.',
    'resume.certs.eyebrow': '// Certifications', 'resume.certs.title': 'Courses & Certifications',
    'resume.opensource.eyebrow': '// Open Source', 'resume.opensource.title': 'Open-source projects & GitHub',
    'resume.contact.eyebrow': '// Contact', 'resume.contact.title': 'Contact Information',
    'resume.contact.instagram': 'Instagram', 'resume.contact.youtube': 'YouTube', 'resume.contact.location': 'Location',
    'resume.finalcta.title': 'Ready to start working together?',
    'resume.finalcta.subtitle': 'Reach out via the project form or any of my direct contact channels.',
    'resume.finalcta.button': 'Go to the Project Request Form ←',

    'donation.hero.title': 'Support the Developer',
    'donation.hero.text': "If you've found my services, projects, tools, tutorials, or content useful and would like to support my work, you can send any amount you'd like using the wallets below.",
    'donation.hero.note': 'Every bit of support means a lot to me',
    'donation.wallet.label': 'Wallet Address', 'donation.wallet.copy': 'Copy address',
    'donation.footnote': 'Every transaction is appreciated with ❤️ · Thank you sincerely for supporting my work',
    'donation.cta.title': 'Thanks for stopping by 🙏',
    'donation.cta.subtitle': "If you have questions about projects or collaboration, I'd love to talk.",
    'donation.cta.button': 'Contact Me ←',

    'footer.copyright': '© {year} AmirGeek — Amir Mohammad Mohammadi. All rights reserved.',
  },
  ar: {
    'a11y.skip': 'الانتقال إلى المحتوى الرئيسي',
    'nav.home': 'الرئيسية', 'nav.expertise': 'الخبرات', 'nav.projects': 'المشاريع',
    'nav.lab': 'المختبر', 'nav.journey': 'المسيرة', 'nav.contact': 'تواصل', 'nav.cta': 'ابدأ مشروعًا',
    'nav.donate': 'ادعمني',
    'hero.badge': 'تطوير · أمن · أتمتة',
    'hero.title.l1': 'أنا AmirGeek؛',
    'hero.title.l2': 'مهندس الحلول المعقدة.',
    'hero.subtext': 'من هندسة الواجهة الخلفية والذكاء الاصطناعي إلى أمن الشبكات. أُبسّط المشاريع المستحيلة.',
    'hero.cta.primary': 'طلب مشروع', 'hero.cta.secondary': 'سيرتي الذاتية',
    'stats.since': 'بدء النشاط', 'stats.tech': 'تقنية متقنة', 'stats.quality': 'أمن وجودة',
    'services.eyebrow': '// الخدمات', 'services.title': 'خبرات تشكّل أعمالك',
    'services.subtitle': 'كل مشروع من الصفر حتى النشر النهائي، بمعايير هندسية من الطراز الأول.',
    'services.web.title': 'تطوير المواقع والتطبيقات',
    'services.web.desc': 'تصميم وتطوير تطبيقات ويب سريعة وقابلة للتوسع وجاهزة للإنتاج — من الواجهة الأمامية إلى الخلفية وقاعدة البيانات.',
    'services.web.price': 'ابتداءً من 115$ تقريبًا',
    'services.uiux.title': 'تصميم واجهة وتجربة المستخدم (UI/UX)',
    'services.uiux.desc': 'تصميم واجهات حديثة وجذابة للويب والجوال، مع التركيز على تجربة مستخدم ممتازة ومعدل تحويل مرتفع.',
    'services.uiux.price': 'ابتداءً من 85$ تقريبًا',
    'services.net.title': 'هندسة الشبكات وأمن الخوادم',
    'services.net.desc': 'إعداد الخوادم، وتحصينها أمنيًا، والمراقبة المستمرة، وتعزيز صمود البنية التحتية أمام التهديدات الحقيقية.',
    'services.net.price': 'حسب المشروع',
    'services.ai.title': 'الأتمتة والذكاء الاصطناعي',
    'services.ai.desc': 'بوتات تيليجرام وواتساب، وخطوط أتمتة عبر n8n، ودمج نماذج الذكاء الاصطناعي في عمليات الأعمال الفعلية.',
    'services.ai.price': 'قابل للتفاوض',
    'services.cta.inquiry': 'اطلب عرض سعر', 'services.cta.start': 'ابدأ التعاون',
    'stack.eyebrow': '// المنظومة التقنية', 'stack.title': 'كل ما يلزم لبناء منتج متكامل',
    'stack.subtitle': 'من لغات البرمجة إلى البنية التحتية والشبكات والأمن والذكاء الاصطناعي — مهندس واحد، منظومة متكاملة.',
    'stack.cat.lang': 'لغات البرمجة', 'stack.cat.backend': 'الواجهة الخلفية والأطر البرمجية',
    'stack.cat.frontend': 'الواجهة الأمامية والتصميم', 'stack.cat.db': 'قواعد البيانات',
    'stack.cat.devops': 'DevOps والبنية التحتية', 'stack.cat.network': 'الشبكات والأمن',
    'stack.cat.ai': 'الذكاء الاصطناعي والأتمتة', 'stack.cat.cloud': 'المنصات السحابية',
    'cases.eyebrow': '// دراسات حالة', 'cases.title': 'من المشكلة إلى نتيجة قابلة للقياس',
    'cases.subtitle': 'نظرة على كيفية حل تحديات حقيقية في مشاريع حديثة.',
    'cases.problem': 'المشكلة', 'cases.solution': 'الحل', 'cases.result': 'النتيجة',
    'cases.c1.tag': 'تقنية مالية · أتمتة', 'cases.c1.title': 'لوحة مراقبة المعاملات اللحظية',
    'cases.c1.problem': 'التقارير اليدوية كانت تسبب تأخرًا لساعات في رصد المعاملات المشبوهة.',
    'cases.c1.solution': 'خط معالجة لحظي بلغة Go على Kubernetes، مع تنبيهات تلقائية عبر تيليجرام.',
    'cases.c1.result': 'انخفض زمن الرصد من 4 ساعات إلى أقل من 30 ثانية.',
    'cases.c2.tag': 'بنية تحتية · أمن', 'cases.c2.title': 'تحصين بنية تحتية متعددة الخوادم',
    'cases.c2.problem': 'محاولات هجوم متكررة بالقوة الغاشمة وإعدادات غير متسقة بين الخوادم.',
    'cases.c2.solution': 'توحيد الإعدادات عبر Ansible، وجدار حماية متعدد الطبقات، ومراقبة مركزية.',
    'cases.c2.result': 'صفر اختراقات ناجحة خلال 9 أشهر منذ التطبيق.',
    'cases.c3.tag': 'ذكاء اصطناعي · أتمتة', 'cases.c3.title': 'بوت ذكي لدعم العملاء',
    'cases.c3.problem': 'فريق الدعم كان مثقلًا بحجم كبير من الرسائل المتكررة.',
    'cases.c3.solution': 'بوت تيليجرام مبني على نموذج لغوي متصل بقاعدة معرفة داخلية.',
    'cases.c3.result': 'الرد التلقائي على 70% من الأسئلة المتكررة.',
    'companies.eyebrow': '// التعاون', 'companies.title': 'الشركات والفرق التي تعاونتُ معها',
    'companies.faraz.role': 'تطوير برمجيات متكامل',
    'companies.niromotor.role': 'الشبكات والأمن',
    'companies.amoozical.name': 'ستارتأب أموزيكال', 'companies.amoozical.role': 'تطوير المنصة',
    'companies.icyremix.role': 'تطوير الويب والأتمتة',
    'companies.noband.role': 'حلول رقمية',
    'portfolio.eyebrow': '// معرض الأعمال المرئي', 'portfolio.title': 'نظرة على مشاريع تصميم الويب',
    'portfolio.subtitle': 'عروض حية لواجهات وتفاعلات مواقع قمتُ بتصميمها وتطويرها.',
    'portfolio.v1.title': 'مشروع موقع شركة', 'portfolio.v1.desc': 'تصميم UI/UX كامل + تطوير واجهة أمامية متجاوبة',
    'portfolio.v2.title': 'مشروع صفحة هبوط لمتجر', 'portfolio.v2.desc': 'تصميم + تطوير + تحسين السرعة ومحركات البحث',
    'pricing.eyebrow': '// الأسعار', 'pricing.title': 'أسعار تصميم وتطوير المواقع',
    'pricing.subtitle': 'خطط شفافة بلا رسوم خفية. لمشاريع أخرى (شبكات، أمن، أتمتة) اطلب عرض سعر عبر نموذج التواصل.',
    'pricing.from': 'ابتداءً من', 'pricing.popular': 'الأكثر طلبًا', 'pricing.cta': 'اطلب هذه الخطة',
    'pricing.starter.amount': '~115$', 'pricing.pro.amount': '~200$',
    'pricing.starter.name': 'الأساسية', 'pricing.starter.desc': 'للشركات التي تحتاج موقعًا احترافيًا وسريعًا.',
    'pricing.starter.f1': 'تصميم حديث ومتجاوب بالكامل', 'pricing.starter.f2': 'حتى 5 صفحات',
    'pricing.starter.f3': 'تحسين أساسي لمحركات البحث', 'pricing.starter.f4': 'نموذج تواصل فعّال',
    'pricing.starter.f5': 'جولتا تعديل', 'pricing.starter.f6': 'شهر واحد دعم مجاني',
    'pricing.pro.name': 'الاحترافية', 'pricing.pro.desc': 'للعلامات التجارية التي تريد أن تتميّز — تصميم مخصص بالكامل مع ميزات متقدمة.',
    'pricing.pro.f1': 'تصميم UI/UX مخصص 100%', 'pricing.pro.f2': 'حتى 10 صفحات',
    'pricing.pro.f3': 'تحسين تقني للسرعة ومحركات البحث', 'pricing.pro.f4': 'حركات وتفاعلات متقدمة',
    'pricing.pro.f5': 'دمج API وبوابات الدفع', 'pricing.pro.f6': '3 أشهر دعم مجاني',
    'pricing.custom.name': 'مخصصة', 'pricing.custom.amount': 'متغيّر',
    'pricing.custom.desc': 'لمشاريع خاصة: تطبيقات ويب، متاجر إلكترونية، لوحات تحكم، شبكات وأمن، أتمتة بالذكاء الاصطناعي، وغيرها.',
    'pricing.custom.f1': 'استشارة وتحليل أولي مجاني', 'pricing.custom.f2': 'عرض سعر شفاف ومفصّل',
    'pricing.custom.f3': 'تطوير متكامل من الواجهة إلى الخادم', 'pricing.custom.f4': 'اختبار الأمان والأداء',
    'pricing.custom.f5': 'توثيق تقني كامل', 'pricing.custom.f6': 'دعم طويل الأمد',
    'pricing.note': '* هذه الأسعار (بالدولار الأمريكي التقريبي) خاصة بمشاريع تصميم وتطوير المواقع، وتعتمد على سعر الصرف الحالي. لمشاريع الشبكات والأمن والبوتات والأتمتة، اطلب عرض سعر عبر نموذج التواصل.',
    'journey.eyebrow': '// المسيرة', 'journey.title': 'المسيرة حتى اليوم',
    'journey.t1.title': 'دخول عالم البرمجة',
    'journey.t1.desc': 'بدأتُ تعلّم البرمجة وإدارة الأنظمة بجدية — من الأساسيات وحتى المشاريع الحقيقية.',
    'journey.t2.date': 'التطور', 'journey.t2.title': 'إتقان التطوير المتكامل وإدارة لينكس',
    'journey.t2.desc': 'تعمّقت في هندسة الواجهة الخلفية وإدارة الخوادم وأتمتة البنية التحتية.',
    'journey.t3.date': 'العمل المؤسسي', 'journey.t3.title': 'العمل في «Ziba Tarh Faraz» و«Niro Motor»',
    'journey.t3.desc': 'تطوير متكامل في Ziba Tarh Faraz (بندر عباس)، ومسؤولية الشبكات والأمن في Niro Motor (طهران).',
    'journey.t4.date': 'المحتوى', 'journey.t4.title': 'إطلاق استوديو يوتيوب',
    'journey.t4.desc': 'إنتاج محتوى تعليمي تقني لمجتمع المطورين الناطقين بالفارسية.',
    'lab.eyebrow': '// المختبر', 'lab.title': 'المختبر',
    'lab.subtitle': 'مشاريع مفتوحة المصدر، وبوتات تيليجرام، وأدوات نشرتُها للعموم.',
    'lab.r1.desc': 'بوت تيليجرام قوي بخدمات ذكاء اصطناعي وتنزيل الوسائط ودعم متعدد اللغات — يتضمن دمج ChatGPT ومعلومات لحظية.',
    'lab.r2.desc': 'مستودع يجمع ويوجّه إعدادات V2Ray للوصول الحر إلى الإنترنت.',
    'lab.r3.desc': 'سكربت Worker يجمع ويدمج ويوجّه روابط الاشتراك تلقائيًا.',
    'testi.eyebrow': '// الآراء', 'testi.title': 'ماذا يقول العملاء',
    'testi.t1.quote': '«العمل مع أمير يعني راحة بال كاملة من ناحية البنية التحتية. سريع، دقيق، ودائمًا متقدم بخطوة على المشكلة.»',
    'testi.t1.name': 'سينا رادفر', 'testi.t1.role': 'مدير تقني، ستارتأب تقنية مالية',
    'testi.t2.quote': '«بعد أن حصّن أمير خوادمنا، أصبح فريق الأمن لدينا مرتاح البال تمامًا. التوثيق كان ممتازًا أيضًا.»',
    'testi.t2.name': 'مريم كاظمي', 'testi.t2.role': 'رئيسة تنفيذية، وكالة رقمية',
    'testi.t3.quote': '«بوت الأتمتة الذي بناه قلّل من التذاكر المتكررة لدينا بشكل ملحوظ. احترافي وملتزم بالمواعيد.»',
    'testi.t3.name': 'علي توكلي', 'testi.t3.role': 'مؤسس، متجر إلكتروني',
    'faq.eyebrow': '// الأسئلة الشائعة', 'faq.title': 'اعرف هذا قبل أن نبدأ',
    'faq.q1.q': 'كيف تسير عملية بدء المشروع؟',
    'faq.q1.a': 'بعد تعبئة نموذج التواصل، نحدد موعدًا لمناقشة المتطلبات خلال 48 ساعة، ثم أرسل عرضًا تقنيًا وجدولًا زمنيًا.',
    'faq.q2.q': 'هل تقبل المشاريع الصغيرة؟',
    'faq.q2.a': 'نعم — من سكربتات الأتمتة الصغيرة إلى البنى التحتية المعقدة متعددة الخوادم. حجم المشروع لا يهم، ما يهم هو جودة التنفيذ.',
    'faq.q3.q': 'ماذا يشمل الدعم بعد التسليم؟',
    'faq.q3.a': 'كل مشروع يُسلَّم مع فترة دعم مجانية، وبعدها يتوفر عقد صيانة شهري.',
    'faq.q4.q': 'هل تتعاون عن بُعد مع فرق خارج إيران؟',
    'faq.q4.a': 'نعم، جزء كبير من المشاريع الحالية يتم تنفيذه بالكامل عن بُعد مع تنسيق زمني مناسب.',
    'finalCta.title': 'مشروعك القادم هو تحفتنا القادمة.',
    'finalCta.subtitle': 'املأ النموذج الذكي وستسمع منا خلال 48 ساعة.',
    'finalCta.button': 'فتح النموذج الذكي',

    'contact.eyebrow': '// تواصل', 'contact.title': 'لنبدأ مشروعك القادم',
    'contact.subtitle': 'املأ النموذج أدناه أو تواصل معي مباشرة عبر هذه القنوات.',
    'contact.preferred': 'مفضّل', 'contact.telegram': 'تيليجرام', 'contact.email': 'البريد الإلكتروني', 'contact.whatsapp': 'واتساب',
    'contact.note': 'عادةً أرد خلال 48 ساعة. للمشاريع العاجلة، تيليجرام هو أسرع وسيلة للتواصل معي.',

    'form.name': 'الاسم الكامل *', 'form.phone': 'الهاتف / واتساب *', 'form.email': 'البريد الإلكتروني',
    'form.type': 'نوع المشروع *', 'form.choose': 'اختر...',
    'form.type.web': 'تطوير المواقع والتطبيقات', 'form.type.uiux': 'تصميم UI/UX',
    'form.type.net': 'الشبكات وأمن الخوادم', 'form.type.ai': 'الأتمتة والذكاء الاصطناعي', 'form.type.other': 'أخرى',
    'form.budget': 'الميزانية التقريبية',
    'form.budget.b1': 'أقل من 115$', 'form.budget.b2': '115$ – 200$',
    'form.budget.b3': 'أكثر من 200$', 'form.budget.b4': 'غير محدد بعد',
    'form.timeline': 'الجدول الزمني المفضّل',
    'form.timeline.t1': 'في أسرع وقت', 'form.timeline.t2': 'خلال شهر',
    'form.timeline.t3': '1 إلى 3 أشهر', 'form.timeline.t4': 'مرن',
    'form.desc': 'وصف المشروع *',
    'form.desc.ph': 'يرجى وصف ما تحتاجه بالتفصيل وأهم الميزات التي تهمك...',
    'form.extra': 'ملاحظات إضافية (اختياري)',
    'form.extra.ph': 'هل هناك شيء آخر تعتقد أنه مهم؟ اكتبه هنا...',
    'form.nda': 'أرغب في اتفاقية عدم إفصاح (NDA)',
    'form.hint': 'طلبك يُرسَل مباشرة إليّ. إذا كان لديك ملفات أو مستندات، لا تتردد بإرسالها مباشرة عبر تيليجرام أو البريد الإلكتروني.',
    'form.submit': 'إرسال طلب المشروع ←',

    'footer.tagline': 'مطور برمجيات متكامل، مهندس ذكاء اصطناعي وأتمتة، ومتخصص شبكات وأمن.',
    'footer.sitemap': 'خريطة الموقع', 'footer.social': 'التواصل الاجتماعي', 'footer.support': 'ادعمني',
    'resume.cover.name': 'أمير محمد محمدي',
    'resume.cover.roles': 'مهندس برمجيات · مطور متكامل · مهندس ذكاء اصطناعي وأتمتة · مسؤول لينكس · متخصص شبكات وأمن',
    'resume.cover.quote': '«بناء برمجيات ذكية، وبنية تحتية آمنة، وتجارب رقمية قابلة للتوسع.»',
    'resume.cover.location': '📍 إيران',
    'resume.cover.download': 'تحميل نسخة PDF',
    'resume.summary.eyebrow': '// نبذة عني', 'resume.summary.title': 'الملخص المهني',
    'resume.summary.p1': 'أنا مهندس برمجيات متخصص في التطوير المتكامل، والذكاء الاصطناعي، والأتمتة، والبنية التحتية لأنظمة لينكس، وأمن الشبكات. يشمل مجال عملي دورة حياة البرمجيات بالكامل — من هندسة الأنظمة وتطوير الواجهة الخلفية إلى النشر السحابي وإدارة البنية التحتية وأتمتة العمليات الذكية.',
    'resume.summary.p2': 'خلال السنوات الماضية، صمّمت وطوّرت منصات ويب قابلة للتوسع، وأنظمة أتمتة مدعومة بالذكاء الاصطناعي، ومنظومات بوتات تيليجرام، وبنى تحتية آمنة على لينكس، وحلولًا برمجية موجّهة للأعمال.',
    'resume.summary.p3': 'بدلًا من التركيز على تقنية واحدة، أنظر إلى هندسة البرمجيات من منظور شامل — أدمج التطوير والبنية التحتية والشبكات والأتمتة لبناء منتجات رقمية موثوقة وقابلة للصيانة وجاهزة للمستقبل.',
    'resume.summary.p4': 'أنا شغوف بحل التحديات التقنية المعقدة، وأواصل تطوير معرفتي من خلال مشاريع حقيقية وبرامج تدريبية معتمدة عالميًا.',
    'resume.highlights.eyebrow': '// أبرز النقاط', 'resume.highlights.title': 'أبرز محطات المسيرة المهنية',
    'resume.highlights.h1': 'أكثر من 5 سنوات خبرة في البرمجة', 'resume.highlights.h2': 'تطوير برمجيات متكامل',
    'resume.highlights.h3': 'هندسة الذكاء الاصطناعي والأتمتة', 'resume.highlights.h4': 'إدارة البنية التحتية لِلينكس',
    'resume.highlights.h5': 'هندسة الشبكات والأمن', 'resume.highlights.h6': 'تطوير بوتات تيليجرام',
    'resume.highlights.h7': 'نشر البنية التحتية السحابية', 'resume.highlights.h8': 'تطوير REST API',
    'resume.highlights.h9': 'مشاريع مفتوحة المصدر', 'resume.highlights.h10': 'جاهز للتعاون عن بُعد',
    'resume.chain.eyebrow': '// المسار المهني', 'resume.chain.title': 'من 2020 وحتى اليوم',
    'resume.chain.c1': '2020 / بداية البرمجة', 'resume.chain.c2': 'تطوير الواجهة الأمامية',
    'resume.chain.c3': 'تطوير الواجهة الخلفية', 'resume.chain.c4': 'إدارة أنظمة لينكس',
    'resume.chain.c5': 'الشبكات', 'resume.chain.c6': 'البنية التحتية السحابية',
    'resume.chain.c7': 'الذكاء الاصطناعي', 'resume.chain.c8': 'أنظمة الأتمتة',
    'resume.chain.c9': 'هندسة البرمجيات', 'resume.chain.arrow': '←',
    'resume.skills.eyebrow': '// المعرفة التقنية', 'resume.skills.title': 'الخبرة التقنية',
    'resume.skills.cat.human': 'اللغات البشرية',
    'resume.skills.lang.fa': 'الفارسية — اللغة الأم', 'resume.skills.lang.en': 'الإنجليزية — B2', 'resume.skills.lang.ar': 'العربية — متوسط',
    'resume.exp.eyebrow': '// السجل الوظيفي', 'resume.exp.title': 'الخبرة المهنية',
    'resume.exp.project': 'عمل حسب المشروع',
    'resume.exp.e1.role': 'مطور متكامل (Full-Stack)', 'resume.exp.e1.date': '2024 — حتى الآن',
    'resume.exp.e1.org': 'Ziba Tarh Faraz · بندر عباس',
    'resume.exp.e1.desc': 'تصميم وتطوير منصات أعمال قابلة للتوسع، وتطبيقات ويب مخصصة، ولوحات تحكم إدارية، ومواقع حديثة، مع التركيز على الأداء والأمان وقابلية الصيانة وتجربة المستخدم.',
    'resume.exp.e2.role': 'متخصص شبكات وأمن', 'resume.exp.e2.date': '2023',
    'resume.exp.e2.org': 'Niro Motor · طهران',
    'resume.exp.e2.desc': 'مسؤول عن إدارة خوادم لينكس، والبنية التحتية للشبكة، وتطبيق VPN، والتحصين الأمني، وصيانة شبكة المؤسسة.',
    'resume.exp.e3.role': 'مطور ومصمم برمجيات',
    'resume.exp.e3.org': 'معهد Noband Sabz · بندر عباس',
    'resume.exp.e3.desc': 'تصميم وتطوير مواقع، وأنظمة إدارة داخلية، وحلول رقمية مصممة خصيصًا لاحتياجات المؤسسات.',
    'resume.exp.e4.role': 'مطور منصة',
    'resume.exp.e4.desc': 'المشاركة في هندسة وتنفيذ منصة ستارتأب، شملت الواجهة الأمامية والخلفية وواجهات API وتصميم قاعدة البيانات.',
    'resume.exp.e5.role': 'مهندس أتمتة',
    'resume.exp.e5.org': 'ICY Remix',
    'resume.exp.e5.desc': 'تصميم أنظمة أتمتة، وبنية تحتية لبوتات تيليجرام، وحلول أتمتة لسير العمل لتحسين الكفاءة التشغيلية.',
    'resume.projects.eyebrow': '// مشاريع مختارة', 'resume.projects.title': 'تصنيف الأعمال المُنجزة',
    'resume.projects.p1.title': 'منصات ويب للمؤسسات',
    'resume.projects.p1.desc': 'تطوير مواقع شركات وأنظمة إدارة قابلة للتوسع مع التركيز على تحسين محركات البحث والأداء وقابلية الصيانة.',
    'resume.projects.p2.title': 'أنظمة أتمتة بالذكاء الاصطناعي',
    'resume.projects.p2.desc': 'بناء تدفقات عمل أتمتة ذكية مدعومة بأحدث تقنيات الذكاء الاصطناعي لتقليل العمليات اليدوية المتكررة.',
    'resume.projects.p3.title': 'منظومة بوتات تيليجرام',
    'resume.projects.p3.desc': 'بناء بوتات تيليجرام جاهزة للإنتاج مع إدارة المستخدمين ودمج واجهات API وأنظمة الدفع ولوحات التحكم.',
    'resume.projects.p4.title': 'بنية تحتية لِلينكس',
    'resume.projects.p4.desc': 'نشر وصيانة خوادم لينكس وبيئات Docker والبروكسي العكسي والخدمات السحابية.',
    'resume.projects.p5.title': 'حلول أمن الشبكات',
    'resume.projects.p5.desc': 'تصميم وتنفيذ حلول شبكات آمنة، وبنية تحتية VPN، وإدارة DNS، ومراقبة البنية التحتية.',
    'resume.certs.eyebrow': '// الشهادات', 'resume.certs.title': 'الدورات والشهادات',
    'resume.opensource.eyebrow': '// المصادر المفتوحة', 'resume.opensource.title': 'مشاريع مفتوحة المصدر وحساب GitHub',
    'resume.contact.eyebrow': '// تواصل', 'resume.contact.title': 'معلومات التواصل',
    'resume.contact.instagram': 'إنستغرام', 'resume.contact.youtube': 'يوتيوب', 'resume.contact.location': 'الموقع',
    'resume.finalcta.title': 'مستعد لنبدأ العمل معًا؟',
    'resume.finalcta.subtitle': 'تواصل عبر نموذج المشروع أو أي من قنوات التواصل المباشرة.',
    'resume.finalcta.button': 'الذهاب إلى نموذج طلب المشروع ←',

    'donation.hero.title': 'ادعم المطوّر',
    'donation.hero.text': 'إذا كنت قد استفدت من خدماتي أو مشاريعي أو أدواتي أو الدورات أو المحتوى الذي أنتجته، وترغب في دعم نشاطي، يمكنك إرسال أي مبلغ تريده عبر المحافظ أدناه.',
    'donation.hero.note': 'كل دعم مهما كان صغيرًا يعني لي الكثير',
    'donation.wallet.label': 'عنوان المحفظة', 'donation.wallet.copy': 'نسخ العنوان',
    'donation.footnote': 'كل معاملة موضع تقدير ❤️ · شكرًا جزيلًا على دعمك لنشاطي',
    'donation.cta.title': 'شكرًا لوقتك 🙏',
    'donation.cta.subtitle': 'إذا كان لديك أسئلة حول المشاريع أو التعاون، يسعدني التحدث معك.',
    'donation.cta.button': 'تواصل معي ←',

    'footer.copyright': '© {year} AmirGeek — أمير محمد محمدي. جميع الحقوق محفوظة.',
  },
};

/* ---------------------------------------------------------------------- */
/* CALENDAR CONVERSION — real algorithmic conversion, not just translation */
/* ---------------------------------------------------------------------- */
/* Persian (Jalali) year: exact, based on the Nowruz boundary (Gregorian
   Mar 20/21). Hijri (lunar) year: the standard arithmetic approximation
   (AH ≈ (GY − 622) × 33⁄32), accurate to within ~1 year — the same method
   most non-religious software uses for a decorative Hijri year display. */
function gregorianToJalaliYear(gy, gm, gd) {
  if (gm > 3 || (gm === 3 && gd >= 21)) return gy - 621;
  return gy - 622;
}
function gregorianToHijriYearApprox(gy) {
  return Math.floor((gy - 622) * 33 / 32);
}
function computeYears(date) {
  const gy = date.getFullYear(), gm = date.getMonth() + 1, gd = date.getDate();
  return {
    fa: gregorianToJalaliYear(gy, gm, gd),
    en: gy,
    ar: gregorianToHijriYearApprox(gy),
  };
}
function toPersianDigits(n) {
  const map = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(n).replace(/[0-9]/g, (d) => map[d]);
}

function applyDynamicYears() {
  const lang = document.documentElement.getAttribute('data-lang') || 'fa';
  const nowYears = computeYears(new Date());
  const yearValue = lang === 'fa' ? toPersianDigits(nowYears.fa) : String(nowYears[lang]);

  document.querySelectorAll('[data-i18n="footer.copyright"], #resumeCopyright').forEach((el) => {
    if (el.textContent.indexOf('{year}') !== -1) {
      el.textContent = el.textContent.replace('{year}', yearValue);
    }
  });

  // "Active since" stat: convert a fixed anchor date (safely inside the
  // Persian year 1399 / spring 2020) into whichever calendar the current
  // language uses, then (re)animate the counter to that real value.
  const startStat = document.querySelector('.stat__value[data-anchor-date]');
  if (startStat) {
    const anchorYears = computeYears(new Date(2020, 3, 1));
    startStat.setAttribute('data-count', String(anchorYears[lang]));
    animateCount(startStat);
  }
}

const originalFa = {}; // cache of the FA text as authored in HTML, per element index
let i18nEls = [];
const originalFaAria = {};
let ariaI18nEls = [];

function initI18n() {
  i18nEls = Array.from(document.querySelectorAll('[data-i18n]'));
  i18nEls.forEach((el, idx) => { originalFa[idx] = el.textContent; });

  ariaI18nEls = Array.from(document.querySelectorAll('[data-i18n-aria]'));
  ariaI18nEls.forEach((el, idx) => { originalFaAria[idx] = el.getAttribute('aria-label'); });
}

function setLanguage(lang) {
  const html = document.documentElement;
  html.setAttribute('data-lang', lang);
  html.setAttribute('lang', lang);
  html.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');

  i18nEls.forEach((el, idx) => {
    const key = el.getAttribute('data-i18n');
    if (lang === 'fa') {
      el.textContent = originalFa[idx];
    } else {
      const dict = translations[lang] || {};
      el.textContent = dict[key] !== undefined ? dict[key] : (translations.en[key] !== undefined ? translations.en[key] : originalFa[idx]);
    }
  });

  ariaI18nEls.forEach((el, idx) => {
    const key = el.getAttribute('data-i18n-aria');
    if (lang === 'fa') {
      el.setAttribute('aria-label', originalFaAria[idx]);
    } else {
      const dict = translations[lang] || {};
      el.setAttribute('aria-label', dict[key] !== undefined ? dict[key] : (translations.en[key] !== undefined ? translations.en[key] : originalFaAria[idx]));
    }
  });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-lang-btn') === lang);
  });

  try { localStorage.setItem('amirgeek-lang', lang); } catch (e) { /* storage unavailable, ignore */ }

  applyDynamicYears();
}

function initLangToggle() {
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang-btn')));
  });
}

/* ---------------------------------------------------------------------- */
/* 2. HEADER: scroll shadow + mobile menu                                  */
/* ---------------------------------------------------------------------- */
function initHeader() {
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.style.borderBottomColor = window.scrollY > 12 ? 'var(--border-hairline-strong)' : 'var(--border-hairline)';
    header.style.background = window.scrollY > 12 ? 'rgba(10,10,10,0.78)' : 'rgba(10,10,10,0.55)';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const hamburger = document.getElementById('hamburgerBtn');
  const menu = document.getElementById('mobileMenu');
  const backdrop = document.getElementById('mobileMenuBackdrop');
  const closeBtn = document.getElementById('mobileMenuClose');
  if (!hamburger || !menu) return;

  const openMenu = () => {
    menu.classList.add('is-open');
    if (backdrop) backdrop.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  };
  const closeMenu = () => {
    menu.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    if (backdrop) backdrop.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };
  hamburger.addEventListener('click', () => {
    if (menu.classList.contains('is-open')) closeMenu(); else openMenu();
  });
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (backdrop) backdrop.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
}

/* ---------------------------------------------------------------------- */
/* 3. HERO TILT CARD                                                       */
/* ---------------------------------------------------------------------- */
function initTilt() {
  const card = document.getElementById('tiltCard');
  if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const maxTilt = 10;

  const onMove = (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt;
    const ry = (px - 0.5) * maxTilt;
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
  };
  const reset = () => { card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)'; };

  card.addEventListener('pointermove', onMove);
  card.addEventListener('pointerleave', reset);
}

/* ---------------------------------------------------------------------- */
/* 4. SCROLL REVEAL                                                        */
/* ---------------------------------------------------------------------- */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), (i % 3) * 80);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  items.forEach((el) => io.observe(el));
}

/* ---------------------------------------------------------------------- */
/* 5. STAT COUNTERS                                                        */
/* ---------------------------------------------------------------------- */
function animateCount(el) {
  const target = parseInt(el.getAttribute('data-count'), 10);
  const prefix = el.getAttribute('data-prefix') || '';
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 1400;
  const start = performance.now();
  const isFa = document.documentElement.getAttribute('data-lang') === 'fa';

  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const value = Math.round(target * eased);
    const displayValue = isFa ? toPersianDigits(value) : String(value);
    el.textContent = prefix + displayValue + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initStats() {
  const stats = document.querySelectorAll('.stat__value');
  if (!stats.length) return;
  if (!('IntersectionObserver' in window)) { stats.forEach(animateCount); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { animateCount(entry.target); io.unobserve(entry.target); }
    });
  }, { threshold: 0.6 });
  stats.forEach((el) => io.observe(el));
}

/* ---------------------------------------------------------------------- */
/* 6. TESTIMONIALS CAROUSEL                                                */
/* ---------------------------------------------------------------------- */
function initTestimonials() {
  const track = document.getElementById('testiInner');
  const dotsWrap = document.getElementById('testiDots');
  if (!track || !dotsWrap) return;
  const slides = Array.from(track.children);
  let index = 0;
  let timer = null;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `اسلاید ${i + 1}`);
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    const dir = document.documentElement.getAttribute('dir');
    track.style.transform = `translateX(${dir === 'rtl' ? index * 100 : -index * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle('is-active', di === index));
  }

  function next() { goTo(index + 1); }

  function startAuto() { stopAuto(); timer = setInterval(next, 6000); }
  function stopAuto() { if (timer) clearInterval(timer); }

  track.parentElement.addEventListener('mouseenter', stopAuto);
  track.parentElement.addEventListener('mouseleave', startAuto);
  track.parentElement.addEventListener('focusin', stopAuto);
  track.parentElement.addEventListener('focusout', startAuto);
  track.parentElement.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(document.documentElement.getAttribute('dir') === 'rtl' ? index + 1 : index - 1);
    if (e.key === 'ArrowRight') goTo(document.documentElement.getAttribute('dir') === 'rtl' ? index - 1 : index + 1);
  });

  goTo(0);
  startAuto();

  // Re-align on language/direction change
  window.addEventListener('amirgeek:langchange', () => goTo(index));
}

/* ---------------------------------------------------------------------- */
/* 7. ACCORDION (FAQ)                                                      */
/* ---------------------------------------------------------------------- */
function initAccordion() {
  const items = document.querySelectorAll('.accordion__item');
  items.forEach((item) => {
    const trigger = item.querySelector('.accordion__trigger');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ---------------------------------------------------------------------- */
/* 8. TRACE LINE — draws in with scroll progress                           */
/* ---------------------------------------------------------------------- */
function initTraceLine() {
  const path = document.querySelector('.trace-line__path');
  if (!path) return;
  const onScroll = () => {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop / (doc.scrollHeight - doc.clientHeight || 1);
    path.style.transform = `scaleY(${Math.min(Math.max(scrolled, 0), 1)})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
}

/* ---------------------------------------------------------------------- */
/* 9. ACTIVE NAV LINK ON SCROLL                                            */
/* ---------------------------------------------------------------------- */
function initActiveNav() {
  const sections = ['home', 'expertise', 'projects', 'lab', 'journey', 'contact']
    .map((id) => document.getElementById(id)).filter(Boolean);
  const links = Array.from(document.querySelectorAll('.nav__link'));
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach((s) => io.observe(s));
}

/* ---------------------------------------------------------------------- */
/* 10. CONTACT FORM — auto-submits via FORM_ENDPOINT when configured,      */
/*     otherwise falls back to a pre-filled mailto                         */
/* ---------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('projectForm');
  const status = document.getElementById('formStatus');
  const statusIcon = document.getElementById('formStatusIcon');
  const statusText = document.getElementById('formStatusText');
  if (!form) return;

  const icons = {
    loading: '<svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="40" stroke-linecap="round"/></svg>',
    success: '<svg width="16" height="16" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7"/></svg>',
    error: '<svg width="16" height="16" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M12 8v5M12 16h.01M12 3 2 20h20L12 3Z"/></svg>',
  };

  const messages = {
    fa: {
      required: 'لطفاً فیلدهای ستاره‌دار را کامل کنید.',
      opening: 'در حال باز کردن اپلیکیشن ایمیل شما...',
      sending: 'در حال ارسال درخواست...',
      sent: 'درخواست شما با موفقیت ارسال شد. به‌زودی پاسخ می‌دهم! 🎉',
      error: 'مشکلی در ارسال پیش آمد. لطفاً از طریق تلگرام یا ایمیل مستقیم پیام دهید.',
    },
    en: {
      required: 'Please fill in the required fields.',
      opening: 'Opening your email app...',
      sending: 'Sending your request...',
      sent: 'Your request was sent successfully. I will reply soon! 🎉',
      error: 'Something went wrong. Please reach out via Telegram or email directly.',
    },
    ar: {
      required: 'يرجى تعبئة الحقول المطلوبة.',
      opening: 'جارٍ فتح تطبيق البريد الإلكتروني...',
      sending: 'جارٍ إرسال الطلب...',
      sent: 'تم إرسال طلبك بنجاح. سأرد قريبًا! 🎉',
      error: 'حدث خطأ أثناء الإرسال. يرجى التواصل عبر تيليجرام أو البريد الإلكتروني مباشرة.',
    },
  };

  function showStatus(state, text) {
    status.className = `form-status is-visible is-${state}`;
    statusIcon.innerHTML = icons[state] || '';
    statusText.textContent = text;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const lang = ['en', 'ar'].includes(document.documentElement.getAttribute('data-lang')) ? document.documentElement.getAttribute('data-lang') : 'fa';
    const t = messages[lang];

    // Honeypot spam trap (Formspree convention): if a bot filled this hidden
    // field, silently drop the submission without alerting the "user".
    const honeypot = form.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      showStatus('error', t.required);
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const data = Object.fromEntries(new FormData(form).entries());
    const nda = form.querySelector('#fNda').checked;

    // Path 1: real auto-send via the configured Formspree endpoint
    if (FORM_ENDPOINT) {
      showStatus('loading', t.sending);
      if (submitBtn) submitBtn.disabled = true;

      const payload = new FormData(form);
      payload.set('nda', nda ? 'Yes' : 'No');
      payload.set('_subject', `New project request — ${data.name || ''}`.trim());

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: payload,
        headers: { Accept: 'application/json' },
      })
        .then((res) => {
          if (res.ok) {
            showStatus('success', t.sent);
            form.reset();
          } else {
            throw new Error('Request failed');
          }
        })
        .catch(() => { showStatus('error', t.error); })
        .finally(() => { if (submitBtn) submitBtn.disabled = false; });
      return;
    }

    // Path 2 (fallback, zero setup): pre-filled mailto
    const lines = [
      `Name: ${data.name || '-'}`,
      `Phone / WhatsApp: ${data.phone || '-'}`,
      `Email: ${data.email || '-'}`,
      `Project type: ${data.type || '-'}`,
      `Budget: ${data.budget || '-'}`,
      `Timeline: ${data.timeline || '-'}`,
      `NDA requested: ${nda ? 'Yes' : 'No'}`,
      '',
      'Project description:',
      data.description || '-',
      '',
      'Additional notes:',
      data.extra || '-',
    ];

    const subject = encodeURIComponent(`New project request — ${data.name || ''}`.trim());
    const body = encodeURIComponent(lines.join('\n'));
    const mailto = `mailto:amirgeektech@gmail.com?subject=${subject}&body=${body}`;

    showStatus('loading', t.opening);
    window.location.href = mailto;
  });
}

/* ---------------------------------------------------------------------- */
/* 11. CUSTOM CURSOR — orange dot + lagging ring, desktop fine-pointer only */
/* ---------------------------------------------------------------------- */
function initCustomCursor() {
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFinePointer || reduceMotion) return;

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  document.documentElement.classList.add('has-custom-cursor');

  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  let ringX = mouseX, ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function raf() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  const hoverTargets = 'a, button, input, select, textarea, .btn, [role="button"], .pill, .accordion__trigger';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) ring.classList.add('is-hovering');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) ring.classList.remove('is-hovering');
  });
  document.addEventListener('mousedown', () => ring.classList.add('is-clicking'));
  document.addEventListener('mouseup', () => ring.classList.remove('is-clicking'));
  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = ''; ring.style.opacity = ''; });
}

/* ---------------------------------------------------------------------- */
/* 12. VIDEO PORTFOLIO — autoplay muted when in view, custom mute toggle   */
/* ---------------------------------------------------------------------- */
function initVideoCards() {
  const cards = document.querySelectorAll('.video-card');
  if (!cards.length) return;

  cards.forEach((card) => {
    const video = card.querySelector('.video-card__el');
    const muteBtn = card.querySelector('.video-card__mute');
    if (!video) return;

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      }, { threshold: 0.4 });
      io.observe(video);
    } else {
      video.play().catch(() => {});
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        video.muted = !video.muted;
        const isMuted = video.muted;
        muteBtn.setAttribute('aria-pressed', String(!isMuted));
        muteBtn.querySelector('.icon-muted').style.display = isMuted ? '' : 'none';
        muteBtn.querySelector('.icon-unmuted').style.display = isMuted ? 'none' : '';
      });
    }
  });
}

/* ---------------------------------------------------------------------- */
/* 13. LIGHT CARD TILT — subtle 3D tilt on hover for grid cards            */
/* ---------------------------------------------------------------------- */
function initCardTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const selector = '.service-card, .case-card, .price-card, .lab-card, .skill-card, .company-card';
  document.querySelectorAll(selector).forEach((card) => {
    const maxTilt = 5;
    card.style.willChange = 'transform';
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * maxTilt;
      const ry = (px - 0.5) * maxTilt;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

/* ---------------------------------------------------------------------- */
/* 14. MAGNETIC BUTTONS — primary CTAs gently pull toward the cursor       */
/* ---------------------------------------------------------------------- */
function initMagneticButtons() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('.btn--primary, .btn--lg').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });
}

/* ---------------------------------------------------------------------- */
/* INIT                                                                    */
/* ---------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initLangToggle();

  let savedLang = 'fa';
  try { savedLang = localStorage.getItem('amirgeek-lang') || 'fa'; } catch (e) { /* ignore */ }
  if (savedLang !== 'fa') { setLanguage(savedLang); } else { applyDynamicYears(); }

  initHeader();
  initTilt();
  initReveal();
  initStats();
  initTestimonials();
  initAccordion();
  initTraceLine();
  initActiveNav();
  initContactForm();
  initCustomCursor();
  initVideoCards();
  initCardTilt();
  initMagneticButtons();
});
