(function () {
  const STORAGE_KEY = 'portfolio_lang';

  const translations = {
    fr: {
      // Page Titles
      'title.index': 'Portfolio Romain MALOSSE – Élève-Ingénieur Logiciel',
      'title.p1': 'Projet ASCII Art – Traitement d’images C++',
      'title.p2': 'Projet Recueil des besoins & UX',
      'title.p3': 'Projet Comparaison algorithmique C++',
      'title.p4': 'Projet RemindR – Application Web Node.js',
      'title.p5': 'Projet DreadCastle – Escape Game 3D Unity',
      'title.p6': 'Projet Platformer 2D – Unity & C#',
      'title.p7': 'Projet TetraBlock – Jeu Accessible & Éco-conçu',
      'title.p8': 'Projet Encyclopédie Harry Potter – Vue.js & Vite',
      'title.p9': 'Projet ZzaZzam – Reconnaissance Musicale C++ & DSP',
      'title.p10': 'Projet Big Data & NoSQL – MongoDB, Redis, ElasticSearch & k6',
      'title.p11': 'Projet Angular Sécurisé – Keycloak OIDC, RBAC & Zod',
      'title.sitemap': 'Plan du site – Portfolio Romain Malosse',
      'title.legal': 'Mentions légales – Portfolio Romain Malosse',

      // Settings menu
      'settings.title': 'Paramètres',
      'settings.selectColor': 'Couleur du thème',

      // Main Navbar
      'nav.home': 'Accueil',
      'nav.about': 'À propos',
      'nav.skills': 'Compétences',
      'nav.projects': 'Projets',
      'nav.p9': 'ZzaZzam (C++ & DSP)',
      'nav.p10': 'Big Data & NoSQL (Docker)',
      'nav.p11': 'Angular & Sécurité OIDC',
      'nav.p1': 'ASCII Art',
      'nav.p2': 'Refonte de site',
      'nav.p3': 'Comparaison algorithmique',
      'nav.p4': 'Remindr',
      'nav.p5': 'DreadCastle',
      'nav.p6': 'Platformer 2D',
      'nav.p7': 'TetraBlock',
      'nav.p8': 'Encyclopédie Harry Potter',
      'nav.nr': 'Green IT',
      'nav.parcours': 'Parcours',
      'nav.contact': 'Contact',

      // Hero
      'hero.welcome': 'Bienvenue',
      'hero.iam': 'Je suis <b class="fg-theme">Romain</b> Malosse',
      'hero.role': 'Élève-Ingénieur Logiciel | Recherche Stage SWE / SRE Été 2027 (Juin – Août)',

      // About
      'about.badge': 'À propos de moi',
      'about.heading': 'Élève-Ingénieur en Informatique (ISIMA) & Apprenti Data / Logiciel',
      'about.bio': 'Je suis <b>élève-ingénieur en informatique à l’ISIMA – Clermont Auvergne INP</b> (filière FISA) et <b>Data &amp; Statistical Analyst – Plateforme d’Automatisation en alternance à la CAF de la Haute-Loire</b>. Diplômé d’un <b>BUT Informatique</b> (Informatique Graphique &amp; Éco-conception) et fort d’une première alternance en <b>ingénierie logicielle C++ / Direct2D chez Logapro</b>, je conçois des systèmes performants allant des moteurs bas niveau aux pipelines data et applications web modernes. Je recherche actuellement un <b>stage SWE / SRE de 3 mois pour l’été 2027 (Juin – Août)</b>.',
      'about.location': '<b>Localisation :</b> Le Puy-en-Velay / Clermont-Ferrand, France',
      'about.education': '<b>Formation actuelle :</b> Diplôme d’Ingénieur ISIMA – Clermont Auvergne INP (2025 – 2028)',
      'about.languages': '<b>Langues :</b> Français (Natif), Anglais (B2), Espagnol (A2)',
      'about.mobility': '<b>Mobilité :</b> Permis B &amp; Véhicule personnel',
      'about.viewCv': 'Examiner le CV',
      'about.contactBtn': 'Me contacter',

      // CV Modal
      'cv.modalTitle': 'Aperçu du CV',
      'cv.chooseLang': 'Choisissez la langue du CV',
      'cv.fr': 'Français',
      'cv.en': 'Anglais',
      'cv.download': 'Télécharger le CV (PDF)',

      // Skills
      'skills.badge': 'Compétences',
      'skills.hint': 'Cliquez sur les compétences marquées d’un « + » pour découvrir des réalisations concrètes.',
      'skills.pro': 'Compétences Techniques',
      'skills.personal': 'Savoir-être & Certifications',
      'skills.cat.languages': 'Langages',
      'skills.cat.systems': 'Systèmes, Sécurité & Backend',
      'skills.cat.frontend': 'Frontend & Web',
      'skills.cat.data': 'Big Data, NoSQL & Analytics',
      'skills.cat.devops': 'DevOps, Observabilité, SQL & 3D',
      'skills.cert.title': 'Certifications Cybersécurité & Green IT',
      'skills.cert.desc': 'Titulaire des certifications <b>CyberEdu (Cybersécurité ANSSI)</b> et <b>INR (Institut du Numérique Responsable)</b>, j’intègre la sécurité applicative et l’éco-conception dès l’architecture logicielle.',
      'skills.soft1.title': 'Esprit Analytique & Sang-froid',
      'skills.soft1.desc': 'Forgé par l’algorithmique, l’optimisation bas niveau en C++ et la pratique des échecs, j’aborde le débogage de systèmes complexes avec méthode et patience.',
      'skills.soft2.title': 'Autonomie & Responsabilité',
      'skills.soft2.desc': 'Habitué à piloter des chantiers techniques de bout en bout en entreprise, de la migration d’un moteur graphique Direct2D chez Logapro aux pipelines ETL Databricks à la CAF.',
      'skills.soft3.title': 'Curiosité Technique Polyvalente',
      'skills.soft3.desc': 'Passionné par l’ensemble de la pile informatique, j’explore aussi bien le traitement numérique du signal (DSP) et l’accélération GPU que l’architecture Cloud & Data.',
      'skills.soft4.title': 'Travail d’équipe & Relation Métier',
      'skills.soft4.desc': 'Développé lors des déploiements logiciels sur sites industriels clients (Logapro), en tant que Scrum Master sur des projets Agile, et aux côtés des directions métier (CAF).',

      // Skill Modals
      'modal.cpp.title': 'C++ & Programmation Système',
      'modal.cpp.body': 'Solide maîtrise du <b>C++ moderne</b> à travers l’architecture du moteur de reconnaissance acoustique <b>ZzaZzam</b> (serveur asynchrone <b>Boost.Asio / Boost.Beast</b>, connecteur PostgreSQL <b>libpqxx</b>, corrélation croisée DSP), la migration industrielle d’un moteur de rendu de GDI+ vers <b>Direct2D</b> avec accélération GPU et cache SVG chez Logapro, ainsi qu’un convertisseur d’images en ASCII Art.',
      'modal.python.title': 'Python & Calcul Scientifique',
      'modal.python.body': 'Utilisation quotidienne de <b>Python (PySpark)</b> en alternance à la CAF pour l’ingénierie de pipelines de données distribués sous Databricks, ainsi que pour le développement d’une simulation interactive du modèle mathématique « proie-prédateur » (<a href="https://www.linkedin.com/feed/update/urn:li:activity:7275167596809785344/" target="_blank" rel="noopener noreferrer">voir sur LinkedIn</a>).',
      'modal.data.title': 'Databricks, PySpark & Power BI',
      'modal.data.body': 'Conception et industrialisation de pipelines <b>ETL scalables sous Databricks et PySpark</b> à la CAF de la Haute-Loire, couplés à des tableaux de bord <b>Power BI</b> automatisés en temps réel et des workflows <b>Power Automate</b> pour le pilotage décisionnel et budgétaire.',
      'modal.react.title': 'React & Web Audio API',
      'modal.react.body': 'Développement du client web de <b>ZzaZzam</b> en <b>React</b> en exploitant la <b>Web Audio API</b> pour la capture et le prétraitement de flux audio PCM en direct depuis le microphone, interfacé avec une passerelle Node.js et le moteur C++.',
      'modal.php.title': 'PHP & Architecture Microservices',
      'modal.php.body': 'Développement en <b>PHP</b> d’un microservice de drive cloud sécurisé (<b>Drive Manager</b> chez Logipro) gérant le stockage distribué, les permissions et la synchronisation de métadonnées selon les approches <b>DDD, TDD et BDD</b>.',
      'modal.htmlcss.title': 'HTML5 & CSS3',
      'modal.htmlcss.body': 'Maîtrise des standards HTML5 et CSS3 (Flexbox, Grid, design responsive et accessibilité) à travers la conception de ce portfolio bilingue et de multiples applications web.',
      'modal.sql.title': 'SQL & Bases de données',
      'modal.sql.body': 'Conception et optimisation de schémas relationnels (<b>PostgreSQL, MySQL</b>) et NoSQL (<b>MongoDB</b>) : index inversé d’empreintes acoustiques via <code>libpqxx</code> pour <b>ZzaZzam</b>, ORM Prisma pour <b>RemindR</b>, et bases de données analytiques.',
      'modal.3dsmax.title': 'Modélisation 3D – 3ds Max',
      'modal.3dsmax.body': 'Pratique du logiciel de modélisation et d’animation 3ds Max lors de ma spécialisation en Informatique Graphique à travers la création de plusieurs assets 3D (papillon, requin, mobilier urbain).',
      'modal.unity.title': 'Moteur Unity & C#',
      'modal.unity.body': 'Maîtrise de <b>C#</b> et du moteur <b>Unity</b> à travers le développement de jeux variés : <b>TetraBlock</b> (jeu inclusif éco-conçu avec audio spatialisé pour joueurs malvoyants), <b>DreadCastle</b> (Escape Game 3D à génération procédurale) et un jeu de plateforme 2D.',
      'modal.vuejs.title': 'Vue.js, Nuxt.js & Vite',
      'modal.vuejs.body': 'Maîtrise de l’écosystème Vue.js / Nuxt.js / Vite à travers le développement d’une encyclopédie interactive connectée à une API REST sur l’univers de Harry Potter et d’une application d’assistant nutritionnel.',
      'modal.nodejs.title': 'Node.js & Express',
      'modal.nodejs.body': 'Conception de backends et passerelles API en <b>Node.js / Express</b> : API Gateway temps réel pour le moteur de reconnaissance musicale <b>ZzaZzam</b> et application collaborative MVC <b>RemindR</b> (Prisma & MySQL).',
      'modal.bigdata.title': 'Big Data, NoSQL & Observabilité',
      'modal.bigdata.body': 'Déploiement sous <b>Docker Compose (11 conteneurs)</b> d’une architecture polyglotte sur <b>50 017 documents</b> : stockage primaire <b>MongoDB</b>, cache mémoire à deux niveaux <b>Redis 7</b> avec invalidation O(1), moteur plein texte <b>ElasticSearch 8 &amp; Kibana</b> (stemming français &amp; fuzziness), et benchmarking sous charge via <b>k6, InfluxDB et Grafana</b> (-30,4 % de latence médiane à 60 VUs).',
      'modal.angular.title': 'Angular 22, Keycloak (OAuth2 / OIDC) & Zod',
      'modal.angular.body': 'Développement d’une application de gestion scolaire sécurisée en <b>Angular 22</b> (architecture 100 % <b>Signals</b>, Standalone Components, <b>Angular Material</b>) intégrant l’authentification déléguée <b>OpenID Connect / OAuth2 via Keycloak</b>, le contrôle d’accès par rôles (<b>RBAC &amp; CanActivateFn</b>), la validation stricte des formulaires par <b>Zod 4</b>, ainsi que des directives et pipes personnalisés.',

      // Projects section on index
      'projects.badge': 'Projets',
      'projects.filter.all': 'Tout',
      'projects.filter.software': 'Systèmes & Logiciels',
      'projects.filter.web': 'Web',
      'projects.filter.games': 'Jeux vidéo',
      'projects.filter.analysis': 'Analyse & UX',
      'projects.card9.title': 'ZzaZzam',
      'projects.card9.desc': 'Moteur C++ de reconnaissance musicale (Boost.Asio, DSP, React)',
      'projects.card10.title': 'Big Data & NoSQL',
      'projects.card10.desc': 'Stack MongoDB, Redis, ElasticSearch 8, k6 & Grafana sous Docker',
      'projects.card11.title': 'Angular & Sécurité OIDC',
      'projects.card11.desc': 'Application Angular 22, Keycloak (OAuth2/OIDC), RBAC & Zod',
      'projects.card1.title': 'ASCII Art',
      'projects.card1.desc': 'Logiciel C++ de traitement et conversion d’images',
      'projects.card2.title': 'Refonte de site',
      'projects.card2.desc': 'Recueil des besoins clients, personas & architecture UX',
      'projects.card3.title': 'Comparaison algorithmique',
      'projects.card3.desc': 'Benchmark C++ de complexité d’algorithmes de tri',
      'projects.card4.title': 'Remindr',
      'projects.card4.desc': 'Application web collaborative de rappels (Node.js, Express, Prisma)',
      'projects.card5.title': 'DreadCastle',
      'projects.card5.desc': 'Escape Game 3D procédural sur le thème de l’horreur (Unity/C#)',
      'projects.card6.title': 'Platformer 2D',
      'projects.card6.desc': 'Jeu d’action-plateforme en 2D sur Unity',
      'projects.card7.title': 'TetraBlock',
      'projects.card7.desc': 'Jeu accessible aux personnes malvoyantes & éco-conçu (Unity/C#)',
      'projects.card8.title': 'Encyclopédie Harry Potter',
      'projects.card8.desc': 'Application web Vue.js & Vite connectée à une API REST',

      // Responsible Digital (NR)
      'nr.badge': 'Numérique responsable (Green IT)',
      'nr.text': '<br>L’importance du <b>numérique responsable</b> constitue un <b>pilier fort de mon parcours d’ingénieur</b>, initié lors de ma spécialisation à l’IUT Clermont-Auvergne du Puy-en-Velay afin d’associer performance logicielle et sobriété environnementale. J’ai obtenu la <b>certification INR</b> (Institut du Numérique Responsable), attestant de ma maîtrise des enjeux d’éco-conception logicielle. Vous pouvez consulter <b>mon certificat</b> en cliquant <a href="assets/img/Main_Page/Certificat_INR.pdf" target="_blank" rel="noopener noreferrer">ici</a>.<br><br>Dans cet esprit, j’ai <b>participé à l’atelier « 2tonnes »</b>, une simulation interactive mettant en évidence l’urgence climatique et les leviers d’action individuels et collectifs permettant de tendre vers une <b>empreinte carbone de 2 tonnes par an</b> d’ici 2050.<br><br>J’ai également pris part à plusieurs ateliers <b>« Fresque du Numérique »</b> et <b>« Fresque du Climat »</b> en formation comme en entreprise chez Logipro. En décomposant l’ensemble du cycle de vie du numérique — de l’extraction des ressources à la fin de vie des équipements et à l’optimisation du code — ces ateliers renforcent mon engagement quotidien à <b>concevoir des logiciels sobres, optimisés et durables</b>.',
      'nr.img1.caption': 'Atelier Fresque du Climat réalisé au sein de l’entreprise Logipro',
      'nr.img1.fancybox': '<h5 class=\'fg-theme\'>Fresque du Climat</h5> <p>Atelier Fresque du Climat réalisé au sein de l\'entreprise Logipro</p>',
      'nr.img2.caption': 'Atelier Fresque du Numérique réalisé au sein de l’entreprise Logipro',
      'nr.img2.fancybox': '<h5 class=\'fg-theme\'>Fresque du Numérique</h5> <p>Atelier Fresque du Numérique réalisé au sein de l\'entreprise Logipro</p>',

      // Parcours
      'parcours.badge': 'Parcours',
      'parcours.edu.heading': 'Formation',
      'parcours.edu0.date': '2025 - 2028',
      'parcours.edu0.title': 'DIPLÔME D’INGÉNIEUR EN INFORMATIQUE (FISA)',
      'parcours.edu0.place': 'ISIMA – Clermont Auvergne INP, Clermont-Ferrand (63)',
      'parcours.edu0.desc': 'Cycle ingénieur en alternance. Cours clés : Systèmes d’exploitation, Algorithmes & Graphes, Traitement Numérique du Signal (DSP), Réseaux Sécurisés, Cryptologie.',
      'parcours.edu1.date': '2022 - 2025',
      'parcours.edu1.title': 'BUT INFORMATIQUE – INFORMATIQUE GRAPHIQUE',
      'parcours.edu1.place': 'IUT Clermont-Auvergne, site du Puy-en-Velay (43)',
      'parcours.edu1.desc': 'Parcours Réalisation d’Applications : Informatique graphique, simulation 3D, algorithmes visuels et éco-conception logicielle (Green IT).',
      'parcours.edu2.date': '2019 - 2022',
      'parcours.edu2.title': 'BACCALAURÉAT GÉNÉRAL <h6>(MENTION BIEN)</h6>',
      'parcours.edu2.place': 'Lycée public Simone Weil, Le Puy-en-Velay (43)',
      'parcours.edu2.desc': 'Spécialités Numérique et Sciences Informatiques (NSI) et Mathématiques.<br>Options Biotechnologies et étude comportementale du Blob (partenariat CNES).',
      'parcours.exp.heading': 'Expérience',
      'parcours.exp0.date': '2025 - 2028',
      'parcours.exp0.title': 'Data & Statistical Analyst – Automatisation',
      'parcours.exp0.place': 'CAF de la Haute-Loire, Le Puy-en-Velay (43) (alternance)',
      'parcours.exp0.desc': 'Ingénierie de pipelines ETL scalables sous <b>Databricks</b> et <b>PySpark</b>, déploiement de tableaux de bord <b>Power BI</b> temps réel pour la direction et automatisation de workflows financiers via <b>Power Automate</b>.',
      'parcours.exp1.date': '2024 - 2025',
      'parcours.exp1.title': 'Ingénieur Logiciel',
      'parcours.exp1.place': 'Logapro (Plateforme CATS), Bourgoin-Jallieu (38) (alternance)',
      'parcours.exp1.desc': 'Migration du moteur de rendu de supervision industrielle de GDI+ vers <b>Direct2D</b> en C++ (accélération GPU), mise en cache mémoire d’assets vectoriels <code>.svg</code> et déploiements logiciels sur sites clients.',
      'parcours.exp2.date': 'Avr - Juin 2024',
      'parcours.exp2.title': 'Stagiaire Ingénieur Logiciel',
      'parcours.exp2.place': 'Logipro, Le Puy-en-Velay (43) (stage)',
      'parcours.exp2.desc': 'Développement en PHP du microservice cloud sécurisé <b>Drive Manager</b> (stockage distribué, permissions, métadonnées) selon les pratiques <b>DDD, TDD et BDD</b>.',

      // Contact
      'contact.badge': 'Contact',
      'contact.heading': 'Entrer en contact',
      'contact.name': 'Votre nom',
      'contact.email': 'Adresse e-mail',
      'contact.subject': 'Sujet',
      'contact.message': 'Entrez votre message ici...',
      'contact.send': 'Envoyer le message',
      'contact.alertEmpty': 'Veuillez remplir tous les champs avant d’envoyer le message.',
      'contact.alertEmail': 'Veuillez saisir une adresse e-mail valide.',
      'contact.alertError': 'Une erreur réseau est survenue lors de l’envoi. Vous pouvez m’écrire directement à romain.malosse43@icloud.com.',
      'contact.alertSuccess': 'Votre message a bien été envoyé ! Je vous répondrai dans les plus brefs délais.',

      // Footer
      'footer.whereQuestion': 'Où me trouver ?',
      'footer.where': 'Où me trouver',
      'footer.follow': 'Me suivre',
      'footer.contact': 'Me contacter',
      'footer.sitemap': 'Plan du site',
      'footer.legal': 'Mentions légales',
      'footer.copyright2026': 'Copyright ©2026 Romain Malosse. Tous droits réservés.',
      'footer.portfolioTitle': 'Portfolio MALOSSE Romain',

      // Common Project / Annex Navbar & Buttons
      'proj.prev': '<i class="fas fa-arrow-left"></i> précédent',
      'proj.center': 'projets',
      'proj.next': 'suivant <i class="fas fa-arrow-right"></i>',
      'proj.closeTooltip': 'Fermer les détails du projet',
      'proj.downloadZip': '<i class="fas fa-download"></i> Télécharger le projet (.zip)',
      'proj.viewGithub': '<i class="fab fa-github"></i> Voir sur GitHub',
      'proj.viewGitlab': '<i class="fab fa-gitlab"></i> Voir sur GitLab',
      'annex.backHome': 'Revenir à l’accueil',
      'annex.brand.sitemap': 'Plan du site',
      'annex.brand.legal': 'Mentions légales',

      // Project 9: ZzaZzam
      'p9.brand': 'ZzaZzam',
      'p9.h1': 'ZzaZzam – Moteur C++ d’Empreinte Acoustique et de Reconnaissance Musicale (DSP)',
      'p9.block1': 'Réalisé à l’<b>ISIMA (Janvier – Juin 2026)</b>, <b>ZzaZzam</b> est un moteur distribué de reconnaissance musicale inspiré de l’algorithme de Shazam, conçu pour identifier un titre audio en moins d’une seconde même en environnement bruité.<br><br>Le cœur du système repose sur le traitement numérique du signal (<b>DSP</b>) : l’échantillon audio capturé est découpé en fenêtres temporelles via une transformée de Fourier à court terme (<b>STFT</b>) afin d’extraire une carte de constellation des pics spectraux locaux les plus énergétiques.<br><br>Chaque pic ancre est ensuite apparié aux pics voisins d’une zone cible pour former des empreintes combinatoires compactes <code>h = (f1, f2, Δt)</code>, garantissant une très forte résilience au bruit ambiant et à la compression.',
      'p9.img1': 'Spectrogramme STFT et extraction des paires d’empreintes acoustiques (f1, f2, Δt)',
      'p9.img2': 'Architecture distribuée : Client React (Web Audio API), Gateway Node.js, Moteur C++ & PostgreSQL',
      'p9.block2': 'L’architecture logicielle a été pensée pour allier ergonomie web moderne et performances systèmes bas niveau :<ul class="project-list"><li><b>Moteur C++ Haute Performance :</b> Serveur asynchrone développé avec <b>Boost.Asio</b> et <b>Boost.Beast</b> prenant en charge le calcul des empreintes et l’interrogation rapide d’un index inversé PostgreSQL via <b>libpqxx</b>.</li><li><b>Passerelle Node.js :</b> API Gateway assurant la validation des flux audio, l’orchestration des requêtes et la communication temps réel avec le moteur C++.</li><li><b>Client Web React :</b> Interface réactive exploitant la <b>Web Audio API</b> pour capturer le flux microphone PCM directement dans le navigateur et afficher le résultat instantanément.</li></ul>',
      'p9.block3': 'Pour confirmer l’identité exacte d’un morceau parmi des milliers de collisions potentielles de hash, le moteur C++ exécute un algorithme de <b>corrélation croisée temporelle</b> sur les décalages <code>Δt = t_base - t_extrait</code>.<br><br>Alors que les faux positifs se répartissent uniformément comme un bruit de fond, un véritable appariement produit un <b>pic cohérent massif</b> dans l’histogramme des décalages temporels, permettant une identification fiable en quelques centaines de millisecondes.<br><br>Ce projet m’a permis de combiner programmation réseau asynchrone en C++ moderne, optimisation SQL bas niveau, traitement du signal audio et architecture full-stack React / Node.js.',
      'p9.img3': 'Histogramme de corrélation croisée temporelle isolant un match en moins d’une seconde',
      'p9.conclusion': '<b>ZzaZzam</b> constitue une synthèse complète entre l’ingénierie système C++ haute performance et le développement d’applications distribuées modernes.<br>En concevant de bout en bout la chaîne de traitement — de la capture PCM dans le navigateur via Web Audio API jusqu’au moteur asynchrone Boost.Asio/Beast et l’indexation PostgreSQL — nous avons atteint notre objectif de reconnaissance sub-seconde robuste au bruit.',

      // Project 10: Big Data & NoSQL
      'p10.brand': 'Big Data & NoSQL',
      'p10.h1': 'Architecture Big Data & Persistance Polyglotte NoSQL : MongoDB, Redis, ElasticSearch 8 & Benchmarking k6',
      'p10.block1': 'Réalisé en 2<sup>e</sup> année de cycle ingénieur à l’<b>ISIMA</b>, ce projet met en œuvre une architecture <b>NoSQL polyglotte de 11 conteneurs orchestrés sous Docker Compose</b> pour exploiter, accélérer et indexer un catalogue Open Data de <b>50 017 manuscrits patrimoniaux</b> :<ul class="project-list"><li><b>MongoDB (Stockage primaire orienté documents) :</b> Gestion BSON complète (CRUD), normalisation des <code>ObjectId</code> et pagination serveur (100 documents/page), réduisant la charge réseau de <b>99 %</b> (74 Ko contre 12,3 Mo de HTML brut).</li><li><b>Redis 7 (Cache en mémoire vive à deux niveaux) :</b> Court-circuit HTML brut (<code>tp:html:v{version}:page:{p}</code>) contournant MongoDB et Twig lors d’un <i>Cache Hit</i>, doublé d’une <b>invalidation atomique en O(1)</b> par incrément de clé de version (<code>INCR tp:list:version</code>) éliminant tout phénomène de <i>Cache Thrashing</i>.</li><li><b>Observabilité &amp; Tests de charge (k6, InfluxDB, Grafana) :</b> Sous une charge de <b>60 utilisateurs simultanés (VUs)</b>, l’ajout de Redis réduit la <b>latence médiane de -30,4 %</b> (637 ms vs 916 ms) et augmente le <b>débit de +21,3 %</b> avec <b>0 % d’erreur</b>.</li></ul>',
      'p10.img1': 'Architecture Docker (11 services) et gains mesurés par k6 / Grafana sur 50 017 documents (60 VUs)',
      'p10.img2': 'Recherche plein texte tolérante aux fautes (« Paskal » remonte instantanément les 30 ouvrages de « Blaise Pascal »)',
      'p10.block2': 'Pour offrir une recherche textuelle instantanée sur les 50 000 ouvrages sans solliciter MongoDB par des expressions régulières coûteuses, nous avons intégré <b>ElasticSearch 8</b> :<ul class="project-list"><li><b>Indexation massive par lots (Bulk API) :</b> Script CLI indexant l’intégralité de la collection MongoDB par paquets de 500 documents tout en conservant l’identifiant BSON <code>_id</code> partagé entre les deux moteurs.</li><li><b>Analyse linguistique française (Stemming) :</b> Configuration d’un analyseur <code>french</code> gérant nativement la racinisation (singuliers/pluriels), l’élision et les accents.</li><li><b>Pondération &amp; Fuzziness :</b> Requêtes DSL <code>multi_match</code> combinant priorité au titre (<code>titre^2</code>) et distance de Levenshtein automatique (<code>fuzziness: \'AUTO\'</code>).</li></ul>',
      'p10.block3': 'Un enjeu central des architectures distribuées réside dans la <b>cohérence inter-bases</b> (théorème CAP et synchronisation applicative).<br><br>Chaque opération d’écriture (création, modification ou suppression d’un manuscrit) orchestre en temps réel : la persistance primaire dans <b>MongoDB</b>, la répercussion immédiate dans l’index <b>ElasticSearch</b>, la purge ciblée de la fiche unitaire dans <b>Redis</b> et l’invalidation O(1) des listes paginées.<br><br>L’écosystème d’administration complet — <b>Kibana Dev Tools</b> pour le profilage des requêtes DSL, <b>ElasticVue</b> pour la supervision des shards, <b>Redis Commander</b> pour l’inspection des TTL et <b>Grafana / InfluxDB</b> pour la télémétrie temps réel — garantit une observabilité totale de la stack.',
      'p10.img3': 'Console Kibana Dev Tools : profilage d’une requête DSL multi_match exécutée en 11 ms',
      'p10.conclusion': 'Au-delà de l’interface web volontairement minimaliste (PHP 8.3 / Twig), la valeur de ce projet réside dans <b>l’articulation complémentaire de briques Big Data, NoSQL et Observabilité</b> en environnement conteneurisé.<br>Il m’a permis de diagnostiquer et résoudre des problématiques concrètes d’ingénierie de production : élimination du <i>Cache Thrashing</i> sous charge, dimensionnement mémoire, invalidation en temps constant O(1), indexation <i>bulk</i> et validation par télémétrie <b>k6 / InfluxDB / Grafana</b>.',

      // Project 11: Angular & Sécurité Web OIDC
      'p11.brand': 'Angular & Sécurité OIDC',
      'p11.h1': 'Application Web Sécurisée en Angular 22 : Authentification Keycloak (OAuth2 / OIDC), RBAC & Validation Zod',
      'p11.block1': 'Développée dans le cadre du module de <b>Développement Web Sécurisé à l’ISIMA</b>, cette application de gestion scolaire (étudiants, cours, évaluations et administration) respecte strictement les standards <b>Angular 22 modernes</b> (composants <i>Standalone</i>, réactivité par <b>Signals</b> <code>signal()</code> / <code>computed()</code>, flux de contrôle natif <code>@if</code> / <code>@for</code>, sans aucun décorateur obsolète) :<ul class="project-list"><li><b>Fédération d’identité OpenID Connect (Keycloak) :</b> Implémentation du flux <i>Authorization Code Flow + PKCE</i> via <code>angular-oauth2-oidc</code>, hydratation des claims JWT et synchronisation du profil avec l’endpoint sécurisé <code>/whoami</code>.</li><li><b>Transmission sécurisée &amp; Gestion d’erreurs :</b> Injection automatique du jeton <code>Authorization: Bearer &lt;JWT&gt;</code> vers l’API REST et intercepteur fonctionnel <code>HttpInterceptorFn</code> normalisant les erreurs HTTP (400, 401, 403, 422, 500).</li></ul>',
      'p11.img1': 'Tableau de bord authentifié OIDC affichant les claims Keycloak, le switch de rôle Admin et les modules Material',
      'p11.img2': 'Blocage d’une saisie hors barème par Zod 4 et affichage formaté via les pipes personnalisés (C. Martin, 18.5 / 20)',
      'p11.block2': 'La programmation défensive côté client et la réutilisabilité des briques Angular ont été poussées sur chaque fonctionnalité :<ul class="project-list"><li><b>Validation de schémas à l’exécution avec Zod 4 :</b> Chaque formulaire est validé via <code>safeParse</code> avant tout appel réseau — y compris un schéma dynamique <code>createGradeFormSchema(maxGrade)</code> vérifiant que la note saisie ne dépasse jamais le barème spécifique du cours sélectionné.</li><li><b>Directives personnalisées :</b> Directive structurelle <code>*appIfAuthenticated</code> pilotant dynamiquement le DOM selon l’état du signal d’authentification, et directive d’attribut <code>appConfirmDelete</code> exigeant une confirmation explicite avant toute action destructive.</li><li><b>Pipes métier purs :</b> <code>studentName</code> (formatant <code>C. Martin</code>) et <code>gradeFormat</code> (affichant dynamiquement la note rapportée au barème du cours : <code>18.5 / 20</code>, <code>88 / 100</code>).</li></ul>',
      'p11.block3': 'L’application intègre également un mécanisme complet de <b>contrôle d’accès basé sur les rôles (RBAC)</b>.<br><br>Un sélecteur interactif dans la barre de navigation permet de basculer dynamiquement entre les rôles <b>Enseignant</b> et <b>Administrateur</b> auprès de l’API (<code>PUT /role</code>), mettant instantanément à jour les signaux dérivés <code>computed()</code> et dévoilant l’accès au portail d’administration.<br><br>Les routes sensibles sont verrouillées par des gardes fonctionnels <code>CanActivateFn</code> (<code>authGuard</code> et <code>adminGuard</code>) chargés en <i>lazy-loading</i> (<code>loadComponent</code>), bloquant tout accès non autorisé avec notification d’erreur <code>401 / 403</code> et redirection sécurisée.',
      'p11.img3': 'Portail Administration protégé par adminGuard : indicateurs globaux réactifs et moyennes calculées par cours',
      'p11.conclusion': 'Ce projet synthétise les meilleures pratiques d’ingénierie frontend moderne et de sécurité web applicative : <b>authentification déléguée OAuth2 / OpenID Connect (Keycloak)</b>, séparation stricte des privilèges (<b>RBAC &amp; Route Guards</b>), validation défensive par schémas <b>Zod</b> et architecture réactive 100 % <b>Angular Signals</b> avec <b>TypeScript 6</b> et <b>Angular Material</b>.',

      // Project 1: ASCII Art
      'p1.brand': 'ASCII Art',
      'p1.h1': 'Conception d’un programme C++ de traitement d’images les convertissant en ASCII Art',
      'p1.block1': 'Le but de ce projet consistait à répondre au cahier des charges d’un client en concevant un outil logiciel dédié.<br><br>À travers ce projet, j’ai développé un programme en langage C++ permettant de convertir une image en niveaux de gris en ASCII Art.<br><br>Cette technique repose sur la substitution de chaque pixel de l’image d’origine par un caractère du clavier sélectionné depuis une palette définie au lancement du programme.<br><br>En ajustant dynamiquement la correspondance entre intensité lumineuse et densité de caractères, le logiciel génère une représentation textuelle fidèle à l’image originale.',
      'p1.img1': 'Image de base avant le passage dans le logiciel de traitement',
      'p1.img2': 'Image transformée en ASCII Art par le logiciel',
      'p1.block2': 'Pour cet exemple, nous avons utilisé la palette de caractères suivante :<br>"WW" ; "ww" ; "ll" ; "ii" ; "::" ; ",," ; ".."<br><br>Pour obtenir ce résultat, j’ai structuré le développement en plusieurs étapes :<br>Tout d’abord, l’analyse de l’en-tête et des données brutes de l’image d’origine afin d’extraire ses dimensions et la luminance de chaque pixel.<br>Ensuite, la lecture et l’interprétation d’un fichier de palette personnalisable : la palette n’ayant pas de taille fixe, l’algorithme adapte automatiquement ses seuils de quantification.<br>Enfin, la retranscription matricielle de chaque niveau de gris vers le caractère correspondant de la palette.',
      'p1.block3': 'En complément de l’affichage direct dans la console, le programme génère simultanément un fichier texte contenant le rendu complet de l’image convertie en ASCII Art.<br><br>En reprenant l’exemple précédent, voici l’aperçu du fichier texte obtenu :<br><br>Afin de rendre l’outil simple d’accès pour tout utilisateur, une interface interactive en console permet de renseigner directement l’image source et les paramètres souhaités.',
      'p1.img3': 'Image enregistrée sous forme de fichier texte',
      'p1.conclusion': 'Ce projet m’a permis de mobiliser des compétences solides en manipulation bas niveau de fichiers binaires et textuels en C++.<br>Il m’a également initié au traitement numérique d’images : lecture de formats matriciels, extraction de valeurs de pixels et quantification selon une palette dynamique.<br>Le programme répond pleinement au besoin initial tout en offrant des pistes d’évolution intéressantes, comme le sous-échantillonnage automatique pour les très grandes résolutions.',

      // Project 2: Refonte de site
      'p2.brand': 'Refonte de site',
      'p2.h1': 'Refonte du site internet d’un conservatoire – Recueil et analyse des besoins clients',
      'p2.block1': 'Ce projet consistait à conduire le recueil et l’analyse des besoins d’un client souhaitant créer un nouveau site internet pour le conservatoire de la ville du Puy-en-Velay, afin de valoriser ses enseignements, ses événements culturels et les activités des Ateliers des Arts.<br><br>Positionnés en tant que chefs de projet au sein du pôle étude client, notre mission était de cerner précisément les attentes du commanditaire et des usagers afin d’orienter la conception fonctionnelle et ergonomique du futur portail.',
      'p2.img1': 'Image représentant les personas créés pour notre étude',
      'p2.img2': 'Image représentant l’arborescence du site internet',
      'p2.block2': 'Les étapes clés menées pour garantir la qualité de cette étude ont été les suivantes :<br><br><li class="tabulation">Analyse documentaire du cahier de contexte fourni par le client</li><br><li class="tabulation">Élaboration d’un questionnaire structuré pour clarifier les objectifs métiers</li><br><li class="tabulation">Conduite d’un entretien client approfondi</li><br><li class="tabulation">Synthèse claire et vulgarisée du contexte, des enjeux et des exigences</li><br><li class="tabulation">Modélisation des utilisateurs finaux à travers des personas UX détaillés</li><br><li class="tabulation">Identification des parcours utilisateurs et des critères d’accessibilité</li><br><li class="tabulation">Benchmark fonctionnel et ergonomique de sites de conservatoires concurrents</li><br><li class="tabulation">Tri de cartes définissant l’arborescence et la hiérarchisation de l’information (accueil, en-tête, pied de page)</li><br><li class="tabulation">Production des livrables finaux et maquettes de zoning</li>',
      'p2.block3': 'Ce projet m’a permis de mettre en pratique des compétences essentielles en gestion de projet et conception UX :<br><br><li class="tabulation">Compréhension et cadrage rigoureux d’un besoin client,</li><br><li class="tabulation">Rédaction professionnelle de questionnaires et de spécifications fonctionnelles,</li><br><li class="tabulation">Conduite d’entretiens clients et écoute active,</li><br><li class="tabulation">Veille concurrentielle et audit ergonomique,</li><br><li class="tabulation">Structuration de l’information (personas, arborescence, zoning),</li><br><li class="tabulation">Communication orale et soutenance devant le client.</li>',
      'p2.img3': 'Image représentant le zoning du site internet',
      'p2.conclusion': 'En conclusion, cette démarche méthodique nous a permis d’apporter une réponse structurée et pertinente aux attentes du client.<br><br>Le croisement entre l’entretien client, la création de personas et l’étude concurrentielle a éclairé chacun de nos choix d’architecture.<br><br>Cette expérience a été formatrice pour apprendre à prendre du recul, remettre en question nos hypothèses initiales et adopter les bonnes pratiques de cadrage produit.',

      // Project 3: Comparaison algorithmique
      'p3.brand': 'Comparaison algorithmique',
      'p3.h1': 'Benchmark de performances d’algorithmes de tri selon différentes distributions de données',
      'p3.block1': 'Ce projet avait pour objectif de concevoir un banc d’essai en C++ permettant d’évaluer et comparer l’efficacité de plusieurs algorithmes de tri sur des tableaux de valeurs.<br><br>Les algorithmes étudiés incluent le tri par sélection, le tri à bulles, le tri à bulles optimisé, le tri à peigne (Comb Sort), le tri rapide (QuickSort) ainsi que des variantes complémentaires.<br><br>L’enjeu était de confronter la complexité théorique asymptotique aux mesures empiriques (nombre exact de comparaisons) afin d’identifier l’algorithme optimal selon la structure des données en entrée.',
      'p3.img1': 'Image représentant la sortie console d’un tableau trié',
      'p3.img2': 'Image représentant le résultat des mesures exportées au format CSV',
      'p3.block2': 'À partir d’un socle de test comprenant des générateurs de distributions et des fonctions de vérification, nous avons implémenté l’ensemble des algorithmes en C++ et démontré leur complexité théorique O(n).<br><br>Nous avons ensuite automatisé les campagnes de mesures en faisant varier la taille N des tableaux de 5 à 500 éléments sur toutes les distributions initiales (aléatoire, trié, presque trié au début, au milieu ou à la fin).<br><br>Les résultats ont été exportés automatiquement dans un fichier CSV structuré regroupant les métriques par taille N et par type d’initialisation pour chaque fonction de tri.<br><br>Enfin, nous avons tracé les courbes du nombre de comparaisons en fonction de N en les confrontant aux bornes de référence N² et N·ln(N) afin de valider visuellement leur comportement asymptotique.',
      'p3.block3': 'Ce projet a mobilisé des compétences fondamentales en algorithmique et analyse de performances :<br><li class="tabulation">Compréhension fine et implémentation d’algorithmes de tri classiques et « diviser pour régner »</li><br><li class="tabulation">Évaluation empirique et analyse de complexité temporelle et spatiale</li><br><li class="tabulation">Écriture d’un code C++ modulaire et performant</li><br><li class="tabulation">Automatisation de l’export de données CSV pour exploitation graphique</li><br><li class="tabulation">Tests sur des distributions variées et cas limites</li><br><li class="tabulation">Validation de la correction des tris implémentés</li>',
      'p3.img3': 'Image représentant le résultat sous forme de courbe permettant de comparer les performances',
      'p3.conclusion': 'Ce projet a renforcé ma rigueur dans l’analyse de complexité algorithmique et le profilage de code C++. Il a également mis en évidence l’importance de systématiser les assertions de vérification automatique et d’échantillonner de plus grands volumes de données pour affiner la lisibilité des courbes asymptotiques.',

      // Project 4: RemindR
      'p4.brand': 'RemindR',
      'p4.h1': 'Application web collaborative de gestion de rappels en Node.js',
      'p4.block1': 'Dans le cadre d’un projet universitaire, mon binôme et moi avons conçu RemindR, une application web collaborative dédiée à la gestion de rappels partagés.<br><br>La plateforme permet aux utilisateurs de créer ou rejoindre des groupes de travail et d’y planifier des rappels communs.<br><br>Après authentification, chaque utilisateur dispose d’un tableau de bord centralisant ses échéances, peut créer, modifier ou supprimer des rappels au sein de ses groupes et suivre leur avancement.',
      'p4.img1': 'Image représentant l’accueil de notre application web',
      'p4.img2': 'Image représentant la page de gestion des groupes',
      'p4.block2': 'Sur le plan technique, le backend repose sur Node.js et Express selon une architecture MVC claire :<br><br><li class="tabulation">Accès aux données (Modèle) : Utilisation de l’ORM Prisma pour modéliser le schéma relationnel et interagir de façon typée et sécurisée avec MySQL.</li><br><li class="tabulation">Présentation (Vue) : Génération dynamique des pages via le moteur de templates Handlebars afin de mutualiser les composants HTML et alléger le code.</li><br><li class="tabulation">Logique métier (Contrôleur) : Gestion des sessions, des droits d’accès aux groupes et de la synchronisation des états des rappels.</li>',
      'p4.block3': 'Tout au long du développement, nous avons porté une attention particulière à la fluidité du parcours utilisateur ainsi qu’à la sécurité applicative.<br>Des contrôles d’accès et requêtes paramétrées ont été mis en place sur chaque route afin de prévenir les injections SQL et tout accès non autorisé.<br><br>Ce projet nous a permis d’approfondir l’architecture web backend, la sécurité des applications, la collaboration Git en équipe et le choix raisonné d’une pile technologique.',
      'p4.img3': 'Image représentant la page de gestion des rappels',
      'p4.conclusion': 'Nous avons livré une application fonctionnelle, sécurisée et conforme aux exigences du cahier des charges.<br>Ce retour d’expérience nous a également appris l’importance de valider dès l’initialisation la compatibilité fine des versions entre briques logicielles.',

      // Project 5: DreadCastle
      'p5.brand': 'DreadCastle',
      'p5.h1': 'Escape Game 3D à génération procédurale sur Unity',
      'p5.block1': 'Durant mon cursus à l’IUT Clermont-Auvergne du Puy-en-Velay, j’ai pris part à un projet d’équipe conduit selon la méthode Agile Scrum. Nous avons conçu DreadCastle, un jeu d’Escape Game en 3D sous Unity intégrant une génération procédurale des salles dans une atmosphère horrifique immersive.',
      'p5.img1': 'Image représentant la salle de début du jeu',
      'p5.img2': 'Image représentant le monstre de fin de partie',
      'p5.block2': 'Mené de novembre 2023 à mars 2024, le développement s’est articulé autour de sprints Agile itératifs.<br>Nous avons d’abord structuré notre backlog et notre architecture technique afin d’allier prototypage rapide et montée en compétences.<br>Nous avons ensuite développé l’algorithme d’assemblage procédural des niveaux, la logique des énigmes et l’ambiance sonore et lumineuse.<br>Une attention particulière a été portée au système d’interaction à la première personne pour garantir une prise en main fluide.',
      'p5.block3': 'Ce projet m’a permis de consolider ma maîtrise de C# et d’Unity, notamment sur la génération procédurale 3D et l’architecture de mécaniques de jeu modulaires.<br>Par ailleurs, mon rôle de Scrum Master m’a permis de développer des compétences concrètes en planification de sprints, animation d’équipe et respect des jalons de livraison.',
      'p5.img3': 'Image représentant l’affichage utilisateur de fin de partie',
      'p5.conclusion': 'DreadCastle a été une expérience très formatrice mêlant algorithmique procédurale, conception 3D et pilotage Agile.<br><br>Le jeu final répond aux objectifs fixés avec une boucle de gameplay complète ; une piste d’évolution naturelle consisterait à enrichir encore le catalogue d’énigmes pour maximiser la rejouabilité sur de nombreuses parties.',

      // Project 6: Platformer 2D
      'p6.brand': 'Platformer 2D',
      'p6.h1': 'Conception d’un Jeu d’Action-Plateforme en 2D sur Unity',
      'p6.block1': 'Réalisé au cours de ma première année à l’IUT du Puy-en-Velay, ce projet consistait à concevoir intégralement un jeu de plateforme en 2D.<br><br>Il m’a permis de prendre en main le moteur Unity et d’acquérir des bases solides en programmation orientée objet en C#.<br><br>L’objectif était de proposer un gameplay nerveux et engageant tout en maîtrisant la chaîne de production d’un jeu 2D.',
      'p6.img1': 'Image représentant le choix du niveau en début de partie du jeu',
      'p6.img2': 'Image représentant le jeu en pause durant un niveau',
      'p6.block2': 'De mars à juin 2023, j’ai développé progressivement les différentes briques du jeu :<br>Prise en main du moteur physique 2D d’Unity et structuration des scripts C#.<br>Implémentation du système de combat (ennemis, boss, barre de vie), des objets consommables, de la progression multi-niveaux et d’un système de sauvegarde.<br>Intégration des animations de sprites et des menus d’interface utilisateur (HUD, pause, sélection de niveaux).',
      'p6.block3': 'Ce projet m’a permis de maîtriser la gestion des déplacements 2D, la détection fine de collisions, les machines à états d’animation ainsi que la conception d’interfaces intuitives sous Unity.',
      'p6.img3': 'Image représentant une interaction avec un marchand de potions',
      'p6.conclusion': 'Ce premier jeu complet sous Unity a constitué une étape fondatrice dans mon apprentissage du C# et de l’architecture logicielle temps réel, tout en m’apprenant à identifier les axes de polissage (animations, équilibrage des niveaux et fiabilisation de la collecte d’objets).',

      // Project 7: TetraBlock
      'p7.brand': 'TetraBlock',
      'p7.h1': 'Jeu vidéo accessible aux personnes malvoyantes et éco-conçu',
      'p7.block1': 'Développé en équipe à l’IUT Clermont-Auvergne, <b>TetraBlock</b> est un jeu de réflexion inspiré de Tetris, pensé dès sa conception pour être pleinement accessible aux joueurs déficients visuels tout en respectant les standards d’éco-conception logicielle (Green IT).<br><br>Le joueur agence des blocs géométriques dans une grille afin de compléter des lignes.<br><br>Grâce à un système de repères audio spatialisés, de retours sonores distinctifs et d’interfaces à très fort contraste, le jeu est jouable aussi bien avec un handicap visuel lourd qu’à l’aveugle.',
      'p7.img1': 'Image représentant l’affichage des paramètres durant une partie',
      'p7.img2': 'Image d’une partie dans le mode adapté aux joueurs malvoyants',
      'p7.block2': 'Programmé en C# sous Unity, TetraBlock propose 4 modes de jeu inclusifs :<br><br><li class="tabulation"><b>Classique :</b> Mode principal jouable entièrement sans support visuel grâce au guidage audio spatialisé</li><br><li class="tabulation"><b>Rétro :</b> Fidèle à l’expérience d’arcade originelle enrichie d’options d’accessibilité</li><br><li class="tabulation"><b>Bonus :</b> Mode défi intégrant des modificateurs aléatoires dynamiques</li><br><li class="tabulation"><b>Zen :</b> Mode sans défaite favorisant une prise en main détendue</li><br><br>L’ensemble des menus a également été conçu avec une ergonomie adaptée (boutons surdimensionnés à contraste élevé et synthèse sonore annonçant chaque action).',
      'p7.block3': 'Ce projet a mobilisé trois axes majeurs d’ingénierie :<br><br><li class="tabulation"><b>Unity & C# :</b> Programmation audio spatialisée, architecture UI/UX accessible et gestion du HUD</li><br><li class="tabulation"><b>Éco-conception (INR Green IT) :</b> Optimisation stricte des assets et de la boucle de rendu pour minimiser l’empreinte CPU/GPU</li><br><li class="tabulation"><b>Conception Inclusive :</b> Recherche centrée utilisateur pour ouvrir le jeu vidéo à un public malvoyant</li>',
      'p7.img3': 'Image représentant une partie dans le mode bonus du jeu',
      'p7.conclusion': 'TetraBlock démontre qu’accessibilité universelle et sobriété logicielle peuvent être intégrées nativement au cœur d’un projet vidéoludique.<br>L’application répond pleinement aux exigences d’inclusion fixées et ouvre des perspectives intéressantes comme l’ajout de commandes vocales.',

      // Project 8: Encyclopédie Harry Potter
      'p8.brand': 'Encyclopédie Harry Potter',
      'p8.h1': 'Conception d’une Encyclopédie Web Interactive sur l’Univers de Harry Potter',
      'p8.block1': 'Réalisé dans le cadre de ma formation web, ce projet consistait à développer une application Single-Page moderne avec <b>Vue.js</b> et <b>Vite</b>.<br><br>L’objectif était de concevoir une encyclopédie interactive explorant l’univers de Harry Potter en consommant une API REST externe (films, personnages, livres, sorts et potions).',
      'p8.img1': 'Image représentant l’accueil du site web',
      'p8.img2': 'Image représentant l’utilisation de la barre de recherche',
      'p8.block2': 'Le développement s’est articulé autour de plusieurs briques frontend modernes :<br>Configuration d’un environnement modulaire ultra-rapide sous Vite.<br>Création de composants réactifs Vue.js consommant de manière asynchrone les endpoints de l’API externe.<br>Mise en place d’un système de pagination dynamique pour optimiser les temps de chargement et le rendu DOM, couplé à une barre de recherche instantanée.',
      'p8.block3': 'Ce projet m’a permis d’approfondir le développement frontend réactif avec Vue.js et Vite, la consommation d’APIs RESTful, la gestion d’état asynchrone ainsi que le design responsive multi-écrans en CSS moderne.',
      'p8.img3': 'Image représentant l’affichage du système de pagination',
      'p8.conclusion': 'Cette réalisation a consolidé ma maîtrise des frameworks JavaScript modernes et des bonnes pratiques UX (recherche temps réel, pagination performante et architecture par composants réutilisables), aboutissant à un résultat fluide et complet.',

      // Plan du site (Sitemap)
      'sitemap.h1': 'Plan du site',
      'sitemap.about': 'Présentation – Romain Malosse',
      'sitemap.skills': 'Mes compétences & certifications',
      'sitemap.projects': 'Projets',
      'sitemap.p9': 'ZzaZzam – Moteur C++ d’empreinte acoustique & reconnaissance musicale',
      'sitemap.p10': 'Big Data & NoSQL – MongoDB, Redis, ElasticSearch 8, k6 & Grafana',
      'sitemap.p11': 'Angular & Sécurité OIDC – Application Angular 22, Keycloak, RBAC & Zod',
      'sitemap.p1': 'ASCII Art – Logiciel C++ de conversion d’images',
      'sitemap.p2': 'Refonte de site – Recueil des besoins clients & UX',
      'sitemap.p3': 'Comparaison algorithmique – Benchmark d’algorithmes de tri',
      'sitemap.p4': 'Remindr – Application web collaborative de rappels',
      'sitemap.p5': 'DreadCastle – Escape Game 3D procédural sur Unity',
      'sitemap.p6': 'Platformer 2D – Jeu de plateforme sur Unity',
      'sitemap.p7': 'TetraBlock – Jeu vidéo accessible & éco-conçu',
      'sitemap.p8': 'Encyclopédie Harry Potter – Application Vue.js & Vite',
      'sitemap.nr': 'Numérique responsable (Green IT)',
      'sitemap.parcours': 'Mon Parcours (Formation & Expérience)',
      'sitemap.contact': 'Contact',
      'sitemap.self': 'Plan du site',
      'sitemap.legal': 'Mentions légales',

      // Mentions légales (Legal Notice)
      'legal.h1': 'Mentions Légales',
      'legal.ownerTitle': '<strong>Propriétaire du site :</strong>',
      'legal.ownerBody': 'Nom : Romain Malosse<br>Adresse : Le Puy-en-Velay / Clermont-Ferrand, France<br>Email : romain.malosse43@icloud.com<br>Téléphone : +33 6 03 26 48 48',
      'legal.hostTitle': '<strong>Hébergement :</strong>',
      'legal.hostBody': 'Nom de l’hébergeur : GitHub Pages (GitHub, Inc.)<br>Adresse : 88 Colin P. Kelly Jr St, San Francisco, CA 94107, États-Unis<br>Contact / Support : <a href="https://support.github.com" target="_blank" rel="noopener noreferrer">https://support.github.com</a>',
      'legal.devTitle': '<strong>Développement :</strong>',
      'legal.devBody': 'Nom : Romain Malosse<br>Adresse : Le Puy-en-Velay / Clermont-Ferrand, France<br>Email : romain.malosse43@icloud.com<br>Téléphone : +33 6 03 26 48 48',
      'legal.termsTitle': '<strong>Conditions d’utilisation :</strong>',
      'legal.termsBody': 'L’utilisation de ce site est soumise aux lois et règlements en vigueur. En accédant à ce site, vous acceptez les présentes conditions d’utilisation.',
      'legal.gdprTitle': '<strong>Protection des données personnelles :</strong>',
      'legal.gdprBody': 'Les informations recueillies sur ce site me sont uniquement destinées afin de vous répondre et ne seront pas partagées avec des tiers sans votre consentement. Elles sont soumises à la loi « Informatique et Libertés » du 6 janvier 1978 modifiée et au Règlement Général sur la Protection des Données (RGPD) du 27 avril 2016. Vous disposez d’un droit d’accès, de rectification et de suppression des données vous concernant en me contactant à l’adresse suivante : romain.malosse43@icloud.com.',
      'legal.ipTitle': '<strong>Propriété intellectuelle :</strong>',
      'legal.ipBody': 'Tous les contenus présents sur ce site (textes, images, captures, logos, code source) sont protégés par le droit d’auteur. Toute reproduction, distribution, modification ou utilisation de ces contenus sans autorisation préalable est interdite.',
      'legal.liabilityTitle': '<strong>Responsabilité :</strong>',
      'legal.liabilityBody': 'Je ne saurais être tenu responsable des dommages directs ou indirects résultant de l’utilisation de ce site ou de l’impossibilité d’y accéder.'
    },

    en: {
      // Page Titles
      'title.index': 'Romain MALOSSE – Software Engineer Portfolio',
      'title.p1': 'ASCII Art Project – C++ Image Processing',
      'title.p2': 'Website Redesign & UX Requirements Project',
      'title.p3': 'Algorithm Comparison Project – C++ Benchmark',
      'title.p4': 'RemindR Project – Node.js Web Application',
      'title.p5': 'DreadCastle Project – Procedural 3D Unity Game',
      'title.p6': '2D Platformer Project – Unity & C#',
      'title.p7': 'TetraBlock Project – Accessible & Eco-Designed Game',
      'title.p8': 'Harry Potter Encyclopedia Project – Vue.js & Vite',
      'title.p9': 'ZzaZzam Project – C++ Acoustic Fingerprinting & Music Recognition',
      'title.p10': 'Big Data & NoSQL Project – MongoDB, Redis, ElasticSearch & k6',
      'title.p11': 'Secure Angular Project – Keycloak OIDC, RBAC & Zod',
      'title.sitemap': 'Sitemap – Romain Malosse Portfolio',
      'title.legal': 'Legal Notice – Romain Malosse Portfolio',

      // Settings menu
      'settings.title': 'Settings',
      'settings.selectColor': 'Theme Color',

      // Main Navbar
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.p9': 'ZzaZzam (C++ & DSP)',
      'nav.p10': 'Big Data & NoSQL (Docker)',
      'nav.p11': 'Angular & OIDC Security',
      'nav.p1': 'ASCII Art',
      'nav.p2': 'Website Redesign',
      'nav.p3': 'Algorithm Comparison',
      'nav.p4': 'Remindr',
      'nav.p5': 'DreadCastle',
      'nav.p6': '2D Platformer',
      'nav.p7': 'TetraBlock',
      'nav.p8': 'Harry Potter Encyclopedia',
      'nav.nr': 'Green IT',
      'nav.parcours': 'Background',
      'nav.contact': 'Contact',

      // Hero
      'hero.welcome': 'Welcome',
      'hero.iam': 'I\'m <b class="fg-theme">Romain</b> Malosse',
      'hero.role': 'Software Engineer Apprentice | Seeking Summer 2027 SWE / SRE Internship (Jun – Aug)',

      // About
      'about.badge': 'About Me',
      'about.heading': 'Computer Science Engineering Student (ISIMA) & Software / Data Apprentice',
      'about.bio': 'I am pursuing a <b>Master of Engineering in Computer Science at ISIMA – Clermont Auvergne INP</b> (Apprenticeship track) while working as a <b>Data &amp; Statistical Analyst – Automation Platform Apprentice at CAF de la Haute-Loire</b>. Holding a <b>Bachelor of Technology (BUT) in Computer Science</b> (Computer Graphics &amp; Green IT) and backed by a year as a <b>C++ / Direct2D Software Engineer Apprentice at Logapro</b>, I build high-performance software spanning low-level C++ systems, scalable data pipelines, and modern web applications. I am currently seeking a <b>Summer 2027 SWE / SRE Internship (June – August)</b>.',
      'about.location': '<b>Location:</b> Le Puy-en-Velay / Clermont-Ferrand, France',
      'about.education': '<b>Current Degree:</b> Master of Engineering in CS, ISIMA – Clermont Auvergne INP (2025 – 2028)',
      'about.languages': '<b>Languages:</b> French (Native), English (B2), Spanish (A2)',
      'about.mobility': '<b>Mobility:</b> Clean B Driver’s License &amp; Personal Vehicle',
      'about.viewCv': 'View Resume',
      'about.contactBtn': 'Contact Me',

      // CV Modal
      'cv.modalTitle': 'Resume Preview',
      'cv.chooseLang': 'Choose Resume Language',
      'cv.fr': 'French',
      'cv.en': 'English',
      'cv.download': 'Download Resume (PDF)',

      // Skills
      'skills.badge': 'Technical Skills',
      'skills.hint': 'Click on any skill marked with "+" to see concrete engineering projects and achievements.',
      'skills.pro': 'Technical Stack',
      'skills.personal': 'Soft Skills & Certifications',
      'skills.cat.languages': 'Languages',
      'skills.cat.systems': 'Systems, Security & Backend',
      'skills.cat.frontend': 'Frontend & Web',
      'skills.cat.data': 'Big Data, NoSQL & Analytics',
      'skills.cat.devops': 'DevOps, Observability, SQL & 3D',
      'skills.cert.title': 'Cybersecurity & Green IT Certifications',
      'skills.cert.desc': 'Certified in <b>CyberEdu (ANSSI Cybersecurity)</b> and <b>INR (Sustainable IT / Green IT)</b>, embedding security-by-design and software eco-design into every system I build.',
      'skills.soft1.title': 'Analytical Mindset & Composure',
      'skills.soft1.desc': 'Honed through competitive logic games like chess, algorithmic analysis, and low-level C++ optimization, I approach complex debugging methodically.',
      'skills.soft2.title': 'Autonomy & End-to-End Ownership',
      'skills.soft2.desc': 'Experienced in driving production engineering initiatives end-to-end—from migrating an industrial Direct2D rendering engine at Logapro to building Databricks ETL pipelines at CAF.',
      'skills.soft3.title': 'Full-Stack & Systems Curiosity',
      'skills.soft3.desc': 'Passionate across the entire computing stack, continuously exploring audio Digital Signal Processing (DSP), GPU acceleration, distributed systems, and Cloud Data Engineering.',
      'skills.soft4.title': 'Teamwork & Stakeholder Communication',
      'skills.soft4.desc': 'Strengthened through on-site industrial software deployments across client facilities (Logapro), serving as Agile Scrum Master, and partnering with executive leadership (CAF).',

      // Skill Modals
      'modal.cpp.title': 'C++ & Systems Engineering',
      'modal.cpp.body': 'Strong command of <b>modern C++</b> demonstrated by architecting the <b>ZzaZzam</b> acoustic recognition engine (asynchronous <b>Boost.Asio / Boost.Beast</b> networking, <b>libpqxx</b> PostgreSQL driver, time-offset DSP cross-correlation), spearheading the industrial rendering migration from GDI+ to GPU-accelerated <b>Direct2D</b> with in-memory SVG caching at Logapro, and building an ASCII Art image converter.',
      'modal.python.title': 'Python & Scientific Computing',
      'modal.python.body': 'Daily production use of <b>Python (PySpark)</b> at CAF to engineer scalable ETL data pipelines on Databricks, alongside mathematical modeling projects such as an interactive "predator-prey" ecosystem simulation (<a href="https://www.linkedin.com/feed/update/urn:li:activity:7275167596809785344/" target="_blank" rel="noopener noreferrer">view on LinkedIn</a>).',
      'modal.data.title': 'Databricks, PySpark & Power BI',
      'modal.data.body': 'Engineering scalable <b>Databricks and PySpark ETL pipelines</b> at CAF de la Haute-Loire, paired with automated real-time <b>Power BI</b> executive dashboards and <b>Power Automate</b> workflows for financial tracking and decision support.',
      'modal.react.title': 'React & Web Audio API',
      'modal.react.body': 'Built the interactive <b>ZzaZzam</b> frontend client in <b>React</b> leveraging the browser <b>Web Audio API</b> for live PCM microphone capture and streaming to a Node.js gateway and C++ DSP backend.',
      'modal.php.title': 'PHP & Microservice Architecture',
      'modal.php.body': 'Developed a secure cloud drive microservice in <b>PHP</b> (<b>Drive Manager</b> at Logipro) handling distributed file storage, permissions, and metadata synchronization using <b>DDD, TDD, and BDD</b> practices.',
      'modal.htmlcss.title': 'HTML5 & CSS3',
      'modal.htmlcss.body': 'Proficient in modern HTML5 and CSS3 (Flexbox, Grid, responsive layouts, and web accessibility) applied across this bilingual portfolio and multiple web applications.',
      'modal.sql.title': 'SQL & Database Engineering',
      'modal.sql.body': 'Designing and optimizing relational (<b>PostgreSQL, MySQL</b>) and NoSQL (<b>MongoDB</b>) databases—including an inverted acoustic-hash index queried via C++ <code>libpqxx</code> for <b>ZzaZzam</b> and Prisma ORM schemas for <b>RemindR</b>.',
      'modal.3dsmax.title': '3D Modeling – 3ds Max',
      'modal.3dsmax.body': 'Hands-on experience with Autodesk 3ds Max during my Computer Graphics track, creating detailed 3D models and assets (butterfly, shark, urban lighting).',
      'modal.unity.title': 'Unity Engine & C#',
      'modal.unity.body': 'Proficient in <b>C#</b> and <b>Unity</b> across multiple games: <b>TetraBlock</b> (eco-designed puzzle game with spatial audio cues for visually impaired players), <b>DreadCastle</b> (procedural 3D horror Escape Game), and a 2D action-platformer.',
      'modal.vuejs.title': 'Vue.js, Nuxt.js & Vite',
      'modal.vuejs.body': 'Proficient with Vue.js, Nuxt.js, and Vite through developing a REST API-powered encyclopedia of the Harry Potter universe and a dietary/nutrition tracking web assistant.',
      'modal.nodejs.title': 'Node.js & Express',
      'modal.nodejs.body': 'Building scalable backends and gateways with <b>Node.js and Express</b>—including the low-latency API gateway for <b>ZzaZzam</b> and the collaborative MVC web application <b>RemindR</b> (Prisma & MySQL).',
      'modal.bigdata.title': 'Big Data, NoSQL & Observability',
      'modal.bigdata.body': 'Orchestrated an <b>11-container Docker Compose</b> polyglot NoSQL stack across <b>50,017 documents</b>: <b>MongoDB</b> primary document store, two-tier <b>Redis 7</b> caching with O(1) versioned invalidation, <b>ElasticSearch 8 &amp; Kibana</b> full-text engine (French stemming &amp; fuzziness), and load testing via <b>k6, InfluxDB, and Grafana</b> (-30.4% median latency at 60 VUs).',
      'modal.angular.title': 'Angular 22, Keycloak (OAuth2 / OIDC) & Zod',
      'modal.angular.body': 'Engineered a secure school-management web application in <b>Angular 22</b> (100% <b>Signals</b> reactivity, Standalone Components, <b>Angular Material</b>) featuring <b>Keycloak OpenID Connect / OAuth2</b> authentication, Role-Based Access Control (<b>RBAC &amp; CanActivateFn</b>), strict runtime payload validation with <b>Zod 4</b>, and custom structural directives &amp; pipes.',

      // Projects section on index
      'projects.badge': 'Projects',
      'projects.filter.all': 'All',
      'projects.filter.software': 'Systems & Software',
      'projects.filter.web': 'Web',
      'projects.filter.games': 'Video Games',
      'projects.filter.analysis': 'Analysis & UX',
      'projects.card9.title': 'ZzaZzam',
      'projects.card9.desc': 'C++ Acoustic Fingerprinting & Music Recognition Engine (Boost.Asio, DSP, React)',
      'projects.card10.title': 'Big Data & NoSQL',
      'projects.card10.desc': 'MongoDB, Redis, ElasticSearch 8, k6 & Grafana stack on Docker Compose',
      'projects.card11.title': 'Angular & OIDC Security',
      'projects.card11.desc': 'Secure Angular 22 app with Keycloak (OAuth2/OIDC), RBAC & Zod',
      'projects.card1.title': 'ASCII Art',
      'projects.card1.desc': 'C++ image processing & ASCII conversion software',
      'projects.card2.title': 'Website Redesign',
      'projects.card2.desc': 'Client requirements gathering, UX personas & information architecture',
      'projects.card3.title': 'Algorithm Comparison',
      'projects.card3.desc': 'C++ sorting algorithm performance & complexity benchmark',
      'projects.card4.title': 'Remindr',
      'projects.card4.desc': 'Collaborative group & reminder web app (Node.js, Express, Prisma)',
      'projects.card5.title': 'DreadCastle',
      'projects.card5.desc': 'Procedural 3D horror Escape Game (Unity / C#)',
      'projects.card6.title': '2D Platformer',
      'projects.card6.desc': '2D action-platformer game built with Unity',
      'projects.card7.title': 'TetraBlock',
      'projects.card7.desc': 'Accessible & eco-designed puzzle game for visually impaired players (Unity/C#)',
      'projects.card8.title': 'Harry Potter Encyclopedia',
      'projects.card8.desc': 'Interactive Vue.js & Vite web encyclopedia powered by REST API',

      // Responsible Digital (NR)
      'nr.badge': 'Green IT & Sustainable Computing',
      'nr.text': '<br><b>Sustainable computing (Green IT)</b> is a <b>core pillar of my engineering background</b>, initiated during my Computer Graphics &amp; Eco-Design specialization at IUT Clermont-Auvergne to align software performance with environmental responsibility. I hold the <b>INR certification</b> (Institut du Numérique Responsable), validating my command of Green IT standards. You can view <b>my certificate</b> by clicking <a href="assets/img/Main_Page/Certificat_INR.pdf" target="_blank" rel="noopener noreferrer">here</a>.<br><br>In this spirit, I <b>participated in the "2tonnes" interactive climate simulation</b>, exploring individual and collective levers required to reach a sustainable <b>carbon footprint of 2 tonnes per year</b> by 2050.<br><br>I also completed multiple <b>"Digital Collage" (Fresque du Numérique)</b> and <b>"Climate Fresk"</b> workshops both at university and during my corporate internship at Logipro. Examining the full hardware and software lifecycle—from raw-material extraction to end-of-life recycling and CPU/GPU optimization—reinforces my commitment to <b>engineering lean, resource-efficient, and sustainable software</b>.',
      'nr.img1.caption': 'Climate Fresk workshop completed at Logipro',
      'nr.img1.fancybox': '<h5 class=\'fg-theme\'>Climate Fresk</h5> <p>Climate Fresk workshop completed at Logipro</p>',
      'nr.img2.caption': 'Digital Collage (Fresque du Numérique) workshop completed at Logipro',
      'nr.img2.fancybox': '<h5 class=\'fg-theme\'>Digital Collage</h5> <p>Digital Collage (Fresque du Numérique) workshop completed at Logipro</p>',

      // Parcours
      'parcours.badge': 'Background',
      'parcours.edu.heading': 'Education',
      'parcours.edu0.date': '2025 - 2028',
      'parcours.edu0.title': 'MASTER OF ENGINEERING IN COMPUTER SCIENCE (APPRENTICESHIP)',
      'parcours.edu0.place': 'ISIMA – Clermont Auvergne INP (FISA Curriculum), Clermont-Ferrand, France',
      'parcours.edu0.desc': 'Relevant Coursework: Operating Systems, Algorithms & Graphs, Digital Signal Processing (DSP), Secure Networking, Cryptology.',
      'parcours.edu1.date': '2022 - 2025',
      'parcours.edu1.title': 'BACHELOR OF TECHNOLOGY (BUT) IN COMPUTER SCIENCE',
      'parcours.edu1.place': 'IUT Clermont-Auvergne, Le Puy-en-Velay, France',
      'parcours.edu1.desc': 'Application Development Track | Focus: Computer Graphics, 3D Simulation, Visual Algorithms & Software Eco-Design (Green IT).',
      'parcours.edu2.date': '2019 - 2022',
      'parcours.edu2.title': 'FRENCH BACCALAUREATE (HIGH SCHOOL DIPLOMA) <h6>(WITH HONORS)</h6>',
      'parcours.edu2.place': 'Simone Weil Public High School, Le Puy-en-Velay, France',
      'parcours.edu2.desc': 'Majors in Computer Science (NSI) and Mathematics.<br>Electives in Biotechnology and graph-based behavioral study of Physarum polycephalum (Blob) with CNES.',
      'parcours.exp.heading': 'Work Experience',
      'parcours.exp0.date': '2025 - 2028',
      'parcours.exp0.title': 'Data & Statistical Analyst – Automation Platform',
      'parcours.exp0.place': 'CAF de la Haute-Loire, Le Puy-en-Velay, France (Apprenticeship)',
      'parcours.exp0.desc': 'Engineer scalable ETL pipelines using <b>Databricks</b> and <b>PySpark</b>, deploy automated real-time <b>Power BI</b> dashboards for executive leadership, and architect financial tracking workflows in <b>Power Automate</b>.',
      'parcours.exp1.date': '2024 - 2025',
      'parcours.exp1.title': 'Software Engineer',
      'parcours.exp1.place': 'Logapro (CATS Industrial Supervision), Bourgoin-Jallieu, France (Apprenticeship)',
      'parcours.exp1.desc': 'Spearheaded the C++ migration of the industrial supervision rendering engine from GDI+ to GPU-accelerated <b>Direct2D</b>, implemented in-memory <code>.svg</code> asset caching, and conducted on-site client deployments.',
      'parcours.exp2.date': 'Apr - Jun 2024',
      'parcours.exp2.title': 'Software Engineer Intern',
      'parcours.exp2.place': 'Logipro (Cloud Storage Platform), Le Puy-en-Velay, France (Internship)',
      'parcours.exp2.desc': 'Developed <b>Drive Manager</b>, a secure PHP cloud drive microservice managing distributed file storage, permissions, and metadata sync using <b>DDD, TDD, and BDD</b> practices.',

      // Contact
      'contact.badge': 'Contact',
      'contact.heading': 'Get in Touch',
      'contact.name': 'Your Name',
      'contact.email': 'Email Address',
      'contact.subject': 'Subject',
      'contact.message': 'Enter your message here...',
      'contact.send': 'Send Message',
      'contact.alertEmpty': 'Please fill in all fields before sending your message.',
      'contact.alertEmail': 'Please enter a valid email address.',
      'contact.alertError': 'A network error occurred while sending. Please email me directly at romain.malosse43@icloud.com.',
      'contact.alertSuccess': 'Your message has been sent directly! I will get back to you shortly.',

      // Footer
      'footer.whereQuestion': 'Where to find me?',
      'footer.where': 'Where to find me',
      'footer.follow': 'Follow me',
      'footer.contact': 'Contact me',
      'footer.sitemap': 'Sitemap',
      'footer.legal': 'Legal Notice',
      'footer.copyright2026': 'Copyright ©2026 Romain Malosse. All rights reserved.',
      'footer.portfolioTitle': 'Romain MALOSSE Portfolio',

      // Common Project / Annex Navbar & Buttons
      'proj.prev': '<i class="fas fa-arrow-left"></i> previous',
      'proj.center': 'projects',
      'proj.next': 'next <i class="fas fa-arrow-right"></i>',
      'proj.closeTooltip': 'Close project details',
      'proj.downloadZip': '<i class="fas fa-download"></i> Download Project (.zip)',
      'proj.viewGithub': '<i class="fab fa-github"></i> View on GitHub',
      'proj.viewGitlab': '<i class="fab fa-gitlab"></i> View on GitLab',
      'annex.backHome': 'Back to home',
      'annex.brand.sitemap': 'Sitemap',
      'annex.brand.legal': 'Legal Notice',

      // Project 9: ZzaZzam
      'p9.brand': 'ZzaZzam',
      'p9.h1': 'ZzaZzam – C++ Acoustic Fingerprinting & Music Recognition Engine (DSP)',
      'p9.block1': 'Engineered at <b>ISIMA (January – June 2026)</b>, <b>ZzaZzam</b> is a distributed Shazam-like acoustic recognition engine built to identify songs in under a second, even under heavy background noise.<br><br>At its core lies Digital Signal Processing (<b>DSP</b>): incoming audio is segmented into overlapping frames via a Short-Time Fourier Transform (<b>STFT</b>) to extract a constellation map of high-energy local spectral peaks.<br><br>Each anchor peak is combinatorially paired with neighboring target-zone peaks into compact hashes <code>h = (f1, f2, Δt)</code>, achieving high compression and strong resilience against ambient distortion.',
      'p9.img1': 'STFT Spectrogram & combinatorial acoustic peak hash pairing (f1, f2, Δt)',
      'p9.img2': 'Distributed architecture: React Client (Web Audio API), Node.js Gateway, C++ Engine & PostgreSQL',
      'p9.block2': 'The system architecture bridges modern browser audio capture with low-latency C++ systems programming:<ul class="project-list"><li><b>High-Performance C++ DSP Engine:</b> Asynchronous server built with <b>Boost.Asio</b> and <b>Boost.Beast</b> executing spectral hashing and querying a PostgreSQL inverted hash index via <b>libpqxx</b>.</li><li><b>Node.js API Gateway:</b> Streamlines audio payload validation, request orchestration, and low-latency communication with the C++ backend.</li><li><b>React Web Client:</b> Interactive frontend leveraging the <b>Web Audio API</b> to capture live microphone PCM samples directly in the browser and display instant track matches.</li></ul>',
      'p9.block3': 'To pinpoint the true song match amidst thousands of candidate hash collisions, the C++ engine performs <b>time-offset cross-correlation</b> across relative offsets <code>Δt = t_database - t_query</code>.<br><br>While random hash collisions scatter uniformly as low-level noise, a true track match produces a <b>sharp, dominant spike</b> in the time-offset histogram—delivering sub-second recognition.<br><br>This project combined asynchronous C++ networking, low-level SQL index tuning, audio DSP, and full-stack React / Node.js integration.',
      'p9.img3': 'Time-offset cross-correlation histogram isolating a confirmed match in under one second',
      'p9.conclusion': '<b>ZzaZzam</b> brings together high-performance C++ systems engineering and modern distributed web architecture.<br>Designing the entire pipeline end-to-end—from browser PCM capture via Web Audio API down to Boost.Asio/Beast networking and PostgreSQL inverted indexing—enabled sub-second, noise-resilient audio recognition.',

      // Project 10: Big Data & NoSQL
      'p10.brand': 'Big Data & NoSQL',
      'p10.h1': 'Big Data & Polyglot NoSQL Architecture: MongoDB, Redis, ElasticSearch 8 & k6 Load Benchmarking',
      'p10.block1': 'Engineered during my 2<sup>nd</sup> year at <b>ISIMA</b>, this project orchestrates an <b>11-container polyglot NoSQL architecture via Docker Compose</b> to store, accelerate, and index an Open Data catalog of <b>50,017 historical manuscripts</b>:<ul class="project-list"><li><b>MongoDB (Primary Document Store):</b> Full BSON CRUD lifecycle, <code>ObjectId</code> normalization, and server-side pagination (100 docs/page), cutting network payload size by <b>99%</b> (74 KB vs. 12.3 MB of unpaginated HTML).</li><li><b>Redis 7 (Two-Tier In-Memory Cache):</b> Raw HTML short-circuiting (<code>tp:html:v{version}:page:{p}</code>) bypassing both MongoDB and Twig on cache hits, paired with <b>atomic O(1) cache invalidation</b> via version-key incrementing (<code>INCR tp:list:version</code>) to eliminate <i>Cache Thrashing</i>.</li><li><b>Observability &amp; Load Testing (k6, InfluxDB, Grafana):</b> Benchmarked under <b>60 concurrent Virtual Users (VUs)</b>, Redis caching reduced <b>median latency by -30.4%</b> (637 ms vs. 916 ms) and boosted <b>throughput by +21.3%</b> with a <b>0.00% error rate</b>.</li></ul>',
      'p10.img1': '11-service Docker Compose architecture and k6 / Grafana benchmark gains on 50,017 documents (60 VUs)',
      'p10.img2': 'Typo-tolerant full-text search ("Paskal" instantaneously retrieves all 30 manuscripts by "Blaise Pascal")',
      'p10.block2': 'To deliver sub-second full-text search across 50,000 manuscripts without expensive regex scans on MongoDB, we integrated <b>ElasticSearch 8</b>:<ul class="project-list"><li><b>Batch Bulk Indexing:</b> CLI pipeline indexing the entire MongoDB collection in batches of 500 documents via the <code>bulk()</code> API while preserving shared BSON <code>_id</code> keys across engines.</li><li><b>French Linguistic Stemming:</b> Custom <code>french</code> analyzer handling plural/singular stemming, elisions, and diacritics automatically.</li><li><b>Field Boosting &amp; Fuzziness:</b> <code>multi_match</code> DSL queries combining title relevance boosting (<code>titre^2</code>) with automatic Levenshtein typo tolerance (<code>fuzziness: \'AUTO\'</code>).</li></ul>',
      'p10.block3': 'A critical challenge in polyglot distributed systems is maintaining <b>cross-database consistency</b> (CAP theorem trade-offs and application-level synchronization).<br><br>Every write operation (create, update, or delete) atomically coordinates primary persistence in <b>MongoDB</b>, real-time index synchronization in <b>ElasticSearch</b>, targeted document eviction in <b>Redis</b>, and O(1) paginated list invalidation.<br><br>The surrounding admin and observability suite—<b>Kibana Dev Tools</b> for DSL query profiling, <b>ElasticVue</b> for shard health monitoring, <b>Redis Commander</b> for key/TTL inspection, and <b>Grafana / InfluxDB</b> for real-time load telemetry—provides end-to-end operational visibility.',
      'p10.img3': 'Kibana Dev Tools console: profiling a boosted multi_match DSL query executed in 11 ms',
      'p10.conclusion': 'Beyond the intentionally minimalist PHP 8.3 / Twig web frontend, the core engineering value of this project lies in <b>combining specialized NoSQL engines and observability tools</b> inside a containerized distributed environment.<br>It provided hands-on experience diagnosing and solving real production bottlenecks: eliminating <i>Cache Thrashing</i> under concurrent writes, tuning memory footprints, designing O(1) cache invalidation, running bulk indexing pipelines, and validating performance gains empirically with <b>k6, InfluxDB, and Grafana</b>.',

      // Project 11: Angular & OIDC Security
      'p11.brand': 'Angular & OIDC Security',
      'p11.h1': 'Secure Web Application in Angular 22: Keycloak Authentication (OAuth2 / OIDC), RBAC & Zod Validation',
      'p11.block1': 'Developed for the <b>Secure Web Development curriculum at ISIMA</b>, this school-management Single-Page Application (students, courses, grades, and administration) adheres strictly to <b>modern Angular 22 standards</b> (Standalone Components, 100% <b>Signals</b> reactivity via <code>signal()</code> / <code>computed()</code>, native <code>@if</code> / <code>@for</code> control flow, zero deprecated decorators):<ul class="project-list"><li><b>OpenID Connect Identity Federation (Keycloak):</b> Full <i>Authorization Code Flow + PKCE</i> integration via <code>angular-oauth2-oidc</code>, JWT claim hydration, and profile synchronization against the protected <code>/whoami</code> endpoint.</li><li><b>Bearer Token Injection &amp; Error Interception:</b> Automatic <code>Authorization: Bearer &lt;JWT&gt;</code> header attachment on API requests and a functional <code>HttpInterceptorFn</code> normalizing HTTP error payloads (400, 401, 403, 422, 500).</li></ul>',
      'p11.img1': 'OIDC-authenticated Angular Material Dashboard displaying Keycloak claims, live Admin role toggle, and action cards',
      'p11.img2': 'Zod 4 blocking an out-of-range grade submission inline alongside custom Angular pipes (C. Martin, 18.5 / 20)',
      'p11.block2': 'Defensive client-side engineering and reusable Angular primitives were applied across every feature:<ul class="project-list"><li><b>Runtime Schema Validation with Zod 4:</b> Every form validates payloads via <code>safeParse</code> prior to any HTTP dispatch—including a dynamic <code>createGradeFormSchema(maxGrade)</code> ensuring grades never exceed the selected course\'s maximum scale.</li><li><b>Custom Angular Directives:</b> A reactive structural directive <code>*appIfAuthenticated</code> toggling DOM views from auth signals, and a reusable attribute directive <code>appConfirmDelete</code> enforcing explicit user confirmation before destructive actions.</li><li><b>Pure Custom Pipes:</b> <code>studentName</code> (formatting <code>C. Martin</code>) and <code>gradeFormat</code> (rendering grades against each course\'s scale: <code>18.5 / 20</code>, <code>88 / 100</code>).</li></ul>',
      'p11.block3': 'The application implements full <b>Role-Based Access Control (RBAC)</b>.<br><br>An interactive toggle in the top toolbar switches dynamically between <b>Teacher</b> and <b>Administrator</b> privileges via the backend API (<code>PUT /role</code>), updating derived <code>computed()</code> signals in real time to reveal administrative controls.<br><br>Sensitive lazy-loaded routes (<code>loadComponent</code>) are protected by functional <code>CanActivateFn</code> guards (<code>authGuard</code> and <code>adminGuard</code>), blocking unauthorized navigation with <code>401 / 403</code> error feedback and safe URL-tree redirection.',
      'p11.img3': 'Administration portal protected by adminGuard: reactive global KPIs and computed per-course grade averages',
      'p11.conclusion': 'This project brings together modern frontend architecture and web application security best practices: <b>delegated OAuth2 / OpenID Connect authentication (Keycloak)</b>, strict privilege separation (<b>RBAC &amp; functional Route Guards</b>), defensive runtime validation with <b>Zod</b>, and a clean 100% <b>Angular Signals</b> codebase built with <b>TypeScript 6</b> and <b>Angular Material</b>.',

      // Project 1: ASCII Art
      'p1.brand': 'ASCII Art',
      'p1.h1': 'Design of a C++ Image Processing Program to Convert Pictures into ASCII Art',
      'p1.block1': 'The goal of this project was to meet a client\'s specifications by designing a custom command-line application.<br><br>Through this project, I developed a C++ program capable of converting grayscale images into ASCII Art.<br><br>This technique works by replacing each pixel of the original image with a keyboard character selected from a palette defined when launching the program.<br><br>By mapping pixel brightness levels to character density, the program reproduces a faithful text-based representation of the original image.',
      'p1.img1': 'Original image before processing',
      'p1.img2': 'Image converted into ASCII Art by the program',
      'p1.block2': 'For this example, we used the following character palette:<br>"WW" ; "ww" ; "ll" ; "ii" ; "::" ; ",," ; ".."<br><br>Achieving the expected output involved several key steps:<br>First, parsing the original image header and raw pixel buffer to extract its dimensions and per-pixel grayscale intensity.<br>Next, reading and interpreting a customizable palette text file—dynamically adapting quantization thresholds to any palette length.<br>Finally, mapping every grayscale value to its corresponding character pair in the palette.',
      'p1.block3': 'In addition to rendering the output directly in the console, the program generates a text file in parallel storing the full converted ASCII Art image.<br><br>Following the same example as above, here is the resulting text file output:<br><br>To make the tool accessible to any user, interactive console prompts allow specifying the target image and parameters directly.',
      'p1.img3': 'Converted ASCII Art saved as a text file',
      'p1.conclusion': 'This project strengthened my command of low-level binary and text file manipulation in C++.<br>It also introduced me to digital image processing—parsing raw raster formats, extracting pixel luminance values, and quantizing them against a dynamic character palette.',

      // Project 2: Refonte de site
      'p2.brand': 'Website Redesign',
      'p2.h1': 'Website Redesign for a Music & Arts Conservatory – Client Requirements Gathering & UX Analysis',
      'p2.block1': 'This project focused on gathering and analyzing requirements for a client commissioning a new website for the music and arts conservatory of Le Puy-en-Velay, aimed at showcasing its curriculum, cultural events, and the "Ateliers des Arts" venue.<br><br>Acting as project managers within the client-discovery team, our mission was to capture institutional goals and end-user expectations to guide functional and UX architecture.',
      'p2.img1': 'User personas created during our UX study',
      'p2.img2': 'Website information architecture and sitemap',
      'p2.block2': 'Key discovery and UX engineering steps carried out:<br><br><li class="tabulation">Reviewing initial context documents provided by the client</li><br><li class="tabulation">Drafting a structured questionnaire to clarify business objectives</li><br><li class="tabulation">Conducting an in-depth stakeholder interview</li><br><li class="tabulation">Synthesizing context, goals, and constraints into a clear executive summary</li><br><li class="tabulation">Modeling representative end-users through detailed UX personas</li><br><li class="tabulation">Deriving user journeys and accessibility requirements</li><br><li class="tabulation">Benchmarking competing conservatory websites</li><br><li class="tabulation">Running card-sorting workshops to define information hierarchy across the homepage, header, and footer</li><br><li class="tabulation">Delivering formal UX specifications and zoning wireframes</li>',
      'p2.block3': 'Core product management and UX competencies practiced:<br><br><li class="tabulation">Accurate client requirements framing,</li><br><li class="tabulation">Professional writing of questionnaires and functional specifications,</li><br><li class="tabulation">Stakeholder interviewing and active listening,</li><br><li class="tabulation">Competitive benchmarking and UX auditing,</li><br><li class="tabulation">Information architecture (personas, sitemap, zoning),</li><br><li class="tabulation">Stakeholder presentation and public speaking.</li>',
      'p2.img3': 'Homepage zoning wireframe layout',
      'p2.conclusion': 'Combining stakeholder interviews, persona modeling, and competitive benchmarking gave us a comprehensive view of both institutional and visitor needs, enabling well-founded UX decisions and teaching us best practices in product discovery.',

      // Project 3: Comparaison algorithmique
      'p3.brand': 'Algorithm Comparison',
      'p3.h1': 'Performance Benchmarking of Sorting Algorithms Across Different Array Distributions',
      'p3.block1': 'The objective of this project was to implement a C++ benchmarking suite to compare classic and divide-and-conquer sorting algorithms on integer arrays.<br><br>Implemented algorithms include Selection Sort, Bubble Sort, Optimized Bubble Sort, Comb Sort, and QuickSort, alongside additional variants.<br><br>Our goal was to compare theoretical asymptotic complexity against empirical comparison counts across varied input distributions.',
      'p3.img1': 'Console output displaying a sorted array and comparison metrics',
      'p3.img2': 'Generated CSV benchmark table across array distributions',
      'p3.block2': 'Starting from a testing harness with array generators and sort verifiers, we implemented all sorting routines in C++ and derived their theoretical O(n) bounds.<br><br>We automated benchmark campaigns varying array size N from 5 to 500 elements across multiple input distributions (random, sorted, nearly sorted at the start, middle, or end).<br><br>Metrics were automatically exported to a structured CSV file and plotted against theoretical reference curves N² and N·ln(N) to visually confirm asymptotic scaling.',
      'p3.block3': 'Core software engineering and algorithmic skills mobilized:<br><li class="tabulation">Implementing fundamental and divide-and-conquer sorting algorithms</li><br><li class="tabulation">Empirical profiling and asymptotic complexity analysis (time & memory)</li><br><li class="tabulation">Writing modular, efficient C++ code</li><br><li class="tabulation">Automating CSV export for statistical analysis and plotting</li><br><li class="tabulation">Testing across diverse data distributions and edge cases</li><br><li class="tabulation">Verifying algorithmic correctness</li>',
      'p3.img3': 'Performance comparison curves plotting comparisons against array size N',
      'p3.conclusion': 'This project strengthened my rigor in algorithmic complexity analysis and C++ profiling, while underscoring the value of automated correctness assertions and fine-grained dataset sampling.',

      // Project 4: RemindR
      'p4.brand': 'RemindR',
      'p4.h1': 'Collaborative Reminder & Group Management Web Application in Node.js',
      'p4.block1': 'As part of a university software engineering project, a teammate and I built RemindR—a collaborative web platform for managing shared reminders.<br><br>Users can create or join teams and schedule shared tasks and reminders.<br><br>Authenticated users view upcoming deadlines on a unified dashboard, edit or delete group reminders, and mark tasks as completed.',
      'p4.img1': 'RemindR web application home screen',
      'p4.img2': 'Group management interface',
      'p4.block2': 'Built on Node.js and Express following a clean MVC architecture:<br><br><li class="tabulation">Data Access (Model): Prisma ORM for type-safe schema modeling and parameterized queries against MySQL.</li><br><li class="tabulation">Presentation (View): Handlebars templating engine for modular, lightweight HTML views.</li><br><li class="tabulation">Business Logic (Controller): Express controllers managing authentication, group permissions, and real-time task state.</li>',
      'p4.block3': 'We prioritized intuitive UX alongside web security—enforcing route-level authorization checks and parameterized queries to prevent SQL injection and unauthorized access.<br><br>This project strengthened our backend architecture, web security, Git collaboration, and technology-evaluation skills.',
      'p4.img3': 'Reminder creation and management page',
      'p4.conclusion': 'We delivered a secure, full-featured collaborative application meeting every specification, while learning the importance of early dependency-compatibility verification.',

      // Project 5: DreadCastle
      'p5.brand': 'DreadCastle',
      'p5.h1': 'Procedural 3D Horror Escape Game Built with Unity',
      'p5.block1': 'Developed at IUT Clermont-Auvergne using the Agile Scrum framework, DreadCastle is a 3D horror Escape Game in Unity featuring procedural room generation for atmospheric, replayable runs.',
      'p5.img1': 'Starting room of DreadCastle',
      'p5.img2': 'End-game monster encounter',
      'p5.block2': 'Spanning November 2023 to March 2024 across iterative Scrum sprints, we engineered procedural level-assembly algorithms, interactive puzzle mechanics, atmospheric lighting, and a responsive first-person interaction controller.',
      'p5.block3': 'This project sharpened my C# and Unity skills in procedural 3D generation and modular gameplay architecture, while serving as Scrum Master strengthened my sprint-planning and team-leadership abilities.',
      'p5.img3': 'End-of-game victory user interface',
      'p5.conclusion': 'DreadCastle combined procedural algorithms, 3D game engineering, and Agile delivery into a complete playable experience, with clear extensibility for adding new puzzle archetypes.',

      // Project 6: Platformer 2D
      'p6.brand': '2D Platformer',
      'p6.h1': 'Design & Development of a 2D Action-Platformer in Unity',
      'p6.block1': 'Built during my first year at IUT Clermont-Auvergne, this 2D action-platformer served as my hands-on introduction to the Unity engine and object-oriented C# game programming.',
      'p6.img1': 'Level-selection menu at the start of the game',
      'p6.img2': 'In-game pause menu during a level',
      'p6.block2': 'Developed from March to June 2023, featuring 2D physics movement, enemy and boss combat, collectible items, a health HUD, multi-level progression, a save system, sprite animations, and UI menus.',
      'p6.block3': 'Strengthened my command of C# movement controllers, collision detection, animation state machines, and responsive game UI design.',
      'p6.img3': 'In-game interaction with a potion merchant NPC',
      'p6.conclusion': 'A formative milestone in real-time C# programming and game architecture that laid the groundwork for my subsequent Unity projects.',

      // Project 7: TetraBlock
      'p7.brand': 'TetraBlock',
      'p7.h1': 'Accessible & Eco-Designed Video Game for Visually Impaired Players',
      'p7.block1': 'Created in a university team project, <b>TetraBlock</b> is an eco-designed puzzle game inspired by Tetris, engineered from the ground up for visually impaired players.<br><br>Players arrange falling blocks to clear lines using spatial audio cues, distinct sound feedback, and high-contrast UI—making gameplay enjoyable both for low-vision players and completely eyes-free.',
      'p7.img1': 'Accessible settings menu during gameplay',
      'p7.img2': 'High-contrast gameplay mode designed for low-vision players',
      'p7.block2': 'Programmed in C# with Unity, featuring four inclusive game modes:<br><br><li class="tabulation"><b>Classic:</b> Flagship mode playable completely eyes-free via spatial audio guidance</li><br><li class="tabulation"><b>Retro:</b> Faithful arcade experience enhanced with accessibility options</li><br><li class="tabulation"><b>Bonus:</b> Challenge mode with dynamic random modifiers</li><br><li class="tabulation"><b>Zen:</b> Endless stress-free mode where players cannot lose</li><br><br>All menus feature oversized high-contrast controls with audio announcements for seamless independent navigation.',
      'p7.block3': 'Three core engineering pillars:<br><br><li class="tabulation"><b>Unity & C#:</b> Spatial audio programming, accessible UI/UX, and HUD architecture</li><br><li class="tabulation"><b>Software Eco-Design (INR Green IT):</b> Asset and rendering optimization minimizing CPU/GPU load</li><br><li class="tabulation"><b>Inclusive Design:</b> User-centered accessibility innovation for visually impaired gamers</li>',
      'p7.img3': 'Gameplay screenshot from the Bonus mode',
      'p7.conclusion': 'TetraBlock demonstrates how universal accessibility and Green IT eco-design can be natively embedded into game engineering, meeting every inclusion and performance goal.',

      // Project 8: Encyclopédie Harry Potter
      'p8.brand': 'Harry Potter Encyclopedia',
      'p8.h1': 'Interactive Web Encyclopedia of the Harry Potter Universe',
      'p8.block1': 'Built with <b>Vue.js</b> and <b>Vite</b>, this single-page web application provides an interactive encyclopedia of the Harry Potter universe powered by an external REST API (movies, characters, books, spells, and potions).',
      'p8.img1': 'Home page of the Harry Potter Encyclopedia web app',
      'p8.img2': 'Real-time search bar filtering results',
      'p8.block2': 'Engineered with a fast Vite build setup, reactive Vue.js components consuming asynchronous REST endpoints, dynamic pagination to keep DOM rendering fast, and instant search filtering.',
      'p8.block3': 'Strengthened my modern frontend engineering skills across Vue.js, Vite, REST API integration, asynchronous state management, and responsive CSS layouts.',
      'p8.img3': 'Pagination system at the bottom of catalog pages',
      'p8.conclusion': 'Consolidated my command of modern JavaScript frameworks and responsive UX patterns, resulting in a fast, polished single-page application.',

      // Plan du site (Sitemap)
      'sitemap.h1': 'Sitemap',
      'sitemap.about': 'About – Romain Malosse',
      'sitemap.skills': 'Technical Skills & Certifications',
      'sitemap.projects': 'Projects',
      'sitemap.p9': 'ZzaZzam – C++ Acoustic Fingerprinting & Music Recognition Engine',
      'sitemap.p10': 'Big Data & NoSQL – MongoDB, Redis, ElasticSearch 8, k6 & Grafana',
      'sitemap.p11': 'Angular & OIDC Security – Angular 22, Keycloak, RBAC & Zod Web App',
      'sitemap.p1': 'ASCII Art – C++ Image Conversion Software',
      'sitemap.p2': 'Website Redesign – Client Requirements Gathering & UX',
      'sitemap.p3': 'Algorithm Comparison – Sorting Algorithm Benchmark',
      'sitemap.p4': 'Remindr – Collaborative Reminder Web Application',
      'sitemap.p5': 'DreadCastle – Procedural 3D Escape Game in Unity',
      'sitemap.p6': '2D Platformer – Unity Platformer Video Game',
      'sitemap.p7': 'TetraBlock – Accessible & Eco-Designed Video Game',
      'sitemap.p8': 'Harry Potter Encyclopedia – Vue.js & Vite Web App',
      'sitemap.nr': 'Green IT & Sustainable Computing',
      'sitemap.parcours': 'Background (Education & Work Experience)',
      'sitemap.contact': 'Contact',
      'sitemap.self': 'Sitemap',
      'sitemap.legal': 'Legal Notice',

      // Mentions légales (Legal Notice)
      'legal.h1': 'Legal Notice',
      'legal.ownerTitle': '<strong>Website Owner:</strong>',
      'legal.ownerBody': 'Name: Romain Malosse<br>Address: Le Puy-en-Velay / Clermont-Ferrand, France<br>Email: romain.malosse43@icloud.com<br>Phone: +33 6 03 26 48 48',
      'legal.hostTitle': '<strong>Hosting Provider:</strong>',
      'legal.hostBody': 'Host: GitHub Pages (GitHub, Inc.)<br>Address: 88 Colin P. Kelly Jr St, San Francisco, CA 94107, United States<br>Contact / Support: <a href="https://support.github.com" target="_blank" rel="noopener noreferrer">https://support.github.com</a>',
      'legal.devTitle': '<strong>Development:</strong>',
      'legal.devBody': 'Name: Romain Malosse<br>Address: Le Puy-en-Velay / Clermont-Ferrand, France<br>Email: romain.malosse43@icloud.com<br>Phone: +33 6 03 26 48 48',
      'legal.termsTitle': '<strong>Terms of Use:</strong>',
      'legal.termsBody': 'Use of this website is governed by applicable laws and regulations. By accessing and browsing this website, you agree to these terms of use.',
      'legal.gdprTitle': '<strong>Personal Data Protection (GDPR):</strong>',
      'legal.gdprBody': 'Any information submitted through this website is solely intended to allow me to reply to your inquiries and is never shared with third parties without your consent. Data processing complies with the French Data Protection Act ("Informatique et Libertés" of January 6, 1978, as amended) and the EU General Data Protection Regulation (GDPR) of April 27, 2016. You have the right to access, rectify, or request deletion of your personal data by contacting: romain.malosse43@icloud.com.',
      'legal.ipTitle': '<strong>Intellectual Property:</strong>',
      'legal.ipBody': 'All content featured on this website (texts, images, screenshots, logos, and source code) is protected by copyright law. Any reproduction, distribution, modification, or unauthorized use without prior written permission is strictly prohibited.',
      'legal.liabilityTitle': '<strong>Liability Disclaimer:</strong>',
      'legal.liabilityBody': 'The owner cannot be held liable for any direct or indirect damages resulting from the use of this website or temporary inability to access it.'
    }
  };

  function getSavedLanguage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'en' || saved === 'fr' ? saved : 'fr';
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.fr;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-html');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-title');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('title', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-alt');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('alt', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-caption]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-caption');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('data-caption', dict[key]);
        if (window.jQuery) {
          window.jQuery(el).attr('data-caption', dict[key]);
        }
      }
    });

    document.querySelectorAll('.lang-switch .lang-btn').forEach(function (btn) {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    if (typeof window.changeCvLanguage === 'function') {
      window.changeCvLanguage(lang);
    }

    if (window.jQuery) {
      const $grid = window.jQuery('.gridder');
      if ($grid.length && $grid.data('isotope')) {
        $grid.isotope('layout');
      }
      window.jQuery(window).trigger('resize');
    }
  }

  function setLanguage(lang) {
    if (lang !== 'fr' && lang !== 'en') {
      return;
    }
    localStorage.setItem(STORAGE_KEY, lang);
    applyLanguage(lang);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang-switch .lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetLang = btn.getAttribute('data-lang');
        setLanguage(targetLang);
      });
    });

    applyLanguage(getSavedLanguage());
  });

  window.addEventListener('storage', function (event) {
    if (event.key === STORAGE_KEY && (event.newValue === 'fr' || event.newValue === 'en')) {
      applyLanguage(event.newValue);
    }
  });

  window.portfolioI18n = {
    setLanguage: setLanguage,
    getLanguage: getSavedLanguage,
    applyLanguage: applyLanguage
  };
})();
