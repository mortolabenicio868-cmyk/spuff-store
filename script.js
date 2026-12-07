/* =========================================================
   Spuff Store — script compartido (JS puro)
   Lo que normalmente vas a editar está en la sección CONFIGURACIÓN.
   ========================================================= */

/* ───────────── CONFIGURACIÓN ───────────── */

// Tu número de WhatsApp con código de país, sin + ni espacios.
// Es el ÚNICO lugar donde está el número: el carrito y el botón de Contacto lo usan desde acá.
const WHATSAPP_NUMBER = "5493765028184";

// A dónde va el usuario si toca "Salir" en la verificación de edad.
const EXIT_URL = "https://www.google.com";

// Fin de la promo: fecha y hora FIJAS, con zona horaria de Argentina (-03:00).
// Formato: "AAAA-MM-DDTHH:MM:00-03:00"  (ej: "2026-12-20T23:59:00-03:00").
// IMPORTANTE: el contador NO debe reiniciarse solo, ni hay que correr la fecha cada vez
// que termina. Un contador que vuelve a empezar hace creer que la oferta se acaba
// cuando no es así: es publicidad engañosa.
// Si la fecha ya pasó, o si dejás PROMO_END = "", las cajitas del contador se ocultan
// solas y la barra muestra solo los mensajes.
const PROMO_END = "2026-12-10T14:00:00-03:00";   // promo de 72 hs: del 7/12 al 10/12 a las 14:00

// Mensajes de la barra de promo. Rotan cada 5 segundos (con un fundido).
// "{DESCUENTOS}" se reemplaza solo por el texto armado desde DISCOUNTS
// (ej: "10% OFF con 3 productos · 15% OFF con 5 o más").
const PROMO_MESSAGES = ["{DESCUENTOS}", "Envíos a todo el país", "Pagá por transferencia"];
// true = los mensajes rotan. false = queda fijo solo el primero.
const PROMO_ROTATE = true;

// Humo azul animado de fondo (portada y productos del inicio).
// false = se apaga del todo, sin tocar nada más.
const SHOW_BG_ANIMATION = true;

// Sección "Lo que dicen nuestros clientes" (index.html).
// Dejala en false mientras las capturas sean de ejemplo.
// Activala (true) SOLO cuando pongas capturas REALES de clientes, con su permiso.
const SHOW_TESTIMONIALS = false;

// Descuentos por cantidad de unidades. ÚNICO lugar de edición:
// de acá salen la barra de promo, el aviso de productos.html, la tarjeta de
// "¿Por qué elegirnos?", el carrito, el pack (y su barra de progreso) y el mensaje de WhatsApp.
// min = desde cuántas unidades; pct = porcentaje de descuento.
const DISCOUNTS = [
  { min: 5, pct: 15 },
  { min: 3, pct: 10 }
];

// Datos para el pago por transferencia (se muestran en el carrito).
// CÓMO CAMBIAR EL ALIAS EN EL FUTURO: editá PAYMENT.alias acá abajo y guardá.
// El alias se actualiza solo en el panel de pago, en el botón "Copiar alias" y en el mensaje de WhatsApp.
// holder (titular) y cbu: si los dejás vacíos ("") esas filas se ocultan solas.
const PAYMENT = {
  alias: "benicio.spt.arq",
  bank: "Mercado Pago",
  holder: "",
  cbu: ""
};

// Textos de la cinta en movimiento.
const MARQUEE_ITEMS = ["Envíos a todo el país", "Pagá por transferencia", "Mayores de 18"];

/* ───────────── PRODUCTOS ─────────────
   Para editar, agregar o quitar productos, tocá SOLO este array.
   - id:     único, sin espacios (ej: "mango-ice")
   - name:   nombre
   - price:  número, sin signos (26000)
   - img:    ruta de la foto. CÓMO CAMBIAR UNA IMAGEN EN EL FUTURO:
             a) reemplazá el archivo en la carpeta img/ manteniendo el MISMO nombre
                (ej: pisá img/mango-ice.webp con la foto nueva; las fotos son cuadradas), o
             b) subí la foto nueva a img/ y cambiá la ruta acá (ej: "img/mi-foto.webp").
             Si el archivo no existe, la tarjeta muestra un recuadro gris
             "Foto próximamente" en lugar de una imagen rota.
   - tag:    etiqueta opcional ("Nuevo", "Más vendido") o "" para ninguna
   - desc:   descripción que aparece al pasar el mouse / tocar la tarjeta
   - specs:  lista corta de detalles
   - stock:  unidades disponibles (número).
             ► SE ACTUALIZA A MANO ACÁ y tiene que coincidir con tu stock REAL.
             • 0      → "Agotado", tarjeta atenuada y botón "Sin stock" (no se puede sumar).
             • 1 a 5  → la tarjeta muestra la etiqueta "Quedan N".
             • más de 5 → no muestra etiqueta.
             • El carrito y el pack no dejan pedir más unidades que el stock
               (avisan "Solo quedan N unidades").
             • Si borrás el campo stock, el producto se puede pedir sin límite.
             Si dejás un número viejo, la web muestra información falsa: actualizalo cada vez que cambie tu stock.
   Las descripciones y specs son de ejemplo: ajustalas si hace falta. */
const PRODUCTS = [
  { id: "mango-ice",     name: "Ice King Mango",        price: 26000, img: "img/mango-ice.webp",     tag: "MÁS VENDIDO",
    stock: 0, // ACTUALIZAR: poné tu stock real (mientras esté en 0 se ve "Agotado")
    desc: "Mango maduro con final helado.",                 specs: ["Descartable", "Sabor: mango + hielo"] },
  { id: "sandia-ice",    name: "Ice King Sandía",       price: 26000, img: "img/rojo-ice.webp",      tag: "",
    stock: 0, // ACTUALIZAR: poné tu stock real (mientras esté en 0 se ve "Agotado")
    desc: "Sandía dulce con toque refrescante.",            specs: ["Descartable", "Sabor: sandía + hielo"] },
  { id: "banana-pitaya", name: "Ice King Strawbanana", price: 17000, img: "img/banana-pitaya.webp", tag: "NUEVO",
    stock: 0, // ACTUALIZAR: poné tu stock real (mientras esté en 0 se ve "Agotado")
    desc: "Fresa y banana, dulce y cremosa.",           specs: ["Descartable", "Sabor: fresa + banana"] }
];

/* ───────────── PREGUNTAS FRECUENTES ─────────────
   Cada pregunta es un bloque { q: pregunta, a: respuesta }.
   Para editar: cambiá el texto entre comillas. Para agregar una, copiá un bloque.
   Para quitar una, borrá el bloque entero.
   TODOS LOS TEXTOS SON DE EJEMPLO: ajustalos a cómo trabajás de verdad. */
