// Set current year in footer
document.addEventListener("DOMContentLoaded", () => {
  const yearSpans = document.querySelectorAll("#year");
  const currentYear = new Date().getFullYear();
  yearSpans.forEach((el) => (el.textContent = currentYear));
});

// Reveal-on-scroll animations using IntersectionObserver
const revealElements = document.querySelectorAll(".reveal-on-scroll");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Fallback for older browsers: show all elements
  revealElements.forEach((el) => el.classList.add("is-visible"));
}

// Auto-close mobile nav after clicking a link
document.addEventListener("click", (event) => {
  const target = event.target;
  if (
    target instanceof HTMLElement &&
    target.matches(".navbar-collapse .nav-link")
  ) {
    const navbarCollapse = document.querySelector(".navbar-collapse");
    if (navbarCollapse && navbarCollapse.classList.contains("show")) {
      const collapse = bootstrap.Collapse.getInstance(navbarCollapse);
      if (collapse) {
        collapse.hide();
      }
    }
  }
});

// Simple front-end validation + demo behavior for contact form
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const alertBox = document.getElementById("form-alert");
    if (alertBox) {
      alertBox.classList.remove("d-none");
    }

    form.reset();
    form.classList.remove("was-validated");
  });
}

