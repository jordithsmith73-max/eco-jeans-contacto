/* ==================================================================
   ECO JEAN · Código común (lo usan index.html y nosotros.html)
   Menú móvil · Encabezado y botón "subir" · Aparición al bajar · Ondas
   ================================================================== */
"use strict";

const $  = (selector, base = document) => base.querySelector(selector);
const $$ = (selector, base = document) => [...base.querySelectorAll(selector)];
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const conMouse = matchMedia("(hover: hover)").matches;

document.documentElement.classList.add("js");   // avisa al CSS que JavaScript funciona

/* ---------- 1. MENÚ MÓVIL ---------- */
const botonMenu = $(".menu-boton");
const menu = $("#menu-principal");

function cerrarMenu() {
  menu.classList.remove("abierto");
  botonMenu.classList.remove("activo");
  botonMenu.setAttribute("aria-expanded", "false");
}

botonMenu.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  botonMenu.classList.toggle("activo", abierto);
  botonMenu.setAttribute("aria-expanded", abierto);
});
$$("a", menu).forEach(enlace => enlace.addEventListener("click", cerrarMenu));

/* ---------- 2. ENCABEZADO COMPACTO Y BOTÓN "SUBIR" ---------- */
const encabezado = $(".encabezado");
const botonSubir = $(".subir");

function alDesplazar() {
  encabezado.classList.toggle("compacto", scrollY > 40);
  botonSubir.classList.toggle("visible", scrollY > 600);
}
addEventListener("scroll", alDesplazar, { passive: true });
alDesplazar();

/* ---------- 3. APARICIÓN AL BAJAR (scroll reveal) ---------- */
const aRevelar = $$(".seccion h2, .seccion__intro, .historia, .valor, .proceso li, .tarjeta, .ventajas li, .lateral, .cta > *, .formulario, .datos, .faq details, .nota");

aRevelar.forEach((el, i) => {
  el.classList.add("reveal");
  el.dataset.retraso = (i % 4) * 90;            // escalonado: cada elemento entra un poco después
});

const observadorReveal = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (!entrada.isIntersecting) return;
    const el = entrada.target;
    el.classList.add("visible");
    if (!sinMovimiento) {
      el.animate(
        [{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }],
        { duration: 800, delay: Number(el.dataset.retraso), easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
      );
    }
    observadorReveal.unobserve(el);
  });
}, { threshold: 0.15 });
aRevelar.forEach(el => observadorReveal.observe(el));

/* ---------- 7. ONDAS AL HACER CLIC EN LOS BOTONES ---------- */
$$(".boton, .wa-flotante").forEach(boton => {
  boton.addEventListener("click", e => {
    const r = boton.getBoundingClientRect();
    const tam = Math.max(r.width, r.height);
    const onda = document.createElement("span");
    onda.className = "onda";
    onda.style.cssText = `width:${tam}px;height:${tam}px;left:${e.clientX - r.left - tam / 2}px;top:${e.clientY - r.top - tam / 2}px`;
    boton.appendChild(onda);
    onda.addEventListener("animationend", () => onda.remove());
  });
});
