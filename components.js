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

  // ---- VERIFICACIÓN DE EDAD (18+) ----
  (function ageGate(){
    try { if (localStorage.getItem("dcr_age_ok") === "1") return; } catch(e){}
    var g = document.createElement("div");
    g.className = "age-gate";
    g.setAttribute("role","dialog");
    g.setAttribute("aria-modal","true");
    g.setAttribute("aria-label","Verificación de edad");
    g.innerHTML =
      '<div class="age-box">'
      + '<img class="age-logo" src="brand-badge.png" alt="Casa Don Ramón">'
      + '<span class="age-eyebrow">Casa Don Ramón · Detalles con Agave</span>'
      + '<h2>¿Eres mayor de 18 años?</h2>'
      + '<p>Para visitar este sitio necesitas tener la edad legal para consumir bebidas alcohólicas. Al ingresar confirmas que eres mayor de edad.</p>'
      + '<div class="age-actions">'
      +   '<button class="btn gold lg" id="ageYes">Sí, soy mayor de edad</button>'
      +   '<button class="age-no" id="ageNo">No, soy menor</button>'
      + '</div>'
      + '<p class="age-legal">El abuso en el consumo de este producto es nocivo para la salud. Venta exclusiva para mayores de 18 años. Evita el exceso.</p>'
      + '</div>';
    document.body.appendChild(g);
    document.documentElement.classList.add("age-lock");
    document.getElementById("ageYes").addEventListener("click", function(){
      try { localStorage.setItem("dcr_age_ok","1"); } catch(e){}
      g.remove();
      document.documentElement.classList.remove("age-lock");
    });
    document.getElementById("ageNo").addEventListener("click", function(){
      try { window.location.replace("about:blank"); }
      catch(e){ try { history.back(); } catch(e2){ window.location.href = "https://www.google.com"; } }
    });
  })();

  // ---- HEADER ----
  var nav = [
    {href:"index.html", t:"Inicio"},
    {href:"catalogo.html", t:"Catálogo"},
    {href:"personalizacion.html", t:"Personalización"},
    {href:"predisenos.html", t:"Prediseños"},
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

  // ---- Música ambiental (libre de derechos) — una pista distinta por página ----
  var TRACKS = {
    "index.html":"ambiente-inicio", "":"ambiente-inicio",
    "catalogo.html":"ambiente-catalogo",
    "personalizacion.html":"ambiente-personalizacion",
    "contacto.html":"ambiente-contacto"
  };
  var track = TRACKS[PAGE] || "ambiente-inicio";
  var audio = document.createElement("audio");
  audio.loop = true; audio.preload = "auto"; audio.volume = 0.24;
  audio.innerHTML = '<source src="'+track+'.ogg" type="audio/ogg"><source src="'+track+'.mp3" type="audio/mpeg">';
  document.body.appendChild(audio);

  var sndBtn = document.createElement("button");
  sndBtn.className = "snd-toggle";
  sndBtn.setAttribute("aria-label", "Activar o silenciar música");
  var ICON_ON  = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16 8.5a4 4 0 010 7M18.5 6a7.5 7.5 0 010 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var ICON_OFF = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  // Encendida por defecto; solo queda apagada si el usuario la apagó antes.
  function readPref(){ try{ var v=localStorage.getItem("cdrAudio"); return v===null?true:v==="on"; }catch(e){ return true; } }
  function savePref(v){ try{ localStorage.setItem("cdrAudio", v?"on":"off"); }catch(e){} }
  function render(on){ sndBtn.innerHTML = on?ICON_ON:ICON_OFF; sndBtn.classList.toggle("on", on); }
  var playing = false, armed = false;
  var GEST = ["pointerdown","keydown","touchstart","scroll","click"];
  function onGesture(){ if(!playing && readPref()) tryPlay(); }
  function arm(){ if(armed) return; armed=true; GEST.forEach(function(ev){ window.addEventListener(ev,onGesture,{passive:true}); }); }
  function disarm(){ if(!armed) return; armed=false; GEST.forEach(function(ev){ window.removeEventListener(ev,onGesture); }); }
  function tryPlay(){ audio.play().then(function(){ playing=true; render(true); disarm(); }).catch(function(){ playing=false; }); }
  function stop(){ audio.pause(); playing=false; render(false); disarm(); }
  sndBtn.addEventListener("click", function(){
    if(playing){ stop(); savePref(false); }
    else { savePref(true); render(true); tryPlay(); arm(); }
  });
  document.body.appendChild(sndBtn);
  // Al entrar y al cambiar de página: si está activada, intenta sonar de inmediato
  // y, si el navegador lo bloquea, arranca en cuanto el usuario interactúe.
  if(readPref()){ render(true); tryPlay(); arm(); } else { render(false); }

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
    +     '<li><a href="predisenos.html">Prediseños 2026</a></li>'
    +     '<li><a href="catalogo.html#swarovski">Edición Swarovski®</a></li>'
    +     '<li><a href="index.html#preguntas">Preguntas frecuentes</a></li>'
    +   '</ul></div>'
    +   '<div class="footer-col"><h4>Contacto</h4><ul>'
    +     '<li><a href="'+window.waLink(defaultMsg)+'" target="_blank" rel="noopener">WhatsApp '+M.whatsappVisible+'</a></li>'
    +     '<li><a href="mailto:'+M.email+'">'+M.email+'</a></li>'
    +     '<li><a href="'+M.instagramUrl+'" target="_blank" rel="noopener">Instagram @'+M.instagram+'</a></li>'
    +     '<li><a href="contacto.html">Pedidos y cotizaciones</a></li>'
    +     '<li><span>Envíos a toda la República</span></li>'
    +   '</ul></div>'
    + '</div>'
    + '<div class="footer-bottom">'
    +   '<span>© '+year+' '+M.casa+'. Todos los derechos reservados. · <a href="index.html#aviso-privacidad">Aviso de privacidad</a></span>'
    +   '<span class="legal">Evita el exceso. Venta exclusiva para mayores de 18 años. '+M.vigencia+'</span>'
    + '</div>'
    + '<div class="visit-counter" id="visitCounter" title="Conteo de visitas">Visitas al sitio: <span id="visitCount">—</span></div>'
    + '</div>';
  document.body.appendChild(footer);

  // ---- Encabezado y pie SOLO para impresión / PDF ----
  var pHead = document.createElement("div");
  pHead.className = "print-only print-header";
  pHead.innerHTML =
    '<div class="ph-brand">DETALLES CON AGAVE · '+M.casa+'</div>'
    + '<div class="ph-meta">Catálogo de botellas · WhatsApp '+M.whatsappVisible+' · '+M.email+' · @'+M.instagram+'</div>';
  document.body.prepend(pHead);

  var pFoot = document.createElement("div");
  pFoot.className = "print-only print-footer";
  pFoot.innerHTML = 'Precios en MXN por botella sin grabado; el grabado se cotiza por separado. '+M.vigencia+' Venta exclusiva para mayores de 18 años.';
  document.body.appendChild(pFoot);

  // ---- COMPARTIR (share nativo, copiar enlace y enlaces directos) ----
  (function wireShare(){
    var canon = document.querySelector('link[rel=canonical]');
    var url = (canon && canon.href) || location.href;
    if(location.protocol === "file:") url = (M.web || url); // en local usa la URL pública
    var title = M.casa + " · Detalles con Agave";
    var text = "Descubre " + title + " — tequilas y mezcales de colección y grabado personalizado.";
    var u = encodeURIComponent(url), t = encodeURIComponent(text), ti = encodeURIComponent(title);
    var links = {
      whatsapp: "https://wa.me/?text=" + t + "%20" + u,
      facebook: "https://www.facebook.com/sharer/sharer.php?u=" + u,
      telegram: "https://t.me/share/url?url=" + u + "&text=" + t,
      x:        "https://twitter.com/intent/tweet?url=" + u + "&text=" + t,
      email:    "mailto:?subject=" + ti + "&body=" + t + "%20" + u
    };
    function copyLink(btn){
      var original = btn.getAttribute("data-label") || btn.textContent;
      if(!btn.getAttribute("data-label")) btn.setAttribute("data-label", original);
      function done(){ btn.textContent = "¡Enlace copiado!"; btn.classList.add("copied");
        setTimeout(function(){ btn.textContent = btn.getAttribute("data-label"); btn.classList.remove("copied"); }, 1800); }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(done).catch(fallback);
      } else fallback();
      function fallback(){ var ta=document.createElement("textarea"); ta.value=url; ta.setAttribute("readonly","");
        ta.style.position="absolute"; ta.style.left="-9999px"; document.body.appendChild(ta); ta.select();
        try{ document.execCommand("copy"); }catch(e){} ta.remove(); done(); }
    }
    document.querySelectorAll("[data-share]").forEach(function(el){
      var k = el.getAttribute("data-share");
      if(links[k]){ el.setAttribute("href", links[k]); el.setAttribute("target","_blank"); el.setAttribute("rel","noopener"); }
      else if(k === "native"){
        el.addEventListener("click", function(){
          if(navigator.share){ navigator.share({title:title, text:text, url:url}).catch(function(){}); }
          else copyLink(el);
        });
      }
      else if(k === "copy"){ el.addEventListener("click", function(){ copyLink(el); }); }
    });
  })();

  // ---- CARTEL QR: descargar, compartir e imprimir (tamaño carta) ----
  (function wireQR(){
    var FILE = "qr-cartel.png";
    var DLNAME = "Cartel-Detalles-con-Agave-carta.png";
    function download(){
      var a = document.createElement("a");
      a.href = FILE; a.download = DLNAME;
      document.body.appendChild(a); a.click(); a.remove();
    }
    function printCartel(){
      var w = window.open("", "_blank");
      if(!w){ download(); return; }
      w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Cartel · Detalles con Agave</title>'
        + '<style>@page{size:letter;margin:0}html,body{margin:0;padding:0}'
        + 'img{width:100%;height:auto;display:block}</style></head><body>'
        + '<img src="' + FILE + '" onload="setTimeout(function(){window.focus();window.print();},150)"></body></html>');
      w.document.close();
    }
    function shareQR(){
      if(navigator.canShare && window.File && window.fetch){
        fetch(FILE).then(function(r){ return r.blob(); }).then(function(blob){
          var file = new File([blob], "Detalles-con-Agave.png", {type:"image/png"});
          if(navigator.canShare({files:[file]})){
            navigator.share({ files:[file], title:"Detalles con Agave",
              text:"Escanea el código y descubre nuestra colección de tequilas y mezcales." }).catch(function(){});
          } else { download(); }
        }).catch(function(){ download(); });
      } else { download(); }
    }
    var map = { download:download, share:shareQR, print:printCartel };
    document.querySelectorAll("[data-qr]").forEach(function(el){
      var k = el.getAttribute("data-qr");
      if(map[k]) el.addEventListener("click", map[k]);
    });
  })();

  // ---- CONTADOR DE VISITAS (servicio gratuito, sin backend) ----
  (function visitCounter(){
    var span = document.getElementById("visitCount");
    var box = document.getElementById("visitCounter");
    if(!span || !box) return;
    // Para cambiar de servicio, edita la URL base de abajo. Namespace/clave únicos de este sitio:
    var NS = "casa-don-ramon-detalles-agave", KEY = "visitas";
    var base = "https://abacus.jasoncameron.dev";
    var hit = sessionStorage.getItem("dcr_counted") !== "1"; // 1 visita por sesión
    var endpoint = base + (hit ? "/hit/" : "/get/") + NS + "/" + KEY;
    fetch(endpoint).then(function(r){ return r.json(); }).then(function(d){
      var v = d && (d.value != null ? d.value : d.count);
      if(v == null) return;
      try{ sessionStorage.setItem("dcr_counted","1"); }catch(e){}
      span.textContent = Number(v).toLocaleString("es-MX");
      box.classList.add("show");
    }).catch(function(){ /* si el servicio no responde, no mostramos nada */ });
  })();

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
