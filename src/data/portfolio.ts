/** Where the site is online, for the links and texts that name it. */
export const siteAddress = "portfolio-v2-blush-theta.vercel.app";

export const personalInfo = {
  name: "Nicolas Segond",
  title: "Développeur Fullstack",
  /** One-line pitch shown first to recruiters. */
  headline: "Développeur Fullstack React / Symfony",
  availability: "Disponible immédiatement",
  contract: "CDI ou CDD",
  /** Where the job is wanted, not where home is. */
  location: "Lille",
  relocation: "Prêt à déménager",
  /** Roles open to, besides the headline. */
  openTo: "Ouvert aussi à la gestion de projet et au lead technique",
  remote: "Ouvert au remote",
  /** Years in a company (work-study at Topo), short internships not counted. */
  yearsExperience: 3,
  mainStack: ["React", "Symfony", "API Platform", "PHP", "JavaScript", "CI/CD"],
  bio: "Je build des apps de A à Z — du design system au pipeline Kubernetes. 3 ans d'alternance en conditions réelles, un mastère en poche, et une obsession pour le code propre et les archis scalables.",
  email: "nicolassegond0@gmail.com",
  linkedin: "https://www.linkedin.com/in/nicolassegond/",
  github: "https://github.com/NicolasSegond",
  photo: "/photo1.webp",
};

export const spokenLanguages = [
  { name: "Français", level: "Langue maternelle" },
  { name: "Anglais", level: "Intermédiaire" },
  { name: "Espagnol", level: "Notions scolaires" },
];

export const skills = {
  "Languages": ["TypeScript", "JavaScript", "PHP", "Python", "SQL", "HTML", "CSS"],
  "Frontend": ["React", "Next.js", "Tailwind CSS", "jQuery"],
  "Backend": ["Symfony", "API Platform", "Node.js"],
  "Data": ["MySQL", "PostgreSQL", "MongoDB", "Kafka", "RabbitMQ"],
  "DevOps": ["Docker", "Kubernetes", "CI/CD", "WSL / Linux"],
  "Infra & Auth": ["Traefik", "Kong", "Keycloak", "Ory Hydra"],
  "Qualité": ["PHPUnit", "PHPStan"],
  "Monitoring": ["Prometheus", "Grafana"],
  "Outils": ["Git (Hub & Lab)", "WordPress", "Figma"],
};

export const timeline = [
  {
    year: "2018 — 2021",
    title: "Baccalauréat Général",
    location: "Lycée Albert Chatelet",
    description: "Spécialités NSI, Mathématiques et Physique-Chimie. Obtenu avec mention Bien.",
    type: "formation" as const,
  },
  {
    year: "2021 — 2023",
    title: "BTS SIO option SLAM",
    level: "Bac+2",
    location: "Lycée André Malraux, Béthune",
    description: "Solutions Logicielles et Applications Métiers. Développement web, mobile et client lourd. Projets en PHP/Symfony, Java Android, C#/.NET.",
    type: "formation" as const,
  },
  {
    year: "2022 · 4 semaines",
    title: "Stagiaire Développeur Web — Allographique",
    location: "Divion",
    description: "Conception et intégration de 6 sites vitrines sous WordPress/Elementor. Travail à partir de maquettes et cahiers des charges clients.",
    type: "experience" as const,
  },
  {
    year: "2023 · 7 semaines",
    title: "Stagiaire Développeur Web — Diggit-All",
    location: "Lens",
    description: "Développement de sites WordPress/Divi, création de supports print (plaquettes, cartes de visite), relation client.",
    type: "experience" as const,
  },
  {
    year: "2023 — 2024",
    title: "Bachelor CDA (Concepteur Développeur d'Applications)",
    level: "Bac+3",
    location: "CESI — en alternance chez Topo Marketing Group",
    description: "Formation Bac+3 en alternance. Approfondissement en conception logicielle, architecture d'applications et méthodologies agiles.",
    type: "formation" as const,
  },
  {
    year: "2023 — 2026",
    title: "Développeur Fullstack — Topo Marketing Group",
    location: "Villeneuve-d'Ascq",
    description: "Participation à la refonte (cadrage des epics, user stories, refinement, développement assisté par IA, relecture de merge requests), réalisation d'une plateforme de feedback management de A à Z, création de Dynamic Reports (dashboards interactifs), maintenance d'applications en production, recueil de besoins clients, CI/CD et monitoring.",
    type: "experience" as const,
  },
  {
    year: "2024 — 2026",
    title: "Mastère MAALSI",
    level: "Bac+5",
    location: "CESI — en alternance chez Topo Marketing Group",
    description: "Manager en Architecture et Applications Logicielles des Systèmes d'Information. Bac+5 en alternance. Architecture logicielle (Micro-service...), management SI, sécurité, DevOps.",
    type: "formation" as const,
  },
];

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: "pro" | "etude" | "personnel";
  /** Left out when there is no single year to give. */
  year?: string;
  frame: string;
  team: string;
  learnings: string[];
  /** Request path left → right, then what cuts across it. */
  architecture?: {
    flow: { title: string; items: string[] }[];
    cross?: { title: string; items: string[] };
  };
  description: string;
  tech: string[];
  /** Without a screenshot (confidential work), a drawn cover stands in: see ProjectCover. */
  image?: string;
  /** Demo video, in public/videos. */
  video?: string;
  repo: string;
  demo: string;
  details: { context: string; features: string[]; role: string };
};

