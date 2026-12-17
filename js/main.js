const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const form = document.querySelector("#enquiry-form");
const whatsappButton = document.querySelector("#whatsapp-enquiry");
const year = document.querySelector("[data-year]");
const WHATSAPP_NUMBER = "254717363740";

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};

const whatsappFloat = document.querySelector(".whatsapp-float");
const hero = document.querySelector(".hero");

const setFloatState = () => {
  if (!whatsappFloat) return;
  const threshold = hero ? Math.max(hero.offsetHeight - 80, 120) : 80;
  whatsappFloat.classList.toggle("is-visible", window.scrollY > threshold);
};

setHeaderState();
setFloatState();
window.addEventListener("scroll", () => {
  setHeaderState();
  setFloatState();
}, { passive: true });

if (toggle && nav) {
  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const readEnquiry = () => {
  const data = new FormData(form);
  return {
    name: String(data.get("name") || "").trim(),
    email: String(data.get("email") || "").trim(),
    interest: String(data.get("interest") || "").trim(),
    message: String(data.get("message") || "").trim(),
  };
};

const validateEnquiry = (enquiry, status) => {
  if (!enquiry.name || !enquiry.email || !enquiry.interest || !enquiry.message) {
    status.dataset.state = "error";
    status.textContent = "Please complete your name, email, interest, and message.";
    return false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    status.dataset.state = "error";
    status.textContent = "Please enter a valid email address.";
    return false;
  }

  return true;
};

const enquiryText = (enquiry) =>
  `Hello Sahihi Fashion House,\n\nName: ${enquiry.name}\nEmail: ${enquiry.email}\nInterest: ${enquiry.interest}\n\n${enquiry.message}`;

if (form) {
  const status = form.querySelector(".form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const enquiry = readEnquiry();
    if (!validateEnquiry(enquiry, status)) return;

    const subject = encodeURIComponent(`Sahihi enquiry: ${enquiry.interest}`);
    const body = encodeURIComponent(enquiryText(enquiry));

    status.dataset.state = "ready";
    status.textContent = "Your email app will open with this enquiry addressed to contact@sahihifh.com.";
    window.location.href = `mailto:contact@sahihifh.com?subject=${subject}&body=${body}`;
  });

  if (whatsappButton) {
    whatsappButton.addEventListener("click", () => {
      const enquiry = readEnquiry();
      if (!validateEnquiry(enquiry, status)) return;

      status.dataset.state = "ready";
      status.textContent = "WhatsApp will open with this enquiry addressed to +254 717 363740.";
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiryText(enquiry))}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }
}
