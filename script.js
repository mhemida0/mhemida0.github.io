// Animated Robot Intro Loader -> Choreographed Info Reveal
(function runIntroLoader() {
  const loader = document.getElementById("loader");
  const fill = document.getElementById("loaderFill");
  const pct = document.getElementById("loaderPct");
  if (!loader) {
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    return;
  }

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (fill) fill.style.width = "100%";
      if (pct) pct.textContent = "SYSTEM READY — 100%";
      setTimeout(() => {
        loader.classList.add("hide");
        document.body.classList.remove("is-loading");
        document.body.classList.add("is-ready");
      }, 260);
    } else {
      if (fill) fill.style.width = progress + "%";
      if (pct) pct.textContent = `BOOTING MECHATRONICS OS... ${progress}%`;
    }
  }, 85);
})();

// Theme Toggle (Defaults to Dark)
const themeBtn = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("mh-theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);

themeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("mh-theme", next);
});

// Resume Dropdown
const dd = document.getElementById("resumeDd");
const ddBtn = document.getElementById("resumeDdBtn");
ddBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = dd.classList.toggle("open");
  ddBtn.setAttribute("aria-expanded", String(open));
});
document.addEventListener("click", () => {
  dd.classList.remove("open");
  ddBtn.setAttribute("aria-expanded", "false");
});

// Mobile Nav
const mobileBtn = document.getElementById("mobileMenuBtn");
const siteNav = document.getElementById("siteNav");
mobileBtn.addEventListener("click", () => siteNav.classList.toggle("open"));
siteNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => siteNav.classList.remove("open")));

// Back to Top
const backTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 420);
});
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Scroll Reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Certificates Gallery + Lightbox
const certificates = [
  ["Embedded Systems Diploma (175h — 98%)", "AMIT Learning • Egyptian Engineers Syndicate", "assets/images/certificates/01-embedded-systems-diploma.png"],
  ["Embedded Linux", "Embedded Systems Track", "assets/images/certificates/02-embedded-linux.png"],
  ["Microcontroller & PLC", "Electronics Research Institute (ERI)", "assets/images/certificates/09-microcontroller-plc-eri.png"],
  ["Mechanical Design Diploma (SolidWorks)", "INNOVATEX", "assets/images/certificates/10-mechanical-design-innovatex.png"],
  ["CNC Engineers Training", "ITIDA / TIEC Creativa", "assets/images/certificates/08-cnc-creativa.png"],
  ["Power Plants Summer Training", "Upper Egypt Electricity Production Co. (UEEPC)", "assets/images/certificates/11-power-plants-ueepc.png"],
  ["Programming (Java & Python)", "Software Development", "assets/images/certificates/03-java-python.png"],
  ["C++ Programming", "Software Development", "assets/images/certificates/04-cpp-programming.png"],
  ["DevOps Prerequisite", "Infrastructure & DevOps", "assets/images/certificates/05-devops-prerequisite.png"],
  ["Git Basics for DevOps", "Version Control & DevOps", "assets/images/certificates/06-git-basics-devops.png"],
  ["Business English", "Digital Egypt Pioneers Initiative (DEPI)", "assets/images/certificates/07-business-english-depi.png"],
];

const certsGrid = document.getElementById("certsGrid");
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
let certIdx = 0;

