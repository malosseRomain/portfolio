(function () {
  const STORAGE_KEY = 'portfolio_lang';

  const translations = {
    fr: {
      // Page Titles
      'title.index': 'Portfolio Romain Malosse – Élève-Ingénieur Informatique & Apprenti Data',
      'title.p1': 'Projet ASCII Art – Traitement d’images C++',
      'title.p2': 'Projet Analyse UX & Besoin Client – Conservatoire',
      'title.p3': 'Projet Comparaison algorithmique C++',
      'title.p4': 'Projet RemindR – Application Web Node.js',
      'title.p5': 'Projet DreadCastle – Escape Game 3D Unity',
      'title.p6': 'Projet Platformer 2D – Unity & C#',
      'title.p7': 'Projet TetraBlock – Jeu Accessible & Éco-conçu',
      'title.p8': 'Projet Encyclopédie Harry Potter – Vue.js & Vite',
      'title.p9': 'Projet ZzaZzam – Reconnaissance Musicale C++ & DSP',
      'title.p10': 'Projet Big Data & NoSQL – MongoDB, Redis, ElasticSearch & k6',
      'title.p11': 'Projet Angular Sécurisé – Keycloak OIDC, RBAC & Zod',
      'title.p12': 'Projet CI/CD GitLab & DevOps – Buildah, Docker Multi-Stage & JUnit',
      'title.p13': 'Projet Machine Learning & Géodata DVF – Prédiction Immobilière & SciPy cKDTree',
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
      'nav.allProjects': 'Voir tous les projets',
      'nav.p9': 'ZzaZzam (C++ & DSP)',
      'nav.p10': 'Big Data & NoSQL (Docker)',
      'nav.p13': 'Machine Learning & Géodata DVF',
      'nav.p12': 'CI/CD GitLab & Buildah DevOps',
      'nav.p11': 'Angular & Sécurité OIDC',
      'nav.p1': 'ASCII Art',
      'nav.p2': 'Analyse UX & Besoin Client',
      'nav.p3': 'Comparaison algorithmique',
      'nav.p4': 'Remindr',
      'nav.p5': 'DreadCastle',
      'nav.p6': 'Platformer 2D',
      'nav.p7': 'TetraBlock',
      'nav.p8': 'Encyclopédie Harry Potter',
      'nav.nr': 'Numérique responsable',
      'nav.parcours': 'Parcours',
      'nav.contact': 'Contact',

      // Hero
      'hero.welcome': 'Bienvenue',
      'hero.iam': 'Je suis <b class="fg-theme">Romain</b> Malosse',
      'hero.role': 'Élève-Ingénieur Informatique (ISIMA) & Apprenti Data (CAF) | Recherche Stage Été 2027',

      // About
      'about.badge': 'À propos',
      'about.heading': 'Élève-Ingénieur en Informatique (ISIMA) & Apprenti Data à la CAF',
      'about.bio': 'Élève-ingénieur à l’<b>ISIMA – Clermont Auvergne INP</b>, je suis actuellement <b>Apprenti Data &amp; Automatisation à la CAF de la Haute-Loire</b> (pipelines ETL <b>Databricks / PySpark</b>, pilotage <b>Power BI</b> et <b>Power Automate</b>). Ce poste s’appuie sur un solide bagage en ingénierie logicielle acquis lors de ma précédente alternance en <b>C++ / Direct2D chez Logapro</b>, de mon stage R&amp;D <b>PHP / DDD-TDD-BDD chez Logipro</b> et de mon <b>BUT Informatique Graphique &amp; Éco-conception</b>. Ce qui m’anime au quotidien : transformer des données complexes et des défis systèmes exigeants en <b>solutions fiables, sobres et durables</b> utiles aux équipes métier. Je recherche un <b>stage de 3 mois à l’international ou en ingénierie Data / Logicielle pour l’été 2027 (Juin – Août)</b>.',
      'about.location': '<b>Localisation :</b> Le Puy-en-Velay / Clermont-Ferrand, France',
      'about.education': '<b>Formation actuelle :</b> Diplôme d’Ingénieur ISIMA – Clermont Auvergne INP (2025 – 2028)',
      'about.languages': '<b>Langues :</b> Français (Natif), Anglais (B2), Espagnol (A2)',
      'about.mobility': '<b>Mobilité :</b> Permis B &amp; Véhicule personnel',
      'about.viewCv': 'Voir le CV',
      'about.contactBtn': 'Me contacter',

      // CV Modal (consistent infinitive verbs)
      'cv.modalTitle': 'Aperçu du CV',
      'cv.chooseLang': 'Choisir la langue du CV :',
      'cv.fr': 'Français',
      'cv.en': 'Anglais',
      'cv.download': 'Télécharger le CV (PDF)',

      // Skills
      'skills.badge': 'Compétences',
      'skills.hint': 'Cliquez sur une compétence (« + ») pour découvrir les projets et réalisations associés.',
      'skills.pro': 'Compétences Techniques',
      'skills.personal': 'Ingénierie Projet, Qualités & Certifications',
      'skills.cat.languages': 'Langages',
      'skills.cat.systems': 'Systèmes, Sécurité & Backend',
      'skills.cat.frontend': 'Frontend & Web',
      'skills.cat.data': 'Big Data, NoSQL & Analytics',
      'skills.cat.devops': 'DevOps, Observabilité, SQL & 3D',
      'skills.tag.direct2d': 'Direct2D (Accélération GPU)',
      'skills.tag.greenit': 'Éco-conception & Green IT',
      'skills.cert.title': 'Certifications Cybersécurité (ANSSI) & Green IT (INR)',
      'skills.cert.desc': 'Titulaire des certifications <b>CyberEdu (ANSSI)</b> et <a href="assets/img/Main_Page/Certificat_INR.pdf" target="_blank" rel="noopener noreferrer"><b>INR (Numérique Responsable)</b></a>, j’intègre la sécurité dès la conception (<i>Security by Design</i>) et la sobriété logicielle sur chaque projet.',
      'skills.soft1.title': 'Rigueur & Qualité Logicielle',
      'skills.soft1.desc': 'Rédaction d’un code propre, typé et maintenable (principes SOLID, architecture DDD, tests automatisés TDD/BDD, revues de code Git et documentation technique complète).',
      'skills.soft2.title': 'Pilotage de Projet & Relation Client',
      'skills.soft2.desc': 'Analyse et rédaction de cahiers des charges, planification Agile Scrum (Scrum Master), animation de réunions, déploiements sur sites industriels clients (Logapro) et accompagnement métier (CAF).',
      'skills.soft3.title': 'Esprit Analytique & Diagnostic de Performance',
      'skills.soft3.desc': 'Forgé par l’algorithmique, le profilage CPU/GPU en C++ et la pratique des échecs, j’aborde le débogage et l’optimisation sous charge de systèmes complexes avec méthode et sang-froid.',
      'skills.soft4.title': 'Autonomie & Curiosité Polyvalente',
      'skills.soft4.desc': 'Capacité à piloter des chantiers techniques de bout en bout, du traitement numérique du signal (DSP) et de l’accélération GPU Direct2D jusqu’aux pipelines Big Data et microservices.',

      // Skill Modals (with direct internal project links - maillage interne)
      'modal.cpp.title': 'C++ & Programmation Système',
      'modal.cpp.body': 'Solide maîtrise du <b>C++ moderne</b> à travers l’architecture du moteur de reconnaissance acoustique <a href="html/Project/Project9.html">ZzaZzam</a> (serveur asynchrone <b>Boost.Asio / Boost.Beast</b>, indexation inversée sous PostgreSQL, corrélation croisée DSP), la migration industrielle du moteur de rendu de <b>CATS</b> de GDI+ vers <b>Direct2D</b> avec accélération GPU et cache SVG chez Logapro, ainsi que les projets <a href="html/Project/Project1.html">ASCII Art</a> et <a href="html/Project/Project3.html">Comparaison algorithmique</a>.',
      'modal.python.title': 'Python, Data Science & Calcul Scientifique',
      'modal.python.body': 'Utilisation quotidienne de <b>Python (PySpark)</b> en alternance à la <b>CAF</b> pour l’ingénierie de pipelines de données distribués sous Databricks, conception du pipeline de <b>Machine Learning &amp; Géodata</b> sur 6 457 transactions immobilières (<a href="html/Project/Project13.html">voir le projet DVF &amp; SciPy cKDTree</a>), ainsi qu’une simulation interactive du modèle mathématique « proie-prédateur » (<a href="https://www.linkedin.com/feed/update/urn:li:activity:7275167596809785344/" target="_blank" rel="noopener noreferrer">voir sur LinkedIn</a>).',
      'modal.ml.title': 'Machine Learning & Géodata (Scikit-Learn / SciPy)',
      'modal.ml.body': 'Conception du projet <a href="html/Project/Project13.html">Machine Learning &amp; Géodata DVF</a> sur <b>6 457 transactions immobilières à Clermont-Ferrand</b> : pipeline Open Data (Etalab Geo-DVF, Cerema, Overpass OpenStreetMap), indexation spatiale haute performance de <b>4 772 points d’intérêt</b> par arbres <b>SciPy <code>cKDTree</code></b> (densités à 300 m et 800 m), ingénierie de <b>48 variables</b> et modélisation supervisée par validation croisée 5-Fold (<b>Ridge</b>, <b>Random Forest</b> et <b>HistGradientBoosting</b> atteignant <b>R² = 0,773</b>).',
      'modal.data.title': 'Databricks, PySpark & Power BI',
      'modal.data.body': 'Conception et industrialisation de pipelines <b>ETL scalables sous Databricks et PySpark</b> à la CAF de la Haute-Loire, couplés à des tableaux de bord <b>Power BI</b> automatisés en temps réel et des workflows <b>Power Automate</b> pour le pilotage décisionnel et budgétaire.',
      'modal.react.title': 'React & Web Audio API',
      'modal.react.body': 'Développement du client web de <a href="html/Project/Project9.html">ZzaZzam</a> en <b>React</b> en exploitant la <b>Web Audio API</b> pour la capture et le prétraitement de flux audio PCM en direct depuis le microphone, interfacé avec une passerelle Node.js et le moteur C++.',
      'modal.php.title': 'PHP & Architecture Microservices',
      'modal.php.body': 'Développement en <b>PHP / Symfony</b> du microservice open-source de stockage cloud <b>DriveManager</b> (intégré à la plateforme certifiée eIDAS <b>NextSign</b> chez Logipro, avec persistance <b>Doctrine ORM</b>, API documentée sous <b>Swagger</b> et connecteur <b>Nextcloud</b>) selon les méthodologies <b>DDD, TDD et BDD</b>, ainsi que l’application web du projet <a href="html/Project/Project10.html">Big Data &amp; NoSQL</a> (PHP 8.3 / Twig).',
      'modal.htmlcss.title': 'HTML5 & CSS3',
      'modal.htmlcss.body': 'Maîtrise des standards HTML5 et CSS3 (Flexbox, Grid, design responsive et accessibilité) à travers la conception de ce portfolio bilingue et d’applications web comme <a href="html/Project/Project4.html">RemindR</a>, <a href="html/Project/Project8.html">Encyclopédie Harry Potter</a> et <a href="html/Project/Project11.html">Angular &amp; Sécurité OIDC</a>.',
      'modal.sql.title': 'SQL & Bases de données',
      'modal.sql.body': 'Conception et optimisation de requêtes et schémas relationnels (<b>PostgreSQL, MySQL</b>) : index inversé haute performance d’empreintes acoustiques sous PostgreSQL pour <a href="html/Project/Project9.html">ZzaZzam</a>, modélisation relationnelle via <b>Prisma ORM</b> pour <a href="html/Project/Project4.html">RemindR</a>, persistance <b>Doctrine ORM</b> pour <b>DriveManager</b> chez Logipro, et requêtage analytique à la CAF.',
      'modal.3dsmax.title': 'Modélisation 3D – 3ds Max',
      'modal.3dsmax.body': 'Pratique du logiciel de modélisation et d’animation 3ds Max lors de ma spécialisation en Informatique Graphique à travers la création de plusieurs assets 3D (papillon, requin, mobilier urbain) mobilisés dans mes projets 3D comme <a href="html/Project/Project5.html">DreadCastle</a>.',
      'modal.unity.title': 'Moteur Unity & C#',
      'modal.unity.body': 'Maîtrise de <b>C#</b> et du moteur <b>Unity</b> à travers le développement de trois jeux complets : <a href="html/Project/Project7.html">TetraBlock</a> (jeu inclusif éco-conçu avec audio spatialisé pour joueurs malvoyants), <a href="html/Project/Project5.html">DreadCastle</a> (Escape Game 3D à génération procédurale) et <a href="html/Project/Project6.html">Platformer 2D</a>.',
      'modal.vuejs.title': 'Vue.js, Nuxt.js & Vite',
      'modal.vuejs.body': 'Maîtrise de l’écosystème Vue.js / Nuxt.js / Vite à travers le développement du projet <a href="html/Project/Project8.html">Encyclopédie Harry Potter</a> connecté à une API REST externe (filtrage dynamique et pagination) et d’une application d’assistant nutritionnel.',
      'modal.nodejs.title': 'Node.js & Express',
      'modal.nodejs.body': 'Conception de backends et microservices en <b>Node.js / Express</b> : API Gateway temps réel pour le moteur de reconnaissance musicale <a href="html/Project/Project9.html">ZzaZzam</a>, microservice REST découplé (<code>app.js / server.js</code>) testé sous Jest &amp; Supertest dans <a href="html/Project/Project12.html">CI/CD GitLab &amp; Buildah</a>, et application collaborative MVC <a href="html/Project/Project4.html">RemindR</a> (Prisma &amp; MySQL).',
      'modal.bigdata.title': 'Big Data, NoSQL & Observabilité',
      'modal.bigdata.body': 'Déploiement sur le projet <a href="html/Project/Project10.html">Big Data &amp; NoSQL</a> d’une architecture polyglotte sous <b>Docker Compose (11 conteneurs)</b> sur <b>50 017 documents</b> : stockage primaire <b>MongoDB</b>, cache mémoire à deux niveaux <b>Redis 7</b> avec invalidation O(1), moteur plein texte <b>ElasticSearch 8 &amp; Kibana</b> (stemming français &amp; fuzziness), et benchmarking sous charge via <b>k6, InfluxDB et Grafana</b> (-30,4 % de latence médiane à 60 VUs).',
      'modal.angular.title': 'Angular 22, Material & Keycloak (OAuth2 / OIDC)',
      'modal.angular.body': 'Développement du projet <a href="html/Project/Project11.html">Angular &amp; Sécurité OIDC</a> : application de gestion scolaire en <b>Angular 22</b> (architecture 100 % <b>Signals</b>, Standalone Components, <b>Angular Material</b>) intégrant l’authentification déléguée <b>OpenID Connect / OAuth2 via Keycloak</b> (Authorization Code + PKCE), le contrôle d’accès par rôles (<b>RBAC &amp; CanActivateFn</b>), ainsi que des directives et pipes personnalisés.',
      'modal.js.title': 'JavaScript (ES6+)',
      'modal.js.body': 'Utilisé côté serveur avec <b>Node.js / Express</b> sur <a href="html/Project/Project4.html">RemindR</a> et la passerelle API de <a href="html/Project/Project9.html">ZzaZzam</a>, pour l’écriture des scénarios de tests de montée en charge <b>k6</b> (60 VUs sur 50 000 documents dans <a href="html/Project/Project10.html">Big Data &amp; NoSQL</a>), ainsi que pour l’architecture interactive de ce portfolio bilingue.',
      'modal.ts.title': 'TypeScript',
      'modal.ts.body': 'Mis en œuvre en mode strict (<b>TypeScript 6</b>) sur le projet <a href="html/Project/Project11.html">Angular 22 &amp; Sécurité OIDC</a> : typage fort des modèles métier et des claims JWT <b>OpenID Connect (Keycloak)</b>, couche d’accès générique <code>AbstractApiService&lt;T&gt;</code>, gestion d’état réactive par <b>Signals</b> (<code>signal()</code>, <code>computed()</code>), intercepteurs HTTP fonctionnels (<code>HttpInterceptorFn</code>) et gardes de routes (<code>CanActivateFn</code>).',
      'modal.direct2d.title': 'Direct2D & Accélération GPU (Alternance Logapro)',
      'modal.direct2d.body': 'Pilotage en <b>C++ (DLL interfacées avec WinDev)</b> de la refonte du moteur graphique du superviseur industriel <b>CATS</b> chez <b>Logapro</b>, en migrant d’un rendu CPU <b>GDI+</b> vers l’accélération matérielle GPU <b>Direct2D</b> (API COM <code>ID2D1DeviceContext5</code> / <code>ID2D1SvgDocument</code>) :<br><br>• <b>Cache mémoire SVG (<code>svgCache</code>) :</b> lecture disque unique en RAM (<code>std::vector&lt;BYTE&gt;</code> &amp; <code>SHCreateMemStream</code>) éliminant les accès E/S répétés sur les synoptiques complexes.<br>• <b>Animations vectorielles temps réel :</b> manipulation dynamique du DOM XML des SVG par identifiant (recoloration récursive <code>RecolorSubtree</code>, rotation matricielle interpolée 0–100 %, remplissage progressif de cuves, animations cycliques d’états <code>SVGM</code>).<br>• <b>Zoom/Pan &amp; Hit-Testing :</b> matrice de transformation globale centrée sur le curseur couplée à une matrice inverse projetant fidèlement les clics souris sur les zones logiques quelle que soit l’échelle DPI.<br>• <b>Performance industrielle :</b> profilage sous Visual Studio Profiler (<b>&gt; 50 000 objets SVG animés simultanément à 4 FPS stables</b>, empreinte disque réduite de 50 %) et déploiement sur site client chez <b>Mannesmann Precision Tubes</b>.',
      'modal.rest.title': 'Conception & Intégration d’API REST',
      'modal.rest.body': 'Conception et consommation d’architectures <b>RESTful</b> : développement d’endpoints REST en <b>PHP / Symfony</b> documentés sous <b>Swagger</b> et interfaçage <b>Nextcloud</b> pour <b>DriveManager</b> chez <b>Logipro</b> ; consommation sécurisée par jetons JWT Bearer sur <a href="html/Project/Project11.html">Angular 22 &amp; Sécurité OIDC</a> ; passerelle API REST <b>Node.js</b> pour <a href="html/Project/Project9.html">ZzaZzam</a> ; et intégration d’une API REST externe avec recherche et pagination sur <a href="html/Project/Project8.html">Encyclopédie Harry Potter</a>.',
      'modal.ws.title': 'WebSockets & Flux Temps Réel',
      'modal.ws.body': 'Mise en œuvre de communications bidirectionnelles à faible latence sur la plateforme de reconnaissance musicale <a href="html/Project/Project9.html">ZzaZzam</a> : acheminement asynchrone des flux audio et notification instantanée des correspondances musicales entre l’interface web, la passerelle Node.js et le serveur C++ haute performance bâti sur <b>Boost.Asio</b> et <b>Boost.Beast</b>.',
      'modal.methodology.title': 'DDD, TDD & BDD (Stage R&D Logipro)',
      'modal.methodology.body': 'Mise en pratique rigoureuse de ces trois méthodologies en équipe <b>Agile Scrum</b> (daily stand-ups, revues de sprint, katas quotidiens en <i>Pair-Programming</i>) lors du développement en <b>PHP / Symfony</b> du microservice open-source <b>DriveManager</b> pour la solution de signature électronique certifiée eIDAS <b>NextSign</b> chez <b>Logipro</b> :<br><br>• <b>DDD (Domain-Driven Design) :</b> architecture en 3 couches (<b>Domain</b>, <b>Application</b>, <b>Infrastructure</b>) respectant les principes <b>SOLID</b> et l’inversion de dépendances — <i>Value Objects</i> immuables (<code>FileName</code>, <code>FileContent</code>, <code>Path</code>, <code>FileId</code>), agrégat racine <code>File</code>, langage ubiquitaire partagé sur wiki, et double implémentation de persistance (<code>RepositoryInMemory</code> et <code>RepositoryDoctrine</code>).<br>• <b>TDD (Test-Driven Development) :</b> cycle strict <i>Red → Green → Refactor</i> sous <b>PHPUnit</b>, avec écriture systématique des tests unitaires avant le code métier.<br>• <b>BDD (Behavior-Driven Development) :</b> spécifications fonctionnelles rédigées en langage naturel <b>Gherkin</b> (<i>Given / When / Then</i> &amp; <code>Scenario Outline</code>) et automatisées de bout en bout avec <b>Behat</b>.',
      'modal.vite.title': 'Vite & Outillage Frontend Moderne',
      'modal.vite.body': 'Utilisé comme serveur de développement rapide (rechargement à chaud HMR instantané) et outil de build optimisé par découpage modulaire sur <a href="html/Project/Project8.html">Encyclopédie Harry Potter</a> (Vue.js), le client React de <a href="html/Project/Project9.html">ZzaZzam</a>, ainsi qu’au sein du pipeline de compilation d’<a href="html/Project/Project11.html">Angular 22</a>.',
      'modal.powerautomate.title': 'Power Automate (Alternance CAF)',
      'modal.powerautomate.body': 'Conception et mise en production de flux de travail automatisés sous <b>Microsoft Power Automate</b> en alternance à la <b>CAF de la Haute-Loire</b> : automatisation d’outils de suivi financier et d’allocation budgétaire, notifications métier et synchronisation de données en lien direct avec les tableaux de bord décisionnels <b>Power BI</b> et les pipelines <b>Databricks</b>.',
      'modal.cicd.title': 'Intégration Continue & DevOps (GitLab CI/CD & Buildah)',
      'modal.cicd.body': 'Conception d’une usine logicielle complète sur le projet <a href="html/Project/Project12.html">CI/CD GitLab &amp; Buildah DevOps</a> : builds d’images OCI <i>rootless</i> sans démon privilégié via <b>Buildah</b>, optimisation <b>Docker Multi-Stage Alpine (-87,7 %, de 1,65 Go à 203 Mo)</b>, tests unitaires et E2E automatisés (<b>Jest &amp; Supertest</b>), rapports natifs <b>JUnit XML</b> et gouvernance <b>GitFlow</b> par Merge Request — complétée par les suites automatisées <b>PHPUnit / Behat</b> chez Logipro et le déploiement continu sur <b>GitHub Pages</b>.',
      'modal.databases.title': 'PostgreSQL & MySQL',
      'modal.databases.body': 'Modélisation relationnelle, indexation haute performance et intégration ORM : implémentation sous <b>PostgreSQL</b> d’un index inversé massif d’empreintes acoustiques <code>(f1, f2, Δt)</code> garantissant des recherches sub-seconde pour <a href="html/Project/Project9.html">ZzaZzam</a> ; conception de la base <b>MySQL</b> pilotée par <b>Prisma ORM</b> pour <a href="html/Project/Project4.html">RemindR</a> ; et persistance relationnelle via <b>Doctrine ORM</b> sur <b>DriveManager</b> chez <b>Logipro</b>.',
      'modal.git.title': 'Git, GitHub & GitLab (GitFlow)',
      'modal.git.body': 'Utilisation quotidienne de <b>Git</b> et du workflow <b>GitFlow</b> : gestion de branches fonctionnelles, revues de code par <i>Merge Requests</i> protégées par pipelines CI sur <b>GitLab</b> (<a href="html/Project/Project12.html">CI/CD GitLab &amp; Buildah</a>, <a href="html/Project/Project13.html">Machine Learning &amp; Géodata DVF</a>, <a href="html/Project/Project9.html">ZzaZzam</a>, <a href="html/Project/Project10.html">Big Data &amp; NoSQL</a>, <a href="html/Project/Project11.html">Angular 22 &amp; Sécurité OIDC</a>) ainsi qu’en stage Scrum chez <b>Logipro</b>, et sur <b>GitHub</b> pour mes projets personnels.',
      'modal.greenit.title': 'Numérique Responsable & Éco-conception Logicielle',
      'modal.greenit.body': 'Certifié par l’<b>Institut du Numérique Responsable</b> (<a href="assets/img/Main_Page/Certificat_INR.pdf" target="_blank" rel="noopener noreferrer">voir le certificat INR</a>) et sensibilisé via les ateliers <b>Fresque du Numérique</b>, <b>Fresque du Climat</b> et <b>2tonnes</b>, j’applique concrètement la sobriété et l’accessibilité numérique : réduction de 50 % de l’empreinte disque et déport GPU en C++ Direct2D chez Logapro, baisse de 99 % du volume réseau par pagination et cache Redis O(1) sur <a href="html/Project/Project10.html">Big Data &amp; NoSQL</a>, et conception du jeu éco-conçu accessible aux personnes malvoyantes <a href="html/Project/Project7.html">TetraBlock</a>.',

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
      'projects.card13.title': 'Machine Learning & Géodata DVF',
      'projects.card13.desc': 'Prédiction foncière (6 457 ventes), POIs OpenStreetMap & SciPy cKDTree',
      'projects.card12.title': 'CI/CD GitLab & Buildah DevOps',
      'projects.card12.desc': 'Builds OCI rootless, Multi-Stage (-87,7 %), Jest/Supertest & GitFlow',
      'projects.card11.title': 'Angular & Sécurité OIDC',
      'projects.card11.desc': 'Application Angular 22, Keycloak (OAuth2/OIDC), RBAC & Zod',
      'projects.card1.title': 'ASCII Art',
      'projects.card1.desc': 'Logiciel C++ de traitement et conversion d’images',
      'projects.card2.title': 'Analyse UX & Besoin Client',
      'projects.card2.desc': 'Recueil des besoins clients, personas, arborescence & zoning',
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

      // Responsible Digital (NR) - Structured 3-card pillars + precise captions
      'nr.badge': 'Numérique responsable',
      'nr.card1.title': '1. Certification INR & Sobriété Logicielle',
      'nr.card1.body': 'Initiée lors de ma spécialisation en éco-conception à l’IUT Clermont-Auvergne, ma démarche vise à concilier <b>haute performance</b> et <b>sobriété environnementale</b>. Je suis titulaire de la <b>certification INR</b> (Institut du Numérique Responsable), consultable <a href="assets/img/Main_Page/Certificat_INR.pdf" target="_blank" rel="noopener noreferrer"><b>en cliquant ici (PDF)</b></a>.',
      'nr.card2.title': '2. Ateliers Cycle de Vie & Climat',
      'nr.card2.body': 'Participation active à la simulation <b>« 2tonnes »</b> (trajectoire carbone 2050) ainsi qu’aux ateliers <b>« Fresque du Numérique »</b> et <b>« Fresque du Climat »</b> en formation et chez <b>Logipro</b>, analysant l’impact complet du numérique, de l’extraction minière à la fin de vie matérielle.',
      'nr.card3.title': '3. Applications Concrètes dans mes Projets',
      'nr.card3.body': 'Mise en œuvre directe sur mes réalisations : <b>-50 % d’empreinte disque</b> et cache mémoire évitant les accès E/S répétés en C++ Direct2D (Logapro), <b>-99 % de volume réseau</b> par pagination et cache Redis O(1) (<a href="html/Project/Project10.html"><b>Big Data &amp; NoSQL</b></a>), et éco-conception accessible aux malvoyants (<a href="html/Project/Project7.html"><b>TetraBlock</b></a>).',
      'nr.img1.caption': 'Fresque collaborative des mécanismes climatiques réalisée en équipe au sein de l’entreprise Logipro.',
      'nr.img1.fancybox': '<h5 class=\'fg-theme\'>Fresque du Climat</h5> <p>Fresque collaborative des causes et conséquences du dérèglement climatique réalisée en équipe chez Logipro</p>',
      'nr.img2.caption': 'Cartographie des impacts environnementaux du cycle de vie du numérique et pistes d’éco-conception élaborées chez Logipro.',
      'nr.img2.fancybox': '<h5 class=\'fg-theme\'>Fresque du Numérique</h5> <p>Cartographie des impacts environnementaux du cycle de vie des équipements et logiciels réalisée chez Logipro</p>',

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

      // Footer (no public phone number, consistent First-Last name & question mark)
      'footer.whereQuestion': 'Où me trouver ?',
      'footer.follow': 'Me suivre',
      'footer.contact': 'Me contacter',
      'footer.contactFormLink': 'Formulaire de contact',
      'footer.sitemap': 'Plan du site',
      'footer.legal': 'Mentions légales',
      'footer.copyright2026': 'Copyright ©2026 Romain Malosse. Tous droits réservés.',
      'footer.portfolioTitle': 'Portfolio – Romain Malosse',

      // Common Project / Annex Navbar & Buttons
      'proj.prev': '<i class="fas fa-arrow-left"></i> précédent',
      'proj.center': 'projets',
      'proj.next': 'suivant <i class="fas fa-arrow-right"></i>',
      'proj.closeTooltip': 'Fermer les détails du projet',
      'proj.downloadZip': '<i class="fas fa-download"></i> Télécharger le projet (.zip)',
      'proj.viewGithub': '<i class="fab fa-github"></i> Voir sur GitHub',
      'proj.viewGitlab': '<i class="fab fa-gitlab"></i> Voir sur GitLab',
      'proj.viewReport': '<i class="fas fa-file-alt"></i> Rapports &amp; Étude des Brevets',
      'annex.backHome': 'Revenir à l’accueil',
      'annex.brand.sitemap': 'Plan du site',
      'annex.brand.legal': 'Mentions légales',

      // Project 9: ZzaZzam (Uniform 4-section template + Patent Study & INPI MOOC deliverables)
      'p9.brand': 'ZzaZzam',
      'p9.h1': 'ZzaZzam – Moteur C++ d’Empreinte Acoustique et de Reconnaissance Musicale (DSP)',
      'p9.block1': '<h3 class="project-section-title">Contexte, Étude de Brevets &amp; Objectifs</h3>Réalisé en équipe à l’<b>ISIMA (Janvier – Juin 2026)</b>, <b>ZzaZzam</b> est un moteur distribué de reconnaissance musicale conçu à partir de <b>l’étude approfondie des brevets d’empreinte acoustique</b> (algorithme d’Avery Wang / Shazam) et validé par l’obtention du <b>badge du MOOC Propriété Industrielle &amp; Brevets de l’INPI</b>.<br><br>Après rédaction d’une synthèse algorithmique du brevet, d’un lexique technique anglais spécialisé en <b>DSP &amp; Mathématiques Appliquées</b> et d’un dossier complet de modélisation logicielle, nous avons implémenté l’extraction STFT de constellations de pics spectraux appariés en empreintes combinatoires <code>h = (f1, f2, Δt)</code> ultra-résistantes au bruit.',
      'p9.img1': 'Spectrogramme STFT d’un extrait sonore et appariement combinatoire des pics spectraux en empreintes (f1, f2, Δt).',
      'p9.img2': 'Schéma d’architecture distribuée reliant le client React (Web Audio API), la passerelle Node.js, le serveur C++ et PostgreSQL.',
      'p9.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Analyse de Brevets (INPI) &amp; Modélisation :</b> Décryptage juridique et mathématique du brevet de traitement du signal, certification <b>MOOC INPI Brevet</b> et rédaction du rapport d’architecture logicielle.</li><li><b>Étape 2 – Extraction DSP &amp; Serveur C++ Asynchrone :</b> Fenêtrage de Hann, calcul STFT et serveur haute concurrence <b>Boost.Asio / Boost.Beast</b> interrogeant un index inversé <b>PostgreSQL</b> en quelques millisecondes.</li><li><b>Étape 3 – Passerelle &amp; Capture Web Temps Réel :</b> Orchestration des flux via une API Gateway <b>Node.js</b> et capture microphone PCM directe dans le navigateur en <b>React (Web Audio API)</b>.</li><li><b>Étape 4 – Corrélation Croisée Temporelle :</b> Filtrage des collisions de hash par histogramme des décalages <code>Δt = t_base - t_extrait</code> isolant instantanément le véritable morceau.</li></ul>',
      'p9.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> C++ moderne, Boost.Asio / Boost.Beast, PostgreSQL, React, Web Audio API, Node.js, WebSockets.</li><li><b>Ingénierie &amp; Propriété Industrielle :</b> Lecture et synthèse de brevets techniques internationaux (certification <b>INPI</b>), anglais scientifique DSP, modélisation logicielle et architecture distribuée faible latence sous GitLab.</li><li><b>Qualités humaines développées :</b> Rigueur mathématique et algorithmique, coordination technique en équipe d’ingénieurs et persévérance lors du calibrage de la résistance au bruit.</li></ul>',
      'p9.img3': 'Histogramme de corrélation croisée temporelle faisant émerger un pic franc d’identification en moins d’une seconde.',
      'p9.conclusion': '<h3 class="conclusion-title">Bilan — De la théorie du signal à un moteur distribué temps réel</h3><b>ZzaZzam</b> constitue une synthèse complète entre l’ingénierie système C++ haute performance et le développement web moderne, atteignant notre cible de reconnaissance sub-seconde robuste aux perturbations acoustiques.',

      // Project 10: Big Data & NoSQL
      'p10.brand': 'Big Data & NoSQL',
      'p10.h1': 'Architecture Big Data & Persistance Polyglotte NoSQL : MongoDB, Redis, ElasticSearch 8 & Benchmarking k6',
      'p10.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Réalisé en 2<sup>e</sup> année de cycle ingénieur à l’<b>ISIMA</b>, ce projet met en œuvre une architecture <b>NoSQL polyglotte de 11 conteneurs orchestrés sous Docker Compose</b> afin de stocker, accélérer et indexer un catalogue Open Data de <b>50 017 manuscrits patrimoniaux</b>.<br><br>L’objectif était de dépasser les limites d’une base monolithique en combinant stockage orienté documents, cache mémoire ultra-rapide, moteur de recherche plein texte et observabilité complète sous charge.',
      'p10.img1': 'Topologie Docker Compose à 11 conteneurs et gains de latence (-30,4 %) mesurés sous k6 et Grafana à 60 utilisateurs simultanés.',
      'p10.img2': 'Résultats de recherche plein texte ElasticSearch avec tolérance orthographique (« Paskal » retrouve les 30 ouvrages de « Blaise Pascal »).',
      'p10.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Persistance &amp; Sobriété Réseau (MongoDB) :</b> Modélisation BSON CRUD et pagination serveur (100 documents/page) réduisant le payload réseau de <b>99 %</b> (74 Ko contre 12,3 Mo).</li><li><b>Étape 2 – Cache Mémoire &amp; Invalidation O(1) (Redis 7) :</b> Cache HTML à deux niveaux avec invalidation atomique par clé de version (<code>INCR tp:list:version</code>) éliminant le <i>Cache Thrashing</i>.</li><li><b>Étape 3 – Recherche Linguistique (ElasticSearch 8) :</b> Pipeline d’indexation massive par lots (<i>Bulk API</i>), stemming français et requêtes DSL pondérées (<code>titre^2</code>, <code>fuzziness: AUTO</code>).</li><li><b>Étape 4 – Synchronisation &amp; Benchmarking (k6 / Grafana) :</b> Maintien de la cohérence inter-bases à chaque écriture et validation empirique sous 60 VUs (<b>-30,4 % de latence médiane</b>, <b>+21,3 % de débit</b>, 0 % d’erreur).</li></ul>',
      'p10.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> MongoDB, Redis 7, ElasticSearch 8, Kibana, Docker Compose, k6 (JavaScript), InfluxDB, Grafana, PHP 8.3.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Architecture de données polyglotte, gestion de la cohérence distribuée (théorème CAP), ingénierie de performance et validation par télémétrie.</li><li><b>Qualités humaines développées :</b> Esprit critique face aux métriques réelles, démarche scientifique de diagnostic de goulots d’étranglement et souci d’éco-conception réseau.</li></ul>',
      'p10.img3': 'Console Kibana Dev Tools illustrant le profilage d’une requête DSL multi_match exécutée en 11 ms sur 50 017 documents.',
      'p10.conclusion': '<h3 class="conclusion-title">Bilan — Maîtriser la complémentarité NoSQL par la preuve expérimentale</h3>Au-delà d’une interface volontairement sobre, ce projet m’a appris à dimensionner, synchroniser et instrumenter une pile distribuée de production où chaque choix architectural est prouvé par des mesures sous charge.',

      // Project 11: Angular & Sécurité Web OIDC
      'p11.brand': 'Angular & Sécurité OIDC',
      'p11.h1': 'Application Web Sécurisée en Angular 22 : Authentification Keycloak (OAuth2 / OIDC), RBAC & Validation Zod',
      'p11.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Développée dans le cadre du module de <b>Développement Web Sécurisé à l’ISIMA</b>, cette application de gestion scolaire (étudiants, cours, évaluations et administration) avait pour objectif d’appliquer les standards de sécurité <b>OAuth2 / OpenID Connect</b> au sein d’une architecture <b>Angular 22 moderne</b> (Standalone Components et réactivité 100 % <b>Signals</b>).',
      'p11.img1': 'Tableau de bord Angular Material authentifié via Keycloak exposant les claims OIDC et le sélecteur dynamique de rôle.',
      'p11.img2': 'Validation défensive bloquant une note hors barème (25 / 20) et formatage automatique via pipes métiers personnalisés.',
      'p11.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Fédération d’Identité OIDC (Keycloak) :</b> Intégration du flux <i>Authorization Code + PKCE</i>, hydratation des claims JWT et synchronisation avec l’endpoint sécurisé <code>/whoami</code>.</li><li><b>Étape 2 – Intercepteurs &amp; Typage Générique :</b> Injection automatique du jeton <code>Authorization: Bearer</code>, couche générique <code>AbstractApiService&lt;T&gt;</code> et normalisation des erreurs HTTP (<code>HttpInterceptorFn</code>).</li><li><b>Étape 3 – Programmation Défensive &amp; Briques Réutilisables :</b> Validation stricte des formulaires à l’exécution selon le barème de chaque cours, directives personnalisées (<code>*appIfAuthenticated</code>, <code>appConfirmDelete</code>) et pipes purs.</li><li><b>Étape 4 – Contrôle d’Accès par Rôles (RBAC) :</b> Bascule dynamique Enseignant / Administrateur (<code>PUT /role</code>) et verrouillage des routes sensibles en <i>lazy-loading</i> par gardes fonctionnels <code>CanActivateFn</code>.</li></ul>',
      'p11.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> TypeScript 6, Angular 22 (Signals), Angular Material, Keycloak (OAuth2 / OIDC), REST APIs, Vitest.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Conception <i>Security by Design</i>, séparation des privilèges RBAC, validation défensive côté client et découpage modulaire maintenable.</li><li><b>Qualités humaines développées :</b> Rigueur dans le typage et l’écriture du code, anticipation des scénarios d’erreur ou d’intrusion et souci de clarté ergonomique pour l’utilisateur final.</li></ul>',
      'p11.img3': 'Portail d’administration protégé par adminGuard affichant les indicateurs globaux réactifs et les moyennes par cours.',
      'p11.conclusion': '<h3 class="conclusion-title">Bilan — Allier réactivité moderne et sécurité applicative de bout en bout</h3>Ce projet synthétise les exigences d’une application d’entreprise moderne : authentification déléguée robuste, contrôle d’accès granulaire par rôles et architecture réactive typée de bout en bout.',

      // Project 12: CI/CD GitLab & DevOps Buildah
      'p12.brand': 'CI/CD GitLab & DevOps',
      'p12.h1': 'Usine Logicielle GitLab CI/CD & Conteneurisation Sécurisée : Buildah Rootless, Multi-Stage Alpine (-87,7 %) & Tests JUnit',
      'p12.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Réalisé en 2<sup>e</sup> année de cycle ingénieur à l’<b>ISIMA</b>, ce projet d’<b>Intégration Continue et DevOps</b> consistait à concevoir un pipeline <b>GitLab CI/CD</b> complet, sécurisé et éco-conçu autour d’un microservice REST <b>Node.js / Express</b> (<code>/health</code>, <code>/version</code>).<br><br>L’enjeu majeur était double : éliminer les risques de sécurité liés au démon Docker privilégié (<i>Docker-in-Docker</i>) sur les runners partagés grâce à <b>Buildah</b>, tout en réduisant drastiquement l’empreinte des images OCI et en automatisant les tests unitaires, E2E et les rapports de qualité <b>JUnit XML</b> au sein d’un workflow <b>GitFlow</b>.',
      'p12.img1': 'Pipeline GitLab CI/CD (#47477) orchestrant avec succès les 4 jobs (build-app, test-unit, test-e2e et report) sur la branche de fonctionnalité.',
      'p12.img2': 'Validation GitFlow par Merge Request (!1) et réduction de -87,7 % de l’image OCI (de 1,65 Go sous Debian à 203 Mo / 50,1 Mo compressés en Alpine Multi-Stage).',
      'p12.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Optimisation Multi-Stage &amp; .dockerignore :</b> Filtrage strict du contexte de build et séparation des étapes de build/runtime sur <code>node:20-alpine</code> (<code>npm ci --omit=dev</code>), réduisant l’image de <b>1,65 Go à 203 Mo (-87,7 %, soit 50,1 Mo compressés)</b>.</li><li><b>Étape 2 – Build OCI Rootless via Buildah :</b> Remplacement de Docker-in-Docker par <b>Buildah</b> (<code>STORAGE_DRIVER=vfs</code>) pour assembler les images conteneurs sans démon root ni privilèges élevés sur les runners GitLab.</li><li><b>Étape 3 – Découplage Express &amp; Tests Automatisés :</b> Séparation de <code>app.js</code> et <code>server.js</code> permettant l’exécution parallèle des tests unitaires purs sous <b>Jest</b> et des tests HTTP E2E sous <b>Supertest</b> sans collision de ports.</li><li><b>Étape 4 – Gouvernance GitFlow &amp; Reporting JUnit :</b> Workflow de branches (<code>feature/version-endpoint → develop → master</code>) protégé par Merge Request, tests de précédence des variables CI et génération d’artefacts Markdown + onglet natif <b>JUnit XML</b>.</li></ul>',
      'p12.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> GitLab CI/CD (YAML), Docker Multi-Stage, Buildah (OCI rootless), Node.js / Express, Jest, Supertest, jest-junit, GitFlow.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Sécurisation de chaînes d’intégration continue (<i>DevSecOps</i> sans démon privilégié), sobriété d’infrastructure (<i>Green IT</i> sur le stockage et la bande passante des registres) et conception testable par découplage applicatif.</li><li><b>Qualités humaines développées :</b> Rigueur dans l’automatisation reproductible, discipline collaborative sur l’historique Git et souci de traçabilité claire des rapports d’exécution pour l’équipe.</li></ul>',
      'p12.img3': 'Intégration native du rapport JUnit XML dans l’interface GitLab : 7/7 suites unitaires et E2E validées (100 % de succès en 642 ms).',
      'p12.conclusion': '<h3 class="conclusion-title">Bilan — Industrialiser la qualité logicielle avec sécurité et sobriété</h3>Ce projet m’a permis de maîtriser l’ensemble d’une chaîne DevOps moderne sous <b>GitLab CI/CD</b> : conteneurisation légère (-87,7 %), builds <b>Buildah</b> sans privilèges root, tests automatisés découplés et gouvernance <b>GitFlow</b> traçable de bout en bout.',

      // Project 13: Machine Learning & Géodata DVF
      'p13.brand': 'Machine Learning & Géodata',
      'p13.h1': 'Apprentissage Automatique & Géodata : Prédiction des Valeurs Foncières (DVF) Enrichie par l’Environnement Spatial OpenStreetMap',
      'p13.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Mené en cycle ingénieur à l’<b>ISIMA</b>, ce projet d’<b>Apprentissage Automatique (Machine Learning)</b> vise à prédire la valeur foncière des transactions résidentielles de <b>Clermont-Ferrand (code INSEE 63113, période 2022–2024)</b> en croisant les caractéristiques intrinsèques des biens avec la densité réelle de leur environnement urbain.<br><br>Plutôt que de travailler sur un jeu de données figé, nous avons conçu un pipeline complet d’acquisition Open Data interrogeant les API <b>Etalab Geo-DVF</b>, <b>Cerema</b> et <b>OpenStreetMap Overpass</b>, avec mise en cache locale systématique afin de préserver les serveurs publics (sobriété réseau).',
      'p13.img1': 'Distribution spatiale des 6 457 ventes résidentielles nettoyées à Clermont-Ferrand (€/m²) et rayons d’indexation cKDTree (300 m et 800 m autour de la Place de Jaude).',
      'p13.img2': 'Validation croisée 5-Fold sur 6 457 transactions : gain majeur des méthodes ensemblistes (R² = 0,773 et MAE = 28,4 k€ avec HistGradientBoosting contre 61,6 k€ pour la baseline).',
      'p13.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Acquisition &amp; Nettoyage Métier DVF :</b> Filtrage rigoureux de <b>26 758 lignes brutes (10 544 mutations)</b> en écartant les ventes groupées multi-logements, les mutations atypiques et les valeurs aberrantes (ventes symboliques à 1 €) pour isoler <b>6 457 transactions propres</b>.</li><li><b>Étape 2 – Indexation Spatiale Rapide (SciPy cKDTree) :</b> Extraction de <b>4 772 points d’intérêt OpenStreetMap</b> (2 397 commerces, 2 122 arrêts de transport, 253 écoles) projetés en repère métrique local afin de calculer en temps logarithmique les densités à <b>300 m et 800 m</b> et distances minimales.</li><li><b>Étape 3 – Ingénierie de 48 Variables (Feature Engineering) :</b> Création de ratios structurels (<code>surface_par_piece</code>, <code>ratio_bati_terrain</code>) et d’encodages cycliques d’orientation (<code>sin θ</code>, <code>cos θ</code>) par rapport à l’hyper-centre.</li><li><b>Étape 4 – Modélisation Supervisée &amp; Validation Croisée :</b> Évaluation 5-Fold comparant une baseline médiane, une régression linéaire régularisée (<b>Ridge</b>, R² = 0,570) et des modèles ensemblistes non linéaires (<b>Random Forest</b> R² = 0,752 ; <b>HistGradientBoosting</b> R² = 0,773, MAE = 28,4 k€).</li></ul>',
      'p13.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> Python, Scikit-Learn, SciPy (<code>spatial.cKDTree</code>), NumPy / Pandas, Matplotlib, API REST Geo-DVF / Cerema / Overpass OSM, GitLab.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Conception de pipelines Data Science de bout en bout, prévention des fuites de données (<i>Data Leakage</i>), validation croisée rigoureuse et interprétabilité des modèles par importance par permutation.</li><li><b>Qualités humaines développées :</b> Regard critique sur la qualité des données publiques réelles (biais des actes notariés), démarche expérimentale structurée et capacité à vulgariser des indicateurs statistiques.</li></ul>',
      'p13.img3': 'Analyse d’importance par permutation (ΔR²) mettant en évidence la complémentarité entre surface bâtie/terrain et localisation spatiale (coordonnées centre, orientation et maillage transports OSM).',
      'p13.conclusion': '<h3 class="conclusion-title">Bilan — Croiser données foncières et géomatique pour expliquer le marché réel</h3>Ce projet fait directement écho à mes missions d’<b>Apprenti Data à la CAF</b> : il démontre comment un nettoyage métier exigeant et un enrichissement spatial performant par arbres <b>cKDTree</b> permettent à des modèles de <b>Gradient Boosting</b> de capturer finement la dynamique immobilière urbaine.',

      // Project 1: ASCII Art
      'p1.brand': 'ASCII Art',
      'p1.h1': 'Conception d’un programme C++ de traitement d’images les convertissant en ASCII Art',
      'p1.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Réalisé en première année de BUT Informatique à partir d’un cahier des charges client, ce projet consistait à concevoir un utilitaire en <b>C++</b> convertissant automatiquement une image matricielle en niveaux de gris vers une représentation <b>ASCII Art</b> fidèle.<br><br>Le principe repose sur la quantification de la luminance de chaque pixel afin de lui associer le caractère de densité visuelle équivalente au sein d’une palette paramétrable.',
      'p1.img1': 'Image matricielle source en niveaux de gris (format PGM) fournie en entrée du programme C++.',
      'p1.img2': 'Rendu ASCII Art généré dans la console après quantification sur 7 paliers de densité (« WW » à « .. »).',
      'p1.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Décodage Matriciel :</b> Lecture bas niveau de l’en-tête et du flux binaire/textuel de l’image afin d’extraire ses dimensions et la matrice de luminance (0–255).</li><li><b>Étape 2 – Palette Dynamique :</b> Analyse d’un fichier externe de palette (ex. <code>"WW", "ww", "ll", "ii", "::", ",,", ".."</code>) avec calcul automatique des seuils quelle que soit sa longueur.</li><li><b>Étape 3 – Quantification &amp; Double Export :</b> Transcodage pixel par pixel avec affichage simultané en console et génération d’un fichier <code>.txt</code> pérenne.</li><li><b>Étape 4 – Interface Utilisateur Console :</b> Guidage interactif permettant à tout utilisateur de sélectionner son fichier source et sa palette sans recompiler.</li></ul>',
      'p1.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> C++, flux d’entrées/sorties fichiers (<code>fstream</code>), structures matricielles et traitement d’images PGM.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Lecture et respect d’un cahier des charges fonctionnel, conception d’algorithmes de quantification adaptatifs et gestion robuste des erreurs de fichiers.</li><li><b>Qualités humaines développées :</b> Autonomie dans la découverte du traitement numérique de l’image, rigueur sur les cas limites et souci d’accessibilité de l’outil livré.</li></ul>',
      'p1.img3': 'Fichier texte exporté automatiquement par le logiciel conservant les proportions exactes de l’illustration.',
      'p1.conclusion': '<h3 class="conclusion-title">Bilan — Premiers pas solides en traitement d’images et manipulation binaire C++</h3>Ce projet fondateur m’a appris à manipuler efficacement des formats d’images bas niveau en C++ tout en livrant un outil paramétrable conforme au besoin client, ouvrant la voie au sous-échantillonnage haute résolution.',

      // Project 2: Analyse UX & Besoin Client
      'p2.brand': 'Analyse UX & Besoin Client',
      'p2.h1': 'Analyse du besoin client & Conception UX pour le portail du conservatoire du Puy-en-Velay',
      'p2.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Conduit en équipe dans le cadre d’une SAÉ de gestion de projet, ce travail portait sur le <b>recueil et l’analyse du besoin client</b> en vue de la création du futur site web du conservatoire et des Ateliers des Arts du Puy-en-Velay.<br><br>Positionnés comme chefs de projet du pôle étude client, nous devions traduire les objectifs institutionnels et les attentes des usagers en spécifications fonctionnelles et maquettes d’architecture UX directement exploitables.',
      'p2.img1': 'Fiches des trois personas UX (Delphine Moreau, Louis Martineau et Valérie Dupont) modélisant les cibles principale, secondaire et tertiaire du conservatoire.',
      'p2.img2': 'Arborescence fonctionnelle cible organisant la navigation entre enseignements artistiques, agenda culturel, médiathèque et espace usager.',
      'p2.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Cadrage &amp; Entretien Client :</b> Analyse du dossier initial, élaboration d’un questionnaire ciblé et conduite d’une interview structurée avec le commanditaire.</li><li><b>Étape 2 – Benchmark &amp; Modélisation Personas :</b> Audit ergonomique de sites de conservatoires de référence et création des personas <i>Delphine Moreau</i>, <i>Louis Martineau</i> et <i>Valérie Dupont</i>.</li><li><b>Étape 3 – Architecture de l’Information :</b> Atelier de tri de cartes définissant l’arborescence complète du portail et la hiérarchie des rubriques.</li><li><b>Étape 4 – Maquettage &amp; Soutenance :</b> Conception des maquettes de <i>zoning</i> (accueil, en-tête, pied de page) et présentation orale des livrables devant le client.</li></ul>',
      'p2.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Outils &amp; Livrables UX :</b> Modélisation de personas, cartes mentales d’arborescence, wireframes de zoning, grille d’audit concurrentiel et support de soutenance.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Analyse d’un cahier de contexte, conduite d’entretien client, rédaction de spécifications fonctionnelles et conception centrée utilisateur.</li><li><b>Qualités humaines développées :</b> Écoute active, esprit de synthèse, communication orale professionnelle et remise en question constructive de nos hypothèses initiales.</li></ul>',
      'p2.img3': 'Maquette fonctionnelle de zoning de la page d’accueil structurant l’accès rapide aux pratiques artistiques, actualités et informations pratiques.',
      'p2.conclusion': '<h3 class="conclusion-title">Bilan — Comprendre les usages avant de concevoir la solution technique</h3>Cette étude méthodique m’a appris qu’un logiciel pertinent repose avant tout sur un cadrage précis du besoin métier, croisant écoute client, personas représentatifs et architecture de l’information claire.',

      // Project 3: Comparaison algorithmique
      'p3.brand': 'Comparaison algorithmique',
      'p3.h1': 'Banc d’essai C++ et analyse de complexité d’algorithmes de tri selon la distribution des données',
      'p3.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>L’objectif de ce projet était de concevoir un <b>banc de benchmark automatisé en C++</b> afin de confronter la complexité théorique asymptotique de plusieurs algorithmes de tri (Sélection, Bulles, Bulles optimisé, Tri à peigne, QuickSort) à des mesures expérimentales précises selon la structure initiale des tableaux.',
      'p3.img1': 'Sortie console du banc de test C++ vérifiant la validité du tri et comptabilisant le nombre exact d’opérations élémentaires.',
      'p3.img2': 'Jeu de mesures exporté automatiquement au format CSV croisant taille N (5 à 500) et distributions initiales des données.',
      'p3.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Implémentation &amp; Preuve Théorique :</b> Programmation modulaire des algorithmes de tri en C++ avec instrumentation par compteurs de comparaisons et calcul formel de complexité.</li><li><b>Étape 2 – Génération de Distributions :</b> Campagnes automatisées faisant varier <code>N</code> de 5 à 500 sur des entrées aléatoires, triées, inversées ou partiellement désordonnées.</li><li><b>Étape 3 – Export CSV Automatisé :</b> Génération programmée de tableaux structurés prêts pour l’exploitation statistique.</li><li><b>Étape 4 – Modélisation Graphique :</b> Confrontation visuelle des courbes empiriques aux bornes théoriques <code>O(N²)</code> et <code>O(N log N)</code>.</li></ul>',
      'p3.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> C++, algorithmique (« diviser pour régner »), export de flux CSV et visualisation graphique de données.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Profilage empirique de code, analyse de complexité temporelle/spatiale, validation par assertions automatiques et test des cas limites.</li><li><b>Qualités humaines développées :</b> Rigueur analytique, esprit scientifique de vérification par la mesure et synthèse claire de résultats techniques.</li></ul>',
      'p3.img3': 'Courbes comparatives mettant en évidence l’écart asymptotique entre les tris quadratiques O(N²) et les tris en O(N log N).',
      'p3.conclusion': '<h3 class="conclusion-title">Bilan — Choisir le bon algorithme selon la nature réelle des données</h3>Ce projet a ancré en moi le réflexe d’évaluer empiriquement la complexité et les cas dégénérés d’un algorithme avant son intégration dans un système critique.',

      // Project 4: RemindR
      'p4.brand': 'RemindR',
      'p4.h1': 'RemindR – Application web collaborative de gestion de rappels partagés en Node.js',
      'p4.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Conçu en binôme dans le cadre d’un projet d’ingénierie web, <b>RemindR</b> est une plateforme collaborative permettant à des équipes de créer des groupes de travail, d’y planifier des échéances partagées et de suivre l’avancement des tâches depuis un tableau de bord unifié.',
      'p4.img1': 'Écran d’accueil et d’authentification de la plateforme collaborative RemindR.',
      'p4.img2': 'Interface de création et d’administration des groupes de travail collaboratifs.',
      'p4.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Modélisation Relationnelle (Modèle) :</b> Définition du schéma de données utilisateurs/groupes/rappels sous <b>MySQL</b> piloté de manière typée par l’ORM <b>Prisma</b>.</li><li><b>Étape 2 – Logique Métier &amp; Sécurité (Contrôleur) :</b> Développement du serveur <b>Node.js / Express</b> gérant les sessions, le contrôle des droits par groupe et la prévention des injections SQL.</li><li><b>Étape 3 – Rendu Dynamique (Vue) :</b> Mutualisation des composants d’interface via le moteur de templates <b>Handlebars</b>.</li><li><b>Étape 4 – Recette Fonctionnelle :</b> Tests croisés des parcours de création, d’alerte de dépassement d’échéance et de validation des rappels.</li></ul>',
      'p4.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> JavaScript (Node.js, Express), Prisma ORM, MySQL, Handlebars, HTML5 / CSS3, Git / GitHub.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Architecture MVC, sécurisation des routes et des requêtes SQL, gestion des dépendances logicielles et conception de base relationnelle.</li><li><b>Qualités humaines développées :</b> Collaboration étroite en binôme, répartition équilibrée des modules et souci de la clarté fonctionnelle pour l’utilisateur.</li></ul>',
      'p4.img3': 'Tableau de bord de suivi distinguant les rappels actifs des échéances dépassées au sein d’un groupe.',
      'p4.conclusion': '<h3 class="conclusion-title">Bilan — Structurer une architecture backend MVC sécurisée en équipe</h3>RemindR m’a permis de maîtriser l’articulation complète d’une application web serveur avec ORM moderne tout en intégrant dès le départ le contrôle d’accès et la compatibilité de l’environnement.',

      // Project 5: DreadCastle
      'p5.brand': 'DreadCastle',
      'p5.h1': 'DreadCastle – Escape Game 3D à génération procédurale sous Unity',
      'p5.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Réalisé en équipe de novembre 2023 à mars 2024 à l’IUT Clermont-Auvergne, <b>DreadCastle</b> est un jeu d’Escape Game horrifique en 3D sous <b>Unity</b> dont l’agencement des salles se renouvelle à chaque partie grâce à un algorithme de <b>génération procédurale</b>.',
      'p5.img1': 'Salle de départ en 3D plongeant le joueur dans l’atmosphère sombre du château généré procéduralement.',
      'p5.img2': 'Rencontre avec l’entité hostile lors de la séquence finale sous éclairage dynamique Unity.',
      'p5.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Cadrage Agile Scrum :</b> Définition du backlog produit, découpage en sprints itératifs et répartition des rôles au sein de l’équipe.</li><li><b>Étape 2 – Génération Procédurale 3D :</b> Conception en C# de l’algorithme d’assemblage dynamique des salles connectées sans collision géométrique.</li><li><b>Étape 3 – Mécaniques d’Énigmes &amp; Contrôleur FPS :</b> Programmation modulaire des interactions à la première personne, de l’inventaire d’indices et des déclencheurs d’événements.</li><li><b>Étape 4 – Direction Sonore &amp; Lumineuse :</b> Intégration des éclairages volumétriques, des ambiances audio 3D et des écrans de fin de partie.</li></ul>',
      'p5.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> C#, moteur Unity 3D, modélisation d’assets 3D, éclairage temps réel et Git.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Pilotage de projet Agile en tant que <b>Scrum Master</b> (planification de sprints, daily meetings, revues), algorithmique procédurale et architecture orientée composants.</li><li><b>Qualités humaines développées :</b> Leadership bienveillant, coordination d’équipe pluridisciplinaire, gestion des priorités et respect des jalons de livraison.</li></ul>',
      'p5.img3': 'Écran de victoire récapitulant l’évasion réussie du joueur à l’issue du parcours procédural.',
      'p5.conclusion': '<h3 class="conclusion-title">Bilan — Conjuguer algorithmique 3D et pilotage d’équipe Agile Scrum</h3>Au-delà des défis techniques de la génération procédurale sous Unity, mon rôle de Scrum Master sur DreadCastle m’a apporté une solide expérience concrète d’animation et de livraison de projet en équipe.',

      // Project 6: Platformer 2D
      'p6.brand': 'Platformer 2D',
      'p6.h1': 'Conception et développement d’un jeu d’action-plateforme 2D sous Unity & C#',
      'p6.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Développé de mars à juin 2023 en première année de BUT Informatique, ce projet individuel consistait à concevoir de bout en bout un <b>jeu d’action-plateforme en 2D</b> fonctionnel afin de maîtriser la programmation orientée objet en <b>C#</b> et le moteur <b>Unity</b>.',
      'p6.img1': 'Interface en jeu présentant le personnage principal, la jauge de santé et le sélecteur rapide de potions.',
      'p6.img2': 'Menu de pause superposé permettant d’ajuster la résolution d’affichage et les volumes audio en cours de niveau.',
      'p6.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Physique 2D &amp; Contrôleur Joueur :</b> Programmation des déplacements, sauts, détection de collisions (<code>Rigidbody2D</code> / <code>Collider2D</code>) et machines à états d’animation de sprites.</li><li><b>Étape 2 – Système de Combat &amp; IA Ennemie :</b> Implémentation des patrouilles ennemies, d’un boss, de la gestion des points de vie et des dégâts.</li><li><b>Étape 3 – Économie &amp; Objets Consommables :</b> Création d’un marchand PNJ interactif, de pièces collectables et de potions à effets temporaires (saut, vitesse, soin).</li><li><b>Étape 4 – Progression &amp; Sauvegarde :</b> Enchaînement multi-niveaux, système de persistance de la progression et menus complets (HUD, options, pause).</li></ul>',
      'p6.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> C# (POO), Unity 2D, physique temps réel, Tilemaps, Animator et UI Canvas.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Conception d’une boucle de gameplay complète, découpage modulaire des scripts d’entités et persistance d’état local.</li><li><b>Qualités humaines développées :</b> Autonomie complète sur un cycle de développement de 3 mois, persévérance dans la résolution de bugs physiques et créativité.</li></ul>',
      'p6.img3': 'Dialogue d’achat auprès du marchand PNJ proposant trois potions améliorant les capacités du joueur.',
      'p6.conclusion': '<h3 class="conclusion-title">Bilan — Une fondation concrète en programmation orientée objet temps réel</h3>Ce premier projet Unity complet a posé les bases solides en C# et en architecture événementielle qui m’ont ensuite permis d’aborder des systèmes 3D et accessibles plus ambitieux.',

      // Project 7: TetraBlock
      'p7.brand': 'TetraBlock',
      'p7.h1': 'TetraBlock – Jeu vidéo accessible aux personnes malvoyantes et éco-conçu (Unity / C#)',
      'p7.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Développé en équipe à l’IUT Clermont-Auvergne, <b>TetraBlock</b> est un jeu de réflexion inspiré de Tetris répondant à un double défi d’ingénierie responsable : rendre le jeu vidéo <b>entièrement jouable par des personnes malvoyantes ou non-voyantes</b> tout en appliquant rigoureusement les principes d’<b>éco-conception logicielle (Green IT)</b>.',
      'p7.img1': 'Menu de configuration accessible à fort contraste doté d’annonces sonores guidant la navigation sans support visuel.',
      'p7.img2': 'Partie en mode adapté aux joueurs malvoyants combinant palette à contraste maximal et repères audio spatialisés.',
      'p7.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Guidage Audio Spatialisé :</b> Conception en C# d’un moteur d’indications sonores stéréo renseignant en temps réel la position horizontale, l’orientation des pièces et les lignes complétées.</li><li><b>Étape 2 – Quatre Modes Inclusifs :</b> Implémentation des modes <i>Classique</i> (jouable 100 % à l’aveugle), <i>Rétro</i>, <i>Bonus</i> (modificateurs dynamiques) et <i>Zen</i> (sans défaite).</li><li><b>Étape 3 – Ergonomie Visuelle Adaptée :</b> Interfaces épurées à boutons surdimensionnés, typographie lisible et vocalisation systématique des actions de menu.</li><li><b>Étape 4 – Sobriété &amp; Éco-conception :</b> Mutualisation des ressources mémoire, compression des assets audio/graphiques et limitation de la charge CPU/GPU.</li></ul>',
      'p7.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> C#, Unity (Audio Spatializer, UI/HUD accessible), Git / GitHub.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Accessibilité numérique universelle (conception centrée handicap visuel), éco-conception logicielle (référentiel INR) et optimisation mémoire.</li><li><b>Qualités humaines développées :</b> Empathie utilisateur, capacité à repenser entièrement une interaction standard hors du canal visuel et cohésion d’équipe engagée.</li></ul>',
      'p7.img3': 'Mode Bonus introduisant des modificateurs de gameplay tout en conservant la lisibilité haute visibilité.',
      'p7.conclusion': '<h3 class="conclusion-title">Bilan — Prouver que performance, sobriété et inclusion se renforcent mutuellement</h3>TetraBlock illustre concrètement ma conviction d’ingénieur : intégrer l’accessibilité et l’éco-conception dès l’architecture initiale produit des logiciels plus sobres, mieux structurés et ouverts à tous.',

      // Project 8: Encyclopédie Harry Potter
      'p8.brand': 'Encyclopédie Harry Potter',
      'p8.h1': 'Encyclopédie Web Interactive sur l’Univers de Harry Potter (Vue.js, Vite & API REST)',
      'p8.block1': '<h3 class="project-section-title">Contexte &amp; Objectifs</h3>Ce projet web avait pour objectif de développer une <b>Single-Page Application (SPA)</b> réactive sous <b>Vue.js</b> et <b>Vite</b> permettant d’explorer de façon fluide une vaste base de connaissances issue d’une <b>API REST</b> publique (livres, personnages, potions et sortilèges de l’univers Harry Potter).',
      'p8.img1': 'Portail d’accueil de l’encyclopédie Vue.js présentant les différentes catégories thématiques consultables.',
      'p8.img2': 'Filtrage instantané par barre de recherche affichant quatre cartes détaillées de personnages issues de l’API REST.',
      'p8.block2': '<h3 class="project-section-title">Architecture &amp; Étapes de réalisation</h3><ul class="project-list"><li><b>Étape 1 – Outillage Modulaire Vite :</b> Initialisation d’une architecture frontend légère à rechargement instantané (HMR) et découpage en composants Vue.js réutilisables.</li><li><b>Étape 2 – Consommation Asynchrone d’API REST :</b> Récupération dynamique des collections distantes, gestion des états de chargement et traitement des données manquantes.</li><li><b>Étape 3 – Recherche Instantanée :</b> Filtrage réactif en temps réel permettant d’isoler immédiatement un personnage, un sort ou un ouvrage.</li><li><b>Étape 4 – Pagination Performante :</b> Découpage paginé du catalogue limitant le nombre de nœuds DOM rendus simultanément pour préserver la fluidité et la sobriété navigateur.</li></ul>',
      'p8.block3': '<h3 class="project-section-title">Compétences techniques, métier &amp; humaines</h3><ul class="project-list"><li><b>Langages &amp; Technologies :</b> JavaScript ES6+, Vue.js, Vite, consommation d’API REST (JSON), HTML5 / CSS3, Git / GitHub.</li><li><b>Ingénierie &amp; Méthodologie métier :</b> Architecture par composants réactifs, optimisation du rendu DOM par pagination et conception d’interface responsive.</li><li><b>Qualités humaines développées :</b> Sens du détail ergonomique, autonomie dans l’exploitation d’une documentation d’API tierce et rigueur d’intégration.</li></ul>',
      'p8.img3': 'Catalogue des potions illustrant le composant de pagination dynamique (navigation sur 17 pages de résultats).',
      'p8.conclusion': '<h3 class="conclusion-title">Bilan — Maîtriser la réactivité frontend et l’intégration d’API externes</h3>Cette réalisation a consolidé mes réflexes d’architecture SPA moderne (composants découplés, recherche temps réel et pagination sobre), directement réinvestis ensuite sur React et Angular.',

      // Plan du site (Sitemap)
      'sitemap.h1': 'Plan du site',
      'sitemap.about': 'À propos – Romain Malosse',
      'sitemap.skills': 'Compétences & certifications',
      'sitemap.projects': 'Projets',
      'sitemap.p9': 'ZzaZzam – Moteur C++ d’empreinte acoustique & reconnaissance musicale',
      'sitemap.p10': 'Big Data & NoSQL – MongoDB, Redis, ElasticSearch 8, k6 & Grafana',
      'sitemap.p13': 'Machine Learning & Géodata DVF – Prédiction foncière & indexation spatiale cKDTree',
      'sitemap.p12': 'CI/CD GitLab & DevOps – Buildah Rootless, Multi-Stage Alpine & Tests JUnit',
      'sitemap.p11': 'Angular & Sécurité OIDC – Application Angular 22, Keycloak, RBAC & Zod',
      'sitemap.p1': 'ASCII Art – Logiciel C++ de conversion d’images',
      'sitemap.p2': 'Analyse UX & Besoin Client – Conservatoire du Puy-en-Velay',
      'sitemap.p3': 'Comparaison algorithmique – Benchmark d’algorithmes de tri',
      'sitemap.p4': 'Remindr – Application web collaborative de rappels',
      'sitemap.p5': 'DreadCastle – Escape Game 3D procédural sur Unity',
      'sitemap.p6': 'Platformer 2D – Jeu de plateforme sur Unity',
      'sitemap.p7': 'TetraBlock – Jeu vidéo accessible & éco-conçu',
      'sitemap.p8': 'Encyclopédie Harry Potter – Application Vue.js & Vite',
      'sitemap.nr': 'Numérique responsable',
      'sitemap.parcours': 'Parcours (Formation & Expérience)',
      'sitemap.contact': 'Contact',
      'sitemap.self': 'Plan du site',
      'sitemap.legal': 'Mentions légales',

      // Mentions légales (Legal Notice - without public personal phone number)
      'legal.h1': 'Mentions Légales',
      'legal.ownerTitle': '<strong>Propriétaire du site :</strong>',
      'legal.ownerBody': 'Nom : Romain Malosse<br>Localisation : Le Puy-en-Velay / Clermont-Ferrand, France<br>Email : <a href="mailto:romain.malosse43@icloud.com">romain.malosse43@icloud.com</a>',
      'legal.hostTitle': '<strong>Hébergement :</strong>',
      'legal.hostBody': 'Nom de l’hébergeur : GitHub Pages (GitHub, Inc.)<br>Adresse : 88 Colin P. Kelly Jr St, San Francisco, CA 94107, États-Unis<br>Contact / Support : <a href="https://support.github.com" target="_blank" rel="noopener noreferrer">https://support.github.com</a>',
      'legal.devTitle': '<strong>Développement :</strong>',
      'legal.devBody': 'Conception et développement : Romain Malosse<br>Contact : <a href="mailto:romain.malosse43@icloud.com">romain.malosse43@icloud.com</a> ou via le <a href="../index.html#contact">formulaire de contact</a>.',
      'legal.termsTitle': '<strong>Conditions d’utilisation :</strong>',
      'legal.termsBody': 'L’utilisation de ce site est soumise aux lois et règlements en vigueur. En accédant à ce site, vous acceptez les présentes conditions d’utilisation.',
      'legal.gdprTitle': '<strong>Protection des données personnelles :</strong>',
      'legal.gdprBody': 'Les informations recueillies via le formulaire de contact me sont uniquement destinées afin de vous répondre et ne sont jamais partagées avec des tiers. Elles sont traitées conformément à la loi « Informatique et Libertés » modifiée et au RGPD. Vous disposez d’un droit d’accès, de rectification et de suppression en écrivant à : romain.malosse43@icloud.com.',
      'legal.ipTitle': '<strong>Propriété intellectuelle :</strong>',
      'legal.ipBody': 'Tous les contenus présents sur ce site (textes, images, captures, schémas, code source) sont protégés par le droit d’auteur. Toute reproduction ou utilisation sans autorisation préalable est interdite.',
      'legal.liabilityTitle': '<strong>Responsabilité :</strong>',
      'legal.liabilityBody': 'Je ne saurais être tenu responsable des dommages directs ou indirects résultant de l’utilisation de ce site ou de l’impossibilité temporaire d’y accéder.'
    },

    en: {
      // Page Titles
      'title.index': 'Romain Malosse – Computer Science & Data Engineering Portfolio',
      'title.p1': 'ASCII Art Project – C++ Image Processing',
      'title.p2': 'UX & Client Requirements Analysis Project',
      'title.p3': 'Algorithm Comparison Project – C++ Benchmark',
      'title.p4': 'RemindR Project – Node.js Web Application',
      'title.p5': 'DreadCastle Project – Procedural 3D Unity Game',
      'title.p6': '2D Platformer Project – Unity & C#',
      'title.p7': 'TetraBlock Project – Accessible & Eco-Designed Game',
      'title.p8': 'Harry Potter Encyclopedia Project – Vue.js & Vite',
      'title.p9': 'ZzaZzam Project – C++ Acoustic Fingerprinting & Music Recognition',
      'title.p10': 'Big Data & NoSQL Project – MongoDB, Redis, ElasticSearch & k6',
      'title.p11': 'Secure Angular Project – Keycloak OIDC, RBAC & Zod',
      'title.p12': 'GitLab CI/CD & DevOps Project – Buildah, Multi-Stage Docker & JUnit',
      'title.p13': 'Machine Learning & Spatial Geodata Project – Real-Estate Valuation & SciPy cKDTree',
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
      'nav.allProjects': 'View all projects',
      'nav.p9': 'ZzaZzam (C++ & DSP)',
      'nav.p10': 'Big Data & NoSQL (Docker)',
      'nav.p13': 'Machine Learning & Spatial DVF',
      'nav.p12': 'GitLab CI/CD & Buildah DevOps',
      'nav.p11': 'Angular & OIDC Security',
      'nav.p1': 'ASCII Art',
      'nav.p2': 'UX & Client Analysis',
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
      'hero.role': 'CS Engineering Student (ISIMA) & Data Apprentice (CAF) | Seeking Summer 2027 Internship',

      // About
      'about.badge': 'About',
      'about.heading': 'Computer Science Engineering Student (ISIMA) & Data Apprentice at CAF',
      'about.bio': 'Pursuing a <b>Master of Engineering in Computer Science at ISIMA – Clermont Auvergne INP</b>, I currently work exclusively as a <b>Data &amp; Automation Apprentice at CAF de la Haute-Loire</b> (<b>Databricks / PySpark</b> ETL pipelines, <b>Power BI</b> executive analytics, and <b>Power Automate</b> workflows). My current Data focus builds upon hands-on software engineering foundations gained during my previous <b>C++ / Direct2D Software Apprenticeship at Logapro</b>, my <b>PHP / DDD-TDD-BDD R&amp;D Internship at Logipro</b>, and my <b>BUT in Computer Graphics &amp; Green IT</b>. What drives me every day is turning complex data and demanding systems challenges into <b>reliable, resource-efficient tools</b> that empower field teams. Currently seeking a <b>3-month Summer 2027 Internship (June – August) in Data or Software Engineering</b>.',
      'about.location': '<b>Location:</b> Le Puy-en-Velay / Clermont-Ferrand, France',
      'about.education': '<b>Current Degree:</b> Master of Engineering in CS, ISIMA – Clermont Auvergne INP (2025 – 2028)',
      'about.languages': '<b>Languages:</b> French (Native), English (B2), Spanish (A2)',
      'about.mobility': '<b>Mobility:</b> Clean B Driver’s License &amp; Personal Vehicle',
      'about.viewCv': 'View Resume',
      'about.contactBtn': 'Contact Me',

      // CV Modal
      'cv.modalTitle': 'Resume Preview',
      'cv.chooseLang': 'Select Resume Language:',
      'cv.fr': 'French',
      'cv.en': 'English',
      'cv.download': 'Download Resume (PDF)',

      // Skills
      'skills.badge': 'Skills',
      'skills.hint': 'Click on any skill ("+") to explore the concrete projects and achievements where I applied it.',
      'skills.pro': 'Technical Skills',
      'skills.personal': 'Project Engineering, Qualities & Certifications',
      'skills.cat.languages': 'Languages',
      'skills.cat.systems': 'Systems, Security & Backend',
      'skills.cat.frontend': 'Frontend & Web',
      'skills.cat.data': 'Big Data, NoSQL & Analytics',
      'skills.cat.devops': 'DevOps, Observability, SQL & 3D',
      'skills.tag.direct2d': 'Direct2D (GPU Acceleration)',
      'skills.tag.greenit': 'Eco-Design & Green IT',
      'skills.cert.title': 'Cybersecurity (ANSSI) & Green IT (INR) Certifications',
      'skills.cert.desc': 'Certified in <b>CyberEdu (ANSSI Cybersecurity)</b> and <a href="assets/img/Main_Page/Certificat_INR.pdf" target="_blank" rel="noopener noreferrer"><b>INR (Sustainable IT)</b></a>, embedding <i>Security by Design</i> and software eco-design into every system I build.',
      'skills.soft1.title': 'Code Rigor & Software Quality',
      'skills.soft1.desc': 'Committed to clean, strongly typed, maintainable codebases—applying SOLID principles, DDD layered architecture, automated TDD/BDD test suites, Git code reviews, and thorough technical documentation.',
      'skills.soft2.title': 'Project Delivery & Stakeholder Alignment',
      'skills.soft2.desc': 'Requirements gathering and specification writing, Agile Scrum sprint planning (Scrum Master), stakeholder meetings, on-site industrial deployments (Logapro), and executive decision support (CAF).',
      'skills.soft3.title': 'Analytical Mindset & Performance Profiling',
      'skills.soft3.desc': 'Sharpened by algorithmic analysis, C++ CPU/GPU profiling, and competitive chess, I approach complex systems debugging and load optimization methodically under pressure.',
      'skills.soft4.title': 'Autonomy & Full-Stack Systems Curiosity',
      'skills.soft4.desc': 'Proven end-to-end ownership across the computing stack—from audio Digital Signal Processing (DSP) and Direct2D GPU rendering to distributed Big Data pipelines and cloud microservices.',

      // Skill Modals (with direct internal project links)
      'modal.cpp.title': 'C++ & Systems Engineering',
      'modal.cpp.body': 'Strong command of <b>modern C++</b> demonstrated by architecting the <a href="html/Project/Project9.html">ZzaZzam</a> acoustic recognition engine (asynchronous <b>Boost.Asio / Boost.Beast</b> networking, PostgreSQL inverted hash indexing, time-offset DSP cross-correlation), spearheading the industrial rendering migration of <b>CATS</b> from GDI+ to GPU-accelerated <b>Direct2D</b> with in-memory SVG caching at Logapro, and building <a href="html/Project/Project1.html">ASCII Art</a> and <a href="html/Project/Project3.html">Algorithm Comparison</a>.',
      'modal.python.title': 'Python, Data Science & Scientific Computing',
      'modal.python.body': 'Daily production use of <b>Python (PySpark)</b> as a Data Apprentice at <b>CAF</b> to engineer scalable ETL pipelines on Databricks, end-to-end <b>Machine Learning &amp; Spatial Geodata</b> modeling across 6,457 real-estate transactions (<a href="html/Project/Project13.html">view the DVF &amp; SciPy cKDTree project</a>), alongside mathematical simulations such as an interactive "predator-prey" ecosystem model (<a href="https://www.linkedin.com/feed/update/urn:li:activity:7275167596809785344/" target="_blank" rel="noopener noreferrer">view on LinkedIn</a>).',
      'modal.ml.title': 'Machine Learning & Geodata (Scikit-Learn / SciPy)',
      'modal.ml.body': 'Engineered <a href="html/Project/Project13.html">Machine Learning &amp; Spatial DVF Valuation</a> across <b>6,457 residential real-estate transactions in Clermont-Ferrand</b>: Open Data acquisition pipeline (Etalab Geo-DVF, Cerema, Overpass OpenStreetMap), logarithmic spatial indexing of <b>4,772 urban POIs</b> via <b>SciPy <code>cKDTree</code></b> (300 m &amp; 800 m densities), <b>48 engineered features</b>, and 5-Fold cross-validated supervised regression (<b>Ridge</b>, <b>Random Forest</b>, and <b>HistGradientBoosting</b> reaching <b>R² = 0.773</b>).',
      'modal.data.title': 'Databricks, PySpark & Power BI',
      'modal.data.body': 'Engineering scalable <b>Databricks and PySpark ETL pipelines</b> at CAF de la Haute-Loire, paired with automated real-time <b>Power BI</b> executive dashboards and <b>Power Automate</b> workflows for financial tracking and decision support.',
      'modal.react.title': 'React & Web Audio API',
      'modal.react.body': 'Built the interactive <a href="html/Project/Project9.html">ZzaZzam</a> frontend client in <b>React</b> leveraging the browser <b>Web Audio API</b> for live PCM microphone capture and streaming to a Node.js gateway and C++ DSP backend.',
      'modal.php.title': 'PHP & Microservice Architecture',
      'modal.php.body': 'Developed <b>DriveManager</b> in <b>PHP / Symfony</b>, an open-source cloud-storage microservice for Logipro’s eIDAS-certified <b>NextSign</b> platform (with <b>Doctrine ORM</b> persistence, <b>Swagger</b> API documentation, and <b>Nextcloud</b> integration) using <b>DDD, TDD, and BDD</b> methodologies, as well as the web frontend of <a href="html/Project/Project10.html">Big Data &amp; NoSQL</a> (PHP 8.3 / Twig).',
      'modal.htmlcss.title': 'HTML5 & CSS3',
      'modal.htmlcss.body': 'Proficient in modern HTML5 and CSS3 (Flexbox, Grid, responsive layouts, and web accessibility) applied across this bilingual portfolio and web applications including <a href="html/Project/Project4.html">RemindR</a>, <a href="html/Project/Project8.html">Harry Potter Encyclopedia</a>, and <a href="html/Project/Project11.html">Angular &amp; OIDC Security</a>.',
      'modal.sql.title': 'SQL & Database Engineering',
      'modal.sql.body': 'Designing and optimizing relational queries and schemas (<b>PostgreSQL, MySQL</b>)—including a high-throughput PostgreSQL inverted acoustic-hash index for <a href="html/Project/Project9.html">ZzaZzam</a>, <b>Prisma ORM</b> modeling for <a href="html/Project/Project4.html">RemindR</a>, <b>Doctrine ORM</b> persistence for <b>DriveManager</b> at Logipro, and analytical SQL querying at CAF.',
      'modal.3dsmax.title': '3D Modeling – 3ds Max',
      'modal.3dsmax.body': 'Hands-on experience with Autodesk 3ds Max during my Computer Graphics specialization, creating detailed 3D models and assets leveraged in 3D environments such as <a href="html/Project/Project5.html">DreadCastle</a>.',
      'modal.unity.title': 'Unity Engine & C#',
      'modal.unity.body': 'Proficient in <b>C#</b> and <b>Unity</b> across three complete games: <a href="html/Project/Project7.html">TetraBlock</a> (eco-designed puzzle game with spatial audio cues for visually impaired players), <a href="html/Project/Project5.html">DreadCastle</a> (procedural 3D horror Escape Game), and <a href="html/Project/Project6.html">2D Platformer</a>.',
      'modal.vuejs.title': 'Vue.js, Nuxt.js & Vite',
      'modal.vuejs.body': 'Proficient with Vue.js, Nuxt.js, and Vite through developing the REST API-powered <a href="html/Project/Project8.html">Harry Potter Encyclopedia</a> (live search and dynamic pagination) and a dietary/nutrition web assistant.',
      'modal.nodejs.title': 'Node.js & Express',
      'modal.nodejs.body': 'Building scalable backends and microservices with <b>Node.js and Express</b>—including the low-latency API gateway for <a href="html/Project/Project9.html">ZzaZzam</a>, a decoupled REST microservice (<code>app.js / server.js</code>) tested with Jest &amp; Supertest in <a href="html/Project/Project12.html">GitLab CI/CD &amp; Buildah</a>, and the collaborative MVC web app <a href="html/Project/Project4.html">RemindR</a> (Prisma &amp; MySQL).',
      'modal.bigdata.title': 'Big Data, NoSQL & Observability',
      'modal.bigdata.body': 'Orchestrated an <b>11-container Docker Compose</b> polyglot NoSQL stack in <a href="html/Project/Project10.html">Big Data &amp; NoSQL</a> across <b>50,017 documents</b>: <b>MongoDB</b> primary document store, two-tier <b>Redis 7</b> caching with O(1) versioned invalidation, <b>ElasticSearch 8 &amp; Kibana</b> full-text engine (French stemming &amp; fuzziness), and load testing via <b>k6, InfluxDB, and Grafana</b> (-30.4% median latency at 60 VUs).',
      'modal.angular.title': 'Angular 22, Material & Keycloak (OAuth2 / OIDC)',
      'modal.angular.body': 'Engineered <a href="html/Project/Project11.html">Angular &amp; OIDC Security</a>, a school-management SPA in <b>Angular 22</b> (100% <b>Signals</b> reactivity, Standalone Components, <b>Angular Material</b>) featuring <b>Keycloak OpenID Connect / OAuth2</b> authentication (Authorization Code + PKCE), Role-Based Access Control (<b>RBAC &amp; CanActivateFn</b>), and custom structural directives &amp; pipes.',
      'modal.js.title': 'JavaScript (ES6+)',
      'modal.js.body': 'Applied server-side with <b>Node.js / Express</b> for <a href="html/Project/Project4.html">RemindR</a> and <a href="html/Project/Project9.html">ZzaZzam</a>’s API gateway, in <b>k6</b> load-benchmarking scripts (60 VUs across 50,000 documents in <a href="html/Project/Project10.html">Big Data &amp; NoSQL</a>), and across the interactive engine of this bilingual portfolio.',
      'modal.ts.title': 'TypeScript',
      'modal.ts.body': 'Used extensively in strict mode (<b>TypeScript 6</b>) on <a href="html/Project/Project11.html">Angular 22 &amp; OIDC Security</a>: strongly typed domain models and <b>OpenID Connect (Keycloak)</b> JWT claims, generic <code>AbstractApiService&lt;T&gt;</code> data access layer, reactive <b>Signals</b> state (<code>signal()</code>, <code>computed()</code>), functional HTTP interceptors (<code>HttpInterceptorFn</code>), and <code>CanActivateFn</code> route guards.',
      'modal.direct2d.title': 'Direct2D & GPU Acceleration (Logapro Apprenticeship)',
      'modal.direct2d.body': 'Spearheaded the <b>C++ (compiled DLLs integrated with WinDev)</b> rendering engine migration for Logapro’s <b>CATS</b> industrial supervision platform, moving from CPU-bound <b>GDI+</b> to hardware-accelerated <b>Direct2D</b> (COM <code>ID2D1DeviceContext5</code> / <code>ID2D1SvgDocument</code>):<br><br>• <b>In-Memory SVG Caching (<code>svgCache</code>):</b> single disk read into RAM (<code>std::vector&lt;BYTE&gt;</code> &amp; <code>SHCreateMemStream</code>), eliminating redundant I/O across complex industrial synoptics.<br>• <b>Real-Time Vector Animations:</b> live XML DOM manipulation of SVG subtrees by ID (recursive <code>RecolorSubtree</code>, 0–100% interpolated matrix rotations, progressive tank-level fills, cyclic <code>SVGM</code> state animations).<br>• <b>Zoom/Pan &amp; Inverse Hit-Testing:</b> cursor-centered global transformation matrix paired with a cached inverse matrix accurately projecting mouse interactions across any zoom level or DPI scale.<br>• <b>Industrial Performance:</b> profiled with Visual Studio Profiler (<b>&gt; 50,000 simultaneously animated SVG objects at a stable 4 FPS</b>, 50% disk footprint reduction) and deployed on-site at <b>Mannesmann Precision Tubes</b>.',
      'modal.rest.title': 'RESTful API Design & Integration',
      'modal.rest.body': 'Designing and consuming <b>RESTful APIs</b> across corporate and academic systems: building <b>PHP / Symfony</b> REST endpoints documented with <b>Swagger</b> alongside <b>Nextcloud</b> API integration for <b>DriveManager</b> at <b>Logipro</b>; consuming JWT Bearer-protected REST endpoints in <a href="html/Project/Project11.html">Angular 22 &amp; OIDC Security</a>; architecting the <b>Node.js</b> REST gateway for <a href="html/Project/Project9.html">ZzaZzam</a>; and integrating an external REST API in <a href="html/Project/Project8.html">Harry Potter Encyclopedia</a>.',
      'modal.ws.title': 'WebSockets & Real-Time Streaming',
      'modal.ws.body': 'Implemented low-latency bidirectional communication in <a href="html/Project/Project9.html">ZzaZzam</a>: streaming audio payloads and pushing sub-second track identification results between the web frontend, the Node.js gateway, and the high-performance asynchronous C++ server powered by <b>Boost.Asio</b> and <b>Boost.Beast</b>.',
      'modal.methodology.title': 'DDD, TDD & BDD (Logipro R&D Internship)',
      'modal.methodology.body': 'Rigorously applied all three methodologies within an <b>Agile Scrum</b> team (daily standups, sprint reviews, daily <i>Pair-Programming</i> katas) while developing <b>DriveManager</b>, an open-source <b>PHP / Symfony</b> cloud-storage microservice for Logipro’s eIDAS-certified <b>NextSign</b> electronic signature platform:<br><br>• <b>DDD (Domain-Driven Design):</b> clean 3-layer architecture (<b>Domain</b>, <b>Application</b>, <b>Infrastructure</b>) enforcing <b>SOLID</b> and Dependency Inversion—immutable <i>Value Objects</i> (<code>FileName</code>, <code>FileContent</code>, <code>Path</code>, <code>FileId</code>), <code>File</code> root Aggregate, shared Ubiquitous Language wiki, and decoupled repositories (<code>RepositoryInMemory</code> &amp; <code>RepositoryDoctrine</code>).<br>• <b>TDD (Test-Driven Development):</b> strict <i>Red → Green → Refactor</i> workflow using <b>PHPUnit</b>, writing failing unit tests prior to production domain logic.<br>• <b>BDD (Behavior-Driven Development):</b> collaborative business specifications authored in <b>Gherkin</b> (<i>Given / When / Then</i> &amp; <code>Scenario Outline</code>) and automated end-to-end via <b>Behat</b>.',
      'modal.vite.title': 'Vite & Modern Frontend Tooling',
      'modal.vite.body': 'Leveraged for instant Hot Module Replacement (HMR) and tree-shaken modular production bundling in <a href="html/Project/Project8.html">Harry Potter Encyclopedia</a> (Vue.js), the React web client of <a href="html/Project/Project9.html">ZzaZzam</a>, and within the <a href="html/Project/Project11.html">Angular 22</a> compilation pipeline.',
      'modal.powerautomate.title': 'Power Automate (CAF Apprenticeship)',
      'modal.powerautomate.body': 'Architecting and deploying production <b>Microsoft Power Automate</b> workflows during my apprenticeship at <b>CAF de la Haute-Loire</b>: automating financial tracking and budget-allocation tools, business notifications, and data synchronization directly connected to real-time <b>Power BI</b> executive dashboards and <b>Databricks</b> ETL pipelines.',
      'modal.cicd.title': 'Continuous Integration & DevOps (GitLab CI/CD & Buildah)',
      'modal.cicd.body': 'Engineered an end-to-end DevOps pipeline in <a href="html/Project/Project12.html">GitLab CI/CD &amp; Buildah DevOps</a>: daemonless/rootless OCI image builds via <b>Buildah</b>, <b>Multi-Stage Alpine Docker optimization (-87.7%, from 1.65 GB down to 203 MB)</b>, automated unit &amp; E2E testing (<b>Jest &amp; Supertest</b>), native <b>JUnit XML</b> pipeline reporting, and Merge Request-gated <b>GitFlow</b>—complemented by automated <b>PHPUnit / Behat</b> suites at Logipro and <b>GitHub Pages</b> continuous deployment.',
      'modal.databases.title': 'PostgreSQL & MySQL',
      'modal.databases.body': 'Relational schema design, high-throughput indexing, and ORM integration: engineering a massive <b>PostgreSQL</b> inverted index of acoustic hashes <code>(f1, f2, Δt)</code> delivering sub-second track lookups in <a href="html/Project/Project9.html">ZzaZzam</a>; modeling the <b>MySQL</b> database with <b>Prisma ORM</b> for <a href="html/Project/Project4.html">RemindR</a>; and implementing relational persistence via <b>Doctrine ORM</b> in <b>DriveManager</b> at <b>Logipro</b>.',
      'modal.git.title': 'Git, GitHub & GitLab (GitFlow)',
      'modal.git.body': 'Daily collaborative version control with <b>Git</b> and <b>GitFlow</b>: feature branching, CI-gated <i>Merge Requests</i>, and team workflows on <b>GitLab</b> (<a href="html/Project/Project12.html">GitLab CI/CD &amp; Buildah</a>, <a href="html/Project/Project13.html">Machine Learning &amp; Spatial DVF</a>, <a href="html/Project/Project9.html">ZzaZzam</a>, <a href="html/Project/Project10.html">Big Data &amp; NoSQL</a>, <a href="html/Project/Project11.html">Angular 22 &amp; OIDC Security</a>) as well as during my Scrum internship at <b>Logipro</b>, and on <b>GitHub</b> across personal projects.',
      'modal.greenit.title': 'Green IT & Software Eco-Design',
      'modal.greenit.body': 'Certified by the <b>Institut du Numérique Responsable</b> (<a href="assets/img/Main_Page/Certificat_INR.pdf" target="_blank" rel="noopener noreferrer">view INR certificate</a>) and trained through the <b>Digital Collage</b>, <b>Climate Fresk</b>, and <b>2tonnes</b> workshops, I apply resource-efficient and accessible engineering in practice: 50% disk footprint reduction and GPU offloading in C++ Direct2D at Logapro, 99% network payload reduction via pagination and O(1) Redis caching in <a href="html/Project/Project10.html">Big Data &amp; NoSQL</a>, and accessible eco-design for visually impaired players in <a href="html/Project/Project7.html">TetraBlock</a>.',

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
      'projects.card13.title': 'Machine Learning & Spatial DVF',
      'projects.card13.desc': 'Real-estate valuation (6,457 sales), OpenStreetMap POIs & SciPy cKDTree',
      'projects.card12.title': 'GitLab CI/CD & Buildah DevOps',
      'projects.card12.desc': 'Rootless OCI builds, Multi-Stage (-87.7%), Jest/Supertest & GitFlow',
      'projects.card11.title': 'Angular & OIDC Security',
      'projects.card11.desc': 'Secure Angular 22 app with Keycloak (OAuth2/OIDC), RBAC & Zod',
      'projects.card1.title': 'ASCII Art',
      'projects.card1.desc': 'C++ image processing & ASCII conversion software',
      'projects.card2.title': 'UX & Client Analysis',
      'projects.card2.desc': 'Client requirements gathering, UX personas, sitemap & zoning',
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
      'nr.badge': 'Green IT',
      'nr.card1.title': '1. INR Certification & Eco-Design',
      'nr.card1.body': 'Initiated during my Computer Graphics &amp; Eco-Design specialization at IUT Clermont-Auvergne, my engineering approach aligns <b>high software performance</b> with <b>environmental sobriety</b>. I hold the official <b>INR certification</b> (Sustainable IT), viewable <a href="assets/img/Main_Page/Certificat_INR.pdf" target="_blank" rel="noopener noreferrer"><b>here (PDF)</b></a>.',
      'nr.card2.title': '2. Climate & Hardware Lifecycle Workshops',
      'nr.card2.body': 'Active participant in the <b>"2tonnes"</b> interactive 2050 carbon simulation as well as multiple <b>"Digital Collage" (Fresque du Numérique)</b> and <b>"Climate Fresk"</b> workshops at university and at <b>Logipro</b>, analyzing the full lifecycle from mineral extraction to hardware end-of-life.',
      'nr.card3.title': '3. Concrete Engineering Applications',
      'nr.card3.body': 'Directly applied across my software builds: <b>-50% disk footprint</b> and in-memory SVG caching eliminating redundant disk I/O in C++ Direct2D (Logapro), <b>-99% network payload size</b> via pagination and O(1) Redis caching (<a href="html/Project/Project10.html"><b>Big Data &amp; NoSQL</b></a>), and inclusive eco-design (<a href="html/Project/Project7.html"><b>TetraBlock</b></a>).',
      'nr.img1.caption': 'Collaborative Climate Fresk cause-and-effect map completed with the engineering team at Logipro.',
      'nr.img1.fancybox': '<h5 class=\'fg-theme\'>Climate Fresk</h5> <p>Collaborative Climate Fresk workshop completed with the team at Logipro</p>',
      'nr.img2.caption': 'Digital Collage lifecycle environmental impact map and software eco-design action plan produced at Logipro.',
      'nr.img2.fancybox': '<h5 class=\'fg-theme\'>Digital Collage</h5> <p>Digital Collage (Fresque du Numérique) lifecycle workshop completed at Logipro</p>',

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
      'footer.follow': 'Follow me',
      'footer.contact': 'Contact me',
      'footer.contactFormLink': 'Contact Form',
      'footer.sitemap': 'Sitemap',
      'footer.legal': 'Legal Notice',
      'footer.copyright2026': 'Copyright ©2026 Romain Malosse. All rights reserved.',
      'footer.portfolioTitle': 'Romain Malosse – Portfolio',

      // Common Project / Annex Navbar & Buttons
      'proj.prev': '<i class="fas fa-arrow-left"></i> previous',
      'proj.center': 'projects',
      'proj.next': 'next <i class="fas fa-arrow-right"></i>',
      'proj.closeTooltip': 'Close project details',
      'proj.downloadZip': '<i class="fas fa-download"></i> Download Project (.zip)',
      'proj.viewGithub': '<i class="fab fa-github"></i> View on GitHub',
      'proj.viewGitlab': '<i class="fab fa-gitlab"></i> View on GitLab',
      'proj.viewReport': '<i class="fas fa-file-alt"></i> Technical Reports &amp; Patent Study',
      'annex.backHome': 'Back to home',
      'annex.brand.sitemap': 'Sitemap',
      'annex.brand.legal': 'Legal Notice',

      // Project 9: ZzaZzam (with Patent Reading & INPI MOOC deliverables)
      'p9.brand': 'ZzaZzam',
      'p9.h1': 'ZzaZzam – C++ Acoustic Fingerprinting & Music Recognition Engine (DSP)',
      'p9.block1': '<h3 class="project-section-title">Context, Patent Study &amp; Objectives</h3>Engineered in a team at <b>ISIMA (January – June 2026)</b>, <b>ZzaZzam</b> is a distributed acoustic recognition engine grounded in an <b>in-depth technical analysis of audio fingerprinting patents</b> (Avery Wang / Shazam algorithm) and validated by earning the official <b>INPI Patent &amp; Industrial Property MOOC badge</b>.<br><br>Following formal deliverables covering the patent’s DSP algorithm summary, a <b>Technical English DSP &amp; Applied Mathematics</b> lexicon, and full software-modeling documentation, we implemented STFT constellation peak extraction paired into compact hashes <code>h = (f1, f2, Δt)</code> resilient to heavy noise.',
      'p9.img1': 'STFT spectrogram of an audio excerpt showing combinatorial pairing of local spectral peaks into (f1, f2, Δt) hashes.',
      'p9.img2': 'Distributed system topology linking the React client (Web Audio API), Node.js gateway, C++ DSP server, and PostgreSQL.',
      'p9.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – Patent Analysis (INPI) &amp; Software Modeling:</b> Legal and mathematical study of the DSP patent, <b>INPI Patent MOOC</b> certification, and full architectural specification report.</li><li><b>Step 2 – DSP Extraction &amp; Async C++ Server:</b> Hann windowing, STFT computation, and high-concurrency <b>Boost.Asio / Boost.Beast</b> networking querying a <b>PostgreSQL</b> inverted hash index in milliseconds.</li><li><b>Step 3 – API Gateway &amp; Live Browser Capture:</b> Stream orchestration via a <b>Node.js</b> gateway and live microphone PCM capture in <b>React (Web Audio API)</b>.</li><li><b>Step 4 – Time-Offset Cross-Correlation:</b> Filtering candidate hash collisions via a <code>Δt = t_db - t_sample</code> offset histogram isolating the true match.</li></ul>',
      'p9.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> Modern C++, Boost.Asio / Boost.Beast, PostgreSQL, React, Web Audio API, Node.js, WebSockets.</li><li><b>Engineering &amp; Intellectual Property:</b> International patent comprehension &amp; synthesis (<b>INPI</b> badge), scientific English for DSP, formal software modeling, and low-latency distributed GitLab integration.</li><li><b>Soft Skills Developed:</b> Mathematical rigor, cross-stack team coordination, and methodical persistence when tuning noise-resilience thresholds.</li></ul>',
      'p9.img3': 'Time-offset cross-correlation histogram isolating a sharp identification peak in under one second.',
      'p9.conclusion': '<h3 class="conclusion-title">Key Takeaways — From Signal Theory to Sub-Second Distributed Systems</h3><b>ZzaZzam</b> bridges low-level C++ systems engineering and modern full-stack web architecture, achieving sub-second, noise-resilient audio identification end-to-end.',

      // Project 10: Big Data & NoSQL
      'p10.brand': 'Big Data & NoSQL',
      'p10.h1': 'Big Data & Polyglot NoSQL Architecture: MongoDB, Redis, ElasticSearch 8 & k6 Load Benchmarking',
      'p10.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>Engineered during my 2<sup>nd</sup> year at <b>ISIMA</b>, this project orchestrates an <b>11-container polyglot NoSQL architecture via Docker Compose</b> to store, accelerate, and index an Open Data catalog of <b>50,017 historical manuscripts</b>.<br><br>The goal was to overcome single-database bottlenecks by combining document persistence, in-memory caching, linguistic full-text search, and empirical load telemetry.',
      'p10.img1': '11-service Docker Compose topology and k6 / Grafana benchmark results (-30.4% median latency under 60 concurrent virtual users).',
      'p10.img2': 'Typo-tolerant ElasticSearch full-text query ("Paskal" instantaneously retrieves all 30 manuscripts by "Blaise Pascal").',
      'p10.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – Document Store &amp; Network Sobriety (MongoDB):</b> BSON CRUD lifecycle and server-side pagination (100 docs/page) cutting payload size by <b>99%</b> (74 KB vs. 12.3 MB).</li><li><b>Step 2 – Two-Tier Cache &amp; O(1) Invalidation (Redis 7):</b> Raw HTML caching paired with atomic version-key incrementing (<code>INCR tp:list:version</code>) eliminating <i>Cache Thrashing</i>.</li><li><b>Step 3 – Linguistic Full-Text Search (ElasticSearch 8):</b> 500-doc batch <i>Bulk API</i> indexing, custom French stemming, and boosted fuzzy DSL queries (<code>titre^2</code>, <code>fuzziness: AUTO</code>).</li><li><b>Step 4 – Cross-DB Consistency &amp; k6 Benchmarking:</b> Real-time write synchronization across engines, validated under 60 VUs (<b>-30.4% median latency</b>, <b>+21.3% throughput</b>, 0.00% errors).</li></ul>',
      'p10.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> MongoDB, Redis 7, ElasticSearch 8, Kibana, Docker Compose, k6 (JavaScript), InfluxDB, Grafana, PHP 8.3.</li><li><b>Engineering &amp; Domain Practice:</b> Polyglot persistence, distributed cache invalidation (CAP trade-offs), load engineering, and observability telemetry.</li><li><b>Soft Skills Developed:</b> Evidence-driven engineering mindset, bottleneck diagnosis under concurrency, and Green IT network efficiency awareness.</li></ul>',
      'p10.img3': 'Kibana Dev Tools console profiling a boosted multi_match DSL query executed in 11 ms across 50,017 manuscripts.',
      'p10.conclusion': '<h3 class="conclusion-title">Key Takeaways — Validating Distributed NoSQL Trade-Offs Through Telemetry</h3>Beyond its intentionally lean UI, this project provided production-grade experience synchronizing specialized NoSQL engines and proving every architectural optimization with k6 and Grafana metrics.',

      // Project 11: Angular & OIDC Security
      'p11.brand': 'Angular & OIDC Security',
      'p11.h1': 'Secure Web Application in Angular 22: Keycloak Authentication (OAuth2 / OIDC), RBAC & Zod Validation',
      'p11.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>Built for the <b>Secure Web Development course at ISIMA</b>, this school-management SPA (students, courses, grades, and administration) applies enterprise <b>OAuth2 / OpenID Connect</b> security patterns inside a <b>modern Angular 22</b> architecture (Standalone Components and 100% <b>Signals</b> reactivity).',
      'p11.img1': 'OIDC-authenticated Angular Material dashboard displaying hydrated Keycloak JWT claims and the live RBAC role switcher.',
      'p11.img2': 'Runtime schema validation blocking an out-of-scale grade (25 / 20) alongside custom formatting pipes.',
      'p11.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – OIDC Identity Federation (Keycloak):</b> <i>Authorization Code + PKCE</i> flow, JWT claim hydration, and profile sync against the protected <code>/whoami</code> endpoint.</li><li><b>Step 2 – Interceptors &amp; Generic API Layer:</b> Automatic <code>Authorization: Bearer</code> token injection, generic <code>AbstractApiService&lt;T&gt;</code>, and centralized HTTP error normalization (<code>HttpInterceptorFn</code>).</li><li><b>Step 3 – Defensive Validation &amp; Custom Primitives:</b> Dynamic per-course scale validation at runtime, custom directives (<code>*appIfAuthenticated</code>, <code>appConfirmDelete</code>), and pure formatting pipes.</li><li><b>Step 4 – Role-Based Access Control (RBAC):</b> Live Teacher / Administrator switching (<code>PUT /role</code>) and lazy-loaded route protection via functional <code>CanActivateFn</code> guards.</li></ul>',
      'p11.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> TypeScript 6, Angular 22 (Signals), Angular Material, Keycloak (OAuth2 / OIDC), REST APIs, Vitest.</li><li><b>Engineering &amp; Domain Practice:</b> <i>Security by Design</i>, RBAC privilege separation, defensive client-side validation, and modular frontend architecture.</li><li><b>Soft Skills Developed:</b> Strict typing rigor, proactive edge-case and security threat anticipation, and user-friendly error feedback design.</li></ul>',
      'p11.img3': 'Administration portal guarded by adminGuard featuring reactive global KPIs and computed per-course averages.',
      'p11.conclusion': '<h3 class="conclusion-title">Key Takeaways — Combining Reactive Frontend Ergonomics with Enterprise OIDC Security</h3>This project unites delegated OAuth2/OIDC authentication, granular RBAC route protection, and clean 100% Signals reactivity in TypeScript 6.',

      // Project 12: GitLab CI/CD & Buildah DevOps
      'p12.brand': 'GitLab CI/CD & DevOps',
      'p12.h1': 'GitLab CI/CD Pipeline & Secure Containerization: Rootless Buildah, Multi-Stage Alpine (-87.7%) & JUnit Reporting',
      'p12.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>Engineered during my 2<sup>nd</sup> year at <b>ISIMA</b>, this <b>Continuous Integration &amp; DevOps</b> project involved architecting a secure, eco-designed <b>GitLab CI/CD</b> pipeline around a <b>Node.js / Express</b> REST microservice (<code>/health</code>, <code>/version</code>).<br><br>The dual engineering objective was to eliminate privileged <i>Docker-in-Docker</i> security risks on shared runners using daemonless <b>Buildah</b>, while shrinking OCI container footprints and automating unit, E2E, and native <b>JUnit XML</b> quality gates within a <b>GitFlow</b> workflow.',
      'p12.img1': 'GitLab CI/CD pipeline (#47477) successfully orchestrating all 4 jobs (build-app, test-unit, test-e2e, and report) on the feature branch.',
      'p12.img2': 'GitFlow Merge Request (!1) CI validation paired with the -87.7% OCI image reduction (1.65 GB Debian down to 203 MB / 50.1 MB compressed Alpine Multi-Stage).',
      'p12.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – Multi-Stage Alpine &amp; .dockerignore:</b> Pruning build contexts and separating build/runtime stages on <code>node:20-alpine</code> (<code>npm ci --omit=dev</code>), cutting image size from <b>1.65 GB to 203 MB (-87.7%, 50.1 MB compressed)</b>.</li><li><b>Step 2 – Daemonless Rootless OCI Builds (Buildah):</b> Replacing privileged Docker-in-Docker with <b>Buildah</b> (<code>STORAGE_DRIVER=vfs</code>) to assemble OCI images securely without root daemon access on shared GitLab runners.</li><li><b>Step 3 – Decoupled Express App &amp; Automated Testing:</b> Separating <code>app.js</code> from <code>server.js</code> to run pure unit tests via <b>Jest</b> and in-memory HTTP E2E tests via <b>Supertest</b> in parallel without port collisions.</li><li><b>Step 4 – GitFlow Governance &amp; JUnit Reporting:</b> Merge-Request gated branching (<code>feature/version-endpoint → develop → master</code>), CI variable precedence verification, and downloadable Markdown + native <b>JUnit XML</b> test reports.</li></ul>',
      'p12.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> GitLab CI/CD (YAML), Multi-Stage Docker, Buildah (rootless OCI), Node.js / Express, Jest, Supertest, jest-junit, GitFlow.</li><li><b>Engineering &amp; Domain Practice:</b> <i>DevSecOps</i> runner hardening (eliminating privileged daemons), <i>Green IT</i> container registry &amp; bandwidth sobriety, and testable service decoupling.</li><li><b>Soft Skills Developed:</b> Reproducible automation discipline, clean collaborative Git history management, and transparent quality reporting.</li></ul>',
      'p12.img3': 'Native GitLab JUnit XML Tests tab displaying 7/7 passing unit and E2E test suites (100% success rate in 642 ms).',
      'p12.conclusion': '<h3 class="conclusion-title">Key Takeaways — Industrializing Software Quality with Security and Sobriety</h3>This project solidified modern DevOps best practices under <b>GitLab CI/CD</b>: lean Multi-Stage images (-87.7%), rootless <b>Buildah</b> builds, decoupled test suites, and traceable <b>GitFlow</b> delivery.',

      // Project 13: Machine Learning & Spatial DVF Valuation
      'p13.brand': 'Machine Learning & Geodata',
      'p13.h1': 'Machine Learning & Spatial Geodata: Real-Estate Valuation (DVF) Enriched with OpenStreetMap Urban Environment',
      'p13.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>Conducted during my engineering curriculum at <b>ISIMA</b>, this <b>Machine Learning</b> project predicts residential real-estate transaction values across <b>Clermont-Ferrand (INSEE 63113, 2022–2024)</b> by combining intrinsic property attributes with surrounding urban amenity density.<br><br>Rather than relying on a static toy dataset, we engineered an automated Open Data ETL pipeline querying <b>Etalab Geo-DVF</b>, <b>Cerema</b>, and <b>OpenStreetMap Overpass</b> APIs with persistent local caching to respect public API servers (network sobriety).',
      'p13.img1': 'Geospatial distribution of the 6,457 cleaned residential sales in Clermont-Ferrand (€/m²) with illustrative 300 m and 800 m cKDTree search radii around Place de Jaude.',
      'p13.img2': '5-Fold cross-validation across 6,457 transactions showing strong ensemble gains (R² = 0.773 and MAE = €28.4k with HistGradientBoosting vs. €61.6k baseline).',
      'p13.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – Open Data ETL &amp; Domain Cleaning:</b> Filtering <b>26,758 raw DVF records (10,544 mutations)</b> by removing multi-unit bulk sales, non-standard transfers, and €1 symbolic outliers to isolate <b>6,457 clean residential transactions</b>.</li><li><b>Step 2 – Logarithmic Spatial Indexing (SciPy cKDTree):</b> Extracting <b>4,772 OpenStreetMap POIs</b> (2,397 shops, 2,122 transit stops, 253 schools) projected onto local metric coordinates to compute <b>300 m / 800 m densities</b> and nearest-amenity distances.</li><li><b>Step 3 – 48 Engineered Features:</b> Crafting structural ratios (<code>surface_par_piece</code>, <code>ratio_bati_terrain</code>) and cyclical polar encodings (<code>sin θ</code>, <code>cos θ</code>) relative to downtown.</li><li><b>Step 4 – Supervised Benchmarking &amp; Cross-Validation:</b> 5-Fold evaluation comparing a median baseline, regularized linear <b>Ridge</b> (R² = 0.570), and non-linear ensembles (<b>Random Forest</b> R² = 0.752; <b>HistGradientBoosting</b> R² = 0.773, MAE = €28.4k).</li></ul>',
      'p13.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> Python, Scikit-Learn, SciPy (<code>spatial.cKDTree</code>), NumPy / Pandas, Matplotlib, Geo-DVF / Cerema / Overpass REST APIs, GitLab.</li><li><b>Engineering &amp; Domain Practice:</b> End-to-end Data Science pipeline design, data-leakage prevention, k-fold cross-validation, and model explainability via permutation feature importance.</li><li><b>Soft Skills Developed:</b> Critical scrutiny of noisy real-world public records, scientific hypothesis testing, and clear visual storytelling of statistical results.</li></ul>',
      'p13.img3': 'Permutation feature importance (ΔR²) highlighting how living/land area interacts with spatial coordinates, orientation, and OSM public-transit density.',
      'p13.conclusion': '<h3 class="conclusion-title">Key Takeaways — Bridging Real-Estate Open Data and Spatial Indexing</h3>Directly echoing my daily work as a <b>Data Apprentice at CAF</b>, this project demonstrates how rigorous domain cleaning and fast <b>cKDTree</b> geospatial enrichment enable <b>Gradient Boosting</b> models to capture real urban market dynamics.',

      // Project 1: ASCII Art
      'p1.brand': 'ASCII Art',
      'p1.h1': 'Design of a C++ Image Processing Program Converting Pictures into ASCII Art',
      'p1.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>Built during my first year of Computer Science from formal client specifications, this project involved engineering a <b>C++</b> command-line tool that converts grayscale raster images into accurate <b>ASCII Art</b> representations.<br><br>Each pixel’s luminance value is quantized and mapped to an equivalent character density from a user-configurable palette.',
      'p1.img1': 'Source grayscale raster image (PGM format) supplied as input to the C++ converter.',
      'p1.img2': 'Quantized ASCII Art rendered in the console using a 7-level character density palette ("WW" down to "..").',
      'p1.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – Raster Header &amp; Pixel Parsing:</b> Low-level C++ file stream parsing extracting image dimensions and the 0–255 grayscale luminance matrix.</li><li><b>Step 2 – Dynamic Character Palette:</b> Parsing external palette files of arbitrary length and computing adaptive quantization thresholds automatically.</li><li><b>Step 3 – Quantization &amp; Dual Output:</b> Matrix-to-character transcoding streamed simultaneously to standard output and a persistent <code>.txt</code> artifact.</li><li><b>Step 4 – Interactive Console Workflow:</b> User-friendly CLI prompts enabling anyone to select source images and palettes without recompiling.</li></ul>',
      'p1.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> C++, binary/text file I/O streams (<code>fstream</code>), 2D array buffers, and PGM raster processing.</li><li><b>Engineering &amp; Domain Practice:</b> Translating client specifications into code, adaptive quantization algorithms, and defensive file-error handling.</li><li><b>Soft Skills Developed:</b> Self-directed learning of digital image formats, attention to boundary conditions, and end-user usability awareness.</li></ul>',
      'p1.img3': 'Automatically exported text file preserving the exact aspect ratio and shading of the original illustration.',
      'p1.conclusion': '<h3 class="conclusion-title">Key Takeaways — Mastering Low-Level File Streams and Image Quantization in C++</h3>This foundational project built strong habits in low-level C++ binary/text file manipulation while delivering a flexible tool faithful to client requirements.',

      // Project 2: UX & Client Analysis
      'p2.brand': 'UX & Client Analysis',
      'p2.h1': 'Client Requirements Analysis & UX Information Architecture for Le Puy-en-Velay Conservatory',
      'p2.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>Conducted in a project-management team workshop, this study focused on <b>client requirements gathering and UX architecture</b> for the future website of the music and arts conservatory ("Ateliers des Arts") of Le Puy-en-Velay.<br><br>Acting as discovery project leads, our goal was to translate institutional priorities and visitor needs into actionable functional specifications, personas, sitemaps, and zoning wireframes.',
      'p2.img1': 'Three UX persona profiles (Delphine Moreau, Louis Martineau, and Valérie Dupont) representing the primary, secondary, and tertiary visitor targets.',
      'p2.img2': 'Target website sitemap structuring navigation across artistic departments, cultural events, media library, and practical info.',
      'p2.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – Discovery &amp; Stakeholder Interview:</b> Reviewing client context briefs, crafting a targeted questionnaire, and leading a formal stakeholder interview.</li><li><b>Step 2 – Competitive Audit &amp; UX Personas:</b> Benchmarking peer conservatory portals and modeling personas <i>Delphine Moreau</i>, <i>Louis Martineau</i>, and <i>Valérie Dupont</i>.</li><li><b>Step 3 – Information Architecture:</b> Card-sorting workshops defining the full navigation tree and content hierarchy.</li><li><b>Step 4 – Zoning Wireframes &amp; Pitch:</b> Designing homepage/header/footer zoning layouts and presenting the specification deck to the client.</li></ul>',
      'p2.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>UX Tools &amp; Deliverables:</b> Persona modeling, sitemap mind-maps, zoning wireframes, competitive benchmark matrices, and executive presentations.</li><li><b>Engineering &amp; Domain Practice:</b> Requirements engineering, functional specification writing, stakeholder interviewing, and user-centered design.</li><li><b>Soft Skills Developed:</b> Active listening, structured synthesis, persuasive public speaking, and iterative questioning of initial assumptions.</li></ul>',
      'p2.img3': 'Homepage zoning wireframe organizing quick access to artistic disciplines, rolling news, interactive map, and contact links.',
      'p2.conclusion': '<h3 class="conclusion-title">Key Takeaways — Grounding Software Architecture in Real User Needs</h3>This study reinforced a core engineering lesson: successful digital products start with rigorous stakeholder listening, evidence-based personas, and clear information hierarchy.',

      // Project 3: Comparaison algorithmique
      'p3.brand': 'Algorithm Comparison',
      'p3.h1': 'C++ Benchmarking Suite & Complexity Analysis of Sorting Algorithms Across Data Distributions',
      'p3.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>This project aimed to engineer an <b>automated C++ benchmarking harness</b> comparing theoretical asymptotic complexity against empirical operation counts across classic and divide-and-conquer sorting algorithms (Selection, Bubble, Optimized Bubble, Comb Sort, QuickSort).',
      'p3.img1': 'C++ benchmark console output verifying sort correctness and logging exact comparison counts.',
      'p3.img2': 'Structured CSV dataset automatically exported across array sizes N (5 to 500) and initial data distributions.',
      'p3.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – C++ Implementation &amp; Formal Proof:</b> Modular C++ sorting implementations instrumented with comparison counters alongside formal Big-O proofs.</li><li><b>Step 2 – Distribution Generators:</b> Automated test campaigns sweeping <code>N</code> from 5 to 500 across random, sorted, reversed, and partially disordered arrays.</li><li><b>Step 3 – Automated CSV Pipeline:</b> Programmatic export of multi-series benchmark tables for reproducible analysis.</li><li><b>Step 4 – Asymptotic Curve Fitting:</b> Plotting empirical comparison curves against theoretical <code>O(N²)</code> and <code>O(N log N)</code> bounds.</li></ul>',
      'p3.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> C++, divide-and-conquer algorithms, automated CSV file generation, and statistical data plotting.</li><li><b>Engineering &amp; Domain Practice:</b> Empirical code profiling, time/space complexity analysis, automated correctness assertions, and edge-case testing.</li><li><b>Soft Skills Developed:</b> Analytical precision, scientific hypothesis verification through measurement, and clear technical reporting.</li></ul>',
      'p3.img3': 'Comparative complexity curves highlighting the asymptotic gap between quadratic O(N²) sorts and O(N log N) algorithms.',
      'p3.conclusion': '<h3 class="conclusion-title">Key Takeaways — Selecting Algorithms Based on Real Input Distributions</h3>This benchmark instilled the habit of pairing theoretical complexity analysis with empirical profiling and automated correctness checks.',

      // Project 4: RemindR
      'p4.brand': 'RemindR',
      'p4.h1': 'RemindR – Collaborative Shared Reminder Web Application in Node.js',
      'p4.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>Built in a two-person software engineering team, <b>RemindR</b> is a collaborative web application enabling users to form workspaces, schedule shared group reminders, and track task completion from a centralized dashboard.',
      'p4.img1': 'Landing and authentication view of the RemindR collaborative web platform.',
      'p4.img2': 'Workspace management screen for creating and joining collaborative reminder groups.',
      'p4.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – Relational Schema (Model):</b> Designing User, Group, and Reminder tables in <b>MySQL</b> accessed via type-safe <b>Prisma ORM</b> queries.</li><li><b>Step 2 – Access Control &amp; Security (Controller):</b> Building <b>Node.js / Express</b> controllers enforcing session auth, group membership permissions, and SQL-injection protection.</li><li><b>Step 3 – Server-Side Templating (View):</b> Composing reusable UI layouts with <b>Handlebars</b> templates.</li><li><b>Step 4 – Integration Testing:</b> End-to-end verification of task creation, overdue highlighting, and status synchronization.</li></ul>',
      'p4.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> JavaScript (Node.js, Express), Prisma ORM, MySQL, Handlebars, HTML5 / CSS3, Git / GitHub.</li><li><b>Engineering &amp; Domain Practice:</b> MVC backend architecture, route-level authorization &amp; parameterized SQL security, relational modeling, and package version management.</li><li><b>Soft Skills Developed:</b> Effective pair collaboration, clear module ownership, and user-centric workflow design.</li></ul>',
      'p4.img3': 'Group reminders dashboard separating active tasks from overdue deadlines.',
      'p4.conclusion': '<h3 class="conclusion-title">Key Takeaways — Building a Secure MVC Web Backend Collaborative Stack</h3>RemindR solidified my command of Node.js/Express MVC architecture, ORM data modeling, and proactive web security practices.',

      // Project 5: DreadCastle
      'p5.brand': 'DreadCastle',
      'p5.h1': 'DreadCastle – Procedural 3D Horror Escape Game Built with Unity',
      'p5.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>Developed in a team from November 2023 to March 2024 at IUT Clermont-Auvergne, <b>DreadCastle</b> is a 3D horror Escape Game in <b>Unity</b> featuring <b>procedural room generation</b> so every playthrough offers a fresh castle layout.',
      'p5.img1': 'Atmospheric 3D starting chamber inside the procedurally assembled castle.',
      'p5.img2': 'Final monster encounter rendered under dynamic Unity lighting.',
      'p5.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – Agile Scrum Framing:</b> Product backlog creation, iterative sprint planning, and milestone tracking across the team.</li><li><b>Step 2 – Procedural 3D Level Assembly:</b> C# generation algorithm connecting modular 3D rooms dynamically without spatial overlap.</li><li><b>Step 3 – Puzzle Mechanics &amp; First-Person Controller:</b> Modular interaction raycasting, clue progression logic, and event triggers.</li><li><b>Step 4 – Lighting &amp; Spatial Atmosphere:</b> Real-time lighting, 3D soundscapes, and win/loss UI flows.</li></ul>',
      'p5.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> C#, Unity 3D engine, 3D asset integration, real-time lighting, and Git.</li><li><b>Engineering &amp; Domain Practice:</b> Agile project leadership as <b>Scrum Master</b> (sprint planning, standups, retrospectives), procedural generation algorithms, and component-based design.</li><li><b>Soft Skills Developed:</b> Team coordination, constructive communication, priority arbitration, and reliable milestone delivery.</li></ul>',
      'p5.img3': 'End-of-run victory screen confirming the player’s escape from the procedural dungeon.',
      'p5.conclusion': '<h3 class="conclusion-title">Key Takeaways — Pairing Procedural 3D Engineering with Agile Scrum Leadership</h3>Alongside procedural C# architecture in Unity, serving as Scrum Master on DreadCastle gave me hands-on experience leading an engineering team through iterative sprints.',

      // Project 6: Platformer 2D
      'p6.brand': '2D Platformer',
      'p6.h1': 'Design & Development of a 2D Action-Platformer in Unity & C#',
      'p6.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>Built individually from March to June 2023 during my first year of Computer Science, this complete <b>2D action-platformer</b> served as my foundational deep dive into object-oriented <b>C#</b> programming and the <b>Unity</b> engine.',
      'p6.img1': 'In-game HUD showing the protagonist, health bar, and quick-select jump potion slot.',
      'p6.img2': 'Overlay pause menu offering live display resolution switching and multi-channel audio sliders.',
      'p6.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – 2D Physics &amp; Player Controller:</b> Responsive movement, jumping, collision detection (<code>Rigidbody2D</code> / <code>Collider2D</code>), and sprite animation state machines.</li><li><b>Step 2 – Combat &amp; Enemy AI:</b> Enemy patrol behaviors, boss encounter mechanics, health tracking, and damage feedback.</li><li><b>Step 3 – In-Game Economy &amp; Consumables:</b> Interactive potion merchant NPC, coin collection, and temporary stat-boost potions.</li><li><b>Step 4 – Multi-Level Progression &amp; Save System:</b> Level transitions, local state persistence, and full UI menus (HUD, pause, settings).</li></ul>',
      'p6.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> C# (OOP), Unity 2D, 2D Physics, Tilemaps, Animator, and UI Canvas.</li><li><b>Engineering &amp; Domain Practice:</b> End-to-end game loop architecture, decoupled entity scripting, and persistent save state management.</li><li><b>Soft Skills Developed:</b> Full autonomy across a 3-month build cycle, methodical physics debugging, and creative level design.</li></ul>',
      'p6.img3': 'Interactive shop dialog with an NPC merchant offering health and speed potions in exchange for collected coins.',
      'p6.conclusion': '<h3 class="conclusion-title">Key Takeaways — Building a Solid Foundation in Real-Time Object-Oriented C#</h3>Completing this first end-to-end Unity game established the C# architecture and state-management fundamentals behind my later 3D and accessibility projects.',

      // Project 7: TetraBlock
      'p7.brand': 'TetraBlock',
      'p7.h1': 'TetraBlock – Accessible & Eco-Designed Video Game for Visually Impaired Players (Unity / C#)',
      'p7.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>Created in a team at IUT Clermont-Auvergne, <b>TetraBlock</b> is a Tetris-inspired puzzle game addressing a dual responsible-engineering challenge: making gameplay <b>fully accessible to low-vision and blind players</b> while adhering to strict <b>software eco-design (Green IT)</b> principles.',
      'p7.img1': 'High-contrast accessible settings screen featuring spoken audio cues for eyes-free menu navigation.',
      'p7.img2': 'Low-vision gameplay mode pairing maximum-contrast block outlines with spatialized stereo audio guidance.',
      'p7.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – Spatial Audio Guidance Engine:</b> C# stereo sound-cue system communicating horizontal piece coordinates, rotation states, and cleared lines in real time.</li><li><b>Step 2 – Four Inclusive Game Modes:</b> <i>Classic</i> (playable 100% eyes-free), <i>Retro</i>, <i>Bonus</i> (dynamic modifiers), and <i>Zen</i> (stress-free endless mode).</li><li><b>Step 3 – Accessible Menu Ergonomics:</b> Oversized high-contrast UI buttons paired with systematic audio announcements on focus/selection.</li><li><b>Step 4 – Green IT Resource Optimization:</b> Asset pooling, compressed audio/texture footprint, and lean rendering loops minimizing CPU/GPU draw.</li></ul>',
      'p7.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> C#, Unity (Spatial Audio, accessible UI/HUD), Git / GitHub.</li><li><b>Engineering &amp; Domain Practice:</b> Digital accessibility engineering (visual impairment inclusion), Green IT software eco-design (INR standards), and memory optimization.</li><li><b>Soft Skills Developed:</b> User empathy, creative problem-solving beyond purely visual interfaces, and purpose-driven teamwork.</li></ul>',
      'p7.img3': 'Bonus challenge mode introducing dynamic modifiers while preserving high-contrast visual clarity.',
      'p7.conclusion': '<h3 class="conclusion-title">Key Takeaways — Proving Inclusion, Performance, and Eco-Design Reinforce Each Other</h3>TetraBlock reflects my core engineering philosophy: designing for universal accessibility and Green IT sobriety from day one yields leaner, cleaner software for everyone.',

      // Project 8: Encyclopédie Harry Potter
      'p8.brand': 'Harry Potter Encyclopedia',
      'p8.h1': 'Interactive Web Encyclopedia of the Harry Potter Universe (Vue.js, Vite & REST API)',
      'p8.block1': '<h3 class="project-section-title">Context &amp; Objectives</h3>This frontend project involved engineering a fast, responsive <b>Single-Page Application (SPA)</b> with <b>Vue.js</b> and <b>Vite</b> to browse, search, and filter an extensive external <b>REST API</b> covering books, characters, potions, and spells from the Harry Potter universe.',
      'p8.img1': 'Landing view of the Vue.js encyclopedia showcasing thematic collection entry cards.',
      'p8.img2': 'Live search bar dynamically filtering character cards retrieved asynchronously from the REST API.',
      'p8.block2': '<h3 class="project-section-title">Architecture &amp; Implementation Steps</h3><ul class="project-list"><li><b>Step 1 – Modular Vite Setup:</b> Fast HMR development workflow structured around reusable reactive Vue.js card and layout components.</li><li><b>Step 2 – Asynchronous REST Integration:</b> Fetching remote JSON collections with clean loading states and fallback handling for incomplete records.</li><li><b>Step 3 – Instant Search Filtering:</b> Reactive client-side query filtering across characters, books, spells, and potions.</li><li><b>Step 4 – DOM-Efficient Pagination:</b> Paginated catalog views limiting active DOM nodes per page for smooth rendering and browser sobriety.</li></ul>',
      'p8.block3': '<h3 class="project-section-title">Technical, Engineering &amp; Soft Skills</h3><ul class="project-list"><li><b>Languages &amp; Stack:</b> JavaScript ES6+, Vue.js, Vite, REST API consumption (JSON), HTML5 / CSS3, Git / GitHub.</li><li><b>Engineering &amp; Domain Practice:</b> Component-based SPA architecture, DOM performance optimization via pagination, and responsive multi-screen layout design.</li><li><b>Soft Skills Developed:</b> UX polish attention, autonomy integrating third-party API documentation, and clean code organization.</li></ul>',
      'p8.img3': 'Potions catalog demonstrating the dynamic pagination controller navigating across 17 result pages.',
      'p8.conclusion': '<h3 class="conclusion-title">Key Takeaways — Mastering Reactive Component Architecture and REST Integration</h3>Building this encyclopedia strengthened my modern SPA engineering habits—decoupled components, instant search, and lean pagination—later applied to React and Angular.',

      // Plan du site (Sitemap)
      'sitemap.h1': 'Sitemap',
      'sitemap.about': 'About – Romain Malosse',
      'sitemap.skills': 'Skills & Certifications',
      'sitemap.projects': 'Projects',
      'sitemap.p9': 'ZzaZzam – C++ Acoustic Fingerprinting & Music Recognition Engine',
      'sitemap.p10': 'Big Data & NoSQL – MongoDB, Redis, ElasticSearch 8, k6 & Grafana',
      'sitemap.p13': 'Machine Learning & Spatial DVF – Real-Estate Valuation & SciPy cKDTree',
      'sitemap.p12': 'GitLab CI/CD & DevOps – Rootless Buildah, Multi-Stage Alpine & JUnit',
      'sitemap.p11': 'Angular & OIDC Security – Angular 22, Keycloak, RBAC & Zod Web App',
      'sitemap.p1': 'ASCII Art – C++ Image Conversion Software',
      'sitemap.p2': 'UX & Client Analysis – Conservatory Portal Study',
      'sitemap.p3': 'Algorithm Comparison – Sorting Algorithm Benchmark',
      'sitemap.p4': 'Remindr – Collaborative Reminder Web Application',
      'sitemap.p5': 'DreadCastle – Procedural 3D Escape Game in Unity',
      'sitemap.p6': '2D Platformer – Unity Platformer Video Game',
      'sitemap.p7': 'TetraBlock – Accessible & Eco-Designed Video Game',
      'sitemap.p8': 'Harry Potter Encyclopedia – Vue.js & Vite Web App',
      'sitemap.nr': 'Green IT',
      'sitemap.parcours': 'Background (Education & Work Experience)',
      'sitemap.contact': 'Contact',
      'sitemap.self': 'Sitemap',
      'sitemap.legal': 'Legal Notice',

      // Mentions légales (Legal Notice - without public personal phone number)
      'legal.h1': 'Legal Notice',
      'legal.ownerTitle': '<strong>Website Owner:</strong>',
      'legal.ownerBody': 'Name: Romain Malosse<br>Location: Le Puy-en-Velay / Clermont-Ferrand, France<br>Email: <a href="mailto:romain.malosse43@icloud.com">romain.malosse43@icloud.com</a>',
      'legal.hostTitle': '<strong>Hosting Provider:</strong>',
      'legal.hostBody': 'Host: GitHub Pages (GitHub, Inc.)<br>Address: 88 Colin P. Kelly Jr St, San Francisco, CA 94107, United States<br>Contact / Support: <a href="https://support.github.com" target="_blank" rel="noopener noreferrer">https://support.github.com</a>',
      'legal.devTitle': '<strong>Development:</strong>',
      'legal.devBody': 'Designed and developed by: Romain Malosse<br>Contact: <a href="mailto:romain.malosse43@icloud.com">romain.malosse43@icloud.com</a> or via the <a href="../index.html#contact">contact form</a>.',
      'legal.termsTitle': '<strong>Terms of Use:</strong>',
      'legal.termsBody': 'Use of this website is governed by applicable laws and regulations. By accessing and browsing this website, you agree to these terms of use.',
      'legal.gdprTitle': '<strong>Personal Data Protection (GDPR):</strong>',
      'legal.gdprBody': 'Information submitted through the contact form is solely used to reply to your inquiries and is never shared with third parties. Processing complies with the French Data Protection Act and EU GDPR. You may exercise your right of access, rectification, or deletion by emailing: romain.malosse43@icloud.com.',
      'legal.ipTitle': '<strong>Intellectual Property:</strong>',
      'legal.ipBody': 'All content featured on this website (texts, images, screenshots, diagrams, and source code) is protected by copyright law. Any unauthorized reproduction or use is strictly prohibited.',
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

    if (typeof window.equalizeProjectCards === 'function') {
      window.equalizeProjectCards();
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
