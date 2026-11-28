/* ============================================================
   Catálogo PDF estilo revista — portada, índice, productos y QR
   Diseño estacional automático según el mes festivo.
   Se construye en un contenedor oculto (#printCatalog) y solo
   aparece al imprimir / guardar como PDF desde la página de catálogo.
   ============================================================ */
(function(){
  if(!window.CATALOGO || !document.getElementById){ return; }
  var C = window.CATALOGO, M = C.marca || {};
  var YEAR = new Date().getFullYear();
  function peso(n){ return "$" + Number(n).toLocaleString("es-MX"); }
  function esc(s){ return (s==null?"":String(s)).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

  /* ---------- Tema estacional por mes ---------- */
  function pickTheme(){
    var m = new Date().getMonth(); // 0=enero ... 11=diciembre
    var T = {
      oro:      {label:"Catálogo de Colección",    tag:"Tequilas y mezcales de autor, hechos para celebrar",  motif:"diamante", a:"#a97e34", a2:"#c49a4a"},
      amor:     {label:"Edición Amor y Amistad",    tag:"Un detalle con sabor para quien más quieres",         motif:"corazon",  a:"#b23247", a2:"#c49a4a"},
      primavera:{label:"Edición Primavera",         tag:"La temporada de los buenos momentos al aire libre",   motif:"flor",     a:"#5a8f3c", a2:"#c49a4a"},
      madres:   {label:"Edición Día de las Madres", tag:"Un regalo a la altura de mamá",                       motif:"flor",     a:"#c0567f", a2:"#c49a4a"},
      patrio:   {label:"Edición Mes Patrio",        tag:"¡Viva México! Celebremos lo nuestro",                 motif:"estrella", a:"#1e7a43", a2:"#b11e2f"},
      muertos:  {label:"Edición Día de Muertos",    tag:"Un brindis por quienes viven en nuestro recuerdo",    motif:"flor",     a:"#e07b1a", a2:"#6a2c91"},
      navidad:  {label:"Edición Navideña",          tag:"Felices fiestas · El brindis perfecto para regalar",  motif:"estrella", a:"#1f6b4a", a2:"#b02b2b"}
    };
    var byMonth = ["oro","amor","primavera","primavera","madres","oro","oro","oro","patrio","muertos","muertos","navidad"];
    var key = byMonth[m];
    var t = T[key]; t.key = key; return t;
  }

  /* ---------- Motivos (SVG dibujados, sin marcas) ---------- */
  function svgFlor(size, c1, c2){
    var cx=size/2, cy=size/2, p="", petals=12, L, i, ang, rr, x, y;
    for(L=0; L<3; L++){
      rr = size*(0.46 - L*0.12);
      for(i=0;i<petals;i++){
        ang = (i/petals)*2*Math.PI + L*0.26;
        x = cx+Math.cos(ang)*rr*0.52; y = cy+Math.sin(ang)*rr*0.52;
        p += '<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="'+(rr*0.2).toFixed(1)+'" ry="'+(rr*0.44).toFixed(1)+'" fill="'+(L%2?c2:c1)+'" transform="rotate('+(ang*180/Math.PI+90).toFixed(1)+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>';
      }
    }
    p += '<circle cx="'+cx+'" cy="'+cy+'" r="'+(size*0.12).toFixed(1)+'" fill="'+c2+'"/>';
    return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" xmlns="http://www.w3.org/2000/svg">'+p+'</svg>';
  }
  function svgEstrella(size, c1, c2){
    var cx=size/2, cy=size/2, R=size*0.46, r=size*0.2, pts="", i, ang, rad;
    for(i=0;i<10;i++){ rad=(i%2===0)?R:r; ang=(Math.PI/5)*i - Math.PI/2; pts+=(cx+Math.cos(ang)*rad).toFixed(1)+","+(cy+Math.sin(ang)*rad).toFixed(1)+" "; }
    return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" xmlns="http://www.w3.org/2000/svg"><polygon points="'+pts+'" fill="'+c1+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(size*0.08).toFixed(1)+'" fill="'+c2+'"/></svg>';
  }
  function svgCorazon(size, c1, c2){
    var s=size;
    return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M16 28C6 21 2 15 2 10.5 2 6.9 4.9 4 8.5 4 11 4 13.3 5.4 16 8.3 18.7 5.4 21 4 23.5 4 27.1 4 30 6.9 30 10.5 30 15 26 21 16 28z" fill="'+c1+'"/></svg>';
  }
  function svgDiamante(size, c1, c2){
    var cx=size/2, cy=size/2, r=size*0.42;
    return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" xmlns="http://www.w3.org/2000/svg"><polygon points="'+cx+','+(cy-r)+' '+(cx+r*0.62)+','+cy+' '+cx+','+(cy+r)+' '+(cx-r*0.62)+','+cy+'" fill="none" stroke="'+c1+'" stroke-width="'+(size*0.03)+'"/><polygon points="'+cx+','+(cy-r*0.5)+' '+(cx+r*0.3)+','+cy+' '+cx+','+(cy+r*0.5)+' '+(cx-r*0.3)+','+cy+'" fill="'+c2+'"/></svg>';
  }
  function motif(kind, size, c1, c2){
    if(kind==="flor") return svgFlor(size,c1,c2);
    if(kind==="estrella") return svgEstrella(size,c1,c2);
    if(kind==="corazon") return svgCorazon(size,c1,c2);
    return svgDiamante(size,c1,c2);
  }
  // fila ornamental de motivos pequeños
  function ornamentRow(kind, a, a2){
    var one = motif(kind, 20, a, a2);
    var dot = '<span class="pc-orn-line"></span>';
    return '<div class="pc-orn">'+dot+one+'<span class="pc-orn-dim">'+motif(kind,13,a2,a)+'</span>'+one+dot+'</div>';
  }

  /* ---------- Tarjeta de producto ---------- */
  function card(p){
    var tag = p.tag ? '<div class="pc-tag">'+esc(p.tag)+'</div>' : '';
    return '<div class="pc-card">'
      + '<div class="pc-imgwrap"><img src="'+esc(p.img)+'" alt="'+esc(p.nombre)+'"></div>'
      + '<h3 class="pc-name">'+esc(p.nombre)+'</h3>'
      + '<div class="pc-vol">'+esc(p.vol||"")+'</div>'
      + '<div class="pc-price">'+peso(p.precio)+' <span>/ '+esc(p.unidad||"botella")+'</span></div>'
      + (p.desc?'<p class="pc-desc">'+esc(p.desc)+'</p>':'')
      + tag
      + '</div>';
  }
  function folio(n){
    return '<div class="pc-folio"><span>Casa Don Ramón · Detalles con Agave</span><span class="pc-folio-n">'+n+'</span></div>';
  }
  function colPage(col, items, withHead, n){
    var head = withHead
      ? '<div class="pc-colhead"><span class="pc-eyebrow">'+esc(col.subtitulo||"Colección")+'</span><h2>'+esc(col.nombre)+'</h2>'
        + (col.resumen?'<p class="pc-resumen">'+esc(col.resumen)+'</p>':'') + '<span class="pc-rule"></span></div>'
      : '<div class="pc-colhead pc-colhead-cont"><h2>'+esc(col.nombre)+' <em>(continuación)</em></h2><span class="pc-rule"></span></div>';
    return '<div class="pc-page">'+head+'<div class="pc-grid">'+items.map(card).join("")+'</div>'+folio(n)+'</div>';
  }

  /* ---------- Portada ---------- */
  function cover(t){
    return '<div class="pc-page pc-cover"><div class="pc-cover-inner">'
      + '<div class="pc-cover-top">'+ornamentRow(t.motif,t.a,t.a2)+'</div>'
      + '<div class="pc-cover-mid">'
      +   '<img class="pc-badge" src="brand-badge.png" alt="Casa Don Ramón">'
      +   '<span class="pc-cover-eyebrow">'+esc(M.casa||"Tequilas y Mezcales Casa Don Ramón")+'</span>'
      +   '<h1 class="pc-cover-title">Catálogo de Colección</h1>'
      +   '<span class="pc-cover-ribbon">'+esc(t.label)+' '+YEAR+'</span>'
      +   '<div class="pc-cover-motif">'+motif(t.motif, 150, t.a, t.a2)+'</div>'
      +   '<p class="pc-cover-tag">'+esc(t.tag)+'</p>'
      + '</div>'
      + '<div class="pc-cover-bot">'
      +   '<div class="pc-cover-url">'+esc((M.web||"").replace(/^https?:\/\//,"").replace(/\/$/,""))+'</div>'
      +   '<div class="pc-cover-sub">Botellas de colección · Grabado personalizado · Envíos a toda la República</div>'
      +   ornamentRow(t.motif,t.a,t.a2)
      + '</div>'
      + '</div></div>';
  }

  /* ---------- Índice ---------- */
  function indexPage(toc, t){
    var rows = toc.map(function(e){
      return '<li><span class="pc-idx-name">'+esc(e.nombre)+'<small>'+esc(e.sub||"")+'</small></span>'
        + '<span class="pc-idx-dots"></span><span class="pc-idx-pg">'+e.page+'</span></li>';
    }).join("");
    return '<div class="pc-page pc-index">'
      + '<div class="pc-colhead"><span class="pc-eyebrow">'+esc(t.label)+'</span><h2>Contenido</h2><span class="pc-rule"></span></div>'
      + '<ol class="pc-idx">'+rows+'</ol>'
      + '<p class="pc-idx-note">Precios por botella sin grabado, en pesos mexicanos (MXN). El grabado se cotiza por separado. '
      + 'Pedidos y cotizaciones por WhatsApp '+esc(M.whatsappVisible||M.whatsapp||"")+'. Precios sujetos a cambios; consulta disponibilidad.</p>'
      + folio(2) + '</div>';
  }

  /* ---------- Página del QR (cartel carta) ---------- */
  function qrPage(n){
    return '<div class="pc-page pc-qr"><img src="qr-cartel.png" alt="Escanea el código QR y abre el catálogo en tu teléfono"></div>';
  }

  /* ---------- Construir todo ---------- */
  function build(){
    var t = pickTheme();
    var toc = [], productPages = [], pageNo = 3; // 1=portada, 2=índice, 3=primer producto
    C.colecciones.forEach(function(col){
      if(!col.productos || !col.productos.length) return;
      toc.push({nombre:col.nombre, sub:col.subtitulo, page:pageNo});
      var items = col.productos, first = true;
      for(var i=0;i<items.length;i+=4){
        productPages.push(colPage(col, items.slice(i,i+4), first, pageNo));
        first = false; pageNo++;
      }
    });
    var html = cover(t) + indexPage(toc, t) + productPages.join("") + qrPage(pageNo);

    var pc = document.getElementById("printCatalog");
    if(!pc){ pc = document.createElement("div"); pc.id = "printCatalog"; document.body.appendChild(pc); }
    pc.className = "season-" + t.key;
    pc.style.setProperty("--pc-a", t.a);
    pc.style.setProperty("--pc-a2", t.a2);
    pc.setAttribute("aria-hidden","true");
    pc.innerHTML = html;
    document.body.classList.add("has-print-catalog");

    // precargar imágenes que no están en pantalla (QR y logo)
    ["qr-cartel.png","brand-badge.png"].forEach(function(s){ var im=new Image(); im.src=s; });
    return pc;
  }

  var built = null;
  function ensure(){ if(!built) built = build(); return built; }

  // Imprimir / guardar PDF asegurando que las imágenes estén cargadas
  window.imprimirCatalogo = function(){
    var pc = ensure();
    var imgs = Array.prototype.slice.call(pc.querySelectorAll("img"));
    var pending = imgs.filter(function(i){ return !i.complete || i.naturalWidth===0; });
    if(!pending.length){ window.print(); return; }
    var done = 0, fired = false;
    function go(){ if(fired) return; fired = true; window.print(); }
    function chk(){ if(++done >= pending.length) go(); }
    pending.forEach(function(i){ i.addEventListener("load", chk); i.addEventListener("error", chk); });
    setTimeout(go, 3000); // failsafe
  };

  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", ensure);
  else ensure();
})();
