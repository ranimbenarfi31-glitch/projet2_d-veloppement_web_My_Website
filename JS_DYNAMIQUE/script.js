// Récupérer le bouton de changement de langue depuis le document HTML
const langBtn = document.getElementById("langBtn");

// Objet contenant les traductions en anglais et en français
const translations = {
  // Traductions en anglais
  en: {
    title: "Welcome to My TI Journey",
    description: "Learning, Building & Growing in Tech.",

    aboutTitle: "About Me",
    aboutText:
      "Hello! I'm a passionate TI student. I love coding, learning new technologies and creating creative projects.",

    skillsTitle: "My Skills",
    htmlDescription: "Web Structure",
    cssDescription: "Web Design",
    jsDescription: "Web Interactivity",
    cDescription: "Programming",
    cppDescription: "Programming",
    pythonDescription: "Programming",
    githubDescription: "Version Control",

    projectsTitle: "My Projects",
    tastyDescription:
      "A responsive restaurant website where customers can explore menus and order food online.",
    githubButton: "GitHub Repository",

    goalsTitle: "My Goals",
    goals1: "Develop my TI skills and master several programming languages.",
    goals2: "Create personal projects and improve my web development skills.",
    goals3:
      "Become a skilled TI developer and build a successful professional career. 🩷",

    certificatesTitle: "My Certificates",
    certificates1: "C Fundamentals",
    certificates2: "Instructor: Kevin Spektor (CTO)",
    certificates3: "Date: December 16, 2026",
    certificates4: "Platform: Coddy.tech",

    certificatesCsharpTitle: "C# Fundamentals",
    certificates5: "Instructor: Kevin Spektor (CTO)",
    certificates6: "Date: October 3, 2026",
    certificates7: "Platform: Coddy.tech",
  },

  // Traductions en français
  fr: {
    title: "Bienvenue dans Mon Parcours TI",
    description: "Apprendre, créer et évoluer dans la technologie.",

    aboutTitle: "À propos de moi",
    aboutText:
      "Bonjour ! Je suis une étudiante passionnée par l'informatique. J'aime programmer, apprendre de nouvelles technologies et créer des projets créatifs.",

    skillsTitle: "Mes Compétences",

    htmlDescription: "Structure Web",
    cssDescription: "Design Web",
    jsDescription: "Interactivité Web",
    cDescription: "Programmation",
    cppDescription: "Programmation",
    pythonDescription: "Programmation",
    githubDescription: "Gestion de Versions",

    projectsTitle: "Mes Projets",
    tastyDescription:
      "Un site web de restaurant responsive permettant aux clients de consulter le menu et de commander en ligne.",
    githubButton: "Dépôt GitHub",

    goalsTitle: "Mes objectifs",
    goals1:
      "Développer mes compétences en informatique et maîtriser plusieurs langages de programmation.",
    goals2:
      "Créer des projets personnels et améliorer mes compétences en développement web.",
    goals3:
      "Devenir une développeuse informatique compétente et réussir ma carrière professionnelle.",
    certificatesTitle: "Mes Certifications",
    certificates1: "Les bases du langage C",
    certificates2: "Formateur / Formatrice: Kevin Spektor (CTO)",
    certificates3: "Date : 16 décembre 2026",
    certificates4: "Plateforme : Coddy.tech",

    certificatesCsharpTitle: "Les bases du langage C#",
    certificates5: "Formateur / Formatrice: Kevin Spektor (CTO)",
    certificates6: "Date : 3 October  2026",
    certificates7: "Plateforme : Coddy.tech",
  },
};

// Définir la langue initiale de la page : anglais
let currentLang = "en";

// Ajouter un événement au bouton lors d'un clic
langBtn.addEventListener("click", function () {
  // Changer la langue actuelle :
  // Si la langue est anglaise, passer au français
  // Sinon, revenir à l'anglais
  currentLang = currentLang === "en" ? "fr" : "en";

  // Parcourir toutes les traductions de la langue sélectionnée
  for (const id in translations[currentLang]) {
    // Rechercher dans le HTML l'élément qui possède cet ID
    const element = document.getElementById(id);

    // Vérifier si l'élément existe dans le document HTML
    if (element) {
      // Remplacer le texte de l'élément
      // par la traduction correspondante
      element.textContent = translations[currentLang][id];
    }
  }

  // Modifier le texte du bouton selon la langue actuelle
  // Afficher FR si la page est en anglais
  // Afficher EN si la page est en français
  langBtn.textContent = currentLang === "en" ? "FR" : "EN";
});

/* ===================================== 
       Light / Dark Mode 
 ===================================== */
// Récupérer le bouton Dark Mode
const themeBtn = document.getElementById("themeBtn");

// Charger le thème sauvegardé
let currentTheme = localStorage.getItem("theme") || "light";

// Appliquer le thème initial
document.documentElement.setAttribute("data-theme", currentTheme);

// Modifier l'icône selon le thème
themeBtn.textContent = currentTheme === "dark" ? "☀️" : "🌙";

// Changer le thème lors du clic
themeBtn.addEventListener("click", function () {
  currentTheme = currentTheme === "light" ? "dark" : "light";

  document.documentElement.setAttribute("data-theme", currentTheme);

  themeBtn.textContent = currentTheme === "dark" ? "☀️" : "🌙";

  // Sauvegarder le choix
  localStorage.setItem("theme", currentTheme);
});
