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
// Interactive Drag-to-Rotate SOLID SHADED Multi-Color 3D Mechatronics Rover
// =====================================================================
(function initRover3D() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const faces = [];
  const armSegments = [];
  const armJoints = [];

  // Helper: add a solid 6-face shaded 3D box
  function addSolidBox(cx, cy, cz, sx, sy, sz, baseRGB, strokeColor) {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const v = [
      [cx - hx, cy - hy, cz - hz], // 0
      [cx + hx, cy - hy, cz - hz], // 1
      [cx + hx, cy + hy, cz - hz], // 2
      [cx - hx, cy + hy, cz - hz], // 3
      [cx - hx, cy - hy, cz + hz], // 4
      [cx + hx, cy - hy, cz + hz], // 5
      [cx + hx, cy + hy, cz + hz], // 6
      [cx - hx, cy + hy, cz + hz], // 7
    ];
    const quads = [
      { idx: [0, 1, 2, 3], n: [0, 0, -1] }, // front
      { idx: [5, 4, 7, 6], n: [0, 0,  1] }, // back
      { idx: [4, 0, 3, 7], n: [-1, 0, 0] }, // left
      { idx: [1, 5, 6, 2], n: [ 1, 0, 0] }, // right
      { idx: [4, 5, 1, 0], n: [0, -1, 0] }, // top
      { idx: [3, 2, 6, 7], n: [0,  1, 0] }, // bottom
    ];
    quads.forEach((q) => {
      faces.push({
        pts: q.idx.map((i) => v[i]),
        normal: q.n,
        rgb: baseRGB,
        stroke: strokeColor,
      });
    });
  }

  // Helper: add a solid 3D wheel (cylinder along X axis)
  function addSolidWheel(cx, cy, cz, r, w, tireRGB, hubRGB) {
    const segs = 14;
    const leftPts = [], rightPts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const y = cy + Math.cos(a) * r;
      const z = cz + Math.sin(a) * r;
      leftPts.push([cx - w / 2, y, z]);
      rightPts.push([cx + w / 2, y, z]);
    }
    // Tread quads
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % segs;
      const a = ((i + 0.5) / segs) * Math.PI * 2;
      faces.push({
        pts: [leftPts[i], rightPts[i], rightPts[j], leftPts[j]],
        normal: [0, Math.cos(a), Math.sin(a)],
        rgb: i % 2 === 0 ? tireRGB : [tireRGB[0] + 14, tireRGB[1] + 16, tireRGB[2] + 22],
        stroke: "rgba(56,189,248,0.18)",
      });
    }
    // Wheel side caps
    faces.push({ pts: leftPts, normal: [-1, 0, 0], rgb: hubRGB, stroke: "rgba(245,158,11,0.55)" });
    faces.push({ pts: rightPts.slice().reverse(), normal: [1, 0, 0], rgb: hubRGB, stroke: "rgba(245,158,11,0.55)" });
  }

  // 1. Main Dark Titanium Chassis
  addSolidBox(0, 0.30, 0, 1.55, 0.34, 2.25, [30, 41, 59], "rgba(56,189,248,0.45)");
  // Lower Armored Skid Plate
  addSolidBox(0, 0.50, 0, 1.25, 0.10, 1.95, [15, 23, 42], "rgba(148,163,184,0.25)");
  // Top Solar / PCB Electronics Deck (Deep Emerald-Teal)
  addSolidBox(0, 0.08, 0.25, 1.18, 0.12, 1.25, [16, 128, 108], "rgba(45,212,191,0.75)");
  // Side Orange Safety Bumpers
  addSolidBox(-0.80, 0.30, 0, 0.08, 0.14, 1.55, [245, 158, 11], "rgba(251,191,36,0.7)");
  addSolidBox( 0.80, 0.30, 0, 0.08, 0.14, 1.55, [245, 158, 11], "rgba(251,191,36,0.7)");
  // Front Stereo Camera / LiDAR Sensor Module (Electric Cyan)
  addSolidBox(0, 0.04, -0.88, 0.56, 0.24, 0.30, [14, 116, 144], "rgba(56,189,248,0.9)");
  // Front Headlight Bar
  addSolidBox(0, 0.30, -1.14, 0.95, 0.08, 0.05, [56, 189, 248], "#e0f2fe");

  // 2. 4 Rugged Wheels with Amber Hubs
  addSolidWheel(-0.98, 0.52, -0.74, 0.37, 0.26, [24, 28, 38], [51, 65, 85]);
  addSolidWheel( 0.98, 0.52, -0.74, 0.37, 0.26, [24, 28, 38], [51, 65, 85]);
  addSolidWheel(-0.98, 0.52,  0.74, 0.37, 0.26, [24, 28, 38], [51, 65, 85]);
  addSolidWheel( 0.98, 0.52,  0.74, 0.37, 0.26, [24, 28, 38], [51, 65, 85]);

  // 3. Turret Base for Articulated Robotic Arm
  addSolidBox(0, -0.14, -0.12, 0.52, 0.32, 0.52, [45, 58, 82], "rgba(245,158,11,0.65)");

  // 4. Articulated 4-DOF Robotic Arm (Amber/Orange Links + Glowing Cyan Joints)
  const j0 = [0, -0.32, -0.12];
  const j1 = [0, -1.12, -0.62];
  const j2 = [0, -1.48,  0.42];
  const j3 = [0, -1.14,  0.96];
  armSegments.push(
    { a: j0, b: j1, color: "#f59e0b", width: 10 },
    { a: j1, b: j2, color: "#fb923c", width: 8 },
    { a: j2, b: j3, color: "#38bdf8", width: 6 },
    { a: j3, b: [-0.20, -1.06, 1.24], color: "#2dd4bf", width: 4 },
    { a: j3, b: [ 0.20, -1.06, 1.24], color: "#2dd4bf", width: 4 }
  );
  armJoints.push(
    { pt: j0, r: 7, color: "#38bdf8" },
    { pt: j1, r: 8, color: "#fbbf24" },
    { pt: j2, r: 7, color: "#fbbf24" },
    { pt: j3, r: 6, color: "#2dd4bf" }
  );

  let rotY = 0.62;
  let rotX = 0.30;
  let dragging = false;
  let lastX = 0, lastY = 0;
  let t = 0;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    rotY += (e.clientX - lastX) * 0.01;
    rotX = Math.max(-0.55, Math.min(0.95, rotX + (e.clientY - lastY) * 0.01));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  canvas.addEventListener("pointerup", () => { dragging = false; });

  function rotateVec([x, y, z]) {
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;
    return [x1, y2, z2];
  }

  function project(pt) {
    const [x, y, z] = rotateVec(pt);
    const dist = 5.15;
    const scale = 395 / (dist + z);
    return [canvas.width / 2 + x * scale, canvas.height / 2 + 26 + y * scale, z];
  }

  // Directional Light Vector
  const lightDir = [0.45, -0.78, -0.45];

  function render() {
    t += 0.025;
    if (!dragging) rotY += 0.0055;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Ambient radial spotlight glow behind rover
    const glow = ctx.createRadialGradient(
      canvas.width / 2, canvas.height / 2 + 30, 15,
      canvas.width / 2, canvas.height / 2 + 30, 210
    );
    glow.addColorStop(0, "rgba(56, 189, 248, 0.16)");
    glow.addColorStop(0.55, "rgba(16, 185, 129, 0.06)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Perspective floor grid
    ctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
    ctx.lineWidth = 1;
    for (let g = -3; g <= 3; g++) {
      const a = project([g * 0.65, 0.90, -1.95]);
      const b = project([g * 0.65, 0.90,  1.95]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();

      const c = project([-1.95, 0.90, g * 0.65]);
      const d = project([ 1.95, 0.90, g * 0.65]);
      ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke();
    }

    // Subtle animated LiDAR scan cone from front sensor
    const scanAngle = Math.sin(t) * 0.45;
    const sOrigin = project([0, 0.04, -1.03]);
    const sLeft = project([Math.sin(scanAngle - 0.28) * 1.4, 0.35, -1.03 - Math.cos(scanAngle - 0.28) * 1.3]);
    const sRight = project([Math.sin(scanAngle + 0.28) * 1.4, 0.35, -1.03 - Math.cos(scanAngle + 0.28) * 1.3]);
    ctx.fillStyle = "rgba(56, 189, 248, 0.11)";
    ctx.beginPath();
    ctx.moveTo(sOrigin[0], sOrigin[1]);
    ctx.lineTo(sLeft[0], sLeft[1]);
    ctx.lineTo(sRight[0], sRight[1]);
    ctx.closePath();
    ctx.fill();

    // Depth-sort all solid faces (Painter's Algorithm)
    const drawList = faces.map((f) => {
      const projected = f.pts.map(project);
      const avgZ = projected.reduce((acc, p) => acc + p[2], 0) / projected.length;
      const rn = rotateVec(f.normal);
      const dot = Math.max(0.28, Math.min(1.18, 0.58 + (rn[0] * lightDir[0] + rn[1] * lightDir[1] + rn[2] * lightDir[2]) * 0.65));
      return { projected, avgZ, dot, rgb: f.rgb, stroke: f.stroke };
    });
    drawList.sort((a, b) => b.avgZ - a.avgZ);

    drawList.forEach(({ projected, dot, rgb, stroke }) => {
      const r = Math.min(255, Math.round(rgb[0] * dot));
      const g = Math.min(255, Math.round(rgb[1] * dot));
      const b = Math.min(255, Math.round(rgb[2] * dot));
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      projected.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // Draw Articulated Robotic Arm Links with Glow
    ctx.lineCap = "round";
    armSegments.forEach((seg) => {
      const a = project(seg.a);
      const b = project(seg.b);
      ctx.strokeStyle = seg.color;
      ctx.lineWidth = seg.width;
      ctx.shadowColor = seg.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    });
    ctx.shadowBlur = 0;

    // Draw Servo Joints
    armJoints.forEach((j) => {
      const [px, py] = project(j.pt);
      ctx.fillStyle = "#0b0e14";
      ctx.beginPath();
      ctx.arc(px, py, j.r + 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = j.color;
      ctx.beginPath();
      ctx.arc(px, py, j.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Crisp Corner Telemetry HUD
    ctx.font = '500 11px "IBM Plex Mono", monospace';
    ctx.fillStyle = "rgba(148, 163, 184, 0.8)";
    ctx.fillText("SYS: 4-DOF ROVER", 16, 24);
    ctx.fillStyle = "#10b981";
    ctx.fillText("● LIDAR ACTIVE", canvas.width - 118, 24);

    requestAnimationFrame(render);
  }
  render();
})();