function showCert(i) {
  certIdx = (i + certificates.length) % certificates.length;
  const [title, issuer, src] = certificates[certIdx];
  lbImg.src = src;
  lbImg.alt = title;
  lbCap.textContent = `${title} — ${issuer} (${certIdx + 1}/${certificates.length})`;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLb() {
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

certificates.forEach(([title, issuer, src], idx) => {
  const card = document.createElement("button");
  card.className = "cert-card";
  card.innerHTML = `<img src="${src}" alt="${title}" loading="lazy"/><div><h3>${title}</h3><span>${issuer}</span></div>`;
  card.addEventListener("click", () => showCert(idx));
  certsGrid.appendChild(card);
});

document.getElementById("lbClose").addEventListener("click", closeLb);
document.getElementById("lbPrev").addEventListener("click", () => showCert(certIdx - 1));
document.getElementById("lbNext").addEventListener("click", () => showCert(certIdx + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") showCert(certIdx - 1);
  if (e.key === "ArrowRight") showCert(certIdx + 1);
});

// Copy Email Toast
const copyBtn = document.getElementById("copyEmailBtn");
const toast = document.getElementById("toast");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    toast.textContent = "Email copied to clipboard!";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2400);
  } catch {
    window.location.href = `mailto:${copyBtn.dataset.email}`;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

// =====================================================================
// Interactive Drag-to-Rotate 3D Wireframe Mechatronics Rover & Arm
// =====================================================================
(function initRover3D() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const edges = [];
  const joints = [];

  function addBox(cx, cy, cz, sx, sy, sz) {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const v = [
      [cx - hx, cy - hy, cz - hz], [cx + hx, cy - hy, cz - hz],
      [cx + hx, cy + hy, cz - hz], [cx - hx, cy + hy, cz - hz],
      [cx - hx, cy - hy, cz + hz], [cx + hx, cy - hy, cz + hz],
      [cx + hx, cy + hy, cz + hz], [cx - hx, cy + hy, cz + hz],
    ];
    const pairs = [
      [0,1],[1,2],[2,3],[3,0],
      [4,5],[5,6],[6,7],[7,4],
      [0,4],[1,5],[2,6],[3,7]
    ];
    pairs.forEach(([a, b]) => edges.push([v[a], v[b]]));
  }

  function addWheel(cx, cy, cz, r, w) {
    const segs = 12;
    for (let i = 0; i < segs; i++) {
      const a1 = (i / segs) * Math.PI * 2;
      const a2 = ((i + 1) / segs) * Math.PI * 2;
      const y1 = cy + Math.cos(a1) * r, z1 = cz + Math.sin(a1) * r;
      const y2 = cy + Math.cos(a2) * r, z2 = cz + Math.sin(a2) * r;
      edges.push([[cx - w / 2, y1, z1], [cx - w / 2, y2, z2]]);
      edges.push([[cx + w / 2, y1, z1], [cx + w / 2, y2, z2]]);
      if (i % 3 === 0) edges.push([[cx - w / 2, y1, z1], [cx + w / 2, y1, z1]]);
    }
  }

  // Chassis + Electronics Deck
  addBox(0, 0.25, 0, 1.5, 0.34, 2.2);
  addBox(0, 0.0, 0.15, 1.0, 0.18, 1.3);

  // 4 Rover Wheels
  addWheel(-0.92, 0.45, -0.72, 0.36, 0.24);
  addWheel( 0.92, 0.45, -0.72, 0.36, 0.24);
  addWheel(-0.92, 0.45,  0.72, 0.36, 0.24);
  addWheel( 0.92, 0.45,  0.72, 0.36, 0.24);

  // Articulated Robotic Arm on Top
  addBox(0, -0.25, -0.2, 0.44, 0.28, 0.44); // Turret base
  const p0 = [0, -0.38, -0.2];
  const p1 = [0, -1.15, -0.65];
  const p2 = [0, -1.42,  0.42];
  const p3 = [0, -1.10,  0.88];
  edges.push([p0, p1], [p1, p2], [p2, p3]);
  // Gripper prongs
  edges.push([p3, [-0.18, -1.05, 1.15]], [p3, [0.18, -1.05, 1.15]]);
  joints.push(p0, p1, p2, p3);

  // Front LiDAR / Sensor Dome
  addBox(0, -0.02, -0.88, 0.46, 0.22, 0.26);

  let rotY = 0.65;
  let rotX = 0.32;
  let dragging = false;
  let lastX = 0, lastY = 0;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    rotY += (e.clientX - lastX) * 0.01;
    rotX = Math.max(-0.6, Math.min(0.95, rotX + (e.clientY - lastY) * 0.01));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  canvas.addEventListener("pointerup", () => { dragging = false; });

  function project([x, y, z]) {
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    let x1 = x * cosY - z * sinY;
    let z1 = x * sinY + z * cosY;

    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
    let y2 = y * cosX - z1 * sinX;
    let z2 = y * sinX + z1 * cosX;

    const dist = 5.4;
    const scale = 370 / (dist + z2);
    return [canvas.width / 2 + x1 * scale, canvas.height / 2 + 24 + y2 * scale, z2];
  }

  function render() {
    if (!dragging) rotY += 0.0045;

    const styles = getComputedStyle(document.documentElement);
    const strokeCol = styles.getPropertyValue("--canvas-stroke").trim() || "#38bdf8";
    const mutedCol = styles.getPropertyValue("--canvas-muted").trim() || "#334155";
    const nodeCol = styles.getPropertyValue("--canvas-node").trim() || "#2dd4bf";

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Subtle ground grid
    ctx.strokeStyle = mutedCol;
    ctx.globalAlpha = 0.32;
    ctx.lineWidth = 1;
    for (let g = -2; g <= 2; g++) {
      const a = project([g * 0.8, 0.82, -1.6]);
      const b = project([g * 0.8, 0.82,  1.6]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();

      const c = project([-1.6, 0.82, g * 0.8]);
      const d = project([ 1.6, 0.82, g * 0.8]);
      ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke();
    }

    // Rover wireframe
    ctx.globalAlpha = 0.92;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 1.5;
    edges.forEach(([pA, pB]) => {
      const a = project(pA);
      const b = project(pB);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    });

    // Articulated arm joints
    ctx.fillStyle = nodeCol;
    joints.forEach((j) => {
      const [px, py] = project(j);
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(render);
  }
  render();
})();
