/* ============================================================
   Carrito de COTIZACIÓN / COMPRA — enviar por WhatsApp
   Persiste en localStorage; funciona en todas las páginas.
   Cada producto puede marcarse con grabado (se cotiza).
   ============================================================ */
(function(){
  if(!window.CATALOGO) return;

  var INDEX = {};
  window.CATALOGO.colecciones.forEach(function(col){
    col.productos.forEach(function(p){ INDEX[p.slug] = {p:p, col:col}; });
  });
  var KEY = "cdrCotizacion";
  function load(){ try{ return JSON.parse(localStorage.getItem(KEY)||"[]"); }catch(e){ return []; } }
  function persist(){ try{ localStorage.setItem(KEY, JSON.stringify(items)); }catch(e){} }
  var items = load();
  // normaliza por si vienen datos viejos sin 'engrave'
  items.forEach(function(i){ if(typeof i.engrave==="undefined") i.engrave=false; });
  function peso(n){ return "$"+Number(n).toLocaleString("es-MX"); }
  function get(slug){ return items.filter(function(i){return i.slug===slug;})[0]; }

  // ---------- API ----------
  var Cart = {};
  Cart.count = function(){ return items.reduce(function(s,i){ return s+i.qty; },0); };
  Cart.total = function(){ return items.reduce(function(s,i){ var r=INDEX[i.slug]; return s+(r?r.p.precio*i.qty:0); },0); };
  Cart.hasEngrave = function(){ return items.some(function(i){ return i.engrave; }); };
  Cart.add = function(slug, qty){
    if(!INDEX[slug]) return;
    qty = qty||1;
    var it = get(slug);
    if(it) it.qty += qty; else items.push({slug:slug, qty:qty, engrave:false});
    persist(); render(); bump();
    toast("Agregado: " + INDEX[slug].p.nombre);
  };
  Cart.setQty = function(slug, qty){ var it=get(slug); if(!it) return; it.qty=Math.max(1,qty); persist(); render(); };
  Cart.toggleEngrave = function(slug){ var it=get(slug); if(!it) return; it.engrave=!it.engrave; persist(); render(); };
  Cart.remove = function(slug){ items = items.filter(function(i){return i.slug!==slug;}); persist(); render(); };
  Cart.clear = function(){ items = []; persist(); render(); };
  Cart.open = function(){ drawer.classList.add("open"); document.body.classList.add("lock"); render(); };
  Cart.close = function(){ drawer.classList.remove("open"); document.body.classList.remove("lock"); };
  window.Cart = Cart;

  // ---------- mensajes de WhatsApp ----------
  function buildMsg(tipo){
    var esCompra = tipo==="compra";
    var lines = [];
    lines.push("Hola Casa Don Ramón, " + (esCompra
      ? "quiero *COMPRAR* estos productos:"
      : "quisiera una *COTIZACIÓN* de estos productos:"));
    lines.push("");
    items.forEach(function(i){
      var r = INDEX[i.slug]; if(!r) return;
      var extra = i.engrave ? " (CON GRABADO personalizado — a cotizar)" : "";
      lines.push("• " + r.p.nombre + " (" + r.col.nombre + ") — " + r.p.vol + " ×" + i.qty + " — " + peso(r.p.precio*i.qty) + extra);
    });
    lines.push("");
    var etiqueta = Cart.hasEngrave() ? "Total de lista sin grabado" : (esCompra ? "Total de lista" : "Total estimado");
    lines.push(etiqueta + ": " + peso(Cart.total()) + " MXN");
    if(esCompra){
      lines.push(Cart.hasEngrave()
        ? "*Pedido de compra.* Incluye grabado: por favor cotícenme ese detalle y el total final con pago y envío."
        : "*Pedido de compra.* ¿Cómo procedo con el pago y el envío?");
    } else {
      lines.push(Cart.hasEngrave()
        ? "Por favor cotícenme el grabado de las botellas indicadas y el total final. ¡Gracias!"
        : "Quedo atento(a) a su cotización y disponibilidad. ¡Gracias!");
    }
    return lines.join("\n");
  }

  // ---------- botón flotante ----------
  var fab = document.createElement("button");
  fab.className = "cart-float";
  fab.setAttribute("aria-label","Ver mi selección");
  fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'
    + '<path d="M6 7h13l-1.3 8.4a2 2 0 01-2 1.6H9.3a2 2 0 01-2-1.6L6 5H3"/>'
    + '<circle cx="9.5" cy="20" r="1"/><circle cx="16.5" cy="20" r="1"/></svg>'
    + '<span class="cart-badge" id="cartBadge">0</span>';
  fab.addEventListener("click", function(){ Cart.open(); });
  document.body.appendChild(fab);

  // ---------- panel ----------
  var drawer = document.createElement("div");
  drawer.className = "cart-drawer";
  drawer.innerHTML =
    '<div class="cart-scrim" data-cart-close></div>'
    + '<aside class="cart-panel" role="dialog" aria-label="Mi selección">'
    +   '<header class="cart-head"><div><span class="eyebrow">Tu selección</span><h3>Mi lista</h3></div>'
    +     '<button class="cart-x" data-cart-close aria-label="Cerrar">&times;</button></header>'
    +   '<div class="cart-list" id="cartList"></div>'
    +   '<footer class="cart-foot">'
    +     '<div class="cart-total"><span>Total de lista</span><b id="cartTotal">$0</b></div>'
    +     '<p class="cart-note" id="cartHint"></p>'
    +     '<a class="btn wa lg" id="cartBuy" target="_blank" rel="noopener">'
    +       '<svg class="ico" viewBox="0 0 32 32"><path d="M16 .4C7.4.4.5 7.3.5 15.9c0 2.8.7 5.4 2 7.8L.3 31.6l8.1-2.1c2.3 1.3 4.9 1.9 7.6 1.9 8.6 0 15.5-6.9 15.5-15.5S24.6.4 16 .4z"/></svg>'
    +       'Comprar por WhatsApp</a>'
    +     '<a class="btn gold lg" id="cartQuote" target="_blank" rel="noopener" style="width:100%;justify-content:center;margin-top:.6rem">Solicitar cotización</a>'
    +     '<div class="cart-foot2"><button class="btn ghost" data-cart-close>Seguir viendo</button>'
    +       '<button class="cart-clear" id="cartClear">Vaciar</button></div>'
    +   '</footer>'
    + '</aside>';
  document.body.appendChild(drawer);

  var listEl = drawer.querySelector("#cartList");
  var totalEl = drawer.querySelector("#cartTotal");
  var badgeEl = fab.querySelector("#cartBadge");
  var buyEl = drawer.querySelector("#cartBuy");
  var quoteEl = drawer.querySelector("#cartQuote");
  var hintEl = drawer.querySelector("#cartHint");

  function render(){
    var c = Cart.count();
    badgeEl.textContent = c;
    badgeEl.style.display = c>0 ? "grid" : "none";
    fab.classList.toggle("has", c>0);
    totalEl.textContent = peso(Cart.total());

    if(items.length===0){
      listEl.innerHTML = '<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 7h13l-1.3 8.4a2 2 0 01-2 1.6H9.3a2 2 0 01-2-1.6L6 5H3"/></svg>'
        + '<p>Tu lista está vacía.</p><span>Agrega botellas desde el catálogo para comprarlas o cotizarlas.</span>'
        + '<a class="btn gold" href="catalogo.html">Ver catálogo</a></div>';
      hintEl.textContent = "";
      [buyEl,quoteEl].forEach(function(b){ b.classList.add("disabled"); b.removeAttribute("href"); });
      return;
    }

    listEl.innerHTML = items.map(function(i){
      var r = INDEX[i.slug]; if(!r) return "";
      var p=r.p, col=r.col;
      return '<div class="cart-item">'
        + '<div class="ci-img"><img src="'+p.img+'" alt="'+p.nombre+'"></div>'
        + '<div class="ci-info"><span class="ci-col">'+col.nombre+'</span>'
        +   '<b>'+p.nombre+'</b><span class="ci-vol">'+p.vol+' · '+peso(p.precio)
        +   (i.engrave?' <em class="ci-cot">+ grabado (se cotiza)</em>':'')+'</span>'
        +   '<button class="ci-engrave'+(i.engrave?' on':'')+'" data-engrave="'+p.slug+'">'
        +     '<span class="box"></span>'+(i.engrave?'Con grabado personalizado':'Agregar grabado personalizado')+'</button>'
        + '</div>'
        + '<div class="ci-right">'
        +   '<div class="ci-qty"><button data-qty-dec="'+p.slug+'" aria-label="Menos">−</button>'
        +     '<span>'+i.qty+'</span><button data-qty-inc="'+p.slug+'" aria-label="Más">+</button></div>'
        +   '<button class="ci-rm" data-remove="'+p.slug+'" aria-label="Quitar">Quitar</button>'
        + '</div></div>';
    }).join("");

    [buyEl,quoteEl].forEach(function(b){ b.classList.remove("disabled"); });
    buyEl.href = window.waLink(buildMsg("compra"));
    quoteEl.href = window.waLink(buildMsg("cotiza"));
    hintEl.innerHTML = Cart.hasEngrave()
      ? '<strong>Tu selección incluye grabado.</strong> Como el grabado modifica el precio, te recomendamos enviarla como <strong>cotización</strong>; Ilse te confirmará el total.'
      : '<strong>Comprar:</strong> para hacer tu pedido directo. &nbsp;<strong>Cotizar:</strong> si quieres grabado o confirmar precios y disponibilidad.';
  }

  // ---------- toast ----------
  var toastEl = document.createElement("div");
  toastEl.className = "cart-toast";
  document.body.appendChild(toastEl);
  var toastT;
  function toast(msg){
    toastEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>'+msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function(){ toastEl.classList.remove("show"); }, 2200);
  }
  function bump(){ fab.classList.remove("bump"); void fab.offsetWidth; fab.classList.add("bump"); }

  // ---------- eventos ----------
  document.addEventListener("click", function(e){
    var add = e.target.closest("[data-add-slug]");
    if(add){ e.preventDefault(); e.stopPropagation(); Cart.add(add.getAttribute("data-add-slug")); return; }
    if(e.target.closest("[data-cart-close]")){ Cart.close(); return; }
    var eng = e.target.closest("[data-engrave]"); if(eng){ Cart.toggleEngrave(eng.getAttribute("data-engrave")); return; }
    var inc = e.target.closest("[data-qty-inc]"); if(inc){ var s=inc.getAttribute("data-qty-inc"); var it=get(s); if(it) Cart.setQty(s,it.qty+1); return; }
    var dec = e.target.closest("[data-qty-dec]"); if(dec){ var s2=dec.getAttribute("data-qty-dec"); var it2=get(s2); if(it2) Cart.setQty(s2,it2.qty-1); return; }
    var rm = e.target.closest("[data-remove]"); if(rm){ Cart.remove(rm.getAttribute("data-remove")); return; }
    if(e.target.closest("#cartClear")){ Cart.clear(); return; }
  });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape") Cart.close(); });

  render();
})();
