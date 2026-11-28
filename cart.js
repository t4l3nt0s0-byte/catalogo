/* ============================================================
   Carrito de COTIZACIÓN / COMPRA — por botella o por caja
   Persiste en localStorage; funciona en todas las páginas.
   Cada producto: unidad (botella/caja), cantidad, grabado.
   ============================================================ */
(function(){
  if(!window.CATALOGO) return;

  var INDEX = {};
  window.CATALOGO.colecciones.forEach(function(col){
    col.productos.forEach(function(p){ INDEX[p.slug] = {p:p, col:col}; });
  });

  // botellas por caja según presentación (editable)
  function porCaja(vol){
    var v=(vol||"").trim();
    if(v==="50 ml"||v==="200 ml") return 24;
    if(v==="3 L") return 4;
    if(v==="1.75 L") return 6;
    if(v==="1 L") return 12;
    return 12; // 700 / 750 ml
  }
  window.porCaja = porCaja;
  function cajaDisponible(p){ return p.unidad==="botella"; }
  window.cajaDisponible = cajaDisponible;

  var KEY = "cdrCotizacion";
  function load(){ try{ return JSON.parse(localStorage.getItem(KEY)||"[]"); }catch(e){ return []; } }
  function persist(){ try{ localStorage.setItem(KEY, JSON.stringify(items)); }catch(e){} }
  var items = load();
  items.forEach(function(i){ if(typeof i.engrave==="undefined") i.engrave=false; if(!i.unit) i.unit="botella"; });
  function peso(n){ return "$"+Number(n).toLocaleString("es-MX"); }
  function key(slug,unit){ return slug+"|"+unit; }
  function getItem(slug,unit){ return items.filter(function(i){return i.slug===slug && i.unit===unit;})[0]; }
  function lineBottles(i){ return i.unit==="caja" ? porCaja(INDEX[i.slug].p.vol)*i.qty : i.qty; }
  function linePrice(i){ var p=INDEX[i.slug].p; return i.unit==="caja" ? p.precio*porCaja(p.vol)*i.qty : p.precio*i.qty; }

  var Cart = {};
  Cart.count = function(){ return items.reduce(function(s,i){ return s+i.qty; },0); };
  Cart.total = function(){ return items.reduce(function(s,i){ return s+(INDEX[i.slug]?linePrice(i):0); },0); };
  Cart.hasEngrave = function(){ return items.some(function(i){ return i.engrave; }); };
  Cart.add = function(slug, unit, qty){
    if(!INDEX[slug]) return;
    unit = (unit==="caja" && cajaDisponible(INDEX[slug].p)) ? "caja" : "botella";
    qty = Math.max(1, qty||1);
    var it = getItem(slug,unit);
    if(it) it.qty += qty; else items.push({slug:slug, unit:unit, qty:qty, engrave:false});
    persist(); render(); bump();
    toast("Agregado: " + INDEX[slug].p.nombre + (unit==="caja" ? " (caja)" : ""));
  };
  Cart.setQty = function(slug,unit,qty){ var it=getItem(slug,unit); if(!it) return; it.qty=Math.max(1,qty); persist(); render(); };
  Cart.setUnit = function(slug,oldu,newu){
    var it=getItem(slug,oldu); if(!it) return;
    if(newu==="caja" && !cajaDisponible(INDEX[slug].p)) return;
    // fusiona si ya existe esa unidad
    var ex=getItem(slug,newu);
    if(ex){ ex.qty+=it.qty; items=items.filter(function(x){return x!==it;}); }
    else it.unit=newu;
    persist(); render();
  };
  Cart.toggleEngrave = function(slug,unit){ var it=getItem(slug,unit); if(!it) return; it.engrave=!it.engrave; persist(); render(); };
  Cart.remove = function(slug,unit){ items=items.filter(function(i){return !(i.slug===slug&&i.unit===unit);}); persist(); render(); };
  Cart.clear = function(){ items=[]; persist(); render(); };
  Cart.open = function(){ drawer.classList.add("open"); document.body.classList.add("lock"); render(); };
  Cart.close = function(){ drawer.classList.remove("open"); document.body.classList.remove("lock"); };
  window.Cart = Cart;

  function buildMsg(tipo){
    var compra = tipo==="compra";
    var L=["Hola Casa Don Ramón, "+(compra?"quiero *COMPRAR* estos productos:":"quisiera una *COTIZACIÓN* de estos productos:"),""];
    items.forEach(function(i){
      var r=INDEX[i.slug]; if(!r) return;
      var uni = i.unit==="caja" ? ("Caja de "+porCaja(r.p.vol)+" ×"+i.qty+" ("+lineBottles(i)+" botellas)") : ("Botella ×"+i.qty);
      var eng = i.engrave ? " (CON GRABADO — a cotizar)" : "";
      L.push("• "+r.p.nombre+" ("+r.col.nombre+") — "+r.p.vol+" · "+uni+" — "+peso(linePrice(i))+eng);
    });
    L.push("");
    var et=Cart.hasEngrave()?"Total de lista sin grabado":(compra?"Total de lista":"Total estimado");
    L.push(et+": "+peso(Cart.total())+" MXN");
    if(compra) L.push(Cart.hasEngrave()?"*Pedido de compra.* Incluye grabado: por favor confírmenme ese costo y el total con pago y envío.":"*Pedido de compra.* ¿Cómo procedo con el pago y el envío?");
    else L.push(Cart.hasEngrave()?"Por favor cotícenme el grabado de las botellas indicadas y el total final. ¡Gracias!":"Quedo atento(a) a su cotización y disponibilidad. ¡Gracias!");
    return L.join("\n");
  }

  // ---- botón flotante ----
  var fab=document.createElement("button"); fab.className="cart-float"; fab.setAttribute("aria-label","Ver mi selección");
  fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h13l-1.3 8.4a2 2 0 01-2 1.6H9.3a2 2 0 01-2-1.6L6 5H3"/><circle cx="9.5" cy="20" r="1"/><circle cx="16.5" cy="20" r="1"/></svg><span class="cart-badge" id="cartBadge">0</span>';
  fab.addEventListener("click",function(){Cart.open();}); document.body.appendChild(fab);

  // ---- panel ----
  var drawer=document.createElement("div"); drawer.className="cart-drawer";
  drawer.innerHTML='<div class="cart-scrim" data-cart-close></div>'
    +'<aside class="cart-panel" role="dialog" aria-label="Mi selección">'
    +'<header class="cart-head"><div><span class="eyebrow">Tu selección</span><h3>Mi lista</h3></div><button class="cart-x" data-cart-close aria-label="Cerrar">&times;</button></header>'
    +'<div class="cart-list" id="cartList"></div>'
    +'<footer class="cart-foot">'
    +'<div class="cart-total"><span>Total de lista</span><b id="cartTotal">$0</b></div>'
    +'<p class="cart-note" id="cartHint"></p>'
    +'<a class="btn wa lg" id="cartBuy" target="_blank" rel="noopener"><svg class="ico" viewBox="0 0 32 32"><path d="M16 .4C7.4.4.5 7.3.5 15.9c0 2.8.7 5.4 2 7.8L.3 31.6l8.1-2.1c2.3 1.3 4.9 1.9 7.6 1.9 8.6 0 15.5-6.9 15.5-15.5S24.6.4 16 .4z"/></svg>Comprar por WhatsApp</a>'
    +'<a class="btn gold lg" id="cartQuote" target="_blank" rel="noopener" style="width:100%;justify-content:center;margin-top:.6rem">Solicitar cotización</a>'
    +'<div class="cart-foot2"><button class="btn ghost" data-cart-close>Seguir viendo</button><button class="cart-clear" id="cartClear">Vaciar</button></div>'
    +'</footer></aside>';
  document.body.appendChild(drawer);
  var listEl=drawer.querySelector("#cartList"), totalEl=drawer.querySelector("#cartTotal"), badgeEl=fab.querySelector("#cartBadge");
  var buyEl=drawer.querySelector("#cartBuy"), quoteEl=drawer.querySelector("#cartQuote"), hintEl=drawer.querySelector("#cartHint");

  function render(){
    var c=Cart.count(); badgeEl.textContent=c; badgeEl.style.display=c>0?"grid":"none"; fab.classList.toggle("has",c>0);
    totalEl.textContent=peso(Cart.total());
    if(items.length===0){
      listEl.innerHTML='<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 7h13l-1.3 8.4a2 2 0 01-2 1.6H9.3a2 2 0 01-2-1.6L6 5H3"/></svg><p>Tu lista está vacía.</p><span>Agrega botellas o cajas desde el catálogo para comprarlas o cotizarlas.</span><a class="btn gold" href="catalogo.html">Ver catálogo</a></div>';
      hintEl.textContent=""; [buyEl,quoteEl].forEach(function(b){b.classList.add("disabled");b.removeAttribute("href");}); return;
    }
    listEl.innerHTML=items.map(function(i){
      var r=INDEX[i.slug]; if(!r) return ""; var p=r.p, col=r.col;
      var caja=cajaDisponible(p);
      var unitSel = caja ? ('<div class="ci-unit">'
          +'<button class="'+(i.unit==="botella"?"on":"")+'" data-unit="botella" data-slug="'+p.slug+'" data-cur="'+i.unit+'">Botella</button>'
          +'<button class="'+(i.unit==="caja"?"on":"")+'" data-unit="caja" data-slug="'+p.slug+'" data-cur="'+i.unit+'">Caja</button>'
          +'</div>') : '';
      var sub = i.unit==="caja" ? ("Caja de "+porCaja(p.vol)+" · "+peso(p.precio*porCaja(p.vol))) : peso(p.precio);
      return '<div class="cart-item">'
        +'<div class="ci-img"><img src="'+p.img+'" alt="'+p.nombre+'"></div>'
        +'<div class="ci-info"><span class="ci-col">'+col.nombre+'</span><b>'+p.nombre+'</b>'
        +'<span class="ci-vol">'+p.vol+' · '+sub+(i.engrave?' <em class="ci-cot">+ grabado (se cotiza)</em>':'')+'</span>'
        +unitSel
        +'<button class="ci-engrave'+(i.engrave?' on':'')+'" data-engrave="'+p.slug+'" data-u="'+i.unit+'"><span class="box"></span>'+(i.engrave?'Con grabado personalizado':'Agregar grabado personalizado')+'</button>'
        +'</div>'
        +'<div class="ci-right"><div class="ci-line">'+peso(linePrice(i))+'</div>'
        +'<div class="ci-qty"><button data-dec="'+p.slug+'" data-u="'+i.unit+'">−</button><span>'+i.qty+'</span><button data-inc="'+p.slug+'" data-u="'+i.unit+'">+</button></div>'
        +'<button class="ci-rm" data-remove="'+p.slug+'" data-u="'+i.unit+'">Quitar</button></div>'
        +'</div>';
    }).join("");
    [buyEl,quoteEl].forEach(function(b){b.classList.remove("disabled");});
    buyEl.href=window.waLink(buildMsg("compra")); quoteEl.href=window.waLink(buildMsg("cotiza"));
    hintEl.innerHTML=Cart.hasEngrave()
      ? '<strong>Tu selección incluye grabado.</strong> Como el grabado modifica el precio, te recomendamos enviarla como <strong>cotización</strong>.'
      : '<strong>Comprar:</strong> pedido directo. &nbsp;<strong>Cotizar:</strong> si quieres grabado o confirmar precios. Las cajas muestran el total de botellas.';
  }

  var toastEl=document.createElement("div"); toastEl.className="cart-toast"; document.body.appendChild(toastEl); var tT;
  function toast(m){ toastEl.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>'+m; toastEl.classList.add("show"); clearTimeout(tT); tT=setTimeout(function(){toastEl.classList.remove("show");},2200); }
  function bump(){ fab.classList.remove("bump"); void fab.offsetWidth; fab.classList.add("bump"); }

  document.addEventListener("click",function(e){
    var add=e.target.closest("[data-add-slug]");
    if(add){ e.preventDefault(); e.stopPropagation(); Cart.add(add.getAttribute("data-add-slug"),"botella",1); return; }
    if(e.target.closest("[data-cart-close]")){ Cart.close(); return; }
    var u=e.target.closest(".ci-unit button"); if(u){ Cart.setUnit(u.getAttribute("data-slug"),u.getAttribute("data-cur"),u.getAttribute("data-unit")); return; }
    var eng=e.target.closest("[data-engrave]"); if(eng){ Cart.toggleEngrave(eng.getAttribute("data-engrave"),eng.getAttribute("data-u")); return; }
    var inc=e.target.closest("[data-inc]"); if(inc){ var it=getItem(inc.getAttribute("data-inc"),inc.getAttribute("data-u")); if(it) Cart.setQty(it.slug,it.unit,it.qty+1); return; }
    var dec=e.target.closest("[data-dec]"); if(dec){ var it2=getItem(dec.getAttribute("data-dec"),dec.getAttribute("data-u")); if(it2) Cart.setQty(it2.slug,it2.unit,it2.qty-1); return; }
    var rm=e.target.closest("[data-remove]"); if(rm){ Cart.remove(rm.getAttribute("data-remove"),rm.getAttribute("data-u")); return; }
    if(e.target.closest("#cartClear")){ Cart.clear(); return; }
  });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape") Cart.close(); });
  render();
})();
