const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
const header = document.querySelector(".header");
const navLinks = document.querySelectorAll(".navbar a");
const sections = document.querySelectorAll("section[id]");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const scrollTopBtn = document.querySelector("#scroll-top");

function toggleMenu() {
  navbar.classList.toggle("active");
  const isOpen = navbar.classList.contains("active");
  menuIcon.classList.toggle("bx-x", isOpen);
  menuIcon.classList.toggle("bx-menu", !isOpen);
  menuIcon.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

menuIcon.addEventListener("click", toggleMenu);

menuIcon.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleMenu();
  }
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    menuIcon.classList.add("bx-menu");
    menuIcon.classList.remove("bx-x");
    menuIcon.setAttribute("aria-label", "Open menu");
  });
});

function handleScroll() {
  // Header shadow on scroll
  if (window.scrollY > 50) {
    header.style.background = "rgba(0, 0, 0, 0.85)";
    header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.25)";
  } else {
    header.style.background = "rgba(0, 0, 0, 0.35)";
    header.style.boxShadow = "none";
  }

  // Scroll-to-top visibility
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle("show", window.scrollY > 500);
  }

  // Active nav link on scroll
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", handleScroll);
handleScroll();

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Contact form handler (mailto fallback)
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const subject = contactForm.elements.subject.value.trim();
  const message = contactForm.elements.message.value.trim();

  const mailSubject = encodeURIComponent(subject || "Portfolio contact");
  const mailBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  );

  // Open the user's email client with the message prefilled.
  window.location.href = `mailto:heng36632@gmail.com?subject=${mailSubject}&body=${mailBody}`;

  formStatus.textContent = `Thanks${name ? ", " + name : ""}! Your email app should open with the message ready to send.`;
  contactForm.reset();
  setTimeout(() => {
    formStatus.textContent = "";
  }, 7000);
});

// Reveal on scroll
const revealTargets = [
  ".home-content",
  ".home-image",
  ".about-image",
  ".about-content",
  ".service-box",
  ".skill-card",
  ".project-card",
  ".contact-info",
  ".contact-form",
];

const revealElements = document.querySelectorAll(revealTargets.join(", "));
revealElements.forEach((el, index) => {
  el.classList.add("reveal");
  // small stagger within groups
  el.style.transitionDelay = `${(index % 4) * 0.08}s`;
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Fallback: show everything
  revealElements.forEach((el) => el.classList.add("visible"));
}