const FAQ = [
  { q: "¿Cuánto dura el equipo?",                     // EJEMPLO
    a: "Depende del modelo y de cuánto lo uses. En cada producto te dejamos los detalles; si tenés dudas, escribinos por WhatsApp y te asesoramos." },
  { q: "¿Es recargable?",                             // EJEMPLO
    a: "Los descartables no se recargan: se usan hasta que se terminan. Si buscás un equipo recargable, consultanos qué modelos tenemos disponibles." },
  { q: "¿Cuánto tarda el envío?",                     // EJEMPLO
    a: "Enviamos a todo el país. Los tiempos dependen de tu zona; te confirmamos la fecha estimada por WhatsApp al cerrar el pedido." },
  { q: "¿Qué formas de pago hay?",                    // EJEMPLO
    a: "Transferencia a Mercado Pago (te mostramos el alias en tu pedido) o efectivo a coordinar. En la web no se paga nada: el pago se cierra por WhatsApp." },
  { q: "¿Qué pasa si el equipo viene con una falla?", // EJEMPLO
    a: "Escribinos por WhatsApp lo antes posible con fotos o un video del problema. Lo revisamos y, si corresponde, hacemos el cambio." },
  { q: "¿Tengo que ser mayor de edad?",               // EJEMPLO
    a: "Sí. Vendemos solo a mayores de 18 años y podemos pedirte que lo confirmes al coordinar la entrega." }
];

/* ───────────── UTILIDADES ───────────── */

const root = document.documentElement;
// Las clases "js" y "age-lock" ya las pone un mini script en el <head> de cada página
// (así no hay parpadeo aunque este archivo cargue con defer). Acá se repiten por las dudas.
root.classList.add("js");                      // habilita las animaciones de aparición
const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const money = (n) => "$" + Math.round(n).toLocaleString("es-AR");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function store(key, value) {                    // localStorage seguro
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch (e) { return null; }
}

/* ───────────── VERIFICACIÓN +18 ───────────── */

const AGE_KEY = "spuff_age_ok";
if (store(AGE_KEY) !== "yes") root.classList.add("age-lock");   // oculta la página sin parpadeo

function showAgeGate() {
  const gate = document.createElement("div");
  gate.className = "age-gate";
  gate.setAttribute("role", "dialog");
  gate.setAttribute("aria-modal", "true");
  gate.setAttribute("aria-labelledby", "age-title");
  gate.innerHTML =
    '<div class="age-box">' +
      '<div class="badge">18+</div>' +
      '<h2 id="age-title">Verificación de edad</h2>' +
      '<p>Este sitio vende productos solo para mayores de 18 años. ¿Tenés 18 años o más?</p>' +
      '<div class="actions">' +
        '<button class="btn btn-primary" id="age-yes">Soy mayor de 18 años</button>' +
        '<button class="btn btn-ghost" id="age-no">Salir</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(gate);
  $("#age-yes").addEventListener("click", () => {
    store(AGE_KEY, "yes");
    root.classList.remove("age-lock");
    gate.remove();
  });
  $("#age-no").addEventListener("click", () => { window.location.href = EXIT_URL; });
  $("#age-yes").focus();
}

/* ───────────── MENÚ MÓVIL ───────────── */

