// =====================================
// Language Switch (EN / FR)
// =====================================

// Get the language switch button from the HTML document
const langBtn = document.getElementById("langBtn");

// Object containing English and French translations
const translations = {
  // English Translations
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

  // French Translations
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

// Set the default language to English
let currentLang = "en";

// Add a click event to the language switch button
langBtn.addEventListener("click", function () {
  // Switch between English and French
  currentLang = currentLang === "en" ? "fr" : "en";

  // Loop through all translations of the selected language
  for (const id in translations[currentLang]) {
    // Get the HTML element using its ID
    const element = document.getElementById(id);

    // Check if the element exists before changing its content
    if (element) {
      element.textContent = translations[currentLang][id];
    }
  }

  // Update the language button text
  langBtn.textContent = currentLang === "en" ? "FR" : "EN";
});

// =====================================
// Light / Dark Mode
// =====================================

// Get the Dark Mode button from the HTML document
const themeBtn = document.getElementById("themeBtn");

// Get the saved theme from localStorage
// If no theme is saved, use light mode by default
let currentTheme = localStorage.getItem("theme") || "light";

// Apply the saved theme to the HTML document
document.documentElement.setAttribute("data-theme", currentTheme);

// Set the button icon according to the current theme
themeBtn.textContent = currentTheme === "dark" ? "☀️" : "🌙";

// Add a click event to switch between themes
themeBtn.addEventListener("click", function () {
  // Toggle between light mode and dark mode
  currentTheme = currentTheme === "light" ? "dark" : "light";

  // Apply the new theme to the document
  document.documentElement.setAttribute("data-theme", currentTheme);

  // Update the button icon
  themeBtn.textContent = currentTheme === "dark" ? "☀️" : "🌙";

  // Save the selected theme in localStorage
  localStorage.setItem("theme", currentTheme);
});

// =====================================
// Add Certificate - Modal
// =====================================

// Get the Add Certificate button from HTML
const addCertificateBtn = document.getElementById("addCertificateBtn");

// Create a Bootstrap Modal instance
const certificateModal = new bootstrap.Modal(
  document.getElementById("certificateModal")
);

// Show the modal when the Add Certificate button is clicked
addCertificateBtn.addEventListener("click", function () {
  certificateModal.show();
});

// =====================================
// Certificate Form
// =====================================

// Get the certificate form from HTML
const certificateForm = document.getElementById("certificateForm");

// Get the container that holds all certificates
const certificatesList = document.getElementById("certificatesList");

// =====================================
// localStorage - Certificates
// =====================================

// Load saved certificates from localStorage
// If no certificates exist, create an empty array
let savedCertificates =
  JSON.parse(localStorage.getItem("myCertificates")) || [];

// =====================================
// Delete Static Certificates
// =====================================

// Load the IDs of previously deleted static certificates
// If no deleted certificates exist, use an empty array
let deletedStaticCertificates =
  JSON.parse(localStorage.getItem("deletedStaticCertificates")) || [];

// Loop through the deleted certificate IDs
deletedStaticCertificates.forEach(function (id) {
  // Find the certificate using its data-static-id attribute
  const certificate = document.querySelector(`[data-static-id="${id}"]`);

  // Remove the certificate if it exists in the HTML document
  if (certificate) {
    certificate.remove();
  }
});

// Listen for clicks inside the certificates container
certificatesList.addEventListener("click", function (event) {
  // Check if the clicked element is a static certificate delete button
  if (event.target.classList.contains("delete-static-certificate")) {
    // Find the parent column containing the certificate
    const column = event.target.closest("[data-static-id]");

    // Check if the certificate column exists
    if (column) {
      // Ask the user to confirm the deletion
      const confirmDelete = confirm(
        "Are you sure you want to delete this certificate?"
      );

      // Continue only if the user confirms
      if (confirmDelete) {
        // Get the certificate ID from the data attribute
        const certificateId = column.dataset.staticId;

        // Add the deleted certificate ID to the array
        deletedStaticCertificates.push(certificateId);

        // Save the updated deleted certificates array in localStorage
        localStorage.setItem(
          "deletedStaticCertificates",
          JSON.stringify(deletedStaticCertificates)
        );

        // Remove the certificate from the page
        column.remove();
      }
    }
  }
});

// =====================================
// Display Certificate Function
// =====================================

// Create a function to display a certificate dynamically
// The cert parameter contains the certificate information
function displayCertificate(cert) {
  // Create the outer column for the certificate
  const column = document.createElement("div");
  column.className = "Fundamentals col-12 col-md-8 col-lg-6";

  // Create the main Bootstrap card
  const card = document.createElement("div");
  card.className = "card project-card h-100";

  // Create the card body
  const cardBody = document.createElement("div");
  cardBody.className = "card-body text-center";

  // Create the certificate title
  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = cert.name;

  // =====================================
  // Instructor Information
  // =====================================

  // Create the instructor information card
  const instructorCard = document.createElement("div");
  instructorCard.className = "card mb-3";

  // Create the instructor card body
  const instructorBody = document.createElement("div");
  instructorBody.className = "card-body";

  // Create a paragraph to display the instructor name
  const instructorText = document.createElement("p");
  instructorText.className = "card-text";

  // Add the instructor information to the paragraph
  instructorText.textContent = "Instructor: " + cert.instructor;

  // Add the paragraph to the instructor card body
  instructorBody.appendChild(instructorText);

  // Add the instructor body to its card
  instructorCard.appendChild(instructorBody);

  // =====================================
  // Date Information
  // =====================================

  // Create the date information card
  const dateCard = document.createElement("div");
  dateCard.className = "card mb-3";

  // Create the date card body
  const dateBody = document.createElement("div");
  dateBody.className = "card-body";

  // Create a paragraph to display the certificate date
  const dateText = document.createElement("p");
  dateText.className = "card-text";

  // Add the certificate date to the paragraph
  dateText.textContent = "Date: " + cert.date;

  // Add the paragraph to the date card body
  dateBody.appendChild(dateText);

  // Add the date body to its card
  dateCard.appendChild(dateBody);

  // =====================================
  // Platform Information
  // =====================================

  // Create the platform information card
  const platformCard = document.createElement("div");
  platformCard.className = "card mb-3";

  // Create the platform card body
  const platformBody = document.createElement("div");
  platformBody.className = "card-body";

  // Create a paragraph to display the platform name
  const platformText = document.createElement("p");
  platformText.className = "card-text";

  // Add the platform information to the paragraph
  platformText.textContent = "Platform: " + cert.platform;

  // Add the paragraph to the platform card body
  platformBody.appendChild(platformText);

  // Add the platform body to its card
  platformCard.appendChild(platformBody);

  // =====================================
  // Certificate Image
  // =====================================

  // Create a container for the certificate image
  const imageContainer = document.createElement("div");
  imageContainer.className = "mb-3";

  // Create the certificate image element
  const image = document.createElement("img");

  // Set the image source using the certificate image URL
  image.src = cert.image;

  // Set alternative text for the image
  image.alt = cert.name;

  // Add Bootstrap and custom CSS classes to the image
  image.className = "img-fluid rounded shadow-sm border border-2 border-light";

  // Add the image to its container
  imageContainer.appendChild(image);

  // =====================================
  // Certificate Link
  // =====================================

  // Create a link element to view the certificate
  const link = document.createElement("a");

  // Check if the certificate has a link
  if (cert.link) {
    // Set the certificate URL
    link.href = cert.link;

    // Open the link in a new browser tab
    link.target = "_blank";

    // Improve security when opening a new tab
    link.rel = "noopener noreferrer";

    // Add CSS classes to the link
    link.className = "btn btn-a";

    // Set the link text
    link.textContent = "View Certificate";
  }

  // =====================================
  // Assemble Certificate Card
  // =====================================

  // Add the title to the certificate card body
  cardBody.appendChild(title);

  // Add the instructor information
  cardBody.appendChild(instructorCard);

  // Add the date information
  cardBody.appendChild(dateCard);

  // Add the platform information
  cardBody.appendChild(platformCard);

  // Add the certificate image
  cardBody.appendChild(imageContainer);

  // Add the link only if it exists
  if (cert.link) {
    cardBody.appendChild(link);
  }

  // =====================================
  // Delete Certificate Button
  // =====================================

  // Create the delete button
  const deleteBtn = document.createElement("button");

  // Set the button text
  deleteBtn.textContent = "Delete Certificate";

  // Add Bootstrap styling classes
  deleteBtn.className = "btn btn-a btn-danger mt-3 delete-static-certificate";

  // Add the delete button at the beginning of the card body
  cardBody.prepend(deleteBtn);

  // Listen for clicks on the delete button
  deleteBtn.addEventListener("click", function () {
    // Ask the user to confirm the deletion
    const confirmDelete = confirm(
      "Are you sure you want to delete this certificate?"
    );

    // Continue only if the user confirms
    if (confirmDelete) {
      // Find the certificate position in the savedCertificates array
      const index = savedCertificates.indexOf(cert);

      // Check if the certificate exists in the array
      if (index !== -1) {
        // Remove the certificate from the array
        savedCertificates.splice(index, 1);

        // Update localStorage with the new array
        localStorage.setItem(
          "myCertificates",
          JSON.stringify(savedCertificates)
        );
      }

      // Remove the certificate column from the page
      column.remove();
    }
  });

  // =====================================
  // Assemble and Display Certificate
  // =====================================

  // Add the card body to the main card
  card.appendChild(cardBody);

  // Add the main card to the outer column
  column.appendChild(card);

  // Add the completed certificate column to the certificates container
  certificatesList.appendChild(column);
}

// =====================================
// Load Saved Certificates
// =====================================

// Loop through all certificates saved in localStorage
savedCertificates.forEach(function (cert) {
  // Display each saved certificate on the page
  displayCertificate(cert);
});

// =====================================
// Form Submission
// =====================================

// Listen for the submit event on the certificate form
certificateForm.addEventListener("submit", function (event) {
  // Prevent the page from reloading when the form is submitted
  event.preventDefault();

  // Get the values entered in the form fields
  const certName = document.getElementById("certName").value;
  const instructor = document.getElementById("instructor").value;
  const certDate = document.getElementById("certDate").value;
  const platform = document.getElementById("platform").value;
  const certImage = document.getElementById("certImage").value;
  const certLink = document.getElementById("certLink").value;

  // =====================================
  // Create Certificate Object
  // =====================================

  // Create an object containing all the new certificate information
  const newCertificate = {
    name: certName,
    instructor: instructor,
    date: certDate,
    platform: platform,
    image: certImage,
    link: certLink,
  };

  // =====================================
  // Save Certificate in localStorage
  // =====================================

  // Add the new certificate object to the savedCertificates array
  savedCertificates.push(newCertificate);

  // Convert the array into a JSON string and save it in localStorage
  localStorage.setItem("myCertificates", JSON.stringify(savedCertificates));

  // =====================================
  // Display New Certificate
  // =====================================

  // Display the newly added certificate on the page
  displayCertificate(newCertificate);

  // =====================================
  // Reset Form and Close Modal
  // =====================================

  // Clear all form fields
  certificateForm.reset();

  // Close the Bootstrap modal
  certificateModal.hide();
});

// =====================================
// Search Certificates
// =====================================

// Get the search input from the HTML document
const searchCertificate = document.getElementById("searchCertificate");

// Get the message element displayed when no certificate is found
const noResults = document.getElementById("noResults");

// Listen for the input event when the user types or deletes text
searchCertificate.addEventListener("input", function () {
  // Get the text entered by the user
  // Remove extra spaces and convert the text to lowercase
  const searchText = searchCertificate.value.trim().toLowerCase();

  // Get all certificate elements inside the certificates container
  const certificates = certificatesList.children;

  // Create a variable to check if at least one matching certificate is found
  // Initially, no matching certificate has been found
  let found = false;

  // Loop through all certificate elements one by one
  for (let i = 0; i < certificates.length; i++) {
    // Get all the text inside the current certificate
    // Convert the text to lowercase to make the search case-insensitive
    const certificateText = certificates[i].textContent.toLowerCase();

    // Check if the certificate contains the text entered by the user
    if (certificateText.includes(searchText)) {
      // Show the certificate if it matches the search
      certificates[i].style.display = "";

      // Set found to true because a matching certificate exists
      found = true;
    } else {
      // Hide the certificate if it does not match the search
      certificates[i].style.display = "none";
    }
  }

  // Show the "No certificates found" message if no certificate matches
  // Otherwise, hide the message
  noResults.style.display = found ? "none" : "block";
});

// =====================================
// Back to Top Button
// =====================================

// Get the Back to Top button from HTML
const backToTopBtn = document.getElementById("backToTop");

// Show or hide the button when scrolling
window.addEventListener("scroll", function () {
  // Check the vertical scroll position
  if (window.scrollY > 300) {
    // Show the button
    backToTopBtn.style.display = "block";
  } else {
    // Hide the button
    backToTopBtn.style.display = "none";
  }
});

// Scroll to the top when the button is clicked
backToTopBtn.addEventListener("click", function () {
  // Smoothly return to the top of the page
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
