// Ano no footer
document.getElementById("year").textContent = new Date().getFullYear();

// Menu mobile
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(link =>
  link.addEventListener("click", () => navLinks.classList.remove("open"))
);

// Scroll com offset para links âncora (compensa header fixo)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#" || targetId === "#top") return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      // Usa scrollIntoView para respeitar scroll-margin-top do CSS
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Botões de contacto -> WhatsApp com mensagem pré-preenchida (PT/EN)
// Cada link usa data-wa="<chave>" e o href é atualizado conforme o idioma ativo.
const whatsappNumber = "258870584831";

// Newsletter footer
const newsletterForm = document.querySelector(".footer-newsletter");
const newsletterStatus = document.createElement("p");
newsletterStatus.style.margin = "0.5rem 0 0";
newsletterStatus.style.fontSize = "0.85rem";
newsletterStatus.style.textAlign = "left"; // centraliza o texto

// Submeter newsletter por FormSubmit AJAX (ou endpoint simples)
if (newsletterForm) {
  // Insere o status <p> após o formulário para ficar abaixo do input/button
  newsletterForm.parentElement.appendChild(newsletterStatus);
  newsletterForm.addEventListener("submit", async event => {
    event.preventDefault();
    const button = newsletterForm.querySelector("button[type=\"submit\"]");
    const email = newsletterForm.querySelector("input[type=\"email\"]");
    const status = newsletterStatus;
    if (!email.value) return;
    button.disabled = true;
    status.textContent = "A subscrever...";
    status.style.color = "var(--primary)";
    try {
      const response = await fetch("https://formsubmit.co/ajax/info@proxmeru.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(newsletterForm)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === "false" || result.success === false) {
        throw new Error(result.message || "Erro ao subscrever");
      }
      email.value = "";
      status.textContent = "Obrigado por subscrever!";
      status.style.color = "var(--green)";
    } catch (error) {
      console.error("Newsletter error:", error);
      status.textContent = "Erro ao subscrever. Tente novamente.";
      status.style.color = "#ff8585";
    } finally {
      button.disabled = false;
    }
  });
}

// Botões de contacto -> WhatsApp com mensagem pré-preenchida (PT/EN)
// Cada link usa data-wa="<chave>" e o href é atualizado conforme o idioma ativo.
const whatsappTexts = {
  pt: {
    demo: "Olá, gostaria de agendar uma demonstração do Coryntel Software.",
    "plan-essential": "Olá, gostaria de subscrever o Plano Essencial do Coryntel Software.",
    "plan-professional": "Olá, gostaria de agendar uma demonstração do Plano Profissional do Coryntel Software.",
    "plan-advanced": "Olá, gostaria de subscrever o Plano Avançado do Coryntel Software.",
    "plan-corporate": "Olá, gostaria de falar com um consultor sobre o Plano Corporativo do Coryntel Software.",
    "module-pos": "Olá, gostaria de subscrever o módulo Ponto de Venda (POS) do Coryntel Software.",
    "module-management": "Olá, gostaria de subscrever o módulo Gestão Comercial do Coryntel Software.",
    "module-hospitality": "Olá, gostaria de subscrever o módulo Restauração do Coryntel Software.",
    "module-automation": "Olá, gostaria de subscrever o módulo Automação do Coryntel Software.",
    "module-kitchen": "Olá, gostaria de subscrever a funcionalidade Cozinha do Coryntel Software.",
    "module-treasury": "Olá, gostaria de subscrever o módulo Tesouraria do Coryntel Software.",
    "module-waiter": "Olá, gostaria de subscrever a funcionalidade Garçom do Coryntel Software.",
    "expansion-user-terminal": "Olá, gostaria de expandir o meu plano com utilizadores e postos adicionais do Coryntel Software.",
    diagnosis: "Olá, gostaria de agendar uma demonstração personalizada do Coryntel Software.",
    expert: "Olá, gostaria de falar com a equipa comercial sobre o Coryntel Software.",
    "solution-1": "Olá, tenho interesse em conhecer o módulo Gestão Comercial e Faturação do Coryntel Software.",
    "solution-2": "Olá, tenho interesse em conhecer o módulo Ponto de Venda (POS) do Coryntel Software.",
    "solution-3": "Olá, tenho interesse em conhecer o módulo Tesouraria e Finanças do Coryntel Software.",
    "solution-4": "Olá, tenho interesse em conhecer o módulo Restauração Inteligente do Coryntel Software.",
    "solution-5": "Olá, tenho interesse em conhecer o módulo Automação do Coryntel Software."
  },
  en: {
    demo: "Hello, I would like to schedule a demonstration of the Coryntel software.",
    "plan-essential": "Hello, I would like to subscribe to the Coryntel Software Essential Plan.",
    "plan-professional": "Hello, I would like to schedule a demonstration of the Coryntel Software Professional Plan.",
    "plan-advanced": "Hello, I would like to subscribe to the Coryntel Software Advanced Plan.",
    "plan-corporate": "Hello, I would like to talk to a consultant about the Coryntel Software Corporate Plan.",
    "module-pos": "Hello, I would like to subscribe to the Point of Sale (POS) module of Coryntel Software.",
    "module-management": "Hello, I would like to subscribe to the Commercial Management module of Coryntel Software.",
    "module-hospitality": "Hello, I would like to subscribe to the Hospitality module of Coryntel Software.",
    "module-automation": "Hello, I would like to subscribe to the Automation module of Coryntel Software.",
    "module-kitchen": "Hello, I would like to subscribe to the Kitchen feature of Coryntel Software.",
    "module-treasury": "Hello, I would like to subscribe to the Treasury module of Coryntel Software.",
    "module-waiter": "Hello, I would like to subscribe to the Waiter feature of Coryntel Software.",
    "expansion-user-terminal": "Hello, I would like to expand my plan with additional users and terminals for Coryntel Software.",
    diagnosis: "Hello, I would like to schedule a personalized demonstration of Coryntel Software.",
    expert: "Hello, I would like to talk to the commercial team about Coryntel Software.",
    "solution-1": "Hello, I am interested in learning more about the Commercial Management & Invoicing module of Coryntel Software.",
    "solution-2": "Hello, I am interested in learning more about the Point of Sale (POS) module of Coryntel Software.",
    "solution-3": "Hello, I am interested in learning more about the Treasury & Finance module of Coryntel Software.",
    "solution-4": "Hello, I am interested in learning more about the Smart Hospitality module of Coryntel Software.",
    "solution-5": "Hello, I am interested in learning more about the Automation module of Coryntel Software."
  }
};

