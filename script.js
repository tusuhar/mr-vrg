// Scroll suave
document.getElementById("descubrir-btn").addEventListener("click", () => {
  document.getElementById("whiskys").scrollIntoView({ behavior: "smooth" });
});

// Header dinámico
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  header.classList.toggle("scrolled", window.scrollY > 50);
});

// Fade-in on scroll
const faders = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
faders.forEach(el => observer.observe(el));

// Modal whisky
const whiskys = document.querySelectorAll(".whisky");
const modal = document.getElementById("modal");
const infoWhisky = document.getElementById("info-whisky");
const cerrarModal = document.getElementById("cerrar-modal");

whiskys.forEach(item => {
  item.addEventListener("click", () => {
    infoWhisky.textContent = item.getAttribute("data-info");
    modal.style.display = "flex";
  });
});
cerrarModal.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });

// Menú móvil
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
  menuBtn.textContent = nav.classList.contains("active") ? "✕" : "☰";
});

// Parallax Hero
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  hero.style.backgroundPositionY = window.scrollY * 0.4 + "px";
});

// Partículas doradas dinámicas
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 80; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2 + 1,
    speedY: Math.random() * 0.5 + 0.2,
    alpha: Math.random() * 0.8 + 0.3
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(212,160,23,${p.alpha})`;
    ctx.fill();
    p.y += p.speedY;
    if (p.y > canvas.height) p.y = 0;
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// Validación + animación del formulario
const form = document.getElementById("reserva-form");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", e => {
  e.preventDefault();
  mensaje.style.opacity = "1";
  mensaje.textContent = "🥃 ¡Reserva confirmada! Nos vemos en la cata.";
  mensaje.style.color = "#d4a017";
  form.reset();
  setTimeout(() => (mensaje.style.opacity = "0"), 4000);
});
