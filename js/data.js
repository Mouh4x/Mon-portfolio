/* ============================================================
   DONNÉES DU PORTFOLIO — seul fichier à modifier pour le contenu.
   Les images/logos sont dans le dossier assets/.
   ============================================================ */
window.PORTFOLIO = {
  identite: {
    prenom: "Mouhammad",
    marque: "<Mouhammad./>", // Texte affiché en haut à gauche de la navigation.
    nomFamille: "Hassani Hamadi",
    titre: "Ingénieur d’État en télécommunications et réseaux",
    lieu: "Casablanca, Maroc",
    presentation: "Je travaille sur des projets de réseaux, d’automatisation et de développement. J’aime comprendre comment les systèmes communiquent et créer des outils qui simplifient leur gestion.",
    disponibilite: "Ouvert aux nouvelles opportunités",
    cv: "assets/docs/CV-Mouhammad-Hassani-Hamadi.pdf"
  },

  /* Langues : drapeau = fichier de assets/flags/ */
  langues: [
    { nom: "Comorien", niveau: "Langue maternelle", drapeau: "km" },
    { nom: "Français", niveau: "Langue maternelle", drapeau: "fr" },
    { nom: "Anglais",  niveau: "Niveau technique",  drapeau: "gb" },
    { nom: "Arabe",    niveau: "Niveau débutant",   drapeau: "ma" }
  ],

  /* Frise : du plus récent au plus ancien. logo: null → icône neutre */
  formations: [
    { etablissement: "ENSA Safi", lieu: "Maroc", diplome: "Diplôme d’ingénieur : Génie des Télécommunications et Réseaux", periode: "Nov. 2021 – Juin. 2026", duree: "5 ans", logo: "assets/img/ensas.png",
      details: ["Cycle ingénieur : Génie des Télécommunications et Réseaux (2023 – 2026)", "Cycle préparatoire : Sciences de l’Ingénieur (2021 – 2023)"] },
    { etablissement: "YaneCode Academy", lieu: "Safi, Maroc", diplome: "Formation complémentaire : Web, IA & IoT", periode: "Été 2025", duree: "2 mois", logo: "assets/img/yanecode.png",
      details: ["Web : portfolio HTML/CSS", "IA : n8n, Pandas, NumPy, OpenCV, TensorFlow", "IoT : Smart Home sur Arduino"] },
    { etablissement: "École Privée Al-Fath", lieu: "Iconi, Comores", diplome: "Baccalauréat Scientifique : Série C", periode: "Sept. 2018 – Oct. 2021", duree: "3 ans", logo: null, details: [] }
  ],

  experiences: [
  {
    entreprise: "Proxicom", logo: "assets/img/proxicom.jpg", enCours: true,
    poste: "Stage", titre: "Ingénieur développeur full stack", duree: "3 mois",
    lieu: "Agdal, Rabat, Maroc", logoCarre: true,
    periode: "Depuis novembre 2026",
    description: "Chez Proxicom, je participe au développement d’applications web, du front-end au back-end. Je travaille actuellement sur une plateforme de réservation de salles en ligne. Je conçois avec React le parcours de réservation, du choix du créneau à la confirmation. Côté serveur, je développe en Python avec Flask les API REST qui vérifient les disponibilités et enregistrent les réservations dans PostgreSQL.",
    gestion: "Nous organisons le travail de l’équipe dans Jira. Chaque membre prend en charge un ticket, puis soumet son travail au responsable pour validation.",
    points: [],
    tags: ["Python", "Flask", "React", "PostgreSQL", "pytest", "Vitest", "Jira"], liens: []
  },
  {
    poste: "Stage de fin d’études", titre: "Automatisation des déploiements réseau",
    entreprise: "INEOS", lieu: "Casablanca, Maroc", periode: "Fév. – Juin 2026", duree: "5 mois", logo: "assets/img/ineos-cadre.png",
    description: "Chez INEOS Tech Forward, j’ai conçu une chaîne de déploiement automatisée pour un réseau simulé réunissant des équipements de plusieurs marques. Mon projet de fin d’études visait trois objectifs :",
    points: [
      "Réduire les interventions manuelles en automatisant la préparation et l’application des réglages réseau dans un environnement simulé.",
      "Prévenir les erreurs de configuration grâce à des contrôles avant la mise en place des changements.",
      "Garantir le suivi et la conformité des changements en comparant l’état du réseau avant et après chaque intervention, puis en archivant les résultats."
    ],
    tags: ["NetBox", "Ansible", "Jinja2", "Batfish", "pyATS", "GitHub Actions", "Docker", "EVE-NG", "Python", "Cisco IOS", "Arista EOS", "FortiOS"],
    liens: [{ texte: "Rapport de PFE", url: "https://drive.google.com/file/d/1s1567Yi8aR8YdrA8OScRlr-T112JOFBR/view?usp=drive_link" }, { texte: "Présentation de soutenance", url: "https://docs.google.com/presentation/d/1iKHkl1Sadg2WzHdKL8HkdQkTR73733wX/edit?usp=drive_link&rtpof=true&sd=true" }]
  }
  ],

  /* image: optionnelle. À ajouter avec date/liens si besoin. */
  projets: [
    {"id": "portfolio", "titre": "Mon portfolio", "type": "Projet personnel", "date": "Décembre 2026", "image": "assets/img/portfolio-accueil.svg", "alt": "Vue de la page d’accueil du portfolio en thème sombre", "apercu": "Un site personnel pour explorer mes réalisations, voir les démonstrations et parcourir mes expériences.", "resume": "J’ai conçu ce portfolio en HTML, CSS et JavaScript pour présenter chaque projet avec ses propres supports. Les visiteurs peuvent agrandir un schéma ou regarder une démonstration sans quitter la page. J’ai séparé les contenus de la mise en page pour pouvoir ajouter une réalisation sans recréer sa carte. Le site est hébergé sur Netlify et le formulaire de contact utilise Web3Forms.", "tags": ["HTML", "CSS", "JavaScript", "Web3Forms", "Netlify"], "liens": [{"texte": "Voir le site en ligne", "url": "https://mouhammad-portfolio.netlify.app/"}]},
    { id: "wan-multi-sites", titre: "Conception et déploiement d’un WAN d’entreprise multi-sites évolutif", titreCourt: "WAN d’entreprise multi-sites", apercu: "Deux sites interconnectés en toute sécurité avec des VPN, des VLAN et une architecture réseau conçue pour évoluer.", type: "Projet personnel · entreprise fictive", date: "Oct. – Nov. 2025", image: "assets/img/wan.webp", alt: "Topologie réseau Packet Tracer reliant deux sites via un routeur FAI",
      resume: "Interconnecter deux sites distants de façon sécurisée : tunnels VPN site-à-site et accès distant, flux sensibles isolés par VLAN, filtrage par ACL. Architecture hiérarchique (accès, distribution, cœur) conçue pour évoluer, avec routage OSPF, DHCP, NAT et plan d’adressage IPv4, simulée sous Packet Tracer. Extension WiFi et migration IPv6 en préparation.",
      imagesSupplementaires: [{ image: "assets/img/wan-topologie.webp", alt: "Capture complémentaire de la topologie WAN : couches cœur, distribution et accès" }],
      tags: ["Packet Tracer", "OSPF", "VPN", "VLAN", "ACL", "NAT"], liens: [] },
    { id: "securechat", titre: "SecureChat", apercu: "Une messagerie Java pour réseau local qui chiffre les échanges entre chaque client et le serveur.", type: "Projet académique · Messagerie chiffrée pour LAN", date: "Novembre 2025", image: "assets/img/securechat.webp", alt: "Deux fenêtres de l’application SecureChat et le serveur lancé dans un terminal",
      resume: "Protéger les échanges d’une messagerie en réseau local : chaque client reçoit sa propre clé AES-256, transmise sous chiffrement RSA-2048, et chaque message est chiffré en AES-GCM avec un vecteur unique. Application Java/JavaFX en sockets.",
      tags: ["Java", "JavaFX", "Sockets", "AES-GCM", "RSA"], liens: [{ texte: "Code source", url: "https://github.com/Mouh4x/SecureChat/tree/main/SecureChat" }] },
    { id: "gestion-sdn", titre: "Découvrir les réseaux SDN", apercu: "Une étude personnelle pour comprendre comment un contrôleur centralise la gestion d’un réseau et à quoi servent ses API.",
      type: "Étude personnelle · En préparation", image: null,
      resume: "Je commence par étudier le rôle du contrôleur SDN et ses échanges avec les équipements. Je prévois ensuite de monter un petit lab pour observer la topologie et explorer les informations disponibles via une API.",
      tags: ["SDN", "API REST"], liens: [] },
    { id: "extension-lte", titre: "Extension du réseau LTE sur les espaces blancs TV (TVWS)", titreCourt: "Extension LTE sur le spectre TV", apercu: "Une étude de l’utilisation des fréquences TV libres pour améliorer la couverture LTE en zone rurale.", type: "PFA · Projet académique", date: "Juil. – Sept. 2025", image: "assets/img/lte-soutenance.webp", alt: "Première diapositive de la soutenance sur l’extension du LTE aux espaces blancs TV",
      resume: "Réduire de 3 à 5 points de pourcentage (gain théorique) le taux de blocage d’appels d’un réseau LTE rural, grâce à deux algorithmes d’allocation dynamique des ressources radio entre les deux bandes. Étude de faisabilité d’un déploiement LTE sur le spectre TV inutilisé, pour couvrir les zones rurales à moindre coût.",
      tags: ["LTE", "TVWS", "Allocation de ressources"], liens: [{ texte: "Voir la présentation de soutenance", preuve: true, url: "https://docs.google.com/presentation/d/1EW1m_5LGtaQkPWWdyLrB7GxjUPWVLbcy/edit?usp=drive_link&rtpof=true&sd=true" }] },
    { id: "reaction-optimizer", titre: "ReactionOptimizer", apercu: "Une application qui compare sept modèles prédictifs pour orienter les prochains essais d’une réaction chimique.", type: "Application Streamlit", date: "Novembre 2026", image: null, video: "rpm2RIFfYZI",
      resume: "Orienter les prochains essais d’une réaction chimique quand les réactifs sont limités : l’application compare 7 modèles prédictifs par validation croisée, propose des conditions optimales sous contraintes et suggère les expériences les plus instructives. Import Excel/CSV, export Excel.",
      tags: ["Python", "Streamlit", "scikit-learn", "pandas"], liens: [{ texte: "Code source", url: "https://github.com/Mouh4x/ReactionOptimizer" }] }
  ],

  /* Certifications : du plus récent au plus ancien */
  certifications: [
    { titre: "FortiGate Operator", organisme: "Fortinet Training Institute", date: "24 juillet 2026", validite: "Valide jusqu’au 24/07/2028", image: "assets/img/cert-fortigate.webp", alt: "Certificat Fortinet FortiGate 7.6 Operator",
      texte: "Badge NSE 3, niveau anciennement nommé Fortinet Certified Associate (FCA).",
      lien: { texte: "Vérifier le badge", url: "https://www.credly.com/badges/0330122c-da49-4565-95ae-1d43120c3602/linked_in_profile" } },
    { titre: "Fortinet Certified Fundamentals in Cybersecurity", organisme: "Fortinet Training Institute", date: "12 mars 2026", validite: "Valide jusqu’au 12 mars 2028", image: "assets/img/cert-fcf.webp", alt: "Certificat Fortinet Certified Fundamentals in Cybersecurity",
      texte: "Délivrée après les badges NSE 1 et 2. Couvre l’analyse des menaces et la défense technique : Zero Trust, pare-feu, VPN, ZTNA, cryptographie, terminaux et Cloud.", lien: null },
    { titre: "Formation Web, IA & Robotique", organisme: "YaneCode Academy", date: "Été 2025", validite: "36 heures", image: "assets/img/cert-yanecode.webp", alt: "Certificat de formation YaneCode Academy, été 2025",
      imagesSupplementaires: [{ image: "assets/img/formation-yanecode.jpg", alt: "Photo de groupe de la formation d’été 2025 à YaneCode Academy" }],
      texte: "Développement web (blog, portfolio HTML/CSS), IA (classification d’images, chatbot, agent n8n, système de recommandation en Python) et Smart Home sur Arduino.",
      lien: { texte: "Vérifier le certificat", url: "https://www.yanecode.net/p/formete25-yc-6s50.html" } },
    { titre: "Devenez un Expert en Réseaux Informatique", organisme: "Udemy · Karim Addi", date: "20 juillet 2024", validite: "20,5 heures", image: "assets/img/cert-udemy.webp", alt: "Certificat Udemy Devenez un Expert en Réseaux Informatique",
      texte: "Théorie et laboratoires virtuels (Packet Tracer, Wireshark, Cisco IOS) : modèles OSI/TCP-IP, VLAN, IPv4/IPv6 et sous-réseaux, ARP, ICMP, dépannage et sécurité réseau.",
      lien: { texte: "Vérifier le certificat", url: "https://www.udemy.com/certificate/UC-91e4f97e-3bfb-43eb-8579-513a7f0041c4/" } },
    { titre: "SQL (Basic)", organisme: "HackerRank", date: "18 mars 2024", validite: "", image: "assets/img/cert-sql.webp", alt: "Certificat SQL (Basic) de MOUHAMMAD Hassani Hamadi, HackerRank, obtenu le 18 mars 2024",
      titulaire: "MOUHAMMAD Hassani Hamadi", identifiant: "DAE6BE6A8D69", dateISO: "2024-03-18",
      texte: "Certification SQL de niveau Basic portant sur les requêtes simples, les relations et les agrégations.",
      sourceDescription: "https://www.hackerrank.com/certificates/dae6be6a8d69",
      lien: { texte: "Vérifier le certificat", url: "https://www.hackerrank.com/certificates/dae6be6a8d69" } }
  ],

  /* Compétences : logos couleur locaux, sans filtre ni recoloration par thème.
     neutre : pictogramme descriptif, et non logo de marque. */
  competences: [
    {
      "categorie": "Réseaux et cybersécurité",
      "outils": [
        {
          "nom": "Fortinet (FortiGate)",
          "logo": "assets/icons/fortinet-color.svg"
        },
        {
          "nom": "Cisco IOS",
          "logo": "assets/icons/cisco-color.svg"
        },
        {
          "nom": "Packet Tracer",
          "logo": "assets/icons/packet-tracer.png"
        },
        {
          "nom": "EVE-NG",
          "logo": "assets/icons/eve-ng.png",
          "large": true
        },
        {
          "nom": "Wireshark",
          "logo": "assets/icons/wireshark-color.svg"
        },
        {
          "nom": "Arista EOS",
          "logo": "assets/icons/arista.svg",
          "large": true
        }
      ],
      "notions": [
        "VPN/IPsec",
        "ACL",
        "AES-GCM",
        "RSA",
        "OSPF",
        "BGP",
        "RIP",
        "MPLS",
        "VLAN",
        "VTP",
        "STP",
        "IPv4/IPv6",
        "NAT",
        "DNS",
        "DHCP"
      ]
    },
    {
      "categorie": "Télécommunications",
      "presentation": "cartes",
      "outils": [
        {
          "nom": "Architectures 2G à 5G",
          "logo": "assets/icons/mobile-network.svg",
          "neutre": true
        },
        {
          "nom": "Traitement du signal",
          "logo": "assets/icons/signal.svg",
          "neutre": true
        }
      ],
      "notions": []
    },
    {
      "categorie": "Automatisation & NetDevOps",
      "outils": [
        {
          "nom": "Ansible",
          "logo": "assets/icons/ansible-color.svg"
        },
        {
          "nom": "Jinja2",
          "logo": "assets/icons/jinja-color.svg"
        },
        {
          "nom": "n8n",
          "logo": "assets/icons/n8n.svg"
        },
        {
          "nom": "NetBox",
          "logo": "assets/icons/netbox.svg"
        },
        {
          "nom": "Batfish",
          "logo": "assets/icons/batfish-official.svg"
        },
        {
          "nom": "Netmiko",
          "logo": "assets/icons/netmiko.png",
          "large": true
        },
        {
          "nom": "NAPALM",
          "logo": "assets/icons/napalm-official.png"
        }
      ],
      "notions": []
    },
    {
      "categorie": "Développement full stack",
      "outils": [
        {
          "nom": "HTML",
          "logo": "assets/icons/html5.svg"
        },
        {
          "nom": "CSS",
          "logo": "assets/icons/css3.svg"
        },
        {
          "nom": "JavaScript",
          "logo": "assets/icons/javascript.svg"
        },
        {
          "nom": "React",
          "logo": "assets/icons/react.svg"
        },
        {
          "nom": "Python",
          "logo": "assets/icons/python-color.svg"
        },
        {
          "nom": "Flask",
          "logo": "assets/icons/flask.svg"
        },
        {
          "nom": "Django",
          "logo": "assets/icons/django.svg"
        },
        {
          "nom": "PostgreSQL",
          "logo": "assets/icons/postgresql.svg"
        },
        {
          "nom": "Java",
          "logo": "assets/icons/java.svg"
        }
      ],
      "notions": [
        "API REST",
        "SQL"
      ]
    },
    {
      "categorie": "Systèmes, Cloud & DevOps",
      "outils": [
        {
          "nom": "Linux",
          "logo": "assets/icons/linux-color.svg"
        },
        {
          "nom": "Docker",
          "logo": "assets/icons/docker-color.svg"
        },
        {
          "nom": "Git",
          "logo": "assets/icons/git-color.svg"
        },
        {
          "nom": "GitHub Actions",
          "logo": "assets/icons/githubactions-color.svg"
        },
        {
          "nom": "Windows",
          "logo": "assets/icons/windows.svg"
        },
        {
          "nom": "Bash",
          "logo": "assets/icons/gnubash-color.svg"
        },
        {
          "nom": "GitHub",
          "logo": "assets/icons/github.svg"
        },
        {
          "nom": "GitLab",
          "logo": "assets/icons/gitlab-color.svg"
        },
        {
          "nom": "AWS (débutant)",
          "logo": "assets/icons/aws-color.svg"
        }
      ],
      "notions": [
        "Administration Windows Server 2022",
        "Active Directory"
      ]
    },
    {
      "categorie": "Data & intelligence artificielle",
      "outils": [
        {
          "nom": "Streamlit",
          "logo": "assets/icons/streamlit-color.svg"
        },
        {
          "nom": "scikit-learn",
          "logo": "assets/icons/scikitlearn-color.svg"
        },
        {
          "nom": "pandas",
          "logo": "assets/icons/pandas-color.svg"
        },
        {
          "nom": "NumPy",
          "logo": "assets/icons/numpy-color.svg"
        },
        {
          "nom": "OpenCV",
          "logo": "assets/icons/opencv-color.svg"
        },
        {
          "nom": "TensorFlow",
          "logo": "assets/icons/tensorflow-color.svg"
        }
      ],
      "notions": []
    },
    {
      "categorie": "Gestion de projet",
      "presentation": "cartes",
      "outils": [
        {
          "nom": "Méthodes agiles (Scrum)",
          "logo": "assets/icons/agile.svg",
          "neutre": true
        },
        {
          "nom": "Diagramme de Gantt",
          "logo": "assets/icons/gantt.svg",
          "neutre": true
        },
        {
          "nom": "Jira",
          "logo": "assets/icons/jira-color.svg"
        }
      ],
      "notions": []
    }
  ],

  interets: [
    { nom: "Échecs", icone: "chessdotcom", utilisateur: "197macgyver", url: "https://www.chess.com/member/197macgyver" },
    { nom: "Calisthenics", icone: "dumbbell" }, { nom: "Lecture", icone: "book-open" },
    { nom: "E-learning", icone: "graduation-cap" }, { nom: "Films, séries & animes", icone: "clapperboard" }
  ],

  contact: {
    invitation: "Une question, une opportunité ou un projet ? Échangeons.",
    email: "h.hamadimouhammad@gmail.com",
    telephone: "+212 674 887 425",
    adresse: "Casablanca, Maroc", /* Seule localisation figurant dans le CV : aucune rue inventée. */
    /* Clé à obtenir pour cet email sur https://web3forms.com. Sans clé, ouverture explicite de la messagerie, sans confirmation d’envoi. */
    web3formsKey: "f1764677-1c10-44cb-bac6-198e9380ef8b",
    liens: [
      { nom: "LinkedIn", url: "https://www.linkedin.com/in/mouhammad-h-h", icone: "linkedin", logo: "assets/icons/linkedin-color.svg" },
      { nom: "GitHub", url: "https://github.com/Mouh4x", icone: "github", logo: "assets/icons/github.svg" }
    ]
  }
};
