// Small interactions for the portfolio. No external JavaScript libraries are used.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const progressBar = document.getElementById("scrollProgress");

// Open and close the mobile navigation.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navItems.forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Change between dark and light themes.
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  themeToggle.textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";
});

// Reveal sections as they enter the screen.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

// Update active navigation, reading progress and back-to-top visibility.
const sections = document.querySelectorAll("main section[id]");
function handleScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0) + "%";
  backToTop.classList.toggle("visible", window.scrollY > 500);

  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 160) current = section.id;
  });
  navItems.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", handleScroll);
handleScroll();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// A simple typing animation for the hero role.
const typingElement = document.getElementById("typingText");
const phrases = ["AI & Data Analytics", "Learning Python", "Exploring Web Development"];
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;
function typePhrase() {
  const phrase = phrases[phraseIndex];
  typingElement.textContent = phrase.substring(0, letterIndex);
  if (!deleting && letterIndex < phrase.length) {
    letterIndex++;
    setTimeout(typePhrase, 85);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typePhrase, 42);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typePhrase, 850);
  }
}
typePhrase();

// Certificate preview interaction. Replace placeholder text with your real certificate link/image.
const modal = document.getElementById("certificateModal");
const modalClose = document.getElementById("modalClose");
document.querySelectorAll(".certificate-button").forEach(button => {
  button.addEventListener("click", () => {
    const filePath = button.dataset.certificate;
    document.getElementById("modalTitle").textContent = "Certificate image placeholder";
    document.getElementById("modalText").textContent =
      "Add your real certificate image at " + filePath +
      " and update this preview interaction if you want to display the image here. Do not list a certificate until you have earned it.";
    modal.classList.add("open");
  });
});
function closeModal() { modal.classList.remove("open"); }
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

// Basic form validation. A mailto draft is opened; no server receives the form.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    formMessage.textContent = "Please complete every field before continuing.";
    return;
  }
  if (!emailPattern.test(email)) {
    formMessage.textContent = "Please enter a valid email address.";
    return;
  }

  // Change this address to your own email address.
  const yourEmail = "your.email@example.com";
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailto = `mailto:${yourEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formMessage.textContent = "Your email app should open with a prepared draft. Review it and send it yourself.";
  window.location.href = mailto;
});

// Automatically show the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Prevent placeholder links from jumping to the top until you replace them.
document.querySelectorAll(".placeholder-link").forEach(link => {
  link.addEventListener("click", event => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Replace this placeholder with your real project, certificate or proof link.");
    }
  });
});
