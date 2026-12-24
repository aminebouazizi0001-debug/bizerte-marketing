const WHATSAPP_NUMBER = '21628362083';
const AGENCY_EMAIL = 'aminetika666@gmail.com';

let currentLang = 'en';
let currentNfcMode = 'maps';
let isNfcOpen = false;
let currentAuthMode = 'login';
let currentModalType = null;
let currentViewName = 'home';

const logos = {
  ig: `<svg class="tilted-logo" viewBox="0 0 120 120" fill="none"><defs><linearGradient id="igL" x1="0" y1="120" x2="120" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#f58529"/><stop offset="50%" stop-color="#dd2a7b"/><stop offset="100%" stop-color="#8134af"/></linearGradient></defs><rect x="10" y="10" width="100" height="100" rx="28" fill="url(#igL)"/><rect x="27" y="27" width="66" height="66" rx="20" stroke="#ffffff" stroke-width="7"/><circle cx="60" cy="60" r="16" stroke="#ffffff" stroke-width="7"/><circle cx="80" cy="40" r="5.5" fill="#ffffff"/></svg>`,
  tt: `<svg class="tilted-logo" viewBox="0 0 120 120" fill="none"><rect x="10" y="10" width="100" height="100" rx="28" fill="#080b12"/><path d="M77 28c3 7 9 12 17 13v13c-6 0-12-2-17-5v23c0 15-11 25-26 25S25 94 25 79s11-25 25-25h5v13h-5c-7 0-12 5-12 12s5 12 12 12 13-5 13-12V28h14Z" fill="#fe2c55" transform="translate(-3,2)"/><path d="M77 28c3 7 9 12 17 13v13c-6 0-12-2-17-5v23c0 15-11 25-26 25S25 94 25 79s11-25 25-25h5v13h-5c-7 0-12 5-12 12s5 12 12 12 13-5 13-12V28h14Z" fill="#25f4ee" transform="translate(3,-2)"/><path d="M77 28c3 7 9 12 17 13v13c-6 0-12-2-17-5v23c0 15-11 25-26 25S25 94 25 79s11-25 25-25h5v13h-5c-7 0-12 5-12 12s5 12 12 12 13-5 13-12V28h14Z" fill="#ffffff"/></svg>`,
  yt: `<svg class="tilted-logo" viewBox="0 0 120 120" fill="none"><rect x="10" y="10" width="100" height="100" rx="28" fill="#18070a"/><rect x="18" y="32" width="84" height="56" rx="16" fill="#ff0000"/><polygon points="51,45 77,60 51,75" fill="#fff"/></svg>`,
  fb: `<svg class="tilted-logo" viewBox="0 0 120 120" fill="none"><rect x="10" y="10" width="100" height="100" rx="28" fill="#1877f2"/><path d="M71 108V73h12l2-14H71v-9c0-4 1-7 7-7h7V30c-2 0-7-1-13-1-13 0-21 7-21 20v10H38v14h13v35h20Z" fill="#fff"/></svg>`,
  photo: `<svg class="tilted-logo" viewBox="0 0 120 120" fill="none"><rect x="10" y="10" width="100" height="100" rx="28" fill="#071b2d"/><rect x="24" y="38" width="72" height="46" rx="12" stroke="#7dd3fc" stroke-width="6"/><circle cx="60" cy="61" r="14" stroke="#5eead4" stroke-width="6"/></svg>`
};

