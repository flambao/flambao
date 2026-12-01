// ═══════════════════════════════════════════════════════════════
//  PERSONAS SENTADAS EN LAS MESAS DE UMUSIC  (lo usan unit-table.html y mesas.html)
//  · FOTOS: la foto de cada persona, por nombre en minúsculas.
//  · MESAS: una caja por mesa. dia / hora iguales que en la landing (ej. 'Miércoles, 18 de noviembre' y '20:00').
//    Si ninguna coincide, se usa la primera mesa de esa categoría.
// ═══════════════════════════════════════════════════════════════
  window.UM_FOTOS = {
    'fran': '../fotos/personas/fran.jpg',
    'jose luis': '../fotos/personas/jose-luis.jpg',
    'angeles': '../fotos/personas/angeles.jpg',
    'julio': '../fotos/personas/julio.jpg',
    'marta': '../fotos/personas/marta.jpg',
    'joaquin': '../fotos/personas/joaquin.jpg',
    'miguel alvaro': '../fotos/personas/miguel-alvaro.jpg',
    'anina': '../fotos/personas/anina.jpg',
    'manuel': '../fotos/personas/manuel.jpg',
    'maria': '../fotos/personas/maria.jpg',
    'olga': '../fotos/personas/olga.jpg',
    'guillermo': '../fotos/personas/guillermo.jpg',
    'ale': '../fotos/personas/ale.jpg',
    'ana': '../fotos/personas/ana.jpg',
    'carlos272': '../fotos/personas/carlos272.jpg',
    'jacobo': '../fotos/personas/jacobo.jpg',
    'benja': '../fotos/personas/benja.jpg',
    'david': '../fotos/personas/david.jpg',
    'francesca': '../fotos/personas/francesca.jpg',
    'natalia': '../fotos/personas/natalia.jpg',
    'bea': '../fotos/personas/bea.jpg',
    'magali': '../fotos/personas/magali.jpg',
    'oscar': '../fotos/personas/oscar.jpg',
    'adriana': '../fotos/personas/adriana.jpg',
  };

  window.UM_MESAS = [

    // ┌──────────────────────────────────────────────────────────┐
    // │ CONOCER GENTE NUEVA · MESA 1                             │
    // └──────────────────────────────────────────────────────────┘
    { categoria: 'Conocer Gente Nueva', dia: 'Viernes, 13 de noviembre', hora: '14:00', sentados: [
        { nombre: 'Fran', foto: '' },
        { nombre: 'Anina', foto: '' },
        { nombre: 'José Luis', foto: '' },
        { nombre: 'Ana', foto: '' },
    ]},

    // ┌──────────────────────────────────────────────────────────┐
    // │ CONOCER GENTE NUEVA · MESA 2                             │
    // └──────────────────────────────────────────────────────────┘
    { categoria: 'Conocer Gente Nueva', dia: 'Miércoles, 18 de noviembre', hora: '20:00', sentados: [
        { nombre: 'Olga', foto: '' },
        { nombre: 'Joaquín', foto: '' },
        { nombre: 'Bea', foto: '' },
        { nombre: 'Carlos272', foto: '' },
    ]},

    // ┌──────────────────────────────────────────────────────────┐
    // │ NEGOCIOS · MESA 1                                        │
    // └──────────────────────────────────────────────────────────┘
    { categoria: 'Negocios', dia: 'Miércoles, 11 de noviembre', hora: '14:00', sentados: [
        { nombre: 'Fran', foto: '' },
        { nombre: 'Olga', foto: '' },
        { nombre: 'Oscar', foto: '' },
        { nombre: 'María', foto: '' },
    ]},

    // ┌──────────────────────────────────────────────────────────┐
    // │ NEGOCIOS · MESA 2                                        │
    // └──────────────────────────────────────────────────────────┘
    { categoria: 'Negocios', dia: 'Jueves, 19 de noviembre', hora: '14:00', sentados: [
        { nombre: 'Anina', foto: '' },
        { nombre: 'Joaquín', foto: '' },
        { nombre: 'Magali', foto: '' },
        { nombre: 'Julio', foto: '' },
    ]},

    // ┌──────────────────────────────────────────────────────────┐
    // │ ABIERTO AL AMOR · MESA 1                                 │
    // └──────────────────────────────────────────────────────────┘
    { categoria: 'Abierto al Amor', dia: 'Jueves, 12 de noviembre', hora: '20:00', sentados: [
        { nombre: 'José Luis', foto: '' },
        { nombre: 'Bea', foto: '' },
        { nombre: 'Benja', foto: '' },
        { nombre: 'Angeles', foto: '' },
    ]},

    // ┌──────────────────────────────────────────────────────────┐
    // │ ABIERTO AL AMOR · MESA 2                                 │
    // └──────────────────────────────────────────────────────────┘
    { categoria: 'Abierto al Amor', dia: 'Viernes, 20 de noviembre', hora: '20:00', sentados: [
        { nombre: 'Ana', foto: '' },
        { nombre: 'Carlos272', foto: '' },
        { nombre: 'Adriana', foto: '' },
        { nombre: 'Jacobo', foto: '' },
    ]},

    // ┌──────────────────────────────────────────────────────────┐
    // │ NUEVOS COMIENZOS · MESA 1                                │
    // └──────────────────────────────────────────────────────────┘
    { categoria: 'Nuevos Comienzos', dia: 'Miércoles, 11 de noviembre', hora: '20:00', sentados: [
        { nombre: 'Oscar', foto: '' },
        { nombre: 'Magali', foto: '' },
        { nombre: 'Benja', foto: '' },
        { nombre: 'Adriana', foto: '' },
    ]},

    // ┌──────────────────────────────────────────────────────────┐
    // │ NUEVOS COMIENZOS · MESA 2                                │
    // └──────────────────────────────────────────────────────────┘
    { categoria: 'Nuevos Comienzos', dia: 'Viernes, 13 de noviembre', hora: '20:00', sentados: [
        { nombre: 'María', foto: '' },
        { nombre: 'Julio', foto: '' },
        { nombre: 'Angeles', foto: '' },
        { nombre: 'Jacobo', foto: '' },
    ]},

  ];