export const projects: Project[] = [
  {
    slug: "refonte-topo",
    title: "Refonte applicative",
    subtitle: "Projet d'entreprise en cours",
    category: "pro",
    year: "En cours",
    frame: "Topo Marketing Group",
    team: "En équipe",
    learnings: [
      "Cadrer un besoin avec l'équipe, de l'epic à la user story, avant d'écrire la première ligne de code",
      "Se servir de l'IA pour accélérer le développement et les reviews, en gardant une relecture humaine",
    ],
    description: "Refonte menée en équipe agile chez Topo Marketing Group. J'y interviens du cadrage fonctionnel (epic shaping, user stories, refinement) jusqu'au code : API Symfony / API Platform, tests, CI/CD et relecture des merge requests.",
    tech: ["Symfony", "API Platform", "Docker", "CI/CD", "PHPUnit", "PHPStan", "Agile", "Développement assisté par IA"],
    repo: "",
    demo: "",
    details: {
      context: "Refonte en cours chez Topo Marketing Group. L'enjeu côté équipe : transformer les besoins en lots de travail clairs, puis livrer un code relu et homogène.",
      features: [
        "Participation et animation de séances d'epic shaping, création des user stories et refinement",
        "Développement de l'API avec Symfony et API Platform, sous Docker",
        "Qualité du code : tests PHPUnit et analyse statique PHPStan, CI/CD",
        "Développement assisté par IA, avec automatisation des reviews",
        "Relecture des merge requests de l'équipe",
      ],
      role: "Développeur — je participe au cadrage des epics, je rédige des user stories, je développe le backend et je relis le code de l'équipe.",
    },
  },
  {
    slug: "feedback-management",
    title: "Plateforme de feedback management",
    subtitle: "Application web d'entreprise",
    category: "pro",
    frame: "Topo Marketing Group",
    team: "Réalisée de A à Z",
    learnings: [
      "Mener une application complète, de l'envoi du questionnaire jusqu'à la réponse aux avis",
      "Intégrer l'API d'un prestataire externe dans un parcours métier",
    ],
    architecture: {
      flow: [
        { title: "Envoi", items: ["Questionnaire par e-mail", "API du prestataire"] },
        { title: "Avis", items: ["Retours des répondants"] },
        { title: "Plateforme", items: ["Statistiques", "Réponse aux avis", "PHP, HTML / CSS"] },
      ],
    },
    description: "Plateforme qui centralise les avis : envoi des questionnaires par e-mail, statistiques sur les retours et réponse aux avis sans quitter l'outil. Réalisée de A à Z en HTML, CSS et PHP.",
    tech: ["PHP", "HTML", "CSS", "API e-mail"],
    repo: "",
    demo: "",
    details: {
      context: "Une plateforme de feedback management sert à recueillir des avis, à les analyser et à y répondre. Celle-ci, développée chez Topo Marketing Group, réunit ces trois étapes au même endroit : le questionnaire part par e-mail, les retours alimentent des statistiques, et l'on répond aux avis directement depuis la plateforme.",
      features: [
        "Envoi de questionnaires par e-mail, via l'API d'un prestataire",
        "Statistiques sur les avis recueillis",
        "Réponse aux avis directement sur la plateforme",
        "Réalisation complète de l'application en HTML, CSS et PHP",
      ],
      role: "Développeur — réalisation de la plateforme de A à Z, de l'interface à la connexion avec le prestataire e-mail.",
    },
  },
  {
    slug: "microservice-collection",
    title: "MicroService Collection",
    subtitle: "Plateforme marketplace microservices",
    category: "etude",
    year: "2025",
    frame: "Mastère MAALSI · CESI",
    team: "En groupe",
    learnings: [
      "Découper une application en services autonomes qui ne communiquent que par événements (Kafka)",
      "Mettre en place une authentification OAuth2 / OIDC complète avec Keycloak derrière une API Gateway",
      "Industrialiser un projet : CI/CD avec tests de qualité et de sécurité, déploiement Kubernetes, monitoring",
    ],
    architecture: {
      flow: [
        { title: "Client", items: ["Front React"] },
        { title: "Entrée & sécurité", items: ["API Gateway Traefik", "Keycloak (OAuth2 / OIDC)", "Ory Oathkeeper (JWT)"] },
        { title: "Services", items: ["Symfony / API Platform", "1 base PostgreSQL par service"] },
        { title: "Événements", items: ["Apache Kafka", "aucun appel direct entre services"] },
      ],
      cross: { title: "Infra & qualité", items: ["Kubernetes (Kustomize)", "Prometheus · Grafana · AlertManager", "GitHub Actions · SonarCloud · OWASP ZAP · JMeter · Trivy"] },
    },
    description: "POC d'une plateforme marketplace moderne construite avec une architecture microservices event-driven. Communication asynchrone via Kafka, authentification OAuth2/OIDC avec Keycloak, déploiement Kubernetes.",
    tech: ["Symfony", "React", "Kafka", "Kubernetes", "Keycloak", "Docker", "CI/CD", "Prometheus", "Grafana", "Traefik"],
    image: "/projects/microservice-collection.webp",
    video: "/videos/microservice-collection.mp4",
    repo: "https://github.com/NicolasSegond/MicroService_Collection",
    demo: "",
    details: {
      context: "Projet réalisé dans le cadre du Mastère MAALSI au CESI. Conception d'une marketplace avec des services découplés communiquant de manière asynchrone via Apache Kafka, chacun disposant de sa propre base PostgreSQL.",
      features: [
        "Architecture event-driven avec Apache Kafka (aucun appel direct entre services)",
        "Déploiement Kubernetes via Kustomize (Minikube) : un pod supprimé est recréé automatiquement",
        "Monitoring Prometheus et Grafana : disponibilité, erreurs 5xx, latence P99 et trafic, avec alertes AlertManager",
        "CI/CD GitHub Actions : tests, SonarCloud, GitLeaks, OWASP ZAP, JMeter, puis build des images Docker scannées par Trivy",
        "Authentification OAuth2/OIDC via Keycloak avec introspection des jetons (Ory Oathkeeper)",
        "API Gateway Traefik avec routage et validation des tokens",
        "Modération : une annonce créée reste en brouillon jusqu'à sa validation par l'API",
        "API REST avec API Platform (rôles, limitation de débit)",
        "Synchronisation temps réel des utilisateurs Keycloak → Kafka → services",
      ],
      role: "Développeur fullstack & DevOps — conception de l'architecture microservices, développement du backend Symfony/API Platform, frontend React, mise en place de l'infra Kubernetes, CI/CD et monitoring.",
    },
  },
  {
    slug: "ressources-relationnelles",
    title: "Ressources Relationnelles",
    subtitle: "Plateforme de partage de ressources",
    category: "etude",
    year: "2024",
    frame: "Bachelor CDA · CESI",
    team: "En groupe",
    learnings: [
      "Concevoir une API consommée par deux clients différents : une application web et une application mobile",
      "Gérer une authentification par tokens avec renouvellement (refresh tokens)",
      "Développer une application mobile multiplateforme avec Flutter",
    ],
    architecture: {
      flow: [
        { title: "Clients", items: ["Application web React", "Application mobile Flutter"] },
        { title: "Backend", items: ["API PHP", "Tokens + refresh tokens"] },
        { title: "Données", items: ["MySQL"] },
      ],
      cross: { title: "Déploiement", items: ["Docker (API + front sur réseau bridge)"] },
    },
    description: "Plateforme fullstack de partage de ressources relationnelles avec API PHP, application web React et application mobile Flutter, le tout orchestré avec Docker.",
    tech: ["PHP", "React", "Flutter", "Docker", "MySQL"],
    image: "/projects/ressources-relationnelles.webp",
    repo: "https://github.com/NicolasSegond/CESI_Ressource_Relationnel",
    demo: "",
    details: {
      context: "Projet réalisé dans le cadre du Bachelor CDA au CESI. Développement d'une plateforme complète de partage de ressources relationnelles, avec une API backend, un front web et une app mobile.",
      features: [
        "Authentification sécurisée avec tokens et refresh tokens",
        "Ajout et consultation de ressources (web + mobile)",
        "Système de favoris et sauvegarde de ressources",
        "Commentaires et pièces jointes sur les ressources",
        "Dashboard administrateur avec statistiques",
        "Notifications email à l'inscription",
        "Application mobile Flutter avec synchronisation API",
        "Déploiement Docker (API + front sur réseau bridge)",
      ],
      role: "Développeur fullstack — développement de l'API PHP, de l'application web React et de l'application mobile Flutter.",
    },
  },
  {
    slug: "portfolio-v2",
    title: "Portfolio v2",
    subtitle: "Site personnel — design macOS",
    category: "personnel",
    year: "2025",
    frame: "Projet personnel",
    team: "Solo",
    learnings: [
      "Concevoir une interface originale tout en la gardant lisible pour un visiteur pressé",
      "Optimiser les performances pour les PC et téléphones peu puissants",
      "Proposer deux expériences adaptées, bureau macOS sur PC et écran d'accueil iPhone sur mobile",
    ],
    architecture: {
      flow: [
        { title: "Navigateur", items: ["Interface macOS (PC)", "Interface iPhone (mobile)"] },
        { title: "Next.js", items: ["Rendu serveur React", "Route /api/github"] },
        { title: "Externe", items: ["API GitHub (stats, contributions)"] },
      ],
      cross: { title: "Déploiement", items: ["Vercel", "Docker en local (hot reload)"] },
    },
    description: "Portfolio interactif reproduisant l'environnement macOS : fenêtres draggables, dock, terminal, animations fluides. Construit avec Next.js, Tailwind CSS et Framer Motion.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/projects/portfolio-v2.webp",
    repo: "https://github.com/NicolasSegond/portfolio-v2",
    demo: `https://${siteAddress}`,
    details: {
      context: "Projet personnel de refonte complète de mon portfolio. L'idée : reproduire un environnement macOS dans le navigateur pour présenter mon parcours, mes projets et mes compétences de manière originale.",
      features: [
        "Interface macOS complète : fenêtres draggables et redimensionnables, dock, barre de menu",
        "Animations fluides avec Framer Motion (transitions, ouverture/fermeture de fenêtres)",
        "Terminal interactif avec commandes personnalisées",
        "Navigation façon Safari avec vue liste et vue détail des projets",
        "Design responsive (adaptation mobile automatique)",
        "Déploiement Docker avec hot-reload",
      ],
      role: "Développeur fullstack — design, développement et déploiement du projet de A à Z.",
    },
  },
  {
    slug: "gsb-extranet",
    title: "GSB Extranet",
    subtitle: "Application web de gestion de frais",
    category: "etude",
    year: "2022",
    frame: "BTS SIO SLAM",
    team: "En groupe",
    learnings: [
      "Structurer une application web en MVC avec Symfony",
      "Modéliser un processus métier avec des états (créée, clôturée, validée, remboursée)",
      "Adapter les droits et les écrans selon le rôle de l'utilisateur",
    ],
    architecture: {
      flow: [
        { title: "Interface", items: ["Bootstrap", "Rôles visiteur / comptable"] },
        { title: "Application", items: ["PHP / Symfony (MVC)"] },
        { title: "Données", items: ["MySQL"] },
      ],
    },
    description: "Application complète pour la gestion des frais des visiteurs médicaux du laboratoire Galaxy Swiss Bourdin. Système d'authentification, CRUD des fiches de frais avec états, interface comptable.",
    tech: ["PHP", "Symfony", "MySQL", "Bootstrap", "MVC"],
    image: "/projects/photo-gsb.webp",
    repo: "",
    demo: "",
    details: {
      context: "Projet réalisé durant le BTS SIO SLAM. Simulation d'un cas réel de gestion de frais pour un laboratoire pharmaceutique.",
      features: [
        "Authentification sécurisée avec gestion de rôles (visiteur, comptable)",
        "CRUD complet des fiches de frais avec workflow d'états (créée, clôturée, validée, remboursée)",
        "Interface dédiée comptable pour le traitement et la validation des demandes",
        "Gestion des frais forfaitisés et hors-forfait",
      ],
      role: "Développeur fullstack — conception de la base de données, développement back-end en PHP/Symfony, intégration front-end Bootstrap.",
    },
  },
  {
    slug: "gsb-mobile",
    title: "GSB Mobile",
    subtitle: "Application Android",
    category: "etude",
    year: "2023",
    frame: "BTS SIO SLAM",
    team: "En groupe",
    learnings: [
      "Développer une application Android native en Java",
      "Gérer un mode hors-ligne et la synchronisation avec une API REST",
    ],
    architecture: {
      flow: [
        { title: "Mobile", items: ["Application Android (Java)", "SQLite local (hors-ligne)"] },
        { title: "Serveur", items: ["API REST GSB"] },
      ],
    },
    description: "Version mobile permettant aux visiteurs médicaux de saisir leurs frais en déplacement. Synchronisation API REST, mode hors-ligne, Material Design.",
    tech: ["Java", "Android Studio", "API REST", "SQLite"],
    image: "/projects/gsbmobile.webp",
    repo: "",
    demo: "",
    details: {
      context: "Extension mobile du projet GSB, développée durant le BTS SIO SLAM pour permettre la saisie de frais en mobilité.",
      features: [
        "Saisie de frais en déplacement avec interface Material Design",
        "Synchronisation avec l'API REST du serveur",
        "Mode hors-ligne avec stockage SQLite local",
        "Notification de statut des fiches de frais",
      ],
      role: "Développeur mobile — développement de l'application Android en Java, intégration de l'API REST.",
    },
  },
  {
    slug: "gsb-lourd",
    title: "GSB Client Lourd",
    subtitle: "Application de bureau",
    category: "etude",
    year: "2022",
    frame: "BTS SIO SLAM",
    team: "En groupe",
    learnings: [
      "Développer une application de bureau en C# / .NET",
      "Relier une interface Windows Forms à une base SQL Server",
    ],
    architecture: {
      flow: [
        { title: "Application de bureau", items: ["C# / .NET", "Windows Forms"] },
        { title: "Données", items: ["SQL Server"] },
      ],
    },
    description: "Application desktop pour la gestion des visiteurs médicaux, comptes-rendus de visite et suivi des échantillons.",
    tech: ["C#", ".NET", "Windows Forms", "SQL Server"],
    image: "/projects/GSBLourd.webp",
    repo: "",
    demo: "",
    details: {
      context: "Application desktop développée durant le BTS SIO SLAM pour la gestion interne du laboratoire GSB.",
      features: [
        "Gestion des visiteurs médicaux et de leurs secteurs",
        "Saisie et consultation des comptes-rendus de visite",
        "Suivi des échantillons distribués",
        "Interface Windows Forms connectée à SQL Server",
      ],
      role: "Développeur — conception et développement de l'application en C#/.NET.",
    },
  },
];

/** Projects highlighted on the profile summary, in display order. */
export const featuredProjects = ["refonte-topo", "feedback-management", "microservice-collection"];

/** Short online courses, shown after the degrees (which come from the timeline). */
export const certifications = [
  {
    name: "HTML5",
    source: "LinkedIn Learning",
    image: "/certifications/html5.webp",
  },
  {
    name: "PHP et MySQL",
    source: "LinkedIn Learning",
    image: "/certifications/php-mysql.webp",
  },
  {
    name: "Fondements du graphisme",
    source: "LinkedIn Learning",
    image: "/certifications/graphisme.webp",
  },
  {
    name: "Pix",
    source: "Pix.fr",
    image: "/certifications/pix.webp",
  },
];

export const projectCategories = [
  { value: "all", label: "Tous" },
  { value: "pro", label: "Projets pro" },
  { value: "etude", label: "Projets d'étude" },
  { value: "personnel", label: "Projets perso" },
];