const content = {
  ar: {
    dir: 'rtl',
    drawerTitle: 'القائمة',
    optAuthTitle: 'تسجيل الدخول',
    optAuthSub: 'دخول أو إنشاء حساب (تجريبي)',
    optFoundersTitle: 'المؤسسون',
    optFoundersSub: 'عرض قائمة المؤسسين',
    modalAuthTitle: 'تسجيل الدخول',
    modalFoundersTitle: 'المؤسسون',
    tabLogin: 'تسجيل دخول',
    tabSignup: 'إنشاء حساب',
    lblName: 'الاسم',
    lblEmail: 'البريد أو اسم المستخدم',
    lblPass: 'كلمة المرور',
    authSubmitLogin: 'دخول',
    authSubmitSignup: 'إنشاء حساب',
    centerNotice: 'شكراً لمجيئك لموقعنا، حاول مرة أخرى في وقت آخر.',
    centerNoticeOk: 'حسناً',
    heroTag: 'بنزرت • وكالة تسويق وهوية رقمية',
    heroTitle: 'اختر باقة الاشتراك المناسبة لمشروعك',
    heroDesc: 'الباقات تجمع بين الترويج، التصوير الاحترافي، NFC، والمواقع ضمن خطط واضحة.',
    otherSectionTitle: 'أخرى',
    otherSectionDesc: 'إضافات تجريبية في الأسفل للاختبار قبل اعتمادها رسمياً.',
    otherCardBadge: 'تحت التجربة',
    otherCardTitle: 'محاكي NFC التفاعلي',
    otherCardSub: 'اضغط لفتح المعاينة وتجربة سيناريوهات التقريب.',
    otherCardAction: 'فتح المحاكي',
    nfcCloseBtn: 'إغلاق',
    nfcSimBadge: 'محاكي NFC تفاعلي',
    nfcSimTitle: 'جرّب ما يراه الزبون عند تقريب الهاتف',
    nfcSimDesc: 'اختر سيناريو البطاقة أو الرقاقة لعرض النتيجة الفورية وطلب نموذج مشابه لمشروعك في بنزرت.',
    nfcTabMaps: 'تقييم Google Maps',
    nfcTabIg: 'حساب Instagram',
    nfcTabOrder: 'طلب / حجز WhatsApp',
    nfcModes: {
      maps: { tag: 'توجيه فوري للتقييم', title: 'افتح صفحة التقييم (5 نجوم)', desc: 'مثالي عند الكاونتر أو الفاتورة لزيادة التقييمات المحلية دون بحث.', url: 'https://g.page/r/bizerte-business/review', msg: 'Bizerte Marketing - NFC Google Maps Review Demo' },
      ig: { tag: 'نمو المتابعين والهوية', title: 'زيارة حساب المقهى أو المتجر', desc: 'يفتح الحساب الرسمي مباشرة لمتابعة الـ Reels والعروض الجديدة.', url: 'https://instagram.com/bizerte.marketing', msg: 'Bizerte Marketing - NFC Instagram Demo' },
      order: { tag: 'تحويل مباشر للطلب', title: 'إرسال طلب جاهز أو حجز موعد', desc: 'يربط الطاولة أو البطاقة برسالة طلب فورية عبر WhatsApp وEmail.', url: 'https://wa.me/21628362083?text=Commande%20NFC', msg: 'Bizerte Marketing - NFC WhatsApp Order Demo' }
    },
    showcaseTitle: 'قنوات وتغطية بصرية',
    showcaseDesc: 'اضغط على أي قناة لاستعراض تفاصيل التنفيذ والأفكار.',
    back: '→ العودة إلى الباقات',
    servicesTitle: 'الخدمات المضمّنة في هذه الباقة',
    servicesDesc: 'ترويج إعلامي، تصوير احترافي، وفريق تصميم ومونتاج متكامل.',
    ideasTitle: 'أفكار تسويقية وتنفيذية',
    waOrder: 'اطلب الباقة عبر واتساب',
    mailOrder: 'راسلنا بالإيميل',
    footerNote: 'تواصل مباشر • بنزرت',
    tiers: [
      { id: 'standard', style: 'tier-standard', name: 'العادي', sub: 'انطلاقة مرتبة للحضور المحلي في بنزرت.', badge: 'باقة العادي', summary: 'تأسيس منظم للظهور الرقمي مع بطاقة NFC ومحتوى أساسي.', perks: [{ text: 'إدارة حسابين أساسيين', on: true }, { text: 'بطاقة NFC تعريفية ضمن الباقة', on: true }, { text: 'تصوير احترافي مع فريق تصميم ومونتاج', on: false }, { text: 'ترويج إعلامي موسّع وحملات متعددة', on: false }, { text: 'تغطية في كل الأماكن والفعاليات', on: false }, { text: 'موقع متكامل وهوية شاملة', on: false }], services: [{ title: 'إدارة أساسية', desc: 'نشر منتظم يعرّف بنشاطك في بنزرت.' }, { title: 'NFC مدمج', desc: 'ربط مباشر بحسابك أو صفحة التقييم.' }], ideas: [{ title: 'بطاقة طاولة ذكية', desc: 'تسهيل وصول الزبون للتقييم بعد الزيارة.' }] },
      { id: 'pro', style: 'tier-pro', name: 'الممتاز', sub: 'تصوير احترافي، ترويج إعلامي، وصفحة هبوط.', badge: 'باقة الممتاز', summary: 'يجمع بين التصوير الاحترافي للمكان أو المنتج، فريق التصميم والمونتاج، وحلول NFC والويب.', perks: [{ text: 'إدارة المنصات الرئيسية + Reels', on: true }, { text: 'تصوير احترافي للمكان أو المنتج', on: true }, { text: 'فريق تصميم ومونتاج متكامل', on: true }, { text: 'بطاقات NFC + صفحة هبوط', on: true }, { text: 'ترويج إعلامي وحملات مستهدفة', on: true }, { text: 'تغطية شاملة في كل المواقع والفعاليات', on: false }], services: [{ title: 'التصوير الاحترافي', desc: 'جلسات تصوير للمنتج أو المكان بإضاءة مدروسة.' }, { title: 'فريق التصميم والمونتاج', desc: 'إخراج بصري ومونتاج سريع يرفع التفاعل.' }, { title: 'الترويج الإعلامي', desc: 'تنسيق الحملات والروابط المباشرة.' }], ideas: [{ title: 'عرض قبل/بعد', desc: 'إبراز جودة التنفيذ بصرياً.' }, { title: 'ربط NFC بالطلب', desc: 'تحويل الزوار إلى محادثات واتساب.' }] },
      { id: 'luxury', style: 'tier-luxury', name: 'الفاخر', sub: 'حضور شامل وتصوير في كل الأماكن.', badge: 'باقة الفاخر', summary: 'أعلى مستوى من الترويج الإعلامي، التصوير في كل الأماكن، وفريق التصميم والمونتاج الكامل.', perks: [{ text: 'إدارة شاملة لكل المنصات', on: true }, { text: 'تصوير احترافي للمكان أو المنتج', on: true }, { text: 'فريق تصميم ومونتاج متكامل', on: true }, { text: 'ترويج إعلامي وحملات متكاملة', on: true }, { text: 'تغطية تصوير في كل الأماكن والفعاليات', on: true }, { text: 'منظومة NFC + موقع متكامل', on: true }], services: [{ title: 'تصوير في كل الأماكن', desc: 'تغطية داخلية وخارجية ولقطات تفصيلية.' }, { title: 'فريق تصميم ومونتاج', desc: 'هوية بصرية ومونتاج احترافي مستمر.' }, { title: 'ترويج إعلامي شامل', desc: 'انتشار منسق عبر القنوات والميدان.' }], ideas: [{ title: 'قصة العلامة', desc: 'سرد بصري يرسخ حضورك في بنزرت.' }, { title: 'حملات موسمية', desc: 'تجهيز جاهز للفعاليات والافتتاحات.' }] }
    ],
    apps: [
      { key: 'ig', cls: 'ig', logo: 'ig', name: 'Instagram', tag: 'Reels • هوية بصرية', desc: 'تقديم العلامة بتدرج لوني وإطار واضح يجذب المتابعين.' },
      { key: 'tt', cls: 'tt', logo: 'tt', name: 'TikTok', tag: 'محتوى قصير • انتشار سريع', desc: 'فيديوهات سريعة وإيقاع يناسب الجمهور المحلي.' },
      { key: 'yt', cls: 'yt', logo: 'yt', name: 'YouTube', tag: 'Shorts • محتوى طويل', desc: 'بناء مكتبة مرئية تعزز الثقة والظهور.' },
      { key: 'fb', cls: 'fb', logo: 'fb', name: 'Facebook', tag: 'مجتمع محلي • حملات', desc: 'تواصل مباشر مع جمهور بنزرت.' },
      { key: 'photo', cls: 'photo', logo: 'photo', name: 'التصوير الاحترافي', tag: 'فريق تصميم ومونتاج • كل الأماكن', desc: 'تصوير احترافي للمكان أو المنتج مع فريق تصميم ومونتاج لإبراز التفاصيل بدقة.' }
    ]
  },
  fr: {
    dir: 'ltr',
    drawerTitle: 'Menu',
    optAuthTitle: 'Connexion',
    optAuthSub: 'Connexion ou inscription (factice)',
    optFoundersTitle: 'Fondateurs',
    optFoundersSub: 'Voir la liste des fondateurs',
    modalAuthTitle: 'Connexion',
    modalFoundersTitle: 'Fondateurs',
    tabLogin: 'Connexion',
    tabSignup: 'Inscription',
    lblName: 'Nom',
    lblEmail: 'E-mail ou identifiant',
    lblPass: 'Mot de passe',
    authSubmitLogin: 'Se connecter',
    authSubmitSignup: 'Créer un compte',
    centerNotice: 'Merci pour votre visite sur notre site, réessayez plus tard.',
    centerNoticeOk: 'OK',
    heroTag: 'Bizerte • Agence marketing & identité',
    heroTitle: 'Choisissez votre formule d’abonnement',
    heroDesc: 'Promotion, photographie pro, NFC et web réunis en formules claires.',
    otherSectionTitle: 'Autres',
    otherSectionDesc: 'Modules en test en bas de page.',
    otherCardBadge: 'En test',
    otherCardTitle: 'Simulateur NFC interactif',
    otherCardSub: 'Cliquez pour ouvrir l’aperçu et tester les scénarios.',
    otherCardAction: 'Ouvrir',
    nfcCloseBtn: 'Fermer',
    nfcSimBadge: 'Simulateur NFC interactif',
    nfcSimTitle: 'Testez ce que voit le client au tap',
    nfcSimDesc: 'Choisissez un scénario NFC pour voir l’aperçu instantané et commander une démo.',
    nfcTabMaps: 'Avis Google Maps',
    nfcTabIg: 'Profil Instagram',
    nfcTabOrder: 'Commande WhatsApp',
    nfcModes: {
      maps: { tag: 'Avis instantané', title: 'Ouvrir la page d’avis (5 étoiles)', desc: 'Idéal en caisse pour collecter des avis locaux sans recherche.', url: 'https://g.page/r/bizerte-business/review', msg: 'Bizerte Marketing - NFC Google Maps Review Demo' },
      ig: { tag: 'Croissance sociale', title: 'Visiter le compte café ou boutique', desc: 'Ouvre le profil officiel pour suivre les Reels et offres.', url: 'https://instagram.com/bizerte.marketing', msg: 'Bizerte Marketing - NFC Instagram Demo' },
      order: { tag: 'Conversion directe', title: 'Envoyer une commande ou réserver', desc: 'Relie la table ou la carte à WhatsApp et Email en un tap.', url: 'https://wa.me/21628362083?text=Commande%20NFC', msg: 'Bizerte Marketing - NFC WhatsApp Order Demo' }
    },
    showcaseTitle: 'Canaux & couverture visuelle',
    showcaseDesc: 'Cliquez sur un canal pour voir les détails.',
    back: '← Retour aux formules',
    servicesTitle: 'Services inclus',
    servicesDesc: 'Média, shooting pro, équipe design et montage.',
    ideasTitle: 'Idées marketing',
    waOrder: 'Demander sur WhatsApp',
    mailOrder: 'Envoyer un e-mail',
    footerNote: 'Contact direct • Bizerte',
    tiers: [
      { id: 'standard', style: 'tier-standard', name: 'Standard', sub: 'Base locale propre.', badge: 'Standard', summary: 'Présence régulière et NFC inclus.', perks: [{ text: '2 comptes gérés', on: true }, { text: 'Carte NFC incluse', on: true }, { text: 'Shooting pro & montage', on: false }, { text: 'Média étendu', on: false }, { text: 'Tous lieux couverts', on: false }, { text: 'Site complet', on: false }], services: [{ title: 'Gestion de base', desc: 'Publication régulière.' }, { title: 'NFC inclus', desc: 'Lien rapide.' }], ideas: [{ title: 'Plaque table', desc: 'Avis instantané.' }] },
      { id: 'pro', style: 'tier-pro', name: 'Pro', sub: 'Shooting pro, média & landing page.', badge: 'Pro', summary: 'Photographie produit/lieu avec équipe design et montage.', perks: [{ text: 'Réseaux + Reels', on: true }, { text: 'Shooting pro lieu / produit', on: true }, { text: 'Équipe design & montage', on: true }, { text: 'NFC + Landing page', on: true }, { text: 'Média & campagnes', on: true }, { text: 'Tous lieux couverts', on: false }], services: [{ title: 'Shooting pro', desc: 'Lumière et cadrage soignés.' }, { title: 'Design & montage', desc: 'Équipe dédiée.' }, { title: 'Média', desc: 'Campagnes ciblées.' }], ideas: [{ title: 'Avant / Après', desc: 'Preuve visuelle.' }, { title: 'NFC WhatsApp', desc: 'Contact direct.' }] },
      { id: 'luxury', style: 'tier-luxury', name: 'Prestige', sub: 'Couverture complète tous lieux.', badge: 'Prestige', summary: 'Média global, photo partout, équipe design et montage.', perks: [{ text: 'Tous réseaux', on: true }, { text: 'Shooting pro lieu / produit', on: true }, { text: 'Équipe design & montage', on: true }, { text: 'Média global', on: true }, { text: 'Photo tous lieux', on: true }, { text: 'NFC + Site complet', on: true }], services: [{ title: 'Tous lieux', desc: 'Intérieur et extérieur.' }, { title: 'Design & montage', desc: 'Production continue.' }, { title: 'Média global', desc: 'Plan complet.' }], ideas: [{ title: 'Storytelling', desc: 'Ancrage local.' }, { title: 'Saisons', desc: 'Packs prêts.' }] }
    ],
    apps: [
      { key: 'ig', cls: 'ig', logo: 'ig', name: 'Instagram', tag: 'Reels • Identité', desc: 'Dégradé et cadre signature.' },
      { key: 'tt', cls: 'tt', logo: 'tt', name: 'TikTok', tag: 'Formats courts', desc: 'Rythme rapide.' },
      { key: 'yt', cls: 'yt', logo: 'yt', name: 'YouTube', tag: 'Shorts • Vidéos', desc: 'Visibilité durable.' },
      { key: 'fb', cls: 'fb', logo: 'fb', name: 'Facebook', tag: 'Communauté', desc: 'Proximité Bizerte.' },
      { key: 'photo', cls: 'photo', logo: 'photo', name: 'Photographie Pro', tag: 'Design & montage • Tous lieux', desc: 'Shooting produit ou lieu avec équipe design et montage.' }
    ]
  },
  en: {
    dir: 'ltr',
    drawerTitle: 'Menu',
    optAuthTitle: 'Login',
    optAuthSub: 'Sign in or sign up (dummy)',
    optFoundersTitle: 'Founders',
    optFoundersSub: 'View founders list',
    modalAuthTitle: 'Login',
    modalFoundersTitle: 'Founders',
    tabLogin: 'Login',
    tabSignup: 'Sign up',
    lblName: 'Name',
    lblEmail: 'Email or username',
    lblPass: 'Password',
    authSubmitLogin: 'Sign in',
    authSubmitSignup: 'Create account',
    centerNotice: 'Thank you for visiting our site, please try again later.',
    centerNoticeOk: 'OK',
    heroTag: 'Bizerte • Marketing & identity agency',
    heroTitle: 'Pick your subscription tier',
    heroDesc: 'Promotion, pro photography, NFC, and web in clear plans.',
    otherSectionTitle: 'Other',
    otherSectionDesc: 'Experimental items at the bottom for testing.',
    otherCardBadge: 'Testing',
    otherCardTitle: 'Interactive NFC Simulator',
    otherCardSub: 'Click to open the preview and test tap scenarios.',
    otherCardAction: 'Open',
    nfcCloseBtn: 'Close',
    nfcSimBadge: 'Interactive NFC Simulator',
    nfcSimTitle: 'Preview what customers see on tap',
    nfcSimDesc: 'Switch between card/tag scenarios to preview the outcome and request a demo.',
    nfcTabMaps: 'Google Maps Review',
    nfcTabIg: 'Instagram Profile',
    nfcTabOrder: 'WhatsApp Order',
    nfcModes: {
      maps: { tag: 'Instant review flow', title: 'Open 5-Star Review Page', desc: 'Ideal at checkout to boost local reviews with zero friction.', url: 'https://g.page/r/bizerte-business/review', msg: 'Bizerte Marketing - NFC Google Maps Review Demo' },
      ig: { tag: 'Social growth', title: 'Visit Café or Shop Profile', desc: 'Opens the official account directly for Reels and promos.', url: 'https://instagram.com/bizerte.marketing', msg: 'Bizerte Marketing - NFC Instagram Demo' },
      order: { tag: 'Direct conversion', title: 'Send Ready Order or Booking', desc: 'Connects a table or card to WhatsApp and Email in one tap.', url: 'https://wa.me/21628362083?text=Commande%20NFC', msg: 'Bizerte Marketing - NFC WhatsApp Order Demo' }
    },
    showcaseTitle: 'Channels & visual coverage',
    showcaseDesc: 'Open any channel to review execution and ideas.',
    back: '← Back to tiers',
    servicesTitle: 'Included services',
    servicesDesc: 'Media, pro shoots, design and editing team.',
    ideasTitle: 'Marketing concepts',
    waOrder: 'Request on WhatsApp',
    mailOrder: 'Send Email',
    footerNote: 'Direct contact • Bizerte',
    tiers: [
      { id: 'standard', style: 'tier-standard', name: 'Standard', sub: 'Clean local start.', badge: 'Standard', summary: 'Steady presence with NFC included.', perks: [{ text: '2 core accounts', on: true }, { text: 'NFC card included', on: true }, { text: 'Pro shoot & editing', on: false }, { text: 'Expanded media', on: false }, { text: 'All-location shoots', on: false }, { text: 'Full website', on: false }], services: [{ title: 'Core management', desc: 'Consistent posting.' }, { title: 'NFC ready', desc: 'Quick tap link.' }], ideas: [{ title: 'Table NFC', desc: 'Instant reviews.' }] },
      { id: 'pro', style: 'tier-pro', name: 'Pro', sub: 'Pro shoots, media & landing page.', badge: 'Pro', summary: 'Venue or product photography with design and editing team.', perks: [{ text: 'Channels + Reels', on: true }, { text: 'Pro venue/product shoot', on: true }, { text: 'Design & editing team', on: true }, { text: 'NFC + Landing page', on: true }, { text: 'Media campaigns', on: true }, { text: 'All-location shoots', on: false }], services: [{ title: 'Pro photography', desc: 'Clean lighting and framing.' }, { title: 'Design & editing', desc: 'Dedicated team.' }, { title: 'Media push', desc: 'Targeted reach.' }], ideas: [{ title: 'Before / After', desc: 'Visual proof.' }, { title: 'NFC routing', desc: 'Direct WhatsApp.' }] },
      { id: 'luxury', style: 'tier-luxury', name: 'Luxury', sub: 'Full coverage everywhere.', badge: 'Luxury', summary: 'Media, everywhere shoots, design and editing team.', perks: [{ text: 'All channels', on: true }, { text: 'Pro venue/product shoot', on: true }, { text: 'Design & editing team', on: true }, { text: 'Full media push', on: true }, { text: 'Everywhere shoots', on: true }, { text: 'NFC + Full website', on: true }], services: [{ title: 'Everywhere shoots', desc: 'Indoor & outdoor.' }, { title: 'Design & editing', desc: 'Ongoing output.' }, { title: 'Full media', desc: 'End-to-end plan.' }], ideas: [{ title: 'Brand story', desc: 'Local authority.' }, { title: 'Seasonal drops', desc: 'Ready campaigns.' }] }
    ],
    apps: [
      { key: 'ig', cls: 'ig', logo: 'ig', name: 'Instagram', tag: 'Reels • Brand', desc: 'Signature gradient and frame.' },
      { key: 'tt', cls: 'tt', logo: 'tt', name: 'TikTok', tag: 'Short-form', desc: 'Fast local reach.' },
      { key: 'yt', cls: 'yt', logo: 'yt', name: 'YouTube', tag: 'Shorts • Video', desc: 'Search visibility.' },
      { key: 'fb', cls: 'fb', logo: 'fb', name: 'Facebook', tag: 'Community', desc: 'Bizerte reach.' },
      { key: 'photo', cls: 'photo', logo: 'photo', name: 'Pro Photography', tag: 'Design & editing • All places', desc: 'Venue or product shoots with a design and editing team.' }
    ]
  }
};