function setupMenu() {
  const toggle = $(".nav-toggle"), links = $(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

/* ───────────── TEXTOS DE DESCUENTO (salen de DISCOUNTS) ───────────── */

const tiersAsc = () => [...DISCOUNTS].sort((a, b) => a.min - b.min);

// "3 productos" / "5 o más" (el escalón más alto siempre es "o más").
function tierLabel(d, i, list) {
  return i === list.length - 1 ? d.min + " o más" : d.min + (d.min === 1 ? " producto" : " productos");
}
// Una frase por escalón: ["10% OFF con 3 productos", "15% OFF con 5 o más"]
const discountParts = () => tiersAsc().map((d, i, list) => d.pct + "% OFF con " + tierLabel(d, i, list));
// Todo junto: "10% OFF con 3 productos · 15% OFF con 5 o más"
const discountSummary = () => discountParts().join(" · ");

// Completa los lugares del HTML marcados para mostrar descuentos.
function fillDiscountTexts() {
  const parts = discountParts();
  // productos.html: una "pastilla" por escalón
  $$("[data-discount-note]").forEach((box) => {
    if (!parts.length) { box.remove(); return; }
    box.innerHTML = parts.map((t) => "<span>" + esc(t) + "</span>").join("");
  });
  // Tarjeta "Descuento por cantidad": número animado = descuento máximo + texto completo
  const tiers = tiersAsc();
  const max = tiers.length ? tiers[tiers.length - 1].pct : 0;
  $$("[data-discount-max]").forEach((el) => { el.dataset.count = max; });
  $$("[data-discount-text]").forEach((el) => { el.textContent = discountSummary() + "."; });
  if (!tiers.length) $$("[data-discount-card]").forEach((el) => el.remove());
}

/* ───────────── BARRA DE PROMO ─────────────
   - Mensajes: PROMO_MESSAGES (rotan cada 5 s si PROMO_ROTATE = true; se pausan con el mouse encima).
   - Cuenta regresiva hasta PROMO_END. La fecha es FIJA: el contador NO se reinicia solo.
     Cuando la fecha pasó (o PROMO_END está vacío) las cajitas desaparecen y queda solo el mensaje.
   - Botón "Armá tu pack": baja hasta #pack (o va a index.html#pack desde otra página). */

const PROMO_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">' +
    '<path d="M13.4 2.2 4.6 13.6h6.1l-1.3 8.2 9-11.6h-6.2z"/></svg>';

// "20 de diciembre de 2026, 23:59 hs" (hora de Argentina)
function promoDate(ms) {
  try {
    return new Date(ms).toLocaleString("es-AR", {
      timeZone: "America/Argentina/Buenos_Aires", day: "numeric", month: "long",
      year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false
    }) + " hs";
  } catch (e) { return new Date(ms).toLocaleString(); }
}

function setupPromo() {
  try { localStorage.removeItem("spuff_promo_end"); } catch (e) {}   // borra el contador viejo de 72 hs

  const msgs = PROMO_MESSAGES
    .map((m) => String(m).replace("{DESCUENTOS}", discountSummary()).trim())
    .filter(Boolean);
  if (!msgs.length) return;                        // sin mensajes no hay barra

  const end = PROMO_END ? new Date(PROMO_END).getTime() : NaN;
  const live = !isNaN(end) && end > Date.now();    // vacía, inválida o vencida → sin contador

  const box = (k, label) => '<span class="promo-box"><b data-cd="' + k + '">00</b><small>' + label + "</small></span>";
  const bar = document.createElement("div");
  bar.className = "promo-bar";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Promoción");
  bar.innerHTML =
    '<div class="container promo-inner">' +
      '<span class="promo-icon" aria-hidden="true">' + PROMO_ICON + "</span>" +
      '<div class="promo-text">' +
        '<span class="promo-kicker">¡Aprovechá!</span>' +
        '<span class="promo-msg" data-promo-msg>' + esc(msgs[0]) + "</span>" +
      "</div>" +
      (live
        ? '<div class="promo-countdown" data-promo-cd>' +
            '<span class="promo-ends" aria-hidden="true">Termina en</span>' +
            // El contador visual no se lee en voz alta (cambiaría cada segundo):
            // los lectores de pantalla leen solo la fecha fija de abajo.
            '<span class="promo-boxes" aria-hidden="true">' +
              box("h", "HS") + "<i>:</i>" + box("m", "MIN") + "<i>:</i>" + box("s", "SEG") +
            "</span>" +
            '<span class="sr-only">La promo termina el ' + esc(promoDate(end)) + "</span>" +
          "</div>"
        : "") +
      '<a class="promo-cta" href="index.html#pack" data-promo-cta>Armá tu pack</a>' +
    "</div>";
  document.body.prepend(bar);
  root.classList.add("has-promo");                 // el CSS corre el encabezado para que no quede tapado

  // Botón "Armá tu pack": en el inicio hace scroll suave; en otra página sigue el link a index.html#pack.
  $("[data-promo-cta]", bar).addEventListener("click", (e) => {
    const pack = document.getElementById("pack");
    if (!pack) return;
    e.preventDefault();
    pack.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "start" });
    if (history.replaceState) history.replaceState(null, "", "#pack");
  });

  // Cuenta regresiva (horas totales : minutos : segundos)
  if (live) {
    const cd = $("[data-promo-cd]", bar);
    const out = { h: $('[data-cd="h"]', bar), m: $('[data-cd="m"]', bar), s: $('[data-cd="s"]', bar) };
    const pad = (n) => String(n).padStart(2, "0");
    let timer = 0;
    const tick = () => {
      const left = Math.floor((end - Date.now()) / 1000);
      if (left <= 0) { cd.remove(); clearInterval(timer); return; }   // terminó: se oculta, NO se reinicia
      out.h.textContent = pad(Math.floor(left / 3600));
      out.m.textContent = pad(Math.floor((left % 3600) / 60));
      const s = pad(left % 60);
      if (out.s.textContent !== s) {
        out.s.textContent = s;
        if (!REDUCE) { out.s.classList.remove("tick"); void out.s.offsetWidth; out.s.classList.add("tick"); }
      }
    };
    tick();
    timer = setInterval(tick, 1000);
  }

  // Mensajes rotativos con fundido (sin rotación si el usuario pidió reducir movimiento)
  if (PROMO_ROTATE && msgs.length > 1 && !REDUCE) {
    const out = $("[data-promo-msg]", bar);
    let i = 0, paused = false;
    bar.addEventListener("mouseenter", () => { paused = true; });
    bar.addEventListener("mouseleave", () => { paused = false; });
    bar.addEventListener("focusin", () => { paused = true; });
    bar.addEventListener("focusout", () => { paused = false; });
    setInterval(() => {
      if (paused || document.hidden) return;
      i = (i + 1) % msgs.length;
      out.classList.add("is-out");
      setTimeout(() => { out.textContent = msgs[i]; out.classList.remove("is-out"); }, 350);
    }, 5000);
  }
}

/* ───────────── TESTIMONIOS (capturas de clientes) ───────────── */

function setupTestimonials() {
  $$("[data-testimonials]").forEach((s) => { s.hidden = !SHOW_TESTIMONIALS; });
}

/* ───────────── CINTA EN MOVIMIENTO ───────────── */

function setupMarquee() {
  const hero = $(".hero"), footer = $(".site-footer");
  if (!hero && !footer) return;
  const group = () => {
    const items = [];
    for (let i = 0; i < 4; i++) MARQUEE_ITEMS.forEach((t) => items.push('<span class="marquee-item' + (i ? " dup" : "") + '">' + esc(t) + "</span>"));
    return '<div class="marquee-group">' + items.join("") + "</div>";
  };
  const el = document.createElement("div");
  el.className = "marquee";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<div class="marquee-track">' + group() + group() + "</div>";
  if (hero) hero.after(el);        // debajo de la portada (inicio)
  else footer.before(el);          // en las páginas sin portada, antes del pie
}

/* ───────────── APARICIÓN AL HACER SCROLL ───────────── */

let revealObserver = null;
function observeReveals() {
  const els = $$(".reveal:not(.in)");
  if (!("IntersectionObserver" in window) || REDUCE) { els.forEach((e) => e.classList.add("in")); return; }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }
  els.forEach((e) => revealObserver.observe(e));
}

/* ───────────── CONTADORES ANIMADOS ───────────── */

