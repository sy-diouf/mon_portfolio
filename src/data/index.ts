import { Skill, Project, Experience, Education, Certification, SocialLink } from '../types';

export const skills: Skill[] = [
  // Frontend
  {
    name: 'HTML',
    level: 90,
    category: 'frontend',
    details: 'Maîtrise des structures sémantiques, formulaires, balises multimédias et des standards HTML5. Expérience avec les attributs de données et les techniques d\'accessibilité.'
  },
  {
    name: 'CSS',
    level: 85,
    category: 'frontend',
    details: 'Expérience en responsive design, Flexbox, Grid, animations et transitions CSS. Familier avec Sass, CSS Modules et les méthodologies BEM.'
  },
  {
    name: 'JavaScript',
    level: 85,
    category: 'frontend',
    details: 'Maîtrise des fonctionnalités ES6+, manipulation du DOM, APIs web, programmation asynchrone (Promises, async/await) et gestion des événements.'
  },
  {
    name: 'React',
    level: 80,
    category: 'frontend',
    details: 'Développement de composants fonctionnels, hooks, context API, optimisation de performance et intégration avec des APIs. Expérience avec Next.js et Redux.'
  },
  {
    name: 'WordPress',
    level: 75,
    category: 'frontend',
    details: 'Création et gestion de sites WordPress, développement de thèmes personnalisés et intégration de plugins.'
  },

  // Backend
  {
    name: 'Java',
    level: 75,
    category: 'backend',
    details: 'Développement d\'applications avec Spring Boot, JPA/Hibernate et gestion de bases de données. Conception de services RESTful et microservices.'
  },
  {
    name: 'Python',
    level: 80,
    category: 'backend',
    details: 'Création d\'applications backend avec Django et Flask. Expérience en manipulation de données avec pandas et matplotlib pour l\'analyse de données.'
  },
  {
    name: 'PHP',
    level: 70,
    category: 'backend',
    details: 'Développement de sites web dynamiques avec PHP moderne, Laravel et WordPress. Intégration de bases de données MySQL et systèmes d\'authentification.'
  },
  {
    name: 'C',
    level: 65,
    category: 'backend',
    details: 'Programmation système, algorithmique et développement d\'applications de bas niveau. Expérience avec les structures de données avancées et la gestion de mémoire.'
  },
  {
    name: 'C++',
    level: 60,
    category: 'backend',
    details: 'Programmation orientée objet, gestion de mémoire et développement d\'applications performantes.'
  },

  // Tools
  {
    name: 'Git',
    level: 75,
    category: 'tools',
    details: 'Gestion de versions, collaboration en équipe, résolution de conflits et stratégies de branching (Git Flow). Expérience avec GitHub, GitLab et Bitbucket.'
  },
  {
    name: 'Gestion de Projet',
    level: 80,
    category: 'tools',
    details: 'Organisation de sprints, planification agile, suivi des tâches et coordination d\'équipe. Utilisation d\'outils comme Jira, Trello et notion.'
  },
  {
    name: 'Design UI/UX',
    level: 75,
    category: 'tools',
    details: 'Création de maquettes, prototypes interactifs et conception centrée sur l\'utilisateur. Utilisation de Figma, Adobe XD et principes de design responsif.'
  },
  {
    name: 'Infographie',
    level: 70,
    category: 'tools',
    details: 'Création d\'affiches publicitaires, supports de communication et visuels professionnels pour le web et l\'impression.'
  },

  // Soft Skills
  {
    name: 'Communication',
    level: 85,
    category: 'softSkills',
    details: 'Communication claire et efficace avec les clients et l\'équipe. Capacité à vulgariser des concepts techniques et à présenter des solutions.'
  },
  {
    name: 'Travail d\'équipe',
    level: 90,
    category: 'softSkills',
    details: 'Collaboration proactive, partage de connaissances et contribution constructive. Adaptation facile à différentes dynamiques d\'équipe et méthodologies de travail.'
  },
  {
    name: 'Autonomie',
    level: 95,
    category: 'softSkills',
    details: 'Capacité à travailler de manière indépendante, à prendre des initiatives et à résoudre des problèmes sans supervision constante.'
  },
  {
    name: 'Résolution de problèmes',
    level: 85,
    category: 'softSkills',
    details: 'Approche analytique et créative pour résoudre des défis techniques. Décomposition efficace des problèmes complexes en tâches gérables.'
  },
  {
    name: 'Rigueur',
    level: 85,
    category: 'softSkills',
    details: 'Approche méthodique et précise dans le travail, souci du détail et respect des délais.'
  },
  {
    name: 'Polyvalence',
    level: 90,
    category: 'softSkills',
    details: 'Capacité à s\'adapter à différents environnements de travail et à gérer divers types de projets.'
  },
];

