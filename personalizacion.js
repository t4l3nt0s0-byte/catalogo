/* ============================================================
   Personalización: galería con lightbox de imágenes
   ============================================================ */
(function(){
  var host = document.getElementById("galeria");
  if(!host) return;
  var IMG = "";
  var items = window.CATALOGO.personalizacion;

  host.innerHTML = items.map(function(g){
    return (
      '<figure data-src="'+IMG+g.img+'" data-cap="'+g.titulo+'">'
      + '<img src="'+IMG+g.img+'" alt="'+g.titulo+'" loading="lazy">'
      + '<figcaption>'+g.titulo+'</figcaption>'
      + '</figure>'
    );
  }).join("");

  // lightbox simple para la galería
  var lb = document.createElement("div");
  lb.className = "lb";
  lb.innerHTML =
    '<div class="lb__scrim" data-close></div>'
    + '<div class="lb__panel" style="grid-template-columns:1fr;max-width:760px">'
    +   '<button class="lb__close" data-close aria-label="Cerrar">&times;</button>'
    +   '<div class="lb__media" style="min-height:auto"><img id="gImg" alt="" style="height:auto;max-height:78svh;width:100%;object-fit:contain"></div>'
    +   '<div class="lb__info" style="padding:1.4rem 1.8rem"><span class="coll">Personalización</span><h2 id="gCap" style="font-size:1.7rem"></h2>'
    +     '<div class="actions"><a class="btn wa" id="gWa" target="_blank" rel="noopener">Cotizar mi grabado</a></div>'
    +   '</div>'
    + '</div>';
  document.body.appendChild(lb);
  var gImg = lb.querySelector("#gImg"), gCap = lb.querySelector("#gCap"), gWa = lb.querySelector("#gWa");

  host.addEventListener("click", function(e){
    var fig = e.target.closest("figure"); if(!fig) return;
    gImg.src = fig.dataset.src; gImg.alt = fig.dataset.cap;
    gCap.textContent = fig.dataset.cap;
    gWa.href = window.waLink("Hola Casa Don Ramón, quiero cotizar un grabado personalizado: "+fig.dataset.cap+".");
    lb.classList.add("open"); document.body.classList.add("lock");
  });
  lb.addEventListener("click", function(e){ if(e.target.closest("[data-close]")){ lb.classList.remove("open"); document.body.classList.remove("lock"); } });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape"){ lb.classList.remove("open"); document.body.classList.remove("lock"); } });
})();