function setupCounters() {
  const els = $$("[data-count]");
  if (!els.length) return;
  const fmt = (el, v) => { el.textContent = (el.dataset.prefix || "") + Math.round(v).toLocaleString("es-AR") + (el.dataset.suffix || ""); };
  const run = (el) => {
    const target = parseFloat(el.dataset.count);
    if (REDUCE) { fmt(el, target); return; }
    const dur = 1800, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      fmt(el, target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  els.forEach((el) => fmt(el, 0));
  if (!("IntersectionObserver" in window)) { els.forEach(run); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
  }, { threshold: 0.5 });
  els.forEach((el) => io.observe(el));
}

/* ───────────── HUMO AZUL DE FONDO (canvas) ─────────────
   Un <canvas data-smoke> por sección. Cada bocanada es un "sprite" (nube irregular hecha
   con manchas difusas) que sube, ondula, gira, crece y se disuelve.
   Se apaga con SHOW_BG_ANIMATION = false o si el usuario pidió reducir movimiento.
   Se pausa con la pestaña oculta o cuando la sección no está en pantalla. */

function setupSmoke() {
  const canvases = $$("canvas[data-smoke]");
  if (!canvases.length) return;
  if (!SHOW_BG_ANIMATION || REDUCE) { canvases.forEach((c) => c.remove()); return; }   // no dibuja nada

  const SPAWN_MS = 420;                            // nace una bocanada cada 420 ms
  const mobileQuery = window.matchMedia("(max-width: 600px)");
  const maxParts = () => (mobileQuery.matches ? 12 : 26);
  const rnd = (a, b) => a + Math.random() * (b - a);

  // 6 sprites de 160x160: nubes irregulares de 9 a 13 manchas (no círculos)
  const S = 160;
  const sprites = Array.from({ length: 6 }, () => {
    const c = document.createElement("canvas");
    c.width = c.height = S;
    const g = c.getContext("2d");
    const n = 9 + Math.floor(Math.random() * 5);
    for (let i = 0; i < n; i++) {
      const r = rnd(18, 46);
      const x = S / 2 + rnd(-1, 1) * (S / 2 - r) * 0.85;
      const y = S / 2 + rnd(-1, 1) * (S / 2 - r) * 0.85;
      const grad = g.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, "rgba(56,182,255,0.5)");
      grad.addColorStop(0.6, "rgba(56,182,255,0.18)");
      grad.addColorStop(1, "rgba(56,182,255,0)");
      g.fillStyle = grad;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    return c;
  });

  const scenes = canvases.map((cv) => ({ cv, ctx: cv.getContext("2d"), w: 0, h: 0, parts: [], spawn: 0, visible: false }));

  function resize(sc) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);   // máximo 2 para no gastar de más
    const r = sc.cv.getBoundingClientRect();
    sc.w = r.width; sc.h = r.height;
    sc.cv.width = Math.max(1, Math.round(r.width * dpr));
    sc.cv.height = Math.max(1, Math.round(r.height * dpr));
    sc.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Una bocanada. progress = qué tanto ya subió (para arrancar con algunas en camino).
  function makePart(sc, progress) {
    const near = Math.random() < 0.4;              // 40% cercanas / 60% lejanas
    const size = near ? rnd(150, 230) : rnd(80, 140);
    const grow = near ? rnd(1.5, 1.9) : rnd(1.3, 1.6);   // tamaño final / inicial
    const speed = near ? rnd(34, 50) : rnd(16, 26);      // px por segundo
    const travel = sc.h + size * (1 + grow) / 2;          // desde abajo del borde hasta salir arriba
    const life = travel / speed;
    return {
      near, size, grow, travel, life, t: progress * life,
      sprite: sprites[Math.floor(Math.random() * sprites.length)],
      x: rnd(0, sc.w), y0: sc.h + size / 2,
      sway: rnd(18, 46), swayHz: rnd(0.06, 0.14), phase: rnd(0, Math.PI * 2),
      rot: rnd(0, Math.PI * 2), spin: rnd(-0.12, 0.12),
      alpha: near ? 0.9 : 0.6
    };
  }

  function draw(sc, p) {
    const prog = p.t / p.life;
    const s = p.size * (1 + (p.grow - 1) * prog);
    const x = p.x + Math.sin(p.phase + p.t * p.swayHz * Math.PI * 2) * p.sway;
    const y = p.y0 - prog * p.travel;
    sc.ctx.globalAlpha = p.alpha * Math.sin(Math.PI * prog);   // aparece y se disuelve suave
    sc.ctx.save();
    sc.ctx.translate(x, y);
    sc.ctx.rotate(p.rot + p.spin * p.t);
    sc.ctx.drawImage(p.sprite, -s / 2, -s / 2, s, s);
    sc.ctx.restore();
  }

  function step(sc, dt) {
    sc.spawn += dt * 1000;
    while (sc.spawn >= SPAWN_MS) {
      sc.spawn -= SPAWN_MS;
      if (sc.parts.length < maxParts()) sc.parts.push(makePart(sc, 0));
    }
    sc.parts.forEach((p) => { p.t += dt; });
    sc.parts = sc.parts.filter((p) => p.t < p.life);
    sc.ctx.clearRect(0, 0, sc.w, sc.h);
    sc.parts.forEach((p) => { if (!p.near) draw(sc, p); });   // primero las lejanas
    sc.parts.forEach((p) => { if (p.near) draw(sc, p); });    // encima las cercanas
    sc.ctx.globalAlpha = 1;
  }

  let raf = 0, last = 0;
  const running = () => !document.hidden && scenes.some((sc) => sc.visible);
  function frame(now) {
    const dt = Math.min(32, now - (last || now)) / 1000;    // delta limitado a 32 ms
    last = now;
    scenes.forEach((sc) => { if (sc.visible) step(sc, dt); });
    raf = running() ? requestAnimationFrame(frame) : 0;
  }
  function start() { if (!raf && running()) { last = 0; raf = requestAnimationFrame(frame); } }

  scenes.forEach((sc) => {
    resize(sc);
    const n = Math.round(maxParts() * 0.6);         // arranca con algunas ya subiendo
    for (let i = 0; i < n; i++) sc.parts.push(makePart(sc, rnd(0.1, 0.85)));
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const sc = scenes.find((s) => s.cv === en.target);
        if (sc) sc.visible = en.isIntersecting;
      });
      start();
    });
    scenes.forEach((sc) => io.observe(sc.cv));
  } else {
    scenes.forEach((sc) => { sc.visible = true; });
  }
  document.addEventListener("visibilitychange", start);

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      scenes.forEach((sc) => {
        resize(sc);
        sc.parts.forEach((p) => { if (p.x > sc.w) p.x = rnd(0, sc.w); });
        if (sc.parts.length > maxParts()) sc.parts.length = maxParts();
      });
    }, 150);
  });
  start();
}

/* ───────────── PARALLAX SUAVE ───────────── */

function setupParallax() {
  if (REDUCE) return;
  const els = $$("[data-speed]");
  if (!els.length) return;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.3) {
      els.forEach((el) => { el.style.transform = "translate3d(0," + (y * parseFloat(el.dataset.speed)).toFixed(1) + "px,0)"; });
    }
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ───────────── TRANSICIÓN ENTRE PÁGINAS ───────────── */

function setupPageTransitions() {
  window.addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("page-leaving"); });
  if (REDUCE) return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    const u = new URL(a.href, location.href);
    if (u.protocol !== location.protocol || u.host !== location.host || u.pathname === location.pathname) return;
    e.preventDefault();
    document.body.classList.add("page-leaving");
    setTimeout(() => { window.location.href = a.href; }, 260);
  });
}

/* ───────────── PRODUCTOS (se dibujan desde el array) ───────────── */

// Stock de un producto: si no tiene el campo "stock", se considera sin límite.
const stockOf = (p) => (typeof p.stock === "number" ? p.stock : Infinity);

