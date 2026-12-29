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



// hathy mta3 il formule


const addCertificateBtn = document.getElementById("addCertificateBtn");

const certificateModal = new bootstrap.Modal(
  document.getElementById("certificateModal")
);

addCertificateBtn.addEventListener("click", function () {
  certificateModal.show();
});


// Get the certificate form
const certificateForm = document.getElementById("certificateForm");

// Get the certificates container
const certificatesList = document.getElementById("certificatesList");


// Listen for form submission

// Listen for form submission
certificateForm.addEventListener("submit", function(event) {

  // Prevent page reload
  event.preventDefault();

  // Get certificate information
  const certName = document.getElementById("certName").value;
  const instructor = document.getElementById("instructor").value;
  const certDate = document.getElementById("certDate").value;
  const platform = document.getElementById("platform").value;
  const certImage = document.getElementById("certImage").value;
  const certLink = document.getElementById("certLink").value;


// Create the certificate column
const column = document.createElement("div");
column.className = "Fundamentals col-12 col-md-8 col-lg-6";

// Create the main card
const card = document.createElement("div");
card.className = "card project-card h-100";

// Create card body
const cardBody = document.createElement("div");
cardBody.className = "card-body text-center";

// Create certificate title
const title = document.createElement("h3");
title.className = "card-title";
title.textContent = certName;

// Create instructor card
const instructorCard = document.createElement("div");
instructorCard.className = "card mb-3";

const instructorBody = document.createElement("div");
instructorBody.className = "card-body";

const instructorText = document.createElement("p");
instructorText.className = "card-text";
instructorText.textContent = "Instructor: " + instructor;

instructorBody.appendChild(instructorText);
instructorCard.appendChild(instructorBody);

// Create date card
const dateCard = document.createElement("div");
dateCard.className = "card mb-3";

const dateBody = document.createElement("div");
dateBody.className = "card-body";

const dateText = document.createElement("p");
dateText.className = "card-text";
dateText.textContent = "Date: " + certDate;

dateBody.appendChild(dateText);
dateCard.appendChild(dateBody);

// Create platform card
const platformCard = document.createElement("div");
platformCard.className = "card mb-3";

const platformBody = document.createElement("div");
platformBody.className = "card-body";

const platformText = document.createElement("p");
platformText.className = "card-text";
platformText.textContent = "Platform: " + platform;

platformBody.appendChild(platformText);
platformCard.appendChild(platformBody);

// Create certificate image
const imageContainer = document.createElement("div");
imageContainer.className = "mb-3";

const image = document.createElement("img");
image.src = certImage;
image.alt = certName;
image.className =
  "img-fluid rounded shadow-sm border border-2 border-light";

imageContainer.appendChild(image);

// Create certificate link
const link = document.createElement("a");

if (certLink) {
  link.href = certLink;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "btn btn-a";
  link.textContent = "View Certificate";
}

// Assemble the card
cardBody.appendChild(title);
cardBody.appendChild(instructorCard);
cardBody.appendChild(dateCard);
cardBody.appendChild(platformCard);
cardBody.appendChild(imageContainer);

if (certLink) {
  cardBody.appendChild(link);
}

card.appendChild(cardBody);
column.appendChild(card);

// Add the card to the certificates section
certificatesList.appendChild(column);


  // Reset the form
  certificateForm.reset();

  // Close the modal
  certificateModal.hide();

});