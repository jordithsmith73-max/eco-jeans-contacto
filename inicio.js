/* ==================================================================
   ECO JEAN · Código exclusivo de index.html (se carga después de main.js)
   Menú que se ilumina · Palabra de portada · Efecto 3D · Preguntas · Pedido
   ================================================================== */
"use strict";

/* ---------- 4. MENÚ QUE SE ILUMINA SEGÚN LA SECCIÓN ---------- */
const enlacesMenu = $$(".menu a[href^='#']");
const observadorSecciones = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (!entrada.isIntersecting) return;
    enlacesMenu.forEach(a => a.classList.toggle("activo", a.getAttribute("href") === "#" + entrada.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["inicio", "productos", "preguntas", "contacto"].forEach(id => {
  const seccion = document.getElementById(id);
  if (seccion) observadorSecciones.observe(seccion);
});

/* ---------- 5. PALABRA QUE CAMBIA EN LA PORTADA ---------- */
const palabra = $("#palabra");
if (palabra && !sinMovimiento) {
  const palabras = ["vivir", "brillar", "inspirar", "contar historias"];
  let indice = 0;
  setInterval(() => {
    palabra.classList.add("sale");
    setTimeout(() => {
      indice = (indice + 1) % palabras.length;
      palabra.textContent = palabras[indice];
      palabra.classList.remove("sale");
    }, 400);
  }, 2800);
}

/* ---------- 6. EFECTO 3D Y LUZ SEGUIDA POR EL MOUSE ---------- */
if (!sinMovimiento && conMouse) {
  $$(".tarjeta, .hero__imagen img").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", x * 10 + "deg");
      el.style.setProperty("--rx", -y * 10 + "deg");
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });

  const portada = $(".hero");
  portada.addEventListener("pointermove", e => {
    const r = portada.getBoundingClientRect();
    portada.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
    portada.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
  });
}

/* ---------- 8. PREGUNTAS FRECUENTES (se abre una a la vez) ---------- */
$$(".faq details").forEach(item => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    $$(".faq details").forEach(otro => { if (otro !== item) otro.open = false; });
  });
});

/* ---------- 9. PEDIDO: PRODUCTOS, CANTIDAD, RESUMEN Y FORMULARIO ---------- */
const formulario = $(".formulario");
const aviso = $("#aviso-formulario");
const exito = $("#exito-formulario");
const rango = $("#presupuesto");
const salidaRango = $("#valor-presupuesto");
const mensaje = $("#mensaje");
const contador = $("#contador-mensaje");
const cantidadInput = $("#cantidad");
const errorProducto = $("#error-producto");
const radiosProducto = $$('input[name="producto"]');
const NUMERO_WHATSAPP = "51921528293";           // para cambiar el número, edítalo aquí
const CANTIDAD_MAXIMA = 50;

const dinero = numero => "S/ " + numero.toFixed(2);
const productoElegido = () => radiosProducto.find(radio => radio.checked);
const cantidadActual = () => Math.min(Math.max(parseInt(cantidadInput.value, 10) || 1, 1), CANTIDAD_MAXIMA);

// Los precios se escriben una sola vez (data-precio del paso 1) y las tarjetas los copian
radiosProducto.forEach(radio => {
  const precio = $(`.tarjeta[data-producto="${radio.value}"] .precio b`);
  if (precio) precio.textContent = Number(radio.dataset.precio);
});

// Resumen del pedido: producto, cantidad y total
function actualizarResumen() {
  const elegido = productoElegido();
  const total = $("#resumen-total");
  $("#resumen-vacio").hidden = Boolean(elegido);
  $("#resumen-item").hidden = !elegido;
  if (!elegido) { total.textContent = dinero(0); return; }

  const precio = Number(elegido.dataset.precio);
  const cantidad = cantidadActual();
  $("#resumen-img").src = $("img", elegido.closest("label")).src;
  $("#resumen-nombre").textContent = elegido.value;
  $("#resumen-detalle").textContent = `${cantidad} × ${dinero(precio)}`;
  $("#resumen-subtotal").textContent = dinero(precio * cantidad);
  total.textContent = dinero(precio * cantidad);
  total.classList.remove("salta");
  void total.offsetWidth;                          // reinicia la animación del total
  total.classList.add("salta");
}

function cambiarCantidad(cambio) {
  cantidadInput.value = Math.min(Math.max(cantidadActual() + cambio, 1), CANTIDAD_MAXIMA);
  actualizarResumen();
}

function actualizarErrorProducto() {
  errorProducto.hidden = Boolean(productoElegido()) || !formulario.classList.contains("intentado");
}

$("#cantidad-menos").addEventListener("click", () => cambiarCantidad(-1));
$("#cantidad-mas").addEventListener("click", () => cambiarCantidad(1));
cantidadInput.addEventListener("input", actualizarResumen);
radiosProducto.forEach(radio => radio.addEventListener("change", () => {
  actualizarResumen();
  actualizarErrorProducto();
}));

// Botón "Añadir al pedido" de cada tarjeta: elige el producto y lleva al formulario
$$("a[data-producto]").forEach(enlace => {
  enlace.addEventListener("click", evento => {
    evento.preventDefault();
    const radio = radiosProducto.find(r => r.value === enlace.dataset.producto);
    if (radio) {
      radio.checked = true;
      radio.dispatchEvent(new Event("change", { bubbles: true }));
    }
    $("#paso-producto").scrollIntoView({ behavior: sinMovimiento ? "auto" : "smooth", block: "start" });
  });
});

$("#boton-preguntas").addEventListener("click", () => {
  $("#preguntas").scrollIntoView({ behavior: sinMovimiento ? "auto" : "smooth", block: "start" });
});

// Presupuesto: solo se envía si la persona mueve la barra
rango.addEventListener("input", () => {
  rango.dataset.tocado = "si";
  salidaRango.textContent = "S/ " + rango.value;
});

// Contador de letras del mensaje
mensaje.addEventListener("input", () => {
  contador.textContent = `${mensaje.value.length} / ${mensaje.maxLength}`;
});

// Muestra u oculta el mensaje de error debajo de un campo
function actualizarError(campo) {
  if (!campo.willValidate || !campo.id) return;
  let error = document.getElementById("error-" + campo.id);
  if (campo.checkValidity()) {
    if (error) error.remove();
    campo.removeAttribute("aria-invalid");
    campo.removeAttribute("aria-describedby");
    return;
  }
  if (!error) {
    error = document.createElement("small");
    error.className = "error";
    error.id = "error-" + campo.id;
    campo.insertAdjacentElement("afterend", error);
    campo.setAttribute("aria-describedby", error.id);
  }
  error.textContent = campo.dataset.mensaje || campo.validationMessage;
  campo.setAttribute("aria-invalid", "true");
}

function limpiarErrores() {
  $$(".error:not(#error-producto)", formulario).forEach(error => error.remove());
  $$("[aria-invalid]", formulario).forEach(campo => campo.removeAttribute("aria-invalid"));
  errorProducto.hidden = true;
}

formulario.addEventListener("submit", evento => {
  evento.preventDefault();

  // Si falta algo: aviso rojo, errores por campo y foco en el primero
  if (!formulario.checkValidity()) {
    exito.hidden = true;
    formulario.classList.add("intentado");
    $$("input, select, textarea", formulario).forEach(actualizarError);
    actualizarErrorProducto();
    aviso.hidden = false;
    aviso.classList.remove("aviso--sacudir");
    void aviso.offsetWidth;                       // reinicia la animación
    aviso.classList.add("aviso--sacudir");
    aviso.scrollIntoView({ behavior: sinMovimiento ? "auto" : "smooth", block: "center" });
    $(":invalid", formulario).focus({ preventScroll: true });
    return;
  }

  // Todo correcto: se arma el mensaje con los datos que se llenaron
  // (los campos opcionales vacíos se omiten y la clave nunca se envía)
  const d = new FormData(formulario);
  const elegido = productoElegido();
  const precio = Number(elegido.dataset.precio);
  const cantidad = cantidadActual();
  const intereses = d.getAll("interes").join(", ");
  const texto = [
    `Hola Eco Jean, soy ${d.get("nombre")}.`,
    "Quiero hacer este pedido:",
    `• ${cantidad} × ${elegido.value} (${dinero(precio)} c/u)`,
    `Total aproximado: ${dinero(precio * cantidad)}`,
    rango.dataset.tocado && `Presupuesto aproximado: S/ ${d.get("presupuesto")}`,
    d.get("fecha") && `Lo necesito para: ${d.get("fecha")}`,
    `Teléfono: ${d.get("telefono")}` + (d.get("correo") ? ` | Correo: ${d.get("correo")}` : ""),
    d.get("web") && `Red social o web: ${d.get("web")}`,
    `Prefiero que me contacten por: ${d.get("medio")}` + (d.get("hora") ? ` (hora: ${d.get("hora")})` : ""),
    intereses && `También me interesa: ${intereses}`,
    d.get("conocio") && `Nos conoció por: ${d.get("conocio")}`,
    d.get("mensaje") && `Detalles: ${d.get("mensaje")}`
  ].filter(Boolean).join("\n");

  aviso.hidden = true;
  exito.hidden = false;
  exito.scrollIntoView({ behavior: sinMovimiento ? "auto" : "smooth", block: "center" });
  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const ventana = window.open(url, "_blank");
  if (ventana) { ventana.opener = null; } else { location.href = url; }
});

formulario.addEventListener("reset", () => {
  formulario.classList.remove("intentado");
  aviso.hidden = true;
  exito.hidden = true;
  limpiarErrores();
  delete rango.dataset.tocado;
  salidaRango.textContent = "sin definir";
  contador.textContent = `0 / ${mensaje.maxLength}`;
  setTimeout(actualizarResumen, 0);               // el navegador borra los campos justo después
});

// Mientras se corrige, los errores se actualizan campo por campo
formulario.addEventListener("input", evento => {
  if (formulario.classList.contains("intentado")) actualizarError(evento.target);
  if (formulario.checkValidity()) aviso.hidden = true;
});
formulario.addEventListener("change", evento => {
  if (formulario.classList.contains("intentado")) actualizarError(evento.target);
});

actualizarResumen();