function renderProducts() {
  $$("[data-products]").forEach((box) => {
    const limit = parseInt(box.dataset.limit, 10) || PRODUCTS.length;
    box.innerHTML = PRODUCTS.slice(0, limit).map((p, i) => {
      const s = stockOf(p), sold = s <= 0, low = s >= 1 && s <= 5;
      return '<article class="product reveal' + (sold ? " is-soldout" : "") + '" style="--d:' + (i % 4) * 0.08 + 's" data-id="' + esc(p.id) + '">' +
        // La foto es un "botón" accesible: con teclado se enfoca (Tab) y Enter/Espacio abre el detalle.
        '<div class="product-media" tabindex="0" role="button" aria-expanded="false" aria-label="Ver detalle de ' + esc(p.name) + '">' +
          (p.tag ? '<span class="tag">' + esc(p.tag) + "</span>" : "") +
          (sold ? '<span class="tag tag-stock">Agotado</span>' : low ? '<span class="tag tag-stock">Quedan ' + s + "</span>" : "") +
          '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' +
          '<div class="product-detail"><p>' + esc(p.desc) + "</p><ul>" + p.specs.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
        "</div>" +
        '<div class="product-body">' +
          "<h3>" + esc(p.name) + "</h3>" +
          '<p class="price">' + money(p.price) + "</p>" +
          (sold ? '<button class="btn btn-primary" disabled>Sin stock</button>'
                : '<button class="btn btn-primary" data-add="' + esc(p.id) + '">Sumar al pedido</button>') +
        "</div>" +
      "</article>";
    }).join("");
  });
  checkBrokenPhotos();
}

/* Si una foto no existe (o no carga), se reemplaza por un recuadro gris
   "Foto próximamente" en vez de mostrar una imagen rota. */
function photoFallback(img) {
  if (img.dataset.fallback) return;
  img.dataset.fallback = "1";
  const thumb = !!img.closest(".cart-item, .pack-row"); // miniaturas (carrito y pack): recuadro liso
  const box = document.createElement("div");
  box.className = "photo-missing" + (thumb ? " thumb" : "");
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", img.alt || "Foto próximamente");
  if (!thumb) box.textContent = "Foto próximamente";
  img.replaceWith(box);
}
// Los errores de carga no "burbujean": se escuchan en la fase de captura.
document.addEventListener("error", (e) => { if (e.target && e.target.tagName === "IMG") photoFallback(e.target); }, true);
// Por si la imagen ya falló antes de que este código la escuchara.
function checkBrokenPhotos() {
  $$(".product-media img, .cart-item img, .pack-row img").forEach((i) => { if (i.complete && i.naturalWidth === 0) photoFallback(i); });
}

/* Detalle de la tarjeta:
   - PC con mouse: aparece al pasar el mouse sobre la foto (lo hace el CSS).
   - Celular/tablet: se abre al tocar la imagen y se cierra al tocar de nuevo.
   - Teclado: Tab enfoca la foto (se ve el foco), Enter o Espacio abre/cierra, Esc cierra. */
function setupCardTouch() {
  const closeCard = (card) => {
    card.classList.remove("is-open");
    const m = $(".product-media", card);
    if (m) m.setAttribute("aria-expanded", "false");
  };
  const toggleCard = (media) => {
    const open = media.parentElement.classList.toggle("is-open");
    media.setAttribute("aria-expanded", open ? "true" : "false");
  };
  document.addEventListener("click", (e) => {
    const media = e.target.closest(".product-media");
    $$(".product.is-open").forEach((c) => { if (!media || c !== media.parentElement) closeCard(c); });
    if (media && e.pointerType !== "mouse") toggleCard(media);   // con mouse alcanza el hover
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".product-media")) {
      e.preventDefault();
      toggleCard(e.target);
    } else if (e.key === "Escape") {
      $$(".product.is-open").forEach(closeCard);
    }
  });
}

/* ───────────── CARRITO ───────────── */

const CART_KEY = "spuff_cart";
let cart = {};                                   // { idProducto: cantidad }

function loadCart() {
  try {
    const saved = JSON.parse(store(CART_KEY) || "{}");
    Object.keys(saved).forEach((id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      const n = Math.min(saved[id] | 0, p ? stockOf(p) : 0);       // nunca más que el stock actual
      if (n > 0) cart[id] = n;
    });
  } catch (e) { cart = {}; }
}
// Aviso de stock: "Solo quedan 3 unidades" / "Solo queda 1 unidad"
const stockMsg = (n) => (n === 1 ? "Solo queda 1 unidad" : "Solo quedan " + n + " unidades");
const saveCart = () => store(CART_KEY, JSON.stringify(cart));
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const cartUnits = () => Object.values(cart).reduce((a, b) => a + b, 0);

function discountPct(units) {
  const d = DISCOUNTS.find((x) => units >= x.min);
  return d ? d.pct : 0;
}
function totals() {
  const units = cartUnits();
  const subtotal = Object.keys(cart).reduce((s, id) => s + findProduct(id).price * cart[id], 0);
  const pct = discountPct(units);
  const discount = subtotal * pct / 100;
  return { units, subtotal, pct, discount, total: subtotal - discount };
}
function tierHint(units) {
  if (!DISCOUNTS.length) return "";
  const next = tiersAsc().find((d) => units < d.min);
  if (!next) return "¡Tenés el descuento máximo!";
  const missing = next.min - units;
  return "Sumá " + missing + (missing === 1 ? " producto más" : " productos más") + " y llevate " + next.pct + "% OFF";
}

let drawer, backdrop, lastFocus;

function buildDrawer() {
  backdrop = document.createElement("div");
  backdrop.className = "drawer-backdrop";
  drawer = document.createElement("aside");
  drawer.className = "drawer";
  drawer.setAttribute("aria-label", "Tu pedido");
  drawer.setAttribute("aria-hidden", "true");
  drawer.innerHTML =
    '<div class="drawer-head"><h2>Tu pedido</h2><button class="icon-btn" data-cart-close aria-label="Cerrar">✕</button></div>' +
    '<div class="drawer-body" id="cart-items"></div>' +
    '<div class="drawer-foot" id="cart-foot"></div>';
  document.body.append(backdrop, drawer);

  backdrop.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });

  // Botones del carrito (delegación de eventos)
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-cart-open],[data-cart-close],[data-qty],[data-remove],[data-clear],[data-send],[data-pay],[data-copy]");
    if (!t) return;
    if (t.hasAttribute("data-add")) addToCart(t.dataset.add, t);
    else if (t.hasAttribute("data-cart-open")) openCart();
    else if (t.hasAttribute("data-cart-close")) closeCart();
    else if (t.hasAttribute("data-qty")) changeQty(t.dataset.id, parseInt(t.dataset.qty, 10));
    else if (t.hasAttribute("data-remove")) changeQty(t.dataset.remove, -9999);
    else if (t.hasAttribute("data-clear")) { cart = {}; saveCart(); renderCart(); }
    else if (t.hasAttribute("data-send")) sendOrder();
    else if (t.hasAttribute("data-pay")) { payMethod = t.dataset.pay; renderCart(); }
    else if (t.hasAttribute("data-copy")) handleCopy(t);
  });
}

