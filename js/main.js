"use strict";
document.documentElement.classList.add("js");
/* =========================================================
   CONFIGURACIÓN: cambia estos datos antes de publicar
   ========================================================= */
const CONFIG = {
  whatsapp: "56961486296",   // Número con código de país, sin + ni espacios. Reemplázalo también en los HTML (ver LEEME.md)
  mensaje:  "Hola, quiero saber más sobre Maulogic para mi negocio",
  email:    "contacto@maulogic.cl"
};

// Aplica el número de WhatsApp a todos los botones
const waUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensaje)}`;
document.querySelectorAll(".js-wa").forEach(a => { a.href = waUrl; a.target = "_blank"; a.rel = "noopener noreferrer"; });
document.querySelectorAll(".js-mail").forEach(a => a.href = `mailto:${CONFIG.email}`);
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Header con fondo al hacer scroll
const header = document.getElementById("header");
if (header) addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 20), { passive: true });

// Menú móvil
const menuBtn = document.getElementById("menuBtn"), navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
  }));
}

// Duplica los rubros para el carrusel infinito
const marquee = document.getElementById("marquee");
if (marquee) [...marquee.children].forEach(c => {
  const copy = c.cloneNode(true); copy.setAttribute("aria-hidden", "true"); marquee.appendChild(copy);
});

// Pestañas de rubros
const tabs = document.querySelectorAll(".tab");
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(t => t.setAttribute("aria-selected", "false"));
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
  tab.setAttribute("aria-selected", "true");
  const panel = document.getElementById(tab.getAttribute("aria-controls"));
  if (panel) panel.classList.add("active");
}));

// Animación de aparición al hacer scroll
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));


// Pausa las animaciones cuando la zona no está en pantalla (ahorra CPU y batería)
let heroVisible = true;
if ("IntersectionObserver" in window) {
  const vis = new IntersectionObserver(entries => entries.forEach(e => {
    e.target.classList.toggle("is-off", !e.isIntersecting);
    if (e.target.classList.contains("hero")) heroVisible = e.isIntersecting;
  }), { rootMargin: "100px" });
  document.querySelectorAll(".hero, .cta-band").forEach(el => vis.observe(el));
}

// Chat animado del teléfono (se repite en bucle)
const msgs = [...document.querySelectorAll("#chatBody .msg")];
const typing = document.getElementById("typing");
if (msgs.length && typing) {
const wait = ms => new Promise(r => setTimeout(r, ms));
async function playChat() {
  while (true) {
    while (!heroVisible || document.hidden) await wait(500);
    msgs.forEach(m => m.classList.remove("show"));
    await wait(700);
    for (const m of msgs) {
      if (m.dataset.who === "out") { typing.classList.add("show"); await wait(1100); typing.classList.remove("show"); }
      m.classList.add("show");
      await wait(m.dataset.who === "in" ? 1300 : 900);
    }
    await wait(4000);
  }
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) playChat();
else msgs.forEach(m => m.classList.add("show"));
}