export const projects: Project[] = [
  {
    id: 'escp-website',
    title: 'Application Web de gestion de l\'Institut CURI',
    description: 'Ce système permet la gestion complète des étudiants et de leurs documents, organisés par promotions académiques. Il offre des fonctionnalités de gestion utilisateurs, d\'audit et de suivi des dossiers étudiants.',
    image: 'images/curi.jpg',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    link: 'https://sy-diouf.github.io/Gestion-etudiant/',
    githubLink: 'https://github.com/sy-diouf/Gestion-etudiant',
    category: 'web',
  },
  {
    id: '2cm-website',
    title: 'Météo Sénégal',
    description: 'Une application météorologique PWA pour le Sénégal, offrant des informations détaillées sur les conditions météorologiques actuelles et les prévisions pour les régions du Sénégal.',
    image: 'images/meteo.jpg',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    link: 'https://sy-diouf.github.io/meteo-senegal/',
    githubLink: 'https://github.com/sy-diouf/meteo-senegal',
    category: 'web',
  },
  {
    id: 'cum-app',
    title: 'Application Mobile SenFormalités',
    description: 'SenFormalités est une application mobile conçue pour simplifier les démarches administratives au Sénégal.',
    image: 'https://images.unsplash.com/photo-1601972599720-36938d4ecd31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG1vYmlsZSUyMGFwcHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=80',
    technologies: ['TypeScript', 'React Native', 'Autres'],
    link: '',
    githubLink: '',
    category: 'mobile',
  },
  {
    id: 'ecommerce',
    title: 'Site Web Portfolio',
    description: 'Ce projet est un portfolio personnel moderne et responsive présentant mes compétences, projets, expériences et formations.',
    image: 'images/portfolio.jpg',
    technologies: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'Autres'],
    link: 'https://sy-diouf.github.io/mon_portfolio/',
    githubLink: 'https://github.com/sy-diouf/mon_portfolio',
    category: 'web',
  },
  {
    id: 'portfolio',
    title: ' Quiz Sénégal',
    description: 'Quiz Sénégal est une application interactive et ludique visant à faire découvrir le Sénégal, sa culture, son histoire, sa géographie et ses traditions à travers des quiz thématiques.',
    image: 'images/quiz.jpg',
    technologies: ['TypeScript', 'Autres'],
    link: 'https://sy-diouf.github.io/quiz-senegal/',
    githubLink: 'https://github.com/sy-diouf/quiz-senegal',
    category: 'web',
  },
  {
    id: 'delivery-app',
    title: 'Application Mobile de Caisse Enregistreuse',
    description: 'Application mobile de caisse enregistreuse (POS) pour la restauration rapide, développée avec React Native et Expo.',
    image: 'images/caisse.jpg',
    technologies: ['React Native', 'Firebase', 'Expo', 'Autres'],
    link: '',
    githubLink: '',
    category: 'mobile',
  },
];