function openCart() {
  lastFocus = document.activeElement;
  renderCart();
  drawer.classList.add("open");
  backdrop.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  root.classList.add("drawer-open");
  $("[data-cart-close]", drawer).focus();
}
function closeCart() {
  if (!drawer || !drawer.classList.contains("open")) return;
  drawer.classList.remove("open");
  backdrop.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  root.classList.remove("drawer-open");
  if (lastFocus) lastFocus.focus();
}

// Mensaje corto en el botón "Sumar al pedido" (vuelve solo al texto original).
function flashButton(btn, text, ms) {
  if (!btn || btn.dataset.busy) return;
  btn.dataset.busy = "1";
  const old = btn.textContent;
  btn.textContent = text;
  setTimeout(() => { btn.textContent = old; delete btn.dataset.busy; }, ms);
}

function addToCart(id, btn) {
  const prod = findProduct(id);
  if (!prod || stockOf(prod) <= 0) return;          // sin stock: no se puede sumar
  const max = stockOf(prod);
  if ((cart[id] || 0) >= max) {                     // ya tiene todo el stock en el pedido
    flashButton(btn, stockMsg(max), 1800);
    showCartNotice(stockMsg(max));
    return;
  }
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  const badge = $("#cart-count");
  if (badge) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
  flashButton(btn, "Agregado ✓", 1100);             // feedback en el botón
}
function changeQty(id, delta) {
  const prod = findProduct(id);
  const max = prod ? stockOf(prod) : 0;
  const wanted = (cart[id] || 0) + delta;
  cart[id] = Math.min(wanted, max);                 // se queda en el máximo disponible
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
  if (wanted > max) showCartNotice(stockMsg(max));
}

function renderCart() {
  const t = totals();
  const badge = $("#cart-count");
  if (badge) badge.textContent = t.units;

  const list = $("#cart-items"), foot = $("#cart-foot");
  if (!list) return;
  const ids = Object.keys(cart);

  if (!ids.length) {
    list.innerHTML = '<p class="cart-empty">Todavía no sumaste nada.<br>Elegí tus productos y armá tu pedido.</p>';
    foot.innerHTML = '<p class="tier-hint">' + esc(tierHint(0)) + "</p>" +
      '<p class="cart-notice" id="cart-notice" role="status" aria-live="polite"></p>' +
      '<button class="btn btn-primary btn-block" data-send>Enviar pedido por WhatsApp</button>' +
      '<a class="btn btn-ghost btn-block" href="productos.html" data-cart-close>Ver productos</a>';
    return;
  }

  list.innerHTML = ids.map((id) => {
    const p = findProduct(id);
    return '<div class="cart-item">' +
      '<img src="' + esc(p.img) + '" alt="">' +
      "<div><h4>" + esc(p.name) + '</h4><p class="unit">' + money(p.price) + " c/u</p>" +
        '<div class="qty"><button data-qty="-1" data-id="' + esc(id) + '" aria-label="Quitar uno">−</button><span>' + cart[id] +
        '</span><button data-qty="1" data-id="' + esc(id) + '" aria-label="Sumar uno">+</button></div></div>' +
      '<div class="line">' + money(p.price * cart[id]) + '<button class="remove" data-remove="' + esc(id) + '">Quitar</button></div>' +
    "</div>";
  }).join("");

  foot.innerHTML =
    '<p class="tier-hint">' + esc(tierHint(t.units)) + "</p>" +
    '<div class="totals">' +
      "<div><span>Subtotal (" + t.units + ")</span><span>" + money(t.subtotal) + "</span></div>" +
      (t.pct ? '<div class="discount"><span>Descuento ' + t.pct + "%</span><span>−" + money(t.discount) + "</span></div>" : "") +
      '<div class="total"><span>Total</span><span>' + money(t.total) + "</span></div>" +
    "</div>" +
    paymentPanel(t) +
    '<p class="cart-notice" id="cart-notice" role="status" aria-live="polite"></p>' +
    '<button class="btn btn-primary btn-block" data-send>Enviar pedido por WhatsApp</button>' +
    '<button class="btn btn-ghost btn-block" data-clear>Vaciar pedido</button>' +
    (WHATSAPP_NUMBER === "TU_NUMERO" ? '<p class="setup-note">Falta configurar el número de WhatsApp en script.js</p>' : "");
}

/* ───────────── PAGO POR TRANSFERENCIA ───────────── */

let payMethod = "transfer";                      // "transfer" o "other"

function paymentPanel(t) {
  const opts =
    '<div class="pay-opts" role="radiogroup" aria-label="Forma de pago">' +
      '<button type="button" role="radio" aria-checked="' + (payMethod === "transfer") + '" class="' + (payMethod === "transfer" ? "on" : "") + '" data-pay="transfer">Transferencia</button>' +
      '<button type="button" role="radio" aria-checked="' + (payMethod === "other") + '" class="' + (payMethod === "other" ? "on" : "") + '" data-pay="other">Coordinar por WhatsApp</button>' +
    "</div>";
  if (payMethod !== "transfer") return '<div class="pay-box">' + opts + "</div>";

  const row = (label, value, copyKey) =>               // las filas vacías no se dibujan
    value ? '<div class="pay-row"><span>' + label + "</span><b>" + esc(value) + "</b>" +
      (copyKey ? '<button type="button" class="copy-btn" data-copy="' + copyKey + '">Copiar</button>' : "") + "</div>" : "";

  return '<div class="pay-box">' + opts +
    row("Banco", PAYMENT.bank) +
    (PAYMENT.alias
      ? '<div class="pay-alias"><small>Alias</small><strong>' + esc(PAYMENT.alias) + "</strong>" +
        '<button type="button" class="copy-btn" data-copy="alias">Copiar alias</button></div>'
      : "") +
    row("Titular", PAYMENT.holder) +
    row("CBU", PAYMENT.cbu, "cbu") +
    '<div class="pay-row pay-amount"><span>Monto exacto</span><b>' + money(t.total) + "</b>" +
      '<button type="button" class="copy-btn" data-copy="amount">Copiar monto</button></div>' +
    '<p class="pay-help">Abrí Mercado Pago o tu banco, elegí Transferir, pegá el alias y enviá el monto exacto. Después mandanos el comprobante por WhatsApp.</p>' +
  "</div>";
}

