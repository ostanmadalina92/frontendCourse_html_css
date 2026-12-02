const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) {
    return;
  }

  contactStatus.textContent =
    "Mulțumim pentru mesaj! Acest formular este demonstrativ și nu trimite date către un server.";
  contactForm.reset();
});
