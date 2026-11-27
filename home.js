/* ============================================================
   Home: grid de colecciones destacadas
   ============================================================ */
(function(){
  var host = document.getElementById("homeCollections");
  if(!host) return;
  var IMG = "";

  // selección curada para la portada (imagen representativa + distintivo)
  var featured = [
    {id:"arte-legendario", img:"elementos-fuego.png",         tier:"Edición de autor"},
    {id:"swarovski",       img:"swarovski-25aniv.png",        tier:"Alta joyería"},
    {id:"luis-miguel",     img:"lm-anejo.png",                tier:"Firma de colección"},
    {id:"ceramica-lm",     img:"ceramica-reposado.png",       tier:"Talavera"},
    {id:"punta-diamante",  img:"diamante-plata-750.png",      tier:"Agave de los Altos"},
    {id:"mezcales",        img:"mezcal-espadin.png",          tier:"Maguey"}
  ];
  var byId = {};
  window.CATALOGO.colecciones.forEach(function(c){ byId[c.id]=c; });

  host.innerHTML = featured.map(function(f, i){
    var col = byId[f.id]; if(!col) return "";
    return (
      '<a class="coll-card" href="catalogo.html#'+col.id+'" data-reveal data-delay="'+((i%3)+1)+'">'
      + '<span class="coll-card__img"><img src="'+IMG+f.img+'" alt="'+col.nombre+'" loading="lazy"></span>'
      + '<span class="tier">'+f.tier+'</span>'
      + '<span class="sub">'+(col.subtitulo||"")+'</span>'
      + '<h3>'+col.nombre+'</h3>'
      + '<p>'+col.resumen+'</p>'
      + '<span class="go">Ver colección <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h16M14 6l6 6-6 6"/></svg></span>'
      + '</a>'
    );
  }).join("");
  if(window.observeReveals) window.observeReveals(host);
})();