// Copia al portapapeles (con plan B por si el navegador no permite clipboard).
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    ok ? resolve() : reject();
  });
}
function handleCopy(btn) {
  const key = btn.dataset.copy;
  const value = key === "alias" ? PAYMENT.alias
              : key === "cbu" ? PAYMENT.cbu
              : String(Math.round(totals().total));      // monto: solo el número, sin "$" ni puntos
  const label = btn.textContent;
  copyText(value).then(() => {
    btn.textContent = "¡Copiado!";
    btn.classList.add("done");
    setTimeout(() => { btn.textContent = label; btn.classList.remove("done"); }, 2000);
  }).catch(() => { showCartNotice("No se pudo copiar. Seleccioná el texto y copialo."); });
}

function orderMessage() {
  const t = totals();
  const lines = Object.keys(cart).map((id) => {
    const p = findProduct(id);
    return "• " + cart[id] + " x " + p.name + " — " + money(p.price * cart[id]);
  });
  let msg = "Hola Spuff Store! Quiero hacer este pedido:\n\n" + lines.join("\n") + "\n\nSubtotal: " + money(t.subtotal);
  if (t.pct) msg += "\nDescuento " + t.pct + "%: −" + money(t.discount);
  msg += "\n*Total: " + money(t.total) + "*\n\n";
  if (payMethod === "transfer") {
    msg += "Pago: Transferencia a " + PAYMENT.bank + (PAYMENT.alias ? " (alias " + PAYMENT.alias + ")" : "") +
           "\n\nTe mando el comprobante por acá. Gracias!";
  } else {
    msg += "Quedo atento/a para coordinar el pago. Gracias!";
  }
  return msg;
}
function showCartNotice(text) {
  const el = $("#cart-notice");
  if (!el) return;
  el.textContent = text;
  clearTimeout(showCartNotice.timer);
  showCartNotice.timer = setTimeout(() => { el.textContent = ""; }, 2800);
}
function sendOrder() {
  if (!cartUnits()) { showCartNotice("Sumá al menos un producto"); return; }   // carrito vacío: no abre WhatsApp
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(orderMessage()), "_blank", "noopener");
}

/* ───────────── ARMÁ TU PACK CON DESCUENTO ─────────────
   Una fila por cada producto de PRODUCTS. Los descuentos salen de DISCOUNTS.
   "Agregar pack al pedido" suma todo al carrito lateral (el descuento final se calcula allá,
   con todas las unidades del carrito). El pack no se guarda en ningún lado. */

const pack = {};                                  // { idProducto: cantidad }

function packTotals() {
  const ids = Object.keys(pack);
  const units = ids.reduce((s, id) => s + pack[id], 0);
  const subtotal = ids.reduce((s, id) => s + findProduct(id).price * pack[id], 0);
  const pct = discountPct(units);
  const discount = subtotal * pct / 100;
  return { units, subtotal, pct, discount, total: subtotal - discount };
}

// Texto de la barra del pack (sale de DISCOUNTS): "Sumá 2 más y llevás X% OFF" / "¡Tenés X% OFF!"
function discountHint(units) {
  const tiers = tiersAsc();
  if (!tiers.length) return "";
  const cur = [...tiers].reverse().find((d) => units >= d.min);
  const next = tiers.find((d) => units < d.min);
  if (!next) return "¡Tenés " + cur.pct + "% OFF!";
  const missing = next.min - units;
  return (cur ? "Tenés " + cur.pct + "% OFF · " : "") + "Sumá " + missing + (units ? " más" : "") + " y llevás " + next.pct + "% OFF";
}

function renderPack() {
  const tiers = tiersAsc();
  if (!tiers.length) {                             // sin descuentos el pack no tiene sentido: se oculta
    $$("[data-pack]").forEach((box) => { (box.closest("section") || box).hidden = true; });
    return;
  }
  const top = tiers[tiers.length - 1].min;
  $$("[data-pack]").forEach((box) => {
    const rows = PRODUCTS.map((p) => {
      const sold = stockOf(p) <= 0;
      return '<div class="pack-row' + (sold ? " is-soldout" : "") + '">' +
        '<img src="' + esc(p.img) + '" alt="" loading="lazy">' +
        '<div class="pack-info"><h3>' + esc(p.name) + '</h3><span class="pack-price">' + money(p.price) + "</span></div>" +
        (sold ? '<span class="pack-sold">Sin stock</span>'
              : '<div class="qty">' +
                  '<button type="button" data-pack-qty="-1" data-id="' + esc(p.id) + '" aria-label="Quitar uno de ' + esc(p.name) + '">−</button>' +
                  '<span data-pack-n="' + esc(p.id) + '">0</span>' +
                  '<button type="button" data-pack-qty="1" data-id="' + esc(p.id) + '" aria-label="Sumar uno de ' + esc(p.name) + '">+</button>' +
                "</div>") +
      "</div>";
    }).join("");
    const ticks = tiers.map((t) => '<i class="pack-tick" style="left:' + (t.min / top * 100) + '%"></i>').join("");
    const marks = tiers.map((t) => '<span class="pack-mark' + (t.min === top ? " last" : "") + '" style="left:' + (t.min / top * 100) + '%">' +
      t.min + " = " + t.pct + "% OFF</span>").join("");

    box.innerHTML =
      '<div class="pack-card reveal">' +
        '<div class="pack-rows">' + rows + "</div>" +
        '<div class="pack-progress">' +
          '<p class="pack-hint" data-pack-hint role="status" aria-live="polite"></p>' +
          '<div class="pack-bar" role="progressbar" aria-label="Progreso hacia el próximo descuento" aria-valuemin="0" aria-valuemax="' + top + '" aria-valuenow="0">' +
            '<span class="pack-fill" data-pack-fill></span>' + ticks +
          "</div>" +
          '<div class="pack-marks" aria-hidden="true">' + marks + "</div>" +
        "</div>" +
        '<dl class="pack-totals">' +
          '<div><dt>Unidades</dt><dd data-pk="units">0</dd></div>' +
          '<div><dt>Subtotal</dt><dd data-pk="subtotal">$0</dd></div>' +
          '<div class="discount" data-pk-row="discount" hidden><dt>Descuento <span data-pk="pct"></span></dt><dd data-pk="discount"></dd></div>' +
          '<div class="total"><dt>Total</dt><dd data-pk="total">$0</dd></div>' +
        "</dl>" +
        '<p class="cart-notice" data-pack-notice role="status" aria-live="polite"></p>' +
        '<button type="button" class="btn btn-primary btn-block" data-pack-add>Agregar pack al pedido</button>' +
      "</div>";
  });
  updatePack();
}