function updateWhatsappLinks() {
  const texts = document.documentElement.lang === "en" ? whatsappTexts.en : whatsappTexts.pt;
  document.querySelectorAll("[data-wa]").forEach(link => {
    const text = texts[link.dataset.wa];
    if (text) link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  });
}

updateWhatsappLinks();
// O listener do i18n.js (carregado antes) já trocou o idioma quando este corre
document.getElementById("lang-toggle").addEventListener("click", updateWhatsappLinks);

const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");
const contactMessages = {
  pt: {
    success: "Mensagem enviada com sucesso.",
    sending: "A enviar...",
    error: "Não foi possível enviar a mensagem. Tente novamente ou escreva-nos para info@proxmeru.com."
  },
  en: {
    success: "Message sent successfully.",
    sending: "Sending...",
    error: "Unable to send your message. Please try again or email us at info@proxmeru.com."
  }
};

function getContactMessages() {
  return document.documentElement.lang === "en" ? contactMessages.en : contactMessages.pt;
}

function setContactStatus(state, text) {
  contactStatus.dataset.state = state;
  contactStatus.textContent = text;
}

if (new URLSearchParams(window.location.search).get("contact") === "success") {
  setContactStatus("success", getContactMessages().success);
}

// Envio por AJAX (evita a página de erro do FormSubmit e mantém o utilizador no site)
contactForm.addEventListener("submit", async event => {
  // Honeypot preenchido: provável robô, ignora silenciosamente
  if (contactForm.elements["_honey"].value) {
    event.preventDefault();
    return;
  }

  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const messages = getContactMessages();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const endpoint = contactForm.action.replace("formsubmit.co/", "formsubmit.co/ajax/");

  submitButton.disabled = true;
  setContactStatus("", messages.sending);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(contactForm)
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok || result.success === "false" || result.success === false) {
      throw new Error(result.message || "FormSubmit request failed");
    }

    contactForm.reset();
    setContactStatus("success", messages.success);
  } catch (error) {
    console.error("Contact form error:", error);
    setContactStatus("error", messages.error);
  } finally {
    submitButton.disabled = false;
  }
});

const faqItems = [...document.querySelectorAll(".faq-item")];
const faqAnimations = new Map();

function animateFaq(item, open) {
  const answer = item.querySelector(".faq-answer");
  const currentAnimation = faqAnimations.get(item);
  const startHeight = answer.getBoundingClientRect().height;
  const startOpacity = Number.parseFloat(getComputedStyle(answer).opacity);

  if (currentAnimation?.targetOpen === open) return;
  currentAnimation?.animation.cancel();

  if (open) item.open = true;

  const animationState = {
    targetOpen: open,
    animation: answer.animate(
      [
        { height: `${startHeight}px`, opacity: startOpacity },
        { height: `${open ? answer.scrollHeight : 0}px`, opacity: open ? 1 : 0 }
      ],
      {
        duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300,
        easing: "ease"
      }
    )
  };

  faqAnimations.set(item, animationState);
  animationState.animation.onfinish = () => {
    if (faqAnimations.get(item) !== animationState) return;
    faqAnimations.delete(item);
    if (!open) item.open = false;
  };
}

faqItems.forEach(item => {
  item.querySelector("summary").addEventListener("click", event => {
    event.preventDefault();
    const targetOpen = faqAnimations.get(item)?.targetOpen ?? item.open;

    if (targetOpen) {
      animateFaq(item, false);
      return;
    }

    faqItems.forEach(otherItem => {
      const otherTargetOpen = faqAnimations.get(otherItem)?.targetOpen ?? otherItem.open;
      if (otherItem !== item && otherTargetOpen) animateFaq(otherItem, false);
    });

    animateFaq(item, true);
  });
});

