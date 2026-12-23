const certificates = [
  {
    title: "Embedded Systems Diploma (175h — 98%)",
    issuer: "AMIT Learning • Egyptian Engineers Syndicate",
    src: "assets/images/certificates/01-embedded-systems-diploma.png",
  },
  {
    title: "Embedded Linux",
    issuer: "Embedded Systems Specialization",
    src: "assets/images/certificates/02-embedded-linux.png",
  },
  {
    title: "Microcontroller & PLC",
    issuer: "Electronics Research Institute (ERI)",
    src: "assets/images/certificates/09-microcontroller-plc-eri.png",
  },
  {
    title: "Mechanical Design Diploma (SolidWorks)",
    issuer: "INNOVATEX",
    src: "assets/images/certificates/10-mechanical-design-innovatex.png",
  },
  {
    title: "CNC Engineers Training",
    issuer: "ITIDA / TIEC Creativa",
    src: "assets/images/certificates/08-cnc-creativa.png",
  },
  {
    title: "Power Plants Summer Training",
    issuer: "Upper Egypt Electricity Production Co. (UEEPC)",
    src: "assets/images/certificates/11-power-plants-ueepc.png",
  },
  {
    title: "Programming (Java & Python)",
    issuer: "Software Development",
    src: "assets/images/certificates/03-java-python.png",
  },
  {
    title: "C++ Programming",
    issuer: "Software Development",
    src: "assets/images/certificates/04-cpp-programming.png",
  },
  {
    title: "DevOps Prerequisite",
    issuer: "Infrastructure & DevOps",
    src: "assets/images/certificates/05-devops-prerequisite.png",
  },
  {
    title: "Git Basics for DevOps",
    issuer: "Version Control & DevOps",
    src: "assets/images/certificates/06-git-basics-devops.png",
  },
  {
    title: "Business English",
    issuer: "Digital Egypt Pioneers Initiative (DEPI)",
    src: "assets/images/certificates/07-business-english-depi.png",
  },
];

// Render Certificates Grid
const certsGrid = document.getElementById("certsGrid");
certificates.forEach((cert, idx) => {
  const btn = document.createElement("button");
  btn.className = "cert-card";
  btn.setAttribute("aria-label", `View ${cert.title} certificate`);
  btn.innerHTML = `
    <img src="${cert.src}" alt="${cert.title}" class="cert-thumb" loading="lazy" />
    <div class="cert-info">
      <h3>${cert.title}</h3>
      <span>${cert.issuer}</span>
    </div>
  `;
  btn.addEventListener("click", () => openLightbox(idx));
  certsGrid.appendChild(btn);
});

// Project Filters
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const cats = (card.dataset.category || "").split(" ");
      if (filter === "all" || cats.includes(filter)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Lightbox Modal
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
let currentCertIdx = 0;

function openLightbox(idx) {
  currentCertIdx = idx;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function updateLightbox() {
  const cert = certificates[currentCertIdx];
  lightboxImg.src = cert.src;
  lightboxImg.alt = cert.title;
  lightboxCaption.textContent = `${cert.title} — ${cert.issuer} (${currentCertIdx + 1}/${certificates.length})`;
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => {
  currentCertIdx = (currentCertIdx - 1 + certificates.length) % certificates.length;
  updateLightbox();
});
document.getElementById("lightboxNext").addEventListener("click", () => {
  currentCertIdx = (currentCertIdx + 1) % certificates.length;
  updateLightbox();
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") {
    currentCertIdx = (currentCertIdx - 1 + certificates.length) % certificates.length;
    updateLightbox();
  }
  if (e.key === "ArrowRight") {
    currentCertIdx = (currentCertIdx + 1) % certificates.length;
    updateLightbox();
  }
});

// Theme Switcher (Blueprint / Titanium / Light)
const themePills = document.querySelectorAll(".theme-pill");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  themePills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.setTheme === theme);
  });
}

const savedTheme = localStorage.getItem("portfolio-theme") || "titanium";
applyTheme(savedTheme);

themePills.forEach((pill) => {
  pill.addEventListener("click", () => applyTheme(pill.dataset.setTheme));
});

// Mobile Menu
const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");
mobileToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Copy Email Toast
const copyBtn = document.getElementById("copyEmailBtn");
const toast = document.getElementById("toast");

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    toast.textContent = "Email copied to clipboard!";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
  } catch {
    window.location.href = `mailto:${copyBtn.dataset.email}`;
  }
});

// Footer Year
document.getElementById("year").textContent = new Date().getFullYear();