function waUrl(text) { return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`; }
function mailUrl(subject, body) { return `mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; }

function renderViewState(state) {
  const name = state && state.view ? state.view : 'home';
  currentViewName = name;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(`view-${name}`) || document.getElementById('view-home');
  target.classList.add('active');

  if (name === 'pack' && state && state.tierId) {
    populateTier(state.tierId);
  } else if (name === 'app' && state && state.appKey) {
    populateApp(state.appKey);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openView(name, extra = {}) {
  const state = { view: name, ...extra };
  const hash = name === 'home' ? '#home' : `#${name}`;
  if (currentViewName !== name || extra.tierId || extra.appKey) {
    try {
      history.pushState(state, '', hash);
    } catch (_) {}
  }
  renderViewState(state);
}

window.addEventListener('popstate', (event) => {
  const notice = document.getElementById('centerNoticeBackdrop');
  const modal = document.getElementById('centerModalBackdrop');
  const drawer = document.getElementById('cornerDrawer');
  if (notice && !notice.hidden) {
    closeCenterNotice();
    return;
  }
  if (modal && !modal.hidden) {
    closeCenterModal();
    return;
  }
  if (drawer && !drawer.hidden) {
    closeAllMenus();
    return;
  }
  renderViewState(event.state || { view: 'home' });
});

function toggleMenuDrawer() {
  const drawer = document.getElementById('cornerDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const btn = document.getElementById('menuBurgerBtn');
  const willOpen = drawer.hidden;
  drawer.hidden = !willOpen;
  backdrop.hidden = !willOpen;
  btn.setAttribute('aria-expanded', String(willOpen));
}

function openCenterModal(type) {
  const c = content[currentLang];
  currentModalType = type;

  document.getElementById('cornerDrawer').hidden = true;
  document.getElementById('drawerBackdrop').hidden = true;
  document.getElementById('menuBurgerBtn').setAttribute('aria-expanded', 'false');

  document.getElementById('centerModalTitle').textContent =
    type === 'auth' ? c.modalAuthTitle : c.modalFoundersTitle;
  document.getElementById('modalAuthPanel').hidden = type !== 'auth';
  document.getElementById('modalFoundersPanel').hidden = type !== 'founders';
  document.getElementById('centerModalBackdrop').hidden = false;
}

function closeCenterModal() {
  currentModalType = null;
  document.getElementById('centerModalBackdrop').hidden = true;
}

function handleBackdropClose(event) {
  if (event.target.id === 'centerModalBackdrop') {
    closeCenterModal();
  }
}

function setAuthMode(mode) {
  currentAuthMode = mode;
  const c = content[currentLang];
  document.getElementById('tabLogin').classList.toggle('active', mode === 'login');
  document.getElementById('tabSignup').classList.toggle('active', mode === 'signup');
  document.getElementById('signupNameWrap').hidden = mode !== 'signup';
  document.getElementById('authSubmitBtn').textContent = mode === 'login' ? c.authSubmitLogin : c.authSubmitSignup;
}

function submitDummyAuth(event) {
  event.preventDefault();
  document.getElementById('authName').value = '';
  document.getElementById('authEmail').value = '';
  document.getElementById('authPass').value = '';
  closeCenterModal();
  document.getElementById('centerNoticeText').textContent = content[currentLang].centerNotice;
  document.getElementById('centerNoticeBackdrop').hidden = false;
}

function closeCenterNotice() {
  document.getElementById('centerNoticeBackdrop').hidden = true;
}

function closeAllMenus() {
  document.getElementById('cornerDrawer').hidden = true;
  document.getElementById('drawerBackdrop').hidden = true;
  document.getElementById('menuBurgerBtn').setAttribute('aria-expanded', 'false');
}

function toggleNfcSimulator(forceState) {
  const panel = document.getElementById('nfcSimulatorPanel');
  const card = document.getElementById('otherSimCard');
  if (!panel || !card) return;
  isNfcOpen = typeof forceState === 'boolean' ? forceState : !isNfcOpen;
  panel.hidden = !isNfcOpen;
  card.setAttribute('aria-expanded', String(isNfcOpen));
  if (isNfcOpen) {
    setNfcMode(currentNfcMode);
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function renderTiers() {
  const c = content[currentLang];
  document.getElementById('tiersGrid').innerHTML = c.tiers.map(t => `
    <article class="tier-card ${t.style}">
      <div>
        <div class="tier-name">${t.name}</div>
        <p class="tier-sub">${t.sub}</p>
        <ul class="perk-list">
          ${t.perks.map(p => `<li class="perk-item ${p.on ? `on ${t.id === 'standard' ? 'std' : t.id === 'pro' ? 'pro' : 'lux'}` : 'off'}"><span>${p.on ? '✓' : '—'}</span><span>${p.text}</span></li>`).join('')}
        </ul>
      </div>
      <button type="button" class="tier-btn" onclick="openTier('${t.id}')">${t.badge}</button>
    </article>
  `).join('');
}

function renderApps() {
  const c = content[currentLang];
  document.getElementById('appsGrid').innerHTML = c.apps.map(a => `
    <article class="app-card ${a.cls}" onclick="openApp('${a.key}')">
      <div><div class="app-name-full">${a.name}</div><div class="app-sub-tag">${a.tag}</div></div>
      ${logos[a.logo]}
    </article>
  `).join('');
}

function setNfcMode(mode) {
  const c = content[currentLang];
  const m = c.nfcModes[mode] || c.nfcModes.maps;
  currentNfcMode = mode;
  document.querySelectorAll('.nfc-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.mode === mode));
  document.getElementById('nfcPreviewTag').textContent = m.tag;
  document.getElementById('nfcPreviewTitle').textContent = m.title;
  document.getElementById('nfcPreviewDesc').textContent = m.desc;
  document.getElementById('nfcPreviewUrl').textContent = m.url;
  const waBtn = document.getElementById('nfcSimWaBtn');
  const mailBtn = document.getElementById('nfcSimMailBtn');
  waBtn.textContent = c.waOrder;
  waBtn.href = waUrl(m.msg);
  mailBtn.textContent = c.mailOrder;
  mailBtn.href = mailUrl(m.title, `${m.msg}\n${m.url}`);
}

function populateTier(id) {
  const c = content[currentLang];
  const t = c.tiers.find(x => x.id === id) || c.tiers[0];
  const msg = `Bizerte Marketing - ${t.badge}`;
  document.getElementById('packBadge').textContent = t.badge;
  document.getElementById('packTitle').textContent = t.name;
  document.getElementById('packDesc').textContent = t.summary;
  document.getElementById('packWaBtn').textContent = c.waOrder;
  document.getElementById('packWaBtn').href = waUrl(msg);
  document.getElementById('packMailBtn').textContent = c.mailOrder;
  document.getElementById('packMailBtn').href = mailUrl(t.badge, msg);
  document.getElementById('packSideCard').innerHTML = `<strong>${t.badge}</strong><p style="color:var(--muted);font-size:0.88rem;margin-top:8px;">${t.sub}</p>`;
  document.getElementById('packServicesTitle').textContent = c.servicesTitle;
  document.getElementById('packServicesDesc').textContent = c.servicesDesc;
  document.getElementById('packServicesGrid').innerHTML = t.services.map(s => `<div class="service-box"><h4>${s.title}</h4><p>${s.desc}</p></div>`).join('');
  document.getElementById('packIdeasTitle').textContent = c.ideasTitle;
  document.getElementById('packIdeasGrid').innerHTML = t.ideas.map(i => `<div class="idea-box"><h4>${i.title}</h4><p>${i.desc}</p></div>`).join('');
}

function openTier(id) {
  populateTier(id);
  openView('pack', { tierId: id });
}

function populateApp(key) {
  const c = content[currentLang];
  const a = c.apps.find(x => x.key === key) || c.apps[0];
  const msg = `Bizerte Marketing - ${a.name}`;
  const banner = document.getElementById('appDetailBanner');
  banner.className = `app-detail-banner ${key === 'photo' ? 'photo-bg' : ''}`;
  document.getElementById('appDetailName').textContent = a.name;
  document.getElementById('appDetailDesc').textContent = a.desc;
  document.getElementById('appWaBtn').textContent = c.waOrder;
  document.getElementById('appWaBtn').href = waUrl(msg);
  document.getElementById('appMailBtn').textContent = c.mailOrder;
  document.getElementById('appMailBtn').href = mailUrl(a.name, msg);
  document.getElementById('appDetailArt').innerHTML = `<div style="position:relative;min-height:130px;overflow:hidden;border-radius:20px;">${logos[a.logo]}</div>`;
  document.getElementById('appDeliverables').innerHTML = [{ title: a.name, desc: a.tag }, { title: 'NFC & Web', desc: 'Integrated inside tiers' }].map(d => `<div class="idea-box"><h4>${d.title}</h4><p>${d.desc}</p></div>`).join('');
}

function openApp(key) {
  populateApp(key);
  openView('app', { appKey: key });
}

function setLanguage(lang) {
  currentLang = lang;
  const c = content[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = c.dir;

  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.getElementById('drawerTitle').textContent = c.drawerTitle;
  document.getElementById('optAuthTitle').textContent = c.optAuthTitle;
  document.getElementById('optAuthSub').textContent = c.optAuthSub;
  document.getElementById('optFoundersTitle').textContent = c.optFoundersTitle;
  document.getElementById('optFoundersSub').textContent = c.optFoundersSub;
  document.getElementById('tabLogin').textContent = c.tabLogin;
  document.getElementById('tabSignup').textContent = c.tabSignup;
  document.getElementById('lblName').textContent = c.lblName;
  document.getElementById('lblEmail').textContent = c.lblEmail;
  document.getElementById('lblPass').textContent = c.lblPass;
  document.getElementById('centerNoticeOk').textContent = c.centerNoticeOk;

  if (currentModalType) {
    document.getElementById('centerModalTitle').textContent =
      currentModalType === 'auth' ? c.modalAuthTitle : c.modalFoundersTitle;
  }

  document.getElementById('heroTag').textContent = c.heroTag;
  document.getElementById('heroTitle').textContent = c.heroTitle;
  document.getElementById('heroDesc').textContent = c.heroDesc;
  document.getElementById('showcaseTitle').textContent = c.showcaseTitle;
  document.getElementById('showcaseDesc').textContent = c.showcaseDesc;
  document.getElementById('otherSectionTitle').textContent = c.otherSectionTitle;
  document.getElementById('otherSectionDesc').textContent = c.otherSectionDesc;
  document.getElementById('otherCardBadge').textContent = c.otherCardBadge;
  document.getElementById('otherCardTitle').textContent = c.otherCardTitle;
  document.getElementById('otherCardSub').textContent = c.otherCardSub;
  document.getElementById('otherCardAction').textContent = c.otherCardAction;
  document.getElementById('nfcCloseBtn').textContent = c.nfcCloseBtn;
  document.getElementById('nfcSimBadge').textContent = c.nfcSimBadge;
  document.getElementById('nfcSimTitle').textContent = c.nfcSimTitle;
  document.getElementById('nfcSimDesc').textContent = c.nfcSimDesc;
  document.getElementById('nfcTabMaps').textContent = c.nfcTabMaps;
  document.getElementById('nfcTabIg').textContent = c.nfcTabIg;
  document.getElementById('nfcTabOrder').textContent = c.nfcTabOrder;
  document.getElementById('backFromPack').textContent = c.back;
  document.getElementById('backFromApp').textContent = c.back;
  document.getElementById('footerNote').textContent = c.footerNote;

  const headerWa = document.getElementById('headerWa');
  const headerMail = document.getElementById('headerMail');
  if (headerWa) headerWa.href = waUrl('Bizerte Marketing');
  if (headerMail) headerMail.href = mailUrl('Bizerte Marketing', c.heroDesc);

  setAuthMode(currentAuthMode);
  renderTiers();
  renderApps();
  setNfcMode(currentNfcMode);
}

try {
  history.replaceState({ view: 'home' }, '', '#home');
} catch (_) {}

setLanguage('en');