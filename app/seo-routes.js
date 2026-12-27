// Shared catalogue for page metadata and the sitemap. Add new public routes here,
// then use routeMetadata(locale, slug) on the corresponding page or layout.
export const routes = {
  "": {
    en: ["Education, Culture, Sports & Digital Services in Canada", "Kunaris Education & Media Inc. is a Canadian company offering language learning and digital creative services and developing cultural and sports exchange opportunities."],
    fr: ["Éducation, culture, sport et services numériques au Canada", "Kunaris Education & Media Inc. propose des cours de langues et des services créatifs et numériques, et développe des projets d’échanges culturels et sportifs au Canada."],
    zh: ["加拿大语言教育、文化体育与数字化服务", "Kunaris 坤瑞是加拿大教育与创意企业，提供法语等语言课程、网站与应用开发、品牌及媒体服务，并探索中加文化体育交流。"],
  },
  "/about": {
    en: ["About Kunaris Education & Media Inc.", "Meet Kunaris, a Canadian company connecting education, international cultural and sports exchange, digital technology and creative media in New Brunswick and beyond."],
    fr: ["À propos de Kunaris Education & Media Inc.", "Découvrez Kunaris, une entreprise canadienne qui relie l’éducation, les échanges culturels et sportifs, les technologies numériques et les médias créatifs au Nouveau-Brunswick et au-delà."],
    zh: ["关于坤瑞｜加拿大教育与创意企业", "了解 Kunaris Education & Media Inc. 的品牌故事、加拿大新不伦瑞克省发展方向及教育、文化体育交流和数字创意理念。"],
  },
  "/contact": {
    en: ["Contact Kunaris Canada", "Contact Kunaris in Saint-Basile, New Brunswick, for language courses, business services or cultural and sports partnership inquiries."],
    fr: ["Contacter Kunaris au Canada", "Communiquez avec Kunaris à Saint-Basile, au Nouveau-Brunswick, pour des cours de langues, des services aux entreprises ou des projets culturels et sportifs."],
    zh: ["联系我们｜加拿大坤瑞", "联系位于加拿大新不伦瑞克省 Saint-Basile 的 Kunaris 坤瑞，咨询语言课程、企业数字创意服务或文化体育合作。"],
  },
  "/culture": {
    en: ["Cultural & Sports Exchange in Canada", "Explore Kunaris plans for cultural events, traditional arts workshops, tai chi, qigong and recreational table tennis, with community and institutional partners."],
    fr: ["Échanges culturels et sportifs au Canada", "Découvrez les projets de Kunaris : événements culturels, ateliers d’arts traditionnels, tai-chi, qi gong et tennis de table récréatif avec des partenaires communautaires et institutionnels."],
    zh: ["中加文化体育交流｜艺术工坊与社区体育", "了解坤瑞正在探索的中加文化交流、非遗艺术工坊、太极拳、八段锦和休闲乒乓球项目，以及社区与机构合作机会。"],
  },
  "/for-business": {
    en: ["Business Websites, Branding & Creative Media", "Explore website and app development, logo design, promotional videos, business storytelling and custom branded products for Canadian businesses and organizations."],
    fr: ["Sites Web, image de marque et médias pour entreprises", "Découvrez la création de sites Web et d’applications, de logos, de vidéos promotionnelles et de produits personnalisés pour entreprises et organismes."],
    zh: ["加拿大企业服务｜网站、App、品牌与媒体", "为企业和机构提供网站设计、App 与数字工具开发、品牌设计、视频制作、文旅内容及定制宣传物料服务。"],
  },
  "/for-you": {
    en: ["Language Learning, Activities & Small Business Tools", "Explore French, English, Spanish and Cantonese courses, learning activities, resources for life in Canada and digital tools for small businesses."],
    fr: ["Cours de langues, activités et outils pour petites entreprises", "Explorez les cours de français, d’anglais, d’espagnol et de cantonais, les activités éducatives, les ressources pour vivre au Canada et les outils numériques."],
    zh: ["语言教育、互动学习与小生意工具", "探索法语、英语、西班牙语及粤语课程、互动学习活动、加拿大生活资源与小生意数字化工具。"],
  },
  "/for-you/french": {
    en: ["French Small-Group Classes & TEF/TCF Preparation", "Learn French in online groups of up to four with Chinese-language support, explore TEF/TCF preparation, intensive A1–B2 pathways and in-person classes in Montréal."],
    fr: ["Cours de français en petits groupes et préparation TEF/TCF", "Cours en ligne en groupes de quatre au maximum, soutien en chinois, préparation TEF/TCF, parcours intensifs A1–B2 et cours en présentiel à Montréal."],
    zh: ["加拿大法语4人小班及TEF/TCF备考", "最多4人线上法语小班，中文辅助讲解，TEF/TCF备考、A1至B2强化学习路径及蒙特利尔线下课程咨询。"],
  },
  "/for-you/french/small-group": {
    en: ["Online French Classes for Chinese Speakers | Groups of 4", "Live Zoom French classes for Chinese-speaking learners, with a maximum of four, Chinese-language grammar support, pronunciation, interaction and a beginner-to-B2 learning path."],
    fr: ["Cours de français en ligne pour sinophones | Groupes de 4", "Cours de français en direct sur Zoom, en groupes de quatre maximum, avec soutien en chinois, prononciation, interaction et parcours débutant à B2."],
    zh: ["线上4人法语小班｜中外教结合·零基础至B2", "面向中文母语学习者的Zoom直播法语4人小班，中外教结合，中文辅助语法、外教听说、实时反馈与课后练习，逐步朝B2进阶。"],
  },
  "/for-you/french/exam-preparation": {
    en: ["TEF, TEFAQ & TCF Exam Preparation Online", "Targeted online French exam preparation: listening in groups of up to four, one-on-one speaking, reading and writing practice, and French interview coaching."],
    fr: ["Préparation TEF, TEFAQ et TCF en ligne", "Préparation ciblée aux examens de français : compréhension orale en groupe de quatre maximum, accompagnement individuel à l’oral et à l’écrit, préparation aux entretiens."],
    zh: ["TEF、TEFAQ、TCF法语备考｜听说读写专项辅导", "法语考试线上专项训练：听力4人小班，外教一对一口语、阅读、写作及法语面试语言辅导，可根据需要选择单项。"],
  },
  "/for-you/french/b1-pathway": {
    en: ["Intensive French Course from Beginner to B1", "Personalized beginner-to-B1 French learning pathway in Canada. Indicative duration of 6–8 months, small-group instruction, individual coaching and progress assessment."],
    fr: ["Cours intensif de français de débutant à B1", "Parcours personnalisé de français au Canada, de débutant à B1 : durée indicative de 6 à 8 mois, petits groupes, accompagnement individuel et suivi des progrès."],
    zh: ["加拿大零基础至B1法语强化课程", "参考6–8个月，结合4人核心小班、线上团体学习、个性化辅导与阶段评估，教学团队制定学习规划，逐步提升法语能力。"],
  },
  "/for-you/french/b2-pathway": {
    en: ["Intensive French Course from Beginner to B2", "Structured beginner-to-B2 French learning pathway in Canada. Indicative duration of 10–12 months, small-group learning and personalized support across four skills."],
    fr: ["Cours intensif de français de débutant à B2", "Parcours structuré de français au Canada, de débutant à B2 : durée indicative de 10 à 12 mois, petits groupes et accompagnement personnalisé pour les quatre compétences."],
    zh: ["加拿大零基础至B2法语强化课程", "参考10–12个月，系统发展听说读写能力，由教学团队结合4人核心小班、线上团体学习及个性化辅导规划进阶路径。"],
  },
  "/for-you/english": {
    en: ["English Courses & IELTS/CELPIP Preparation", "Explore English courses from beginner to B2, online and in-person learning options, and individual IELTS or CELPIP preparation."],
    fr: ["Cours d’anglais et préparation IELTS/CELPIP", "Découvrez les cours d’anglais du niveau débutant au B2, en ligne ou en présentiel, et la préparation individuelle aux examens IELTS et CELPIP."],
    zh: ["英语课程与IELTS/CELPIP备考", "了解零基础至B2英语课程、线上与线下学习选择，以及IELTS和CELPIP一对一备考。"],
  },
  "/for-you/spanish": {
    en: ["Spanish Language Courses", "Explore Spanish language learning opportunities and contact Kunaris to discuss course options and your learning goals."],
    fr: ["Cours d’espagnol", "Explorez les possibilités d’apprentissage de l’espagnol et contactez Kunaris pour discuter des cours et de vos objectifs."],
    zh: ["西班牙语课程", "探索西班牙语学习机会，联系坤瑞了解课程选择及学习目标。"],
  },
  "/for-you/cantonese": {
    en: ["Cantonese Language Courses", "Explore Cantonese language learning opportunities and contact Kunaris about your goals and available course options."],
    fr: ["Cours de cantonais", "Explorez les possibilités d’apprentissage du cantonais et contactez Kunaris au sujet de vos objectifs et des cours proposés."],
    zh: ["粤语课程", "探索粤语学习机会，联系坤瑞咨询课程选择及日常语言学习目标。"],
  },
  "/for-you/classes-activities": {
    en: ["Learning Classes & Activities", "Discover interest-based classes and interactive learning activities with Kunaris."],
    fr: ["Cours et activités d’apprentissage", "Découvrez les cours de loisirs et les activités d’apprentissage interactives de Kunaris."],
    zh: ["兴趣课程与互动学习活动", "了解坤瑞的兴趣课程及互动学习活动，探索不同的学习体验。"],
  },
  "/for-you/journey": {
    en: ["Your Journey in Canada", "Discover Kunaris resources and learning opportunities for navigating daily life in Canada."],
    fr: ["Votre vie au Canada", "Découvrez les ressources et les possibilités d’apprentissage de Kunaris pour la vie quotidienne au Canada."],
    zh: ["加拿大生活指南", "探索坤瑞提供的加拿大生活与学习相关资源，了解如何适应在加拿大的日常生活。"],
  },
  "/for-you/small-business": {
    en: ["Small Business Ordering & Booking Tools", "Explore simple websites, menu and ordering tools, appointment booking pages and digital concepts for home cooks, hairstylists and other independent businesses."],
    fr: ["Outils de commande et de réservation pour petites entreprises", "Découvrez des sites Web simples, des menus en ligne, des outils de commande et de réservation pour les petites activités indépendantes."],
    zh: ["小生意接单与预约数字工具", "为私厨、烘焙、美发、美甲、家教和其他小生意探索菜单接单、在线预约、作品展示及简单网站工具。"],
  },
  "/projects": {
    en: ["Projects & Community", "Explore Kunaris projects and ideas in learning, local business storytelling, digital solutions and community collaboration."],
    fr: ["Projets et communauté", "Découvrez les projets et les idées de Kunaris dans l’apprentissage, les récits de commerces locaux, le numérique et la collaboration communautaire."],
    zh: ["项目与社区合作", "了解坤瑞在教育、数字创意、本地商业故事和社区合作方面的项目与探索。"],
  },
  "/privacy": {
    en: ["Privacy Policy", "Read the Kunaris privacy policy."],
    fr: ["Politique de confidentialité", "Consultez la politique de confidentialité de Kunaris."],
    zh: ["隐私政策", "阅读坤瑞网站的隐私政策。"],
  },
  "/terms": {
    en: ["Terms of Use", "Read the terms of use for the Kunaris website."],
    fr: ["Conditions d’utilisation", "Consultez les conditions d’utilisation du site Web de Kunaris."],
    zh: ["使用条款", "阅读坤瑞网站的使用条款。"],
  },
  "/circle": {
    noindex: true,
    en: ["Kunaris Circle – Coming Soon", "Discover the future Kunaris learning and community space."],
    fr: ["Kunaris Circle – Bientôt", "Découvrez le futur espace d’apprentissage et de communauté de Kunaris."],
    zh: ["Kunaris Circle｜坤瑞合作网络", "探索中加文化艺术及体育交流的未来合作机会。"],
  },
  "/for-business/logo-design": {
    en: ["Logo Design & Brand Identity", "Explore logo design, visual identity and brand assets for businesses and organizations, including selected Kunaris design examples."],
    fr: ["Création de logo et identité visuelle", "Découvrez la création de logos, d’identités visuelles et d’éléments de marque pour entreprises et organismes, ainsi que des exemples de design."],
    zh: ["Logo设计与品牌视觉识别", "探索企业Logo设计、品牌标志、视觉识别及品牌素材服务，查看精选设计案例。"],
  },
  "/for-business/website-design": {
    en: ["Website Design & Development for Small Businesses", "Explore business websites, landing pages and online forms, with illustrative website concepts for restaurants, cafés, beauty studios and cleaning companies."],
    fr: ["Conception et développement de sites Web pour entreprises", "Découvrez des sites vitrines, des pages d’atterrissage et des formulaires en ligne, avec des concepts pour restaurants, cafés, salons de beauté et entreprises de nettoyage."],
    zh: ["加拿大中小企业网站设计与开发", "探索企业网站、落地页和在线表单开发，查看餐馆、咖啡烘焙、美容及家政行业的原创网站设计示例。"],
  },
  "/for-business/app-development": {
    en: ["App & Digital Tool Development", "Explore business apps, assessment tools and custom digital solutions, with examples of practical applications developed around business needs."],
    fr: ["Développement d’applications et d’outils numériques", "Découvrez des applications d’entreprise, des outils d’évaluation et des solutions numériques sur mesure, avec des exemples de réalisations."],
    zh: ["企业App及数字工具定制开发", "探索企业App、在线评估工具及按业务需求定制的数字化解决方案，查看精选项目案例。"],
  },
  "/for-business/educational-games": {
    en: ["Educational Games & Interactive Learning Tools", "Explore interactive learning, educational games and digital tools designed to make learning more engaging."],
    fr: ["Jeux éducatifs et outils d’apprentissage interactifs", "Découvrez les jeux éducatifs, les expériences interactives et les outils numériques conçus pour l’apprentissage."],
    zh: ["教育游戏与互动学习工具开发", "探索游戏化学习体验、互动教育游戏与数字学习工具开发服务及精选项目案例。"],
  },
  "/for-business/promotional-video": {
    en: ["Promotional Video Production", "Explore promotional video services for businesses, recruitment, events and brand campaigns."],
    fr: ["Production de vidéos promotionnelles", "Découvrez la création de vidéos promotionnelles pour entreprises, recrutements, événements et campagnes de marque."],
    zh: ["企业宣传视频制作", "探索面向企业介绍、招聘、活动展示及品牌宣传的视频制作服务。"],
  },
  "/for-business/short-video": {
    en: ["Short-Form Video & Social Media Content", "Explore short-form videos, vertical content and social media creative services for organizations and businesses."],
    fr: ["Vidéos courtes et contenu pour les réseaux sociaux", "Découvrez la production de vidéos verticales, de formats courts et de contenus créatifs pour les réseaux sociaux."],
    zh: ["短视频与社交媒体内容制作", "探索竖屏短视频、Reels与社交平台创意内容制作，为企业和机构展示品牌故事。"],
  },
  "/for-business/business-storytelling": {
    en: ["Business Storytelling & Local Brand Content", "Explore stories about people, products and local businesses through creative visual content and media."],
    fr: ["Récits de marque et contenu pour commerces locaux", "Explorez des récits sur les personnes, les produits et les commerces locaux au moyen de contenus visuels et créatifs."],
    zh: ["商业故事与本地品牌内容", "探索围绕人物、产品及本地商家的商业故事与视觉内容创作服务。"],
  },
  "/for-business/tourism-content": {
    en: ["Tourism & Destination Content", "Explore creative media and storytelling about places, travel experiences and local communities."],
    fr: ["Contenu touristique et promotion des destinations", "Explorez la création de contenus et de récits sur les lieux, les expériences touristiques et les communautés locales."],
    zh: ["文旅内容与目的地故事创作", "探索人物、地方、旅游体验及社区故事相关的文旅内容与媒体创作服务。"],
  },
  "/for-business/custom-tshirts": {
    en: ["Custom T-Shirts & Apparel Printing", "Explore custom T-shirts and branded apparel for businesses, events, teams and promotional projects."],
    fr: ["T-shirts personnalisés et impression textile", "Découvrez les T-shirts et vêtements personnalisés pour entreprises, événements, équipes et projets promotionnels."],
    zh: ["定制T恤与品牌服装印制", "探索企业品牌、团队服装、活动宣传T恤及其他定制印制项目，查看精选设计案例。"],
  },
  "/for-business/workwear": {
    en: ["Workwear & Team Apparel", "Explore branded workwear, polo shirts and team apparel for staff, clubs and organizations."],
    fr: ["Vêtements de travail et polos personnalisés", "Découvrez les polos et vêtements de travail personnalisés pour employés, clubs et équipes."],
    zh: ["定制工作服、团队服装与Polo衫", "探索适合企业员工、俱乐部与团队的品牌工作服、Polo衫及定制服装。"],
  },
  "/for-business/event-materials": {
    en: ["Event & Promotional Materials", "Explore custom event materials and branded promotional items for businesses, organizations and community events."],
    fr: ["Matériel événementiel et articles promotionnels", "Découvrez les supports événementiels et articles promotionnels personnalisés pour entreprises, organismes et activités communautaires."],
    zh: ["活动物料与品牌宣传用品定制", "探索企业活动、社区活动及品牌推广所需的定制物料和宣传用品。"],
  },
  "/for-business/basic-design": {
    en: ["Custom Printing & Basic Design Support", "Discuss custom and small-batch printing projects; eligible personalized projects may include basic design support."],
    fr: ["Impression personnalisée et accompagnement graphique", "Discutez de vos projets d’impression personnalisée et de petites séries; une création graphique de base peut être incluse pour certains projets admissibles."],
    zh: ["定制印制与基础设计支持", "咨询小批量及个性化印制项目，符合条件的定制项目可提供基础设计支持。"],
  },
};

export const smallBusinessIds = Array.from({ length: 13 }, (_, i) => String(i + 1));
