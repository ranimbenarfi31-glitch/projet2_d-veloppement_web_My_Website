
// =====================================
// Language Switch (EN / FR)
// =====================================

// Récupérer le bouton de changement de langue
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
    certificates6: "Date : 3 octobre 2026",
    certificates7: "Plateforme : Coddy.tech",
  },
};

// Définir la langue initiale de la page
let currentLang = "en";

// Ajouter un événement au bouton lors d'un clic
langBtn.addEventListener("click", function () {

  // Changer la langue actuelle
  currentLang = currentLang === "en" ? "fr" : "en";

  // Parcourir les traductions de la langue sélectionnée
  for (const id in translations[currentLang]) {

    // Rechercher l'élément HTML qui possède cet ID
    const element = document.getElementById(id);

    // Vérifier si l'élément existe
    if (element) {
      element.textContent = translations[currentLang][id];
    }
  }

  // Modifier le texte du bouton
  langBtn.textContent = currentLang === "en" ? "FR" : "EN";
});


// =====================================
// Light / Dark Mode
// =====================================

// Récupérer le bouton Dark Mode
const themeBtn = document.getElementById("themeBtn");

// Charger le thème sauvegardé dans localStorage
let currentTheme = localStorage.getItem("theme") || "light";

// Appliquer le thème initial
document.documentElement.setAttribute("data-theme", currentTheme);

// Modifier l'icône selon le thème
themeBtn.textContent = currentTheme === "dark" ? "☀️" : "🌙";

// Changer le thème lors du clic
themeBtn.addEventListener("click", function () {

  // Basculer entre Light et Dark Mode
  currentTheme = currentTheme === "light" ? "dark" : "light";

  // Appliquer le nouveau thème
  document.documentElement.setAttribute("data-theme", currentTheme);

  // Modifier l'icône
  themeBtn.textContent = currentTheme === "dark" ? "☀️" : "🌙";

  // Sauvegarder le choix dans localStorage
  localStorage.setItem("theme", currentTheme);
});


// =====================================
// Add Certificate - Modal
// =====================================

// Récupérer le bouton Add Certificate
const addCertificateBtn = document.getElementById("addCertificateBtn");

// Initialiser le Bootstrap Modal
const certificateModal = new bootstrap.Modal(
  document.getElementById("certificateModal")
);

// Afficher le formulaire lors du clic
addCertificateBtn.addEventListener("click", function () {
  certificateModal.show();
});


// =====================================
// Certificate Form
// =====================================

// Récupérer le formulaire
const certificateForm = document.getElementById("certificateForm");

// Récupérer le conteneur des certificats
const certificatesList = document.getElementById("certificatesList");


// =====================================
// localStorage - Certificates
// =====================================

// Charger les certificats sauvegardés
let savedCertificates =
  JSON.parse(localStorage.getItem("myCertificates")) || [];


// =====================================
// Delete Static Certificates
// =====================================

// Charger les certificats supprimés
let deletedStaticCertificates =
  JSON.parse(localStorage.getItem("deletedStaticCertificates")) || [];


// Masquer les certificats déjà supprimés
deletedStaticCertificates.forEach(function (id) {

  const certificate = document.querySelector(
    `[data-static-id="${id}"]`
  );

  if (certificate) {
    certificate.remove();
  }
});


// Écouter les clics sur les boutons Delete des certificats statiques
certificatesList.addEventListener("click", function (event) {

  if (event.target.classList.contains("delete-static-certificate")) {

    // Récupérer la carte concernée
    const column = event.target.closest("[data-static-id]");

    if (column) {

      // Demander une confirmation
      const confirmDelete = confirm(
        "Are you sure you want to delete this certificate?"
      );

      if (confirmDelete) {

        // Récupérer l'identifiant du certificat
        const certificateId = column.dataset.staticId;

        // Ajouter l'identifiant au tableau
        deletedStaticCertificates.push(certificateId);

        // Sauvegarder les suppressions
        localStorage.setItem(
          "deletedStaticCertificates",
          JSON.stringify(deletedStaticCertificates)
        );

        // Supprimer la carte de la page
        column.remove();
      }
    }
  }
});


// =====================================
// Display Certificate Function
// =====================================

