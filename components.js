/* ============================================================
   Componentes compartidos: header, footer, WhatsApp, scroll, reveal
   ============================================================ */
(function(){
  var M = window.CATALOGO.marca;
  var WA = M.whatsapp;

  // ---- helper: construir enlace de WhatsApp con mensaje ----
  window.waLink = function(msg){
    var t = msg ? ("?text=" + encodeURIComponent(msg)) : "";
    return "https://wa.me/" + WA + t;
  };
  var defaultMsg = "Hola Casa Don Ramón, me interesa su catálogo y quisiera más información.";

  // ---- ruta base para assets (funciona en subcarpetas de GitHub Pages) ----
  var PAGE = (location.pathname.split("/").pop() || "index.html");

  // ---- HEADER ----
  var nav = [
    {href:"index.html", t:"Inicio"},
    {href:"catalogo.html", t:"Catálogo"},
    {href:"personalizacion.html", t:"Personalización"},
    {href:"contacto.html", t:"Contacto"}
  ];
  var onLight = document.body.dataset.header === "light";
  var header = document.createElement("header");
  header.className = "site-header" + (onLight ? " on-light" : "");
  header.innerHTML =
    '<div class="wrap bar">'
    + '<a class="brand-link" href="index.html" aria-label="'+M.nombre+'">'
    +   '<img src="brand-badge.png" alt="Escudo Casa Don Ramón">'
    +   '<span class="bt"><b>Don Ramón</b><small>Detalles con Agave</small></span>'
    + '</a>'
    + '<nav class="nav-links" aria-label="Principal">'
    +   nav.map(function(n){
          var a = (n.href===PAGE)?' active':'';
          return '<a class="'+a.trim()+'" href="'+n.href+'">'+n.t+'</a>';
        }).join("")
    +   '<a class="btn gold nav-cta" href="'+window.waLink(defaultMsg)+'" target="_blank" rel="noopener">WhatsApp</a>'
    + '</nav>'
    + '<button class="burger" aria-label="Menú" aria-expanded="false"><span></span><span></span><span></span></button>'
    + '</div>';
  document.body.prepend(header);

  var burger = header.querySelector(".burger");
  burger.addEventListener("click", function(){
    var open = header.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
    document.body.classList.toggle("lock", open);
  });
  header.querySelectorAll(".nav-links a").forEach(function(a){
    a.addEventListener("click", function(){
      header.classList.remove("menu-open");
      document.body.classList.remove("lock");
    });
  });

  // scroll state
  function onScroll(){
    if(window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  // ---- WhatsApp float ----
  var wa = document.createElement("a");
  wa.className = "wa-float";
  wa.href = window.waLink(defaultMsg);
  wa.target = "_blank"; wa.rel = "noopener";
  wa.setAttribute("aria-label","Contáctanos por WhatsApp");
  wa.innerHTML = '<svg viewBox="0 0 32 32"><path d="M16 .4C7.4.4.5 7.3.5 15.9c0 2.8.7 5.4 2 7.8L.3 31.6l8.1-2.1c2.3 1.3 4.9 1.9 7.6 1.9 8.6 0 15.5-6.9 15.5-15.5S24.6.4 16 .4zm0 28.4c-2.4 0-4.7-.6-6.7-1.8l-.5-.3-4.8 1.3 1.3-4.7-.3-.5a12.8 12.8 0 01-2-6.9C3.2 8.9 8.9 3.2 16 3.2S28.8 8.9 28.8 16 23.1 28.8 16 28.8zm7.2-9.6c-.4-.2-2.3-1.1-2.7-1.3-.4-.1-.6-.2-.9.2s-1 1.3-1.3 1.6c-.2.2-.5.3-.9.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.3-2.2-2.7-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.2.1-.5 0-.7l-1.2-3c-.3-.8-.7-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 3.9c.2.3 2.8 4.3 6.8 6 .9.4 1.7.6 2.2.8.9.3 1.8.2 2.4.1.7-.1 2.3-.9 2.6-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5z"/></svg>';
  document.body.appendChild(wa);

  // ---- FOOTER ----
  var footer = document.createElement("footer");
  footer.className = "site-footer";
  var year = new Date().getFullYear();
  footer.innerHTML =
    '<div class="wrap">'
    + '<div class="footer-top">'
    +   '<div class="footer-brand">'
    +     '<a class="brand-link" href="index.html"><img src="brand-badge.png" alt=""><span class="bt"><b>Don Ramón</b><small>Detalles con Agave</small></span></a>'
    +     '<p>Tequilas y mezcales de autor, botellas de colección y grabado personalizado para cada celebración. Hechos en México.</p>'
    +   '</div>'
    +   '<div class="footer-col"><h4>Explorar</h4><ul>'
    +     '<li><a href="catalogo.html">Catálogo completo</a></li>'
    +     '<li><a href="personalizacion.html">Personalización</a></li>'
    +     '<li><a href="catalogo.html#swarovski">Edición Swarovski®</a></li>'
    +     '<li><a href="catalogo.html#arte-legendario">Arte Legendario</a></li>'
    +   '</ul></div>'
    +   '<div class="footer-col"><h4>Contacto</h4><ul>'
    +     '<li><a href="'+window.waLink(defaultMsg)+'" target="_blank" rel="noopener">WhatsApp '+M.whatsappVisible+'</a></li>'
    +     '<li><a href="contacto.html">Pedidos y cotizaciones</a></li>'
    +     '<li><span>Envíos a toda la República</span></li>'
    +     '<li><span>Pedidos desde 1 botella</span></li>'
    +   '</ul></div>'
    + '</div>'
    + '<div class="footer-bottom">'
    +   '<span>© '+year+' '+M.casa+'. Todos los derechos reservados.</span>'
    +   '<span class="legal">Evita el exceso. Venta exclusiva para mayores de 18 años. '+M.vigencia+'</span>'
    + '</div>'
    + '</div>';
  document.body.appendChild(footer);

  // ---- Reveal on scroll ----
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, {threshold:.12, rootMargin:"0px 0px -8% 0px"});
  function observeReveals(root){
    (root||document).querySelectorAll("[data-reveal]:not(.in)").forEach(function(el){ io.observe(el); });
  }
  window.observeReveals = observeReveals;
  observeReveals();
})();
