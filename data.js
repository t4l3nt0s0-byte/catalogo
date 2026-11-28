/* ============================================================
   Casa Don Ramón · Detalles con Agave
   Catálogo de productos — fuente única de datos
   ============================================================ */
window.CATALOGO = {
  marca: {
    nombre: "Detalles con Agave",
    casa: "Tequilas y Mezcales Casa Don Ramón",
    whatsapp: "525526696555",
    whatsappVisible: "55 2669 6555",
    email: "Ilse.garrido@dontequila.com.mx",
    contacto: "Ilse Garrido",
    instagram: "DetallesconAgave.MX924908",
    instagramUrl: "https://www.instagram.com/detallesconagave.mx924908/",
    web: "https://t4l3nt0s0-byte.github.io/catalogo/",
    vigencia: "Precios de lista al público vigentes a partir del 15 de agosto de 2026 y sujetos a cambios. Consulta disponibilidad."
  },

  /* Orden de presentación: de la línea más exclusiva a la clásica */
  colecciones: [
    {
      id: "arte-legendario",
      nombre: "Arte Legendario de México",
      subtitulo: "Colección Elementos",
      resumen: "Seis expresiones de tequila añejo en botellas de autor decoradas a mano y rematadas en oro. Cada elemento, una fuerza de la naturaleza hecha ritual.",
      destacada: true,
      productos: [
        { slug:"tierra", nombre:"Tierra", vol:"750 ml", precio:6500, unidad:"botella", img:"elementos-tierra.png", tag:"Disponible únicamente sin personalizar",
          desc:"Tequila añejo de la Colección Elementos, con botella decorada en verde y acabados dorados." },
        { slug:"fuego", nombre:"Fuego", vol:"750 ml", precio:6500, unidad:"botella", img:"elementos-fuego.png", video:"showcase-fuego", tag:"Disponible únicamente sin personalizar",
          desc:"Tequila añejo de la Colección Elementos, con botella decorada en rojo y acabados dorados." },
        { slug:"eter", nombre:"Éter", vol:"750 ml", precio:6500, unidad:"botella", img:"elementos-eter.png", tag:"Disponible únicamente sin personalizar",
          desc:"Tequila añejo de la Colección Elementos, con botella decorada en negro y acabados dorados." },
        { slug:"alma", nombre:"Alma", vol:"750 ml", precio:6500, unidad:"botella", img:"elementos-alma.png", tag:"Disponible únicamente sin personalizar",
          desc:"Tequila añejo de la Colección Elementos, con botella decorada en blanco y acabados dorados." },
        { slug:"aire", nombre:"Aire", vol:"750 ml", precio:6500, unidad:"botella", img:"elementos-aire.png", tag:"Disponible únicamente sin personalizar",
          desc:"Tequila añejo de la Colección Elementos, con botella decorada en turquesa y acabados dorados." },
        { slug:"agua", nombre:"Agua", vol:"750 ml", precio:6500, unidad:"botella", img:"elementos-agua.png", tag:"Disponible únicamente sin personalizar",
          desc:"Tequila añejo de la Colección Elementos, con botella decorada en azul y acabados dorados." },
        { slug:"coleccion-elementos", nombre:"Colección Elementos completa", vol:"6 botellas de 750 ml", precio:30000, unidad:"colección", img:"elementos-coleccion.png", tag:"Disponible únicamente sin personalizar", destacado:true,
          desc:"Tierra, Fuego, Éter, Alma, Aire y Agua. El precio corresponde a la colección completa." }
      ]
    },
    {
      id: "swarovski",
      nombre: "Edición Limitada Swarovski®",
      subtitulo: "Cristalería de alta joyería",
      resumen: "Botellas engalanadas con cristales Swarovski® y tequilas de doble destilación. El brillo de la alta joyería al servicio del agave.",
      destacada: true,
      productos: [
        { slug:"swarovski-plata", nombre:"Plata", vol:"750 ml", precio:6500, unidad:"botella", img:"swarovski-plata.png",
          desc:"Botella adornada con 65 cristales Swarovski®. Tequila de doble destilación con perfil cítrico y mineral." },
        { slug:"swarovski-anejo", nombre:"Añejo", vol:"750 ml", precio:7500, unidad:"botella", img:"swarovski-anejo.png", video:"showcase-swarovski-anejo",
          desc:"Botella con cristales Swarovski® y tequila añejo amaderado, con frutos secos y especias." },
        { slug:"swarovski-extra-anejo", nombre:"Extra Añejo", vol:"750 ml", precio:8500, unidad:"botella", img:"swarovski-extra-anejo.png",
          desc:"Tequila de doble destilación añejado 36 meses en roble, en botella decorada con cristales Swarovski®." },
        { slug:"swarovski-25", nombre:"Extra Añejo 25 Aniversario", vol:"750 ml", precio:14000, unidad:"botella", img:"swarovski-25aniv.png", video:"showcase-swarovski-25", destacado:true,
          desc:"Botella decorada con 360 cristales Swarovski®. El tequila ofrece notas de vainilla, caramelo y especias." }
      ]
    },
    {
      id: "luis-miguel",
      nombre: "Edición Limitada Luis Miguel",
      subtitulo: "Botellas de colección en estuche",
      resumen: "Expresiones de colección presentadas en estuche, firmadas por una de las voces más reconocidas de México.",
      productos: [
        { slug:"lm-plata", nombre:"Plata", vol:"750 ml", precio:4220, unidad:"botella", img:"lm-plata.png",
          desc:"Edición de colección Luis Miguel, en presentación de vidrio con acabado plateado." },
        { slug:"lm-anejo", nombre:"Añejo", vol:"750 ml", precio:5220, unidad:"botella", img:"lm-anejo.png",
          desc:"Tequila añejo de la edición Luis Miguel, presentado en botella de colección." },
        { slug:"lm-extra-anejo", nombre:"Extra Añejo", vol:"750 ml", precio:6220, unidad:"botella", img:"lm-extra-anejo.png",
          desc:"Expresión extra añeja de la edición Luis Miguel, presentada en botella de colección." }
      ]
    },
    {
      id: "ceramica-lm",
      nombre: "Cerámica Luis Miguel",
      subtitulo: "Talavera firmada",
      resumen: "Cerámica blanca con motivos florales pintados a mano. La cocción lenta del agave realza su dulzura natural.",
      productos: [
        { slug:"ceramica-plata", nombre:"Plata", vol:"750 ml", precio:2700, unidad:"botella", img:"ceramica-plata.png",
          desc:"Cerámica blanca con motivos florales azules. La cocción lenta del agave realza su dulzura natural." },
        { slug:"ceramica-reposado", nombre:"Reposado", vol:"750 ml", precio:3200, unidad:"botella", img:"ceramica-reposado.png", video:"showcase-ceramica-reposado",
          desc:"Botella de cerámica blanca con motivos azules y amarillos, firmada por Luis Miguel." },
        { slug:"ceramica-anejo", nombre:"Añejo", vol:"750 ml", precio:3900, unidad:"botella", img:"ceramica-anejo.png",
          desc:"Botella de cerámica blanca con motivos florales azules y rojos, firmada por Luis Miguel." }
      ]
    },
    {
      id: "especial-lm",
      nombre: "Edición Especial Luis Miguel",
      subtitulo: "Añejo Dark",
      resumen: "Una expresión intensa y nocturna, de agave cocido y madera ahumada.",
      productos: [
        { slug:"anejo-dark", nombre:"Añejo Dark", vol:"750 ml", precio:3550, unidad:"botella", img:"especial-anejo-dark.png", tag:"Disponible únicamente sin personalizar",
          desc:"Botella oscura y notas de agave cocido, madera ahumada, almendra y ciruela." }
      ]
    },
    {
      id: "edicion-limitada",
      nombre: "Edición Limitada",
      subtitulo: "Vidrio de perfil redondeado",
      resumen: "Botellas de vidrio de líneas limpias y tapas metálicas, en tres expresiones del añejamiento.",
      productos: [
        { slug:"edlim-plata", nombre:"Plata", vol:"750 ml", precio:3300, unidad:"botella", img:"edlim-plata.png",
          desc:"Tequila transparente con tapa plateada y botella de vidrio de perfil redondeado." },
        { slug:"edlim-anejo", nombre:"Añejo", vol:"750 ml", precio:4100, unidad:"botella", img:"edlim-anejo.png",
          desc:"Tequila de tono ámbar en botella de vidrio con tapa dorada." },
        { slug:"edlim-extra-anejo", nombre:"Extra Añejo", vol:"750 ml", precio:4900, unidad:"botella", img:"edlim-extra-anejo.png",
          desc:"Botella de vidrio de perfil redondeado con tapa de tono cobrizo." }
      ]
    },
    {
      id: "platinium-lm",
      nombre: "Platinium Luis Miguel",
      subtitulo: "Monograma de autor",
      resumen: "La línea Platinium con monograma Luis Miguel, en cristalino de perfil suave.",
      productos: [
        { slug:"platinium-lm-plata", nombre:"Plata", vol:"700 ml", precio:708, unidad:"botella", img:"platinium-lm-plata.png",
          desc:"Tequila plata de 700 ml de la edición firmada Luis Miguel." },
        { slug:"platinium-lm-reposado-cristalino", nombre:"Reposado Cristalino", vol:"700 ml", precio:839, unidad:"botella", img:"platinium-lm-reposado-cristalino.png",
          desc:"Tequila reposado cristalino en botella de vidrio con monograma Luis Miguel." },
        { slug:"platinium-lm-anejo-cristalino", nombre:"Añejo Cristalino", vol:"700 ml", precio:983, unidad:"botella", img:"platinium-lm-anejo-cristalino.png",
          desc:"Edición con monograma Luis Miguel. Perfil suave con notas de madera y vainilla." }
      ]
    },
    {
      id: "platinium",
      nombre: "Platinium",
      subtitulo: "Botella facetada",
      resumen: "Perfiles frescos y cristalinos en botella cuadrada de vidrio facetado.",
      productos: [
        { slug:"platinium-plata", nombre:"Plata", vol:"700 ml", precio:595, unidad:"botella", img:"platinium-plata.png",
          desc:"Perfil fresco y cítrico, con notas de agave y un toque mineral." },
        { slug:"platinium-reposado-cristalino", nombre:"Reposado Cristalino", vol:"700 ml", precio:695, unidad:"botella", img:"platinium-reposado-cristalino.png",
          desc:"Reposado seis meses en roble americano y francés, con perfil aromático y cremoso." },
        { slug:"platinium-anejo-cristalino-700", nombre:"Añejo Cristalino", vol:"700 ml", precio:845, unidad:"botella", img:"platinium-anejo-cristalino-700.png", video:"showcase-platinium-anejo",
          desc:"Tequila añejo cristalino en botella cuadrada con tapa facetada." },
        { slug:"platinium-anejo-cristalino-175", nombre:"Añejo Cristalino", vol:"1.75 L", precio:1855, unidad:"botella", img:"platinium-anejo-cristalino-175.png",
          desc:"Formato de 1.75 L del Añejo Cristalino Platinium." }
      ]
    },
    {
      id: "punta-diamante",
      nombre: "Punta Diamante",
      subtitulo: "De la miniatura al gran formato",
      resumen: "Agave azul de los Altos de Jalisco en una gama que va de la miniatura de 50 ml a la botella de 750 ml, incluida la molienda en tahona de piedra volcánica.",
      productos: [
        { slug:"diamante-plata-50", nombre:"Plata", vol:"50 ml", precio:120, unidad:"botella", img:"diamante-plata-50.png",
          desc:"Miniatura de tequila plata." },
        { slug:"diamante-reposado-50", nombre:"Reposado", vol:"50 ml", precio:120, unidad:"botella", img:"diamante-reposado-50.png",
          desc:"Miniatura de tequila reposado de tono dorado." },
        { slug:"diamante-plata-200", nombre:"Plata", vol:"200 ml", precio:205, unidad:"botella", img:"diamante-plata-200.png",
          desc:"Formato compacto de tequila plata, con cuello azul." },
        { slug:"diamante-reposado-200", nombre:"Reposado", vol:"200 ml", precio:205, unidad:"botella", img:"diamante-reposado-200.png",
          desc:"Formato compacto de tequila reposado, de tono dorado." },
        { slug:"diamante-anejo-cristalino-200", nombre:"Añejo Cristalino", vol:"200 ml", precio:275, unidad:"botella", img:"diamante-anejo-cristalino-200.png",
          desc:"Formato compacto de añejo cristalino con acabado oscuro." },
        { slug:"diamante-plata-750", nombre:"Plata", vol:"750 ml", precio:355, unidad:"botella", img:"diamante-plata-750.png",
          desc:"Tequila plata de agave azul de los Altos de Jalisco, en botella estilizada." },
        { slug:"diamante-reposado-750", nombre:"Reposado", vol:"750 ml", precio:370, unidad:"botella", img:"diamante-reposado-750.png",
          desc:"Tequila reposado en botella alargada que deja ver el tono ámbar." },
        { slug:"diamante-plata-tahona-750", nombre:"Plata Tahona", vol:"750 ml", precio:550, unidad:"botella", img:"diamante-plata-tahona-750.png",
          desc:"El agave se muele con una tahona de piedra volcánica." },
        { slug:"diamante-anejo-cristalino-750", nombre:"Añejo Cristalino", vol:"750 ml", precio:630, unidad:"botella", img:"diamante-anejo-cristalino-750.png",
          desc:"Tequila añejo cristalino en botella estilizada con acabado oscuro." }
      ]
    },
    {
      id: "clasica",
      nombre: "Clásica",
      subtitulo: "Del ánfora de bolsillo a los 3 litros",
      resumen: "La línea de todos los días en agave azul, con formatos desde el ánfora de bolsillo hasta la presentación de 3 litros.",
      productos: [
        { slug:"clasica-plata-anfora", nombre:"Plata Ánfora", vol:"200 ml", precio:90, unidad:"botella", img:"clasica-plata-anfora.png", tag:"Disponible únicamente sin personalizar",
          desc:"Formato de bolsillo con botella tipo ánfora." },
        { slug:"clasica-reposado-anfora", nombre:"Reposado Ánfora", vol:"200 ml", precio:90, unidad:"botella", img:"clasica-reposado-anfora.png", tag:"Disponible únicamente sin personalizar",
          desc:"Formato de bolsillo tipo ánfora, de tono ámbar." },
        { slug:"clasica-plata-tamarindo", nombre:"Plata Tamarindo", vol:"750 ml", precio:300, unidad:"botella", img:"clasica-plata-tamarindo.png",
          desc:"Tequila plata con sabor a tamarindo y botella con etiqueta multicolor." },
        { slug:"clasica-reposado-750", nombre:"Reposado", vol:"750 ml", precio:345, unidad:"botella", img:"clasica-reposado-750.png",
          desc:"Tequila reposado de agave azul, en botella con tapa esférica." },
        { slug:"clasica-reposado-1l", nombre:"Reposado", vol:"1 L", precio:400, unidad:"botella", img:"clasica-reposado-1l.png",
          desc:"La presentación de un litro de la línea Clásica." },
        { slug:"clasica-plata-175", nombre:"Plata", vol:"1.75 L", precio:735, unidad:"botella", img:"clasica-plata-175.png",
          desc:"Tequila plata en formato de 1.75 L, con tapa esférica." },
        { slug:"clasica-reposado-175", nombre:"Reposado", vol:"1.75 L", precio:735, unidad:"botella", img:"clasica-reposado-175.png",
          desc:"Tequila reposado en formato de 1.75 L, con tapa esférica." },
        { slug:"clasica-reposado-3l", nombre:"Reposado", vol:"3 L", precio:1250, unidad:"botella", img:"clasica-reposado-3l.png",
          desc:"La presentación de 3 litros del reposado Clásico." }
      ]
    },
    {
      id: "mezcales",
      nombre: "Mezcales",
      subtitulo: "Salmiana y Espadín",
      resumen: "Mezcales de agave salmiana y espadín, para quien busca el humo y la tierra del maguey.",
      productos: [
        { slug:"mezcal-salmiana", nombre:"Salmiana", vol:"750 ml", precio:885, unidad:"botella", img:"mezcal-salmiana.png", tag:"Disponible únicamente sin personalizar",
          desc:"Mezcal joven de agave salmiana, presentado en botella clara." },
        { slug:"mezcal-espadin", nombre:"Espadín", vol:"750 ml", precio:935, unidad:"botella", img:"mezcal-espadin.png", tag:"Disponible únicamente sin personalizar",
          desc:"Mezcal de agave espadín, presentado en botella oscura." }
      ]
    }
  ],

  /* Galería del servicio de personalización / grabado */
  personalizacion: [
    { img:"galeria-aniversario.jpg", titulo:"Nombres y mensajes de aniversario" },
    { img:"galeria-pareja.jpg", titulo:"Dedicatorias e iniciales para pareja" },
    { img:"galeria-cumpleanos.jpg", titulo:"Grabado conmemorativo de cumpleaños" },
    { img:"galeria-platinium-msg.jpg", titulo:"Mensaje de cumpleaños en botella Platinium" },
    { img:"galeria-brindis.jpg", titulo:"Dedicatoria para un brindis especial" },
    { img:"galeria-recuerdos.jpg", titulo:"Recuerdos para boda, XV años, bautizo y primera comunión" },
    { img:"galeria-swarovski-anejo.jpg", titulo:"Edición Limitada Swarovski® Añejo" },
    { img:"galeria-swarovski-plata.jpg", titulo:"Edición Limitada Swarovski® Plata en estuche" },
    { img:"galeria-swarovski-extra.jpg", titulo:"Edición Limitada Swarovski® Extra Añejo" }
  ]
};
