/* ============================================================
   Catálogo: render de colecciones + tarjetas + lightbox
   ============================================================ */
(function(){
  var C = window.CATALOGO;
  var IMG = "";
  var VID = "";
  function peso(n){ return "$" + n.toLocaleString("es-MX"); }

  // ---------- filtros ----------
  var filterInner = document.getElementById("filterNav");
  if(filterInner){
    var chips = '<button class="chip active" data-target="todas">Todas</button>';
    chips += C.colecciones.map(function(col){
      return '<button class="chip" data-target="'+col.id+'">'+col.nombre+'</button>';
    }).join("");
    filterInner.innerHTML = chips;
  }

  // ---------- bloques de colección ----------
  var host = document.getElementById("catalogBody");
  if(host){
    host.innerHTML = C.colecciones.map(function(col){
      var cards = col.productos.map(function(p, i){
        var delay = (i % 4) + 1;
        var vbadge = p.video ? '<span class="vbadge"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>Video</span>' : '';
        var note = p.tag ? '<span class="note">'+p.tag+'</span>' : '';
        return (
          '<article class="prod-card" data-reveal data-delay="'+delay+'" data-slug="'+p.slug+'" data-col="'+col.id+'" tabindex="0" role="button" aria-label="Ver '+p.nombre+'">'
          + '<div class="prod-card__media">'
          +   vbadge
          +   '<img src="'+IMG+p.img+'" alt="'+col.nombre+' — '+p.nombre+'" loading="lazy">'
          +   '<span class="sheen"></span>'
          +   '<span class="zoom"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4M11 8v6M8 11h6"/></svg></span>'
          + '</div>'
          + '<div class="prod-card__body">'
          +   '<span class="vol">'+p.vol+'</span>'
          +   '<h3>'+p.nombre+'</h3>'
          +   '<p class="desc">'+p.desc+'</p>'
          +   '<div class="price"><b>'+peso(p.precio)+'</b><small>MXN / '+p.unidad+'</small></div>'
          +   note
          +   '<button class="add-cot" data-add-slug="'+p.slug+'"><span>＋</span> Agregar a cotización</button>'
          + '</div>'
          + '</article>'
        );
      }).join("");

      return (
        '<section class="coll-block" id="'+col.id+'">'
        + '<div class="wrap">'
        +   '<div class="coll-block__head" data-reveal>'
        +     '<div class="t"><span class="sub">'+(col.subtitulo||"")+'</span><h2>'+col.nombre+'</h2></div>'
        +     '<p class="resumen">'+col.resumen+'</p>'
        +   '</div>'
        +   '<div class="prod-grid">'+cards+'</div>'
        + '</div>'
        + '</section>'
      );
    }).join("");
    if(window.observeReveals) window.observeReveals(host);
  }

  // ---------- índice plano para búsqueda por slug ----------
  var INDEX = {};
  C.colecciones.forEach(function(col){
    col.productos.forEach(function(p){ INDEX[p.slug] = {p:p, col:col}; });
  });

  // ---------- Lightbox ----------
  var lb = document.createElement("div");
  lb.className = "lb"; lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true");
  lb.innerHTML =
    '<div class="lb__scrim" data-close></div>'
    + '<div class="lb__panel">'
    +   '<button class="lb__close" data-close aria-label="Cerrar">&times;</button>'
    +   '<div class="lb__media">'
    +     '<span class="glow"></span>'
    +     '<img id="lbImg" alt="">'
    +     '<video id="lbVideo" playsinline muted loop preload="none" style="display:none"></video>'
    +     '<div class="lb__toggle" id="lbToggle">'
    +       '<button data-mode="img" class="active">Foto</button>'
    +       '<button data-mode="video"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>Video</button>'
    +     '</div>'
    +   '</div>'
    +   '<div class="lb__info">'
    +     '<span class="coll" id="lbColl"></span>'
    +     '<h2 id="lbName"></h2>'
    +     '<span class="vol" id="lbVol"></span>'
    +     '<p class="desc" id="lbDesc"></p>'
    +     '<div class="pricebox"><b id="lbPrice"></b><small id="lbUnit"></small></div>'
    +     '<p class="note" id="lbNote"></p>'
    +     '<div class="lb__buy">'
    +       '<div class="lb__unit" id="lbUnitSel"><button type="button" data-u="botella" class="on">Botella</button><button type="button" data-u="caja">Caja</button></div>'
    +       '<div class="lb__qty"><button type="button" id="lbMinus" aria-label="Menos">−</button><input id="lbQtyIn" type="number" value="1" min="1" inputmode="numeric"><button type="button" id="lbPlus" aria-label="Más">+</button></div>'
    +     '</div>'
    +     '<p class="lb__unitnote" id="lbUnitNote"></p>'
    +     '<div class="actions">'
    +       '<button class="btn gold lg" id="lbAdd">Agregar a cotización</button>'
    +       '<a class="btn wa lg" id="lbWa" target="_blank" rel="noopener"><svg class="ico" viewBox="0 0 32 32"><path d="M16 .4C7.4.4.5 7.3.5 15.9c0 2.8.7 5.4 2 7.8L.3 31.6l8.1-2.1c2.3 1.3 4.9 1.9 7.6 1.9 8.6 0 15.5-6.9 15.5-15.5S24.6.4 16 .4z"/></svg>Cotizar este por WhatsApp</a>'
    +       '<button class="btn ghost" data-close>Seguir viendo</button>'
    +     '</div>'
    +   '</div>'
    + '</div>';
  document.body.appendChild(lb);

  var el = {
    img: lb.querySelector("#lbImg"), video: lb.querySelector("#lbVideo"),
    toggle: lb.querySelector("#lbToggle"), coll: lb.querySelector("#lbColl"),
    name: lb.querySelector("#lbName"), vol: lb.querySelector("#lbVol"),
    desc: lb.querySelector("#lbDesc"), price: lb.querySelector("#lbPrice"),
    unit: lb.querySelector("#lbUnit"), note: lb.querySelector("#lbNote"),
    wa: lb.querySelector("#lbWa"), add: lb.querySelector("#lbAdd"),
    unitSel: lb.querySelector("#lbUnitSel"), qtyIn: lb.querySelector("#lbQtyIn"),
    minus: lb.querySelector("#lbMinus"), plus: lb.querySelector("#lbPlus"), unitNote: lb.querySelector("#lbUnitNote")
  };
  var cur = {slug:null, p:null, unit:"botella"};
  function updateBuy(){
    var p=cur.p; if(!p) return;
    var qty=Math.max(1, parseInt(el.qtyIn.value,10)||1);
    var caja = cur.unit==="caja";
    var per = caja ? p.precio*window.porCaja(p.vol) : p.precio;
    el.unitNote.innerHTML = caja
      ? ('Caja de <b>'+window.porCaja(p.vol)+' botellas</b> · '+peso(per)+' c/u &nbsp;→&nbsp; <b>'+peso(per*qty)+'</b>')
      : (qty>1 ? ('<b>'+qty+'</b> botellas &nbsp;→&nbsp; <b>'+peso(per*qty)+'</b>') : 'Precio por botella');
  }
  function setUnit(u){
    if(u==="caja" && !window.cajaDisponible(cur.p)) return;
    cur.unit=u;
    el.unitSel.querySelectorAll("button").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-u")===u); });
    updateBuy();
  }

  function setMode(mode){
    var btns = el.toggle.querySelectorAll("button");
    btns.forEach(function(b){ b.classList.toggle("active", b.dataset.mode===mode); });
    if(mode==="video"){
      el.img.style.display="none"; el.video.style.display="block";
      el.video.play().catch(function(){});
    }else{
      el.video.pause(); el.video.style.display="none"; el.img.style.display="";
    }
  }

  function open(slug){
    var rec = INDEX[slug]; if(!rec) return;
    var p = rec.p, col = rec.col;
    el.img.src = IMG + p.img; el.img.alt = p.nombre;
    el.coll.textContent = col.nombre;
    el.name.textContent = p.nombre;
    el.vol.textContent = p.vol;
    el.desc.textContent = p.desc;
    el.price.textContent = peso(p.precio);
    el.unit.textContent = "MXN / " + p.unidad;
    el.note.textContent = p.tag || "";
    el.note.style.display = p.tag ? "" : "none";
    var msg = "Hola Casa Don Ramón, me interesa *"+p.nombre+"* de la colección "+col.nombre+" ("+p.vol+", "+peso(p.precio)+"). ¿Me pueden dar más información?";
    el.wa.href = window.waLink(msg);
    // unidad botella/caja + cantidad
    cur.slug = slug; cur.p = p; cur.unit = "botella";
    var cajaBtn = el.unitSel.querySelector('[data-u="caja"]');
    cajaBtn.style.display = window.cajaDisponible(p) ? "" : "none";
    el.qtyIn.value = 1; setUnit("botella");

    // video
    if(p.video){
      el.video.poster = VID + p.video + "-poster.jpg";
      el.video.innerHTML = '<source src="'+VID+p.video+'.webm" type="video/webm"><source src="'+VID+p.video+'.mp4" type="video/mp4">';
      el.video.load();
      el.toggle.classList.add("show");
      setMode("img");
    }else{
      el.toggle.classList.remove("show");
      setMode("img");
      el.video.removeAttribute("src"); el.video.innerHTML="";
    }

    lb.classList.add("open");
    document.body.classList.add("lock");
  }
  function close(){
    lb.classList.remove("open");
    document.body.classList.remove("lock");
    el.video.pause();
  }

  // controles de compra del lightbox
  el.unitSel.addEventListener("click", function(e){ var b=e.target.closest("button"); if(b) setUnit(b.getAttribute("data-u")); });
  el.minus.addEventListener("click", function(){ el.qtyIn.value=Math.max(1,(parseInt(el.qtyIn.value,10)||1)-1); updateBuy(); });
  el.plus.addEventListener("click", function(){ el.qtyIn.value=(parseInt(el.qtyIn.value,10)||1)+1; updateBuy(); });
  el.qtyIn.addEventListener("input", updateBuy);
  el.add.addEventListener("click", function(){
    if(!cur.slug) return;
    window.Cart.add(cur.slug, cur.unit, Math.max(1,parseInt(el.qtyIn.value,10)||1));
  });

  // delegación de eventos
  document.addEventListener("click", function(e){
    if(e.target.closest("[data-add-slug]")) return; // el carrito maneja este clic
    if(e.target.closest(".lb__buy") || e.target.closest("#lbAdd")) return; // controles de compra
    var card = e.target.closest(".prod-card");
    if(card){ open(card.dataset.slug); return; }
    if(e.target.closest("[data-close]")){ close(); return; }
    var mbtn = e.target.closest(".lb__toggle button");
    if(mbtn){ setMode(mbtn.dataset.mode); }
  });
  document.addEventListener("keydown", function(e){
    if(e.key==="Escape") close();
    var card = e.target.closest && e.target.closest(".prod-card");
    if(card && (e.key==="Enter"||e.key===" ")){ e.preventDefault(); open(card.dataset.slug); }
  });

  // ---------- filtro: scroll + highlight ----------
  if(filterInner){
    filterInner.addEventListener("click", function(e){
      var chip = e.target.closest(".chip"); if(!chip) return;
      filterInner.querySelectorAll(".chip").forEach(function(c){c.classList.remove("active");});
      chip.classList.add("active");
      var id = chip.dataset.target;
      if(id==="todas"){ window.scrollTo({top:0, behavior:"smooth"}); return; }
      var target = document.getElementById(id);
      if(target){
        var y = target.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({top:y, behavior:"smooth"});
      }
    });

    // resaltar chip activo según sección visible
    var blocks = Array.prototype.slice.call(document.querySelectorAll(".coll-block"));
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          var id = en.target.id;
          filterInner.querySelectorAll(".chip").forEach(function(c){
            c.classList.toggle("active", c.dataset.target===id);
          });
        }
      });
    }, {rootMargin:"-45% 0px -50% 0px"});
    blocks.forEach(function(b){ spy.observe(b); });
  }

  // abrir directo si viene ?p=slug
  var params = new URLSearchParams(location.search);
  if(params.get("p")) setTimeout(function(){ open(params.get("p")); }, 400);
})();
