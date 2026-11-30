
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const newsletterForm = document.getElementById("newsletter-form");
const newsletterMessage = document.getElementById("newsletter-message");

if (newsletterForm && newsletterMessage) {
  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!newsletterForm.reportValidity()) {
      return;
    }

    newsletterMessage.textContent =
      "Formulário validado com sucesso. Esta é uma demonstração; nenhum e-mail foi cadastrado.";

    newsletterForm.reset();
  });
}

// ATLAS — Validação do formulário de contato

const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm && contactStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    contactStatus.textContent =
      "Mensagem validada com sucesso! Este formulário é demonstrativo; nenhum dado foi enviado.";

    contactForm.reset();
  });
}