// Actualiza los números en vivo sin volver a dibujar (así no se pierde el foco de los botones).
function updatePack() {
  const tiers = tiersAsc();
  if (!tiers.length) return;
  const t = packTotals(), top = tiers[tiers.length - 1].min;
  $$("[data-pack]").forEach((box) => {
    $$("[data-pack-n]", box).forEach((s) => { s.textContent = pack[s.dataset.packN] || 0; });
    const set = (k, v) => { const el = $('[data-pk="' + k + '"]', box); if (el) el.textContent = v; };
    set("units", t.units); set("subtotal", money(t.subtotal)); set("total", money(t.total));
    set("discount", "−" + money(t.discount)); set("pct", t.pct + "%");
    const row = $('[data-pk-row="discount"]', box); if (row) row.hidden = !t.pct;
    const hint = $("[data-pack-hint]", box); if (hint) hint.textContent = discountHint(t.units);
    const fill = $("[data-pack-fill]", box); if (fill) fill.style.width = (Math.min(t.units / top, 1) * 100) + "%";
    const bar = $(".pack-bar", box); if (bar) bar.setAttribute("aria-valuenow", Math.min(t.units, top));
  });
}

function packNotice(el, text) {
  const notice = $("[data-pack-notice]", el.closest(".pack-card"));
  if (!notice) return;
  notice.textContent = text;
  clearTimeout(packNotice.timer);
  packNotice.timer = setTimeout(() => { notice.textContent = ""; }, 2800);
}

function addPackToCart(btn) {
  const t = packTotals();
  if (!t.units) { packNotice(btn, "Sumá al menos un producto al pack"); return; }   // pack vacío: solo avisa
  let capped = 0;
  Object.keys(pack).forEach((id) => {
    const max = stockOf(findProduct(id));
    const wanted = (cart[id] || 0) + pack[id];
    if (wanted > max) capped = max;                // por si el carrito cambió mientras armabas el pack
    cart[id] = Math.min(wanted, max);
    delete pack[id];
  });
  saveCart();
  renderCart();
  updatePack();
  const badge = $("#cart-count");
  if (badge) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
  openCart();                                      // muestra el pedido con el descuento aplicado
  if (capped) showCartNotice(stockMsg(capped));
}

function setupPack() {
  renderPack();
  document.addEventListener("click", (e) => {
    const q = e.target.closest("[data-pack-qty]");
    if (q) {
      const id = q.dataset.id, p = findProduct(id);
      if (!p || stockOf(p) <= 0) return;
      // Máximo del pack = stock menos lo que ya está en el pedido (sin stock definido: hasta 99).
      const inCart = cart[id] || 0;
      const max = Math.max(0, Math.min(99, stockOf(p) - inCart));
      const wanted = (pack[id] || 0) + parseInt(q.dataset.packQty, 10);
      const n = Math.max(0, Math.min(max, wanted));
      if (n) pack[id] = n; else delete pack[id];
      updatePack();
      if (wanted > max && stockOf(p) !== Infinity) {
        packNotice(q, stockMsg(stockOf(p)) + (inCart ? " (ya tenés " + inCart + " en tu pedido)" : ""));
      }
      return;
    }
    const add = e.target.closest("[data-pack-add]");
    if (add) addPackToCart(add);
  });
}

/* ───────────── PREGUNTAS FRECUENTES (acordeón accesible) ─────────────
   Los textos se editan en el array FAQ (arriba). Un solo panel abierto a la vez. */

function renderFaq() {
  $$("[data-faq]").forEach((box, b) => {
    box.innerHTML = FAQ.map((f, i) => {
      const id = "faq" + b + "-" + i;
      return '<div class="faq-item reveal" style="--d:' + (i * 0.05) + 's">' +
        '<h3><button type="button" class="faq-q" id="' + id + '-q" aria-expanded="false" aria-controls="' + id + '-a">' +
          esc(f.q) + '<span class="faq-icon" aria-hidden="true"></span></button></h3>' +
        '<div class="faq-a" id="' + id + '-a" role="region" aria-labelledby="' + id + '-q"><div class="faq-a-inner"><p>' + esc(f.a) + "</p></div></div>" +
      "</div>";
    }).join("");

    box.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-q");
      if (!btn) return;
      const wasOpen = btn.getAttribute("aria-expanded") === "true";
      $$(".faq-q", box).forEach((x) => { x.setAttribute("aria-expanded", "false"); x.closest(".faq-item").classList.remove("open"); });
      if (!wasOpen) { btn.setAttribute("aria-expanded", "true"); btn.closest(".faq-item").classList.add("open"); }
    });
  });
}

/* ───────────── BOTÓN FLOTANTE DE WHATSAPP (en las 3 páginas) ─────────────
   Usa WHATSAPP_NUMBER. Para cambiar el mensaje, editá data-wa acá abajo. */

function setupFloatingWhatsApp() {
  const a = document.createElement("a");
  a.className = "wa-float";
  a.setAttribute("data-wa", "Hola! Quiero consultar por un producto");
  a.setAttribute("aria-label", "Escribinos por WhatsApp");
  a.innerHTML =
    '<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 3C7 3 3 6.6 3 11c0 1.9.8 3.6 2 5l-1 4.2 4.3-1.4c1.2.5 2.5.8 3.7.8 5 0 9-3.6 9-8.6S17 3 12 3z"/>' +
      '<circle cx="8.3" cy="11" r="1.2" fill="#fff"/><circle cx="12" cy="11" r="1.2" fill="#fff"/><circle cx="15.7" cy="11" r="1.2" fill="#fff"/>' +
    "</svg>";
  document.body.appendChild(a);                    // después setupWhatsAppLinks() le pone el link
}

/* ───────────── LINKS SUELTOS DE WHATSAPP ─────────────
   Cualquier <a data-wa="mensaje"> usa el número de arriba. */
function setupWhatsAppLinks() {
  $$("a[data-wa]").forEach((a) => {
    a.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(a.dataset.wa);
    a.target = "_blank";
    a.rel = "noopener";
  });
}

/* ───────────── ARRANQUE ───────────── */

document.addEventListener("DOMContentLoaded", () => {
  setupPromo();
  setupMenu();
  setupMarquee();
  fillDiscountTexts();
  setupTestimonials();
  renderProducts();
  loadCart();
  buildDrawer();
  renderCart();
  setupCardTouch();
  setupPack();
  renderFaq();
  setupFloatingWhatsApp();
  setupWhatsAppLinks();
  setupCounters();
  setupParallax();
  setupSmoke();
  setupPageTransitions();
  observeReveals();
  // Si se llegó con un ancla (ej: index.html#pack desde el botón "Armá tu pack"),
  // baja hasta ahí ahora que la barra y los productos ya ocupan su lugar.
  const anchor = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (anchor) requestAnimationFrame(() => anchor.scrollIntoView({ block: "start" }));
  if (store(AGE_KEY) !== "yes") showAgeGate();
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
});
