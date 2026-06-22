// ── Force instant reveal (no delays, no animations) ──
(function forceInstant() {
  const style = document.createElement("style");
  style.textContent = `
    /* Remove all animation delays and durations */
    header.active, section.active, .bars-box .bar {
      animation-duration: 0s !important;
      animation-delay: 0s !important;
    }
    /* Hide bars immediately after they slide up */
    .bars-box {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
})();

// ── DOM refs ──
const header = document.querySelector("header");
const navLinks = document.querySelectorAll("header nav a");
const sections = document.querySelectorAll("section");
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector("header nav");
const barsBox = document.querySelector(".bars-box");
const aboutBtns = document.querySelectorAll(".about-btn");
const aboutDetails = document.querySelectorAll(".about-detail");
const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");

// ── Mobile menu toggle ──
menuIcon.addEventListener("click", () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
});

// ── Switch section instantly ──
function switchSection(targetIndex) {
  // Remove active from all sections
  sections.forEach((section) => section.classList.remove("active"));
  // Add active to the target
  sections[targetIndex].classList.add("active");

  // Update nav links
  navLinks.forEach((link) => link.classList.remove("active"));
  navLinks[targetIndex].classList.add("active");

  // Update header (just for style)
  header.classList.remove("active");
  header.classList.add("active");

  // Close mobile menu
  menuIcon.classList.remove("bx-x");
  navbar.classList.remove("active");

  // Bars are already hidden permanently (CSS hides them)
}

// ── Navigation clicks ──
navLinks.forEach((link, idx) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    if (!link.classList.contains("active")) {
      switchSection(idx);
    }
  });
});

// ── Logo click → home ──
document.querySelector(".logo").addEventListener("click", (e) => {
  e.preventDefault();
  if (!navLinks[0].classList.contains("active")) {
    switchSection(0);
  }
});

// ── About tabs ──
aboutBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;

    aboutBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    aboutDetails.forEach((detail) => {
      detail.classList.remove("active");
      if (detail.id === target) {
        detail.classList.add("active");
      }
    });
  });
});

// ── Contact form ──
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("emailAddr").value.trim();
  const subject = document.getElementById("subjectLine").value.trim();
  const message = document.getElementById("msgContent").value.trim();

  if (!name || !email || !subject || !message) {
    toast.textContent = "⚠️ Please fill in all required fields.";
    toast.style.background = "#ff6b6b";
    toast.style.color = "#fff";
    showToast();
    return;
  }

  toast.textContent = "📤 Sending...";
  toast.style.background = "#f59f00";
  toast.style.color = "#fff";
  showToast();

  setTimeout(() => {
    toast.textContent = "✅ Message sent successfully!";
    toast.style.background = "#7cf03d";
    toast.style.color = "#1f242d";
    showToast();
    contactForm.reset();
  }, 1200);
});

function showToast() {
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

// ── Smooth anchor fallback ──
document.querySelectorAll('nav a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ── On load, show home instantly and hide bars ──
window.addEventListener("load", () => {
  // Ensure home is active
  sections.forEach((s) => s.classList.remove("active"));
  sections[0].classList.add("active");
  navLinks.forEach((l) => l.classList.remove("active"));
  navLinks[0].classList.add("active");
  header.classList.add("active");

  // Hide bars completely (CSS already hides them, but just in case)
  barsBox.style.display = "none";
});

console.log("🚀 Portfolio ready — instant switching enabled");