export const experiences: Experience[] = [
  {
    id: 'yombal',
    title: 'Assistant en communication digitale et gestionnaire de site web',
    company: 'YOMBAL MARKET',
    location: 'Grand Mbao, Dakar',
    startDate: 'Octobre 2024',
    endDate: 'Présent',
    description: [
      'Gestion, administration et mise à jour du site web de l\'entreprise',
      'Création d\'affiches publicitaires et de supports de communication',
      'Conception et édition de billets d\'avion pour les clients',
      'Participation aux activités de promotion de l\'entreprise',
      'Assistance technique et réalisation de tâches numériques'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress', 'Infographie']
  },
  {
    id: 'nic',
    title: 'Stagiaire en développement Web et services numériques',
    company: 'NIC SENEGAL UCAD',
    location: 'Dakar',
    startDate: 'Juillet 2024',
    endDate: 'Octobre 2024',
    description: [
      'Conception et réalisation du site web de l\'institut CURI de l\'UCAD',
      'Développement d\'une application de gestion d\'étudiant pour l\'institut CURI',
      'Participation aux activités de promotion et de vulgarisation du domaine national .SN',
      'Contribution à des projets de développement et de valorisation des services numériques'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Web Hosting']
  },
  {
    id: '2cm',
    title: 'Stagiaire en développement Web',
    company: '2CM SARL',
    location: 'La Rochette, Dakar',
    startDate: 'Juillet 2023',
    endDate: 'Octobre 2023',
    description: [
      'Conception et développement du site web de l\'entreprise',
      'Intégration et mise en forme des contenus et des interfaces web',
      'Contribution à la présence numérique de l\'entreprise'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL']
  }
];

export const education: Education[] = [
  {
    id: 'dut2',
    degree: 'Diplôme Universitaire de Technologie 2 (DUT2)',
    school: 'CURI – Université Cheikh Anta Diop de Dakar',
    location: 'Dakar, Sénégal',
    startDate: 'Novembre 2022',
    endDate: 'Septembre 2023',
    description: 'Formation avancée en développement web et mobile, spécialisation en conception d\'applications et gestion de projets numériques.'
  },
  {
    id: 'dut1',
    degree: 'Diplôme Universitaire de Technologie 1 (DUT1)',
    school: 'CURI – Université Cheikh Anta Diop de Dakar',
    location: 'Dakar, Sénégal',
    startDate: 'Octobre 2021',
    endDate: 'Décembre 2022',
    description: 'Formation fondamentale en informatique, bases du développement web et mobile, algorithmique et programmation.'
  },
  {
    id: 'bac',
    degree: 'Baccalauréat L2',
    school: 'Lycée Mame Yelli Badiane',
    location: 'Sénégal',
    startDate: 'Octobre 2020',
    endDate: 'Juillet 2021',
    description: 'Mention : Assez Bien'
  }
];

export const certifications: Certification[] = [
  {
    id: 'cert-marketing',
    title: 'Marketing Digital',
    issuer: 'FORCE N',
    date: '2023',
    link: 'certifications/marketing-digital.pdf'
  },
  {
    id: 'cert-security',
    title: 'Cyber Sécurité',
    issuer: 'CISCO / FORCE N',
    date: '2023',
    link: 'certifications/cyber-securite.pdf'
  },
  {
    id: 'cert-frontend',
    title: 'Développement Front-End',
    issuer: 'FORCE N',
    date: '2024',
    link: 'certifications/developpement-frontend.pdf'
  },
  {
    id: 'cert-mobile',
    title: 'Développement Mobile',
    issuer: 'FORCE N',
    date: '2024',
    link: 'certifications/developpement-mobile.pdf'
  },
  {
    id: 'cert-ai',
    title: 'Intelligence Artificielle',
    issuer: 'FORCE N',
    date: '2024',
    link: 'certifications/intelligence-artificielle.pdf'
  },
  {
    id: 'cert-data',
    title: 'Traitement Avancé des Données',
    issuer: 'FORCE N',
    date: '2024',
    link: 'certifications/traitement-donnees-avancees.pdf'
  },
  {
    id: 'cert-ethics',
    title: 'Hacking Éthique',
    issuer: 'FORCE N',
    date: '2023',
    link: 'certifications/ethique-digitale.pdf'
  }
];

export const socialLinks: SocialLink[] = [
  {
    name: 'Email',
    url: 'mailto:sydioufsd710pro@gmail.com',
    icon: 'mail'
  },
  {
    name: 'LinkedIn',
    url: 'https://sn.linkedin.com/in/sy-diouf-42b197291?trk=people-guest_people_search-card',
    icon: 'linkedin'
  },
  {
    name: 'GitHub',
    url: 'https://github.com/sy-diouf',
    icon: 'github'
  }
];

export const about = {
  name: 'Serigne Moustapha Diouf',
  title: 'Développement Full Stack · Intégration Web · WordPress · Applications Mobiles',
  location: 'Dakar, Sénégal',
  phone: '+221 70 545 56 76',
  email: 'sydioufsd710pro@gmail.com',
  bio: `Passionné par le développement informatique, je possède une formation en informatique, spécialité Développement Web et Mobile, ainsi qu'une expérience dans la conception et la réalisation de solutions numériques. Je maîtrise plusieurs technologies de développement et j'ai participé à la réalisation de sites web professionnels et d'applications de gestion. Rigoureux et polyvalent, je m'intéresse particulièrement à la conception d'applications web et mobiles, à l'expérience utilisateur et à la transformation numérique.`,
  highlights: [
    'Développement Full Stack',
    'Intégration Web',
    'WordPress',
    'Applications Mobiles',
    'Innovation Numérique'
  ],
  achievements: [
    'Sortie Major en premier année de mon institut',
    'Sélectionnée parmi les 5 meilleurs étudiants de l\'année 2021/2022 au de mon institut'
  ]
};

export const languages = [
  { name: 'Wolof', level: 'Langue maternelle' },
  { name: 'Français', level: 'Courant' },
  { name: 'Anglais', level: 'Intermédiaire' }
];