// Fonction pour afficher un certificat
function displayCertificate(cert) {

  // Créer la colonne du certificat
  const column = document.createElement("div");
  column.className = "Fundamentals col-12 col-md-8 col-lg-6";

  // Créer la carte principale
  const card = document.createElement("div");
  card.className = "card project-card h-100";

  // Créer le corps de la carte
  const cardBody = document.createElement("div");
  cardBody.className = "card-body text-center";

  // Créer le titre du certificat
  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = cert.name;


  // =====================================
  // Instructor Information
  // =====================================

  // Créer la carte de l'instructeur
  const instructorCard = document.createElement("div");
  instructorCard.className = "card mb-3";

  const instructorBody = document.createElement("div");
  instructorBody.className = "card-body";

  const instructorText = document.createElement("p");
  instructorText.className = "card-text";
  instructorText.textContent = "Instructor: " + cert.instructor;

  instructorBody.appendChild(instructorText);
  instructorCard.appendChild(instructorBody);


  // =====================================
  // Date Information
  // =====================================

  // Créer la carte de la date
  const dateCard = document.createElement("div");
  dateCard.className = "card mb-3";

  const dateBody = document.createElement("div");
  dateBody.className = "card-body";

  const dateText = document.createElement("p");
  dateText.className = "card-text";
  dateText.textContent = "Date: " + cert.date;

  dateBody.appendChild(dateText);
  dateCard.appendChild(dateBody);


  // =====================================
  // Platform Information
  // =====================================

  // Créer la carte de la plateforme
  const platformCard = document.createElement("div");
  platformCard.className = "card mb-3";

  const platformBody = document.createElement("div");
  platformBody.className = "card-body";

  const platformText = document.createElement("p");
  platformText.className = "card-text";
  platformText.textContent = "Platform: " + cert.platform;

  platformBody.appendChild(platformText);
  platformCard.appendChild(platformBody);


  // =====================================
  // Certificate Image
  // =====================================

  // Créer le conteneur de l'image
  const imageContainer = document.createElement("div");
  imageContainer.className = "mb-3";

  // Créer l'image du certificat
  const image = document.createElement("img");
  image.src = cert.image;
  image.alt = cert.name;
  image.className =
    "img-fluid rounded shadow-sm border border-2 border-light";

  imageContainer.appendChild(image);


  // =====================================
  // Certificate Link
  // =====================================

  // Créer le lien pour consulter le certificat
  const link = document.createElement("a");

  if (cert.link) {
    link.href = cert.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "btn btn-a";
    link.textContent = "View Certificate";
  }


  // =====================================
  // Assemble Certificate Card
  // =====================================

  // Ajouter les éléments au corps de la carte
  cardBody.appendChild(title);
  cardBody.appendChild(instructorCard);
  cardBody.appendChild(dateCard);
  cardBody.appendChild(platformCard);
  cardBody.appendChild(imageContainer);

  // Ajouter le lien seulement s'il existe
  if (cert.link) {
    cardBody.appendChild(link);
  }


  // =====================================
  // Delete Certificate Button
  // =====================================

  // Créer le bouton de suppression
  const deleteBtn = document.createElement("button");

  // Définir le texte du bouton
  deleteBtn.textContent = "Delete Certificate";

  // Ajouter les classes CSS
  deleteBtn.className = "btn btn-danger mt-3";

  // Ajouter le bouton au corps de la carte
  cardBody.prepend(deleteBtn);


  // Supprimer le certificat lors du clic
  deleteBtn.addEventListener("click", function () {

    // Demander une confirmation
    const confirmDelete = confirm(
      "Are you sure you want to delete this certificate?"
    );

    if (confirmDelete) {

      // Rechercher le certificat dans le tableau
      const index = savedCertificates.indexOf(cert);

      // Vérifier que le certificat existe dans le tableau
      if (index !== -1) {

        // Supprimer le certificat du tableau
        savedCertificates.splice(index, 1);

        // Mettre à jour localStorage
        localStorage.setItem(
          "myCertificates",
          JSON.stringify(savedCertificates)
        );
      }

      // Supprimer la carte de la page
      column.remove();
    }
  });


  // Assembler la carte
  card.appendChild(cardBody);
  column.appendChild(card);

  // Ajouter la carte à la section Certificates
  certificatesList.appendChild(column);
}


// =====================================
// Load Saved Certificates
// =====================================

// Parcourir les certificats sauvegardés
savedCertificates.forEach(function (cert) {

  // Afficher chaque certificat
  displayCertificate(cert);
});


// =====================================
// Form Submission
// =====================================

// Écouter l'événement submit du formulaire
certificateForm.addEventListener("submit", function (event) {

  // Empêcher le rechargement de la page
  event.preventDefault();

  // Récupérer les informations du formulaire
  const certName = document.getElementById("certName").value;
  const instructor = document.getElementById("instructor").value;
  const certDate = document.getElementById("certDate").value;
  const platform = document.getElementById("platform").value;
  const certImage = document.getElementById("certImage").value;
  const certLink = document.getElementById("certLink").value;


  // =====================================
  // Create Certificate Object
  // =====================================

  // Créer un objet contenant les informations du certificat
  const newCertificate = {
    name: certName,
    instructor: instructor,
    date: certDate,
    platform: platform,
    image: certImage,
    link: certLink
  };


  // =====================================
  // Save Certificate in localStorage
  // =====================================

  // Ajouter le nouveau certificat au tableau
  savedCertificates.push(newCertificate);

  // Convertir le tableau en JSON et le sauvegarder
  localStorage.setItem(
    "myCertificates",
    JSON.stringify(savedCertificates)
  );


  // =====================================
  // Display New Certificate
  // =====================================

  // Afficher le nouveau certificat dans la page
  displayCertificate(newCertificate);


  // =====================================
  // Reset Form and Close Modal
  // =====================================

  // Réinitialiser les champs du formulaire
  certificateForm.reset();

  // Fermer le formulaire Modal
  certificateModal.hide();

});
