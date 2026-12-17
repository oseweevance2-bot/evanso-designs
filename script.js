const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const quoteForm = document.querySelector("#quote-form");
const formNote = document.querySelector("#form-note");
const heroSlides = document.querySelectorAll(".hero-slide");

if (heroSlides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let activeSlide = 0;
  window.setInterval(() => {
    heroSlides[activeSlide].classList.remove("is-active");
    activeSlide = (activeSlide + 1) % heroSlides.length;
    heroSlides[activeSlide].classList.add("is-active");
  }, 8000);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.querySelector(".sr-only").textContent = isOpen ? "Open navigation" : "Close navigation";
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "Open navigation";
    primaryNav.classList.remove("is-open");
  }
});

document.querySelectorAll("[data-interest]").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelector("#project-type").value = card.dataset.interest;
  });
});

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(quoteForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const projectType = formData.get("project-type");
  const details = formData.get("details");
  const subject = `${projectType} inquiry from ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Project: ${projectType}`,
    `Details: ${details || "Not provided"}`
  ].join("\n");
  formNote.textContent = "Opening your email app with the inquiry details. If it does not open, email evansodesign@gmail.com directly.";
  window.location.href = `mailto:evansodesign@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
