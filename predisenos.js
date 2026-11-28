/* ============================================================
   Prediseños 2026 — galería por categoría + lightbox + compartir
   ============================================================ */
(function(){
  var CATS = [
    {n:"Amor y Amistad",        pages:[3,4,5,6]},
    {n:"Día de las Madres",     pages:[7,8,9]},
    {n:"Día del Padre",         pages:[10,11,12]},
    {n:"Día del Maestro",       pages:[13]},
    {n:"Fiestas Patrias",       pages:[14,15,16]},
    {n:"Día de Muertos",        pages:[17,18,19]},
    {n:"Navidad y Año Nuevo",   pages:[20,21,22]},
    {n:"Cumpleaños",            pages:[23,24,25]},
    {n:"Bautizos y Sacramentos",pages:[26,27,28]},
    {n:"XV Años",               pages:[29,30,31,32]},
    {n:"Bodas y Aniversarios",  pages:[33,34,35]},
    {n:"Graduaciones",          pages:[36,37]},
    {n:"Animales y más",        pages:[38,39]},
    {n:"Marcos",                pages:[40,41,42]},
    {n:"Tipografías",           pages:[43]}
  ];
  function id(n){ return n.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
  function img(p){ return "predi-"+String(p).padStart(2,"0")+".jpg"; }

  // filtros
  var fn=document.getElementById("preFilter");
  if(fn){
    fn.innerHTML='<button class="chip active" data-target="todas">Todas</button>'
      + CATS.map(function(c){ return '<button class="chip" data-target="'+id(c.n)+'">'+c.n+'</button>'; }).join("");
  }
  // secciones
  var host=document.getElementById("preBody");
  if(host){
    host.innerHTML=CATS.map(function(c){
      var cards=c.pages.map(function(p,i){
        return '<figure class="predi-card" data-reveal data-delay="'+((i%4)+1)+'" data-page="'+p+'" data-cat="'+c.n+'">'
          +'<img src="'+img(p)+'" alt="Prediseños '+c.n+' — página '+p+'" loading="lazy">'
          +'<figcaption>Ver diseños y códigos</figcaption></figure>';
      }).join("");
      return '<section class="coll-block" id="'+id(c.n)+'"><div class="wrap">'
        +'<div class="coll-block__head" data-reveal><div class="t"><span class="sub">Prediseños de grabado</span><h2>'+c.n+'</h2></div>'
        +'<p class="resumen">Elige un diseño por su código (ej. DR067) e indícalo al cotizar tu botella.</p></div>'
        +'<div class="predi-grid">'+cards+'</div></div></section>';
    }).join("");
    if(window.observeReveals) window.observeReveals(host);
  }

  // lightbox
  var lb=document.createElement("div"); lb.className="lb";
  lb.innerHTML='<div class="lb__scrim" data-close></div>'
    +'<div class="lb__panel" style="grid-template-columns:1fr;max-width:720px;background:#1a120a">'
    +'<button class="lb__close" data-close aria-label="Cerrar">&times;</button>'
    +'<div style="overflow:auto;max-height:78svh"><img id="preImg" alt="" style="width:100%;display:block"></div>'
    +'<div class="lb__info" style="padding:1.2rem 1.6rem">'
    +'<span class="coll" id="preCat"></span><h2 id="preTitle" style="font-size:1.5rem;margin:.3rem 0 .6rem"></h2>'
    +'<p class="desc" style="color:rgba(247,239,225,.7);font-size:.9rem;margin:0 0 1rem">Anota el código del diseño que te guste (ej. DR067) para incluirlo en tu cotización.</p>'
    +'<div class="actions"><a class="btn wa" id="preWa" target="_blank" rel="noopener">Me interesa este diseño</a>'
    +'<button class="btn ghost" data-close>Seguir viendo</button></div></div></div>';
  document.body.appendChild(lb);
  var preImg=lb.querySelector("#preImg"), preCat=lb.querySelector("#preCat"), preTitle=lb.querySelector("#preTitle"), preWa=lb.querySelector("#preWa");
  function openP(page,cat){
    preImg.src=img(page); preCat.textContent="Prediseños · "+cat; preTitle.textContent=cat+" — página "+page;
    preWa.href=window.waLink("Hola Casa Don Ramón, me interesan los prediseños de *"+cat+"* (página "+page+" del catálogo). Quisiera grabar uno en mi botella.");
    lb.classList.add("open"); document.body.classList.add("lock");
  }
  function closeP(){ lb.classList.remove("open"); document.body.classList.remove("lock"); }

  document.addEventListener("click",function(e){
    var card=e.target.closest(".predi-card"); if(card){ openP(card.getAttribute("data-page"),card.getAttribute("data-cat")); return; }
    if(e.target.closest("[data-close]")){ closeP(); return; }
    var chip=e.target.closest("#preFilter .chip");
    if(chip){
      fn.querySelectorAll(".chip").forEach(function(c){c.classList.remove("active");}); chip.classList.add("active");
      var t=chip.getAttribute("data-target");
      if(t==="todas"){ window.scrollTo({top:0,behavior:"smooth"}); return; }
      var sec=document.getElementById(t); if(sec){ window.scrollTo({top:sec.getBoundingClientRect().top+window.scrollY-64,behavior:"smooth"}); }
    }
  });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeP(); });

  // resaltar chip por sección visible
  if(fn){
    var spy=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ fn.querySelectorAll(".chip").forEach(function(c){ c.classList.toggle("active",c.dataset.target===en.target.id); }); } }); },{rootMargin:"-45% 0px -50% 0px"});
    document.querySelectorAll(".coll-block").forEach(function(b){ spy.observe(b); });
  }

  // compartir diseño propio
  var sd=document.getElementById("shareDesign");
  if(sd) sd.href=window.waLink("Hola Casa Don Ramón, tengo un diseño propio que me gustaría grabar en mi botella. Se los comparto por aquí para que el diseñador me confirme si es posible según el tamaño. ¡Gracias!");
})();
