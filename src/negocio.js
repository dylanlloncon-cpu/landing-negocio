// Todo el contenido del negocio vive aquí.
// Para usar esta landing con otro cliente, basta con editar este archivo.

export const negocio = {
  nombre: 'Amasandería Doña Rosa',
  rubro: 'Amasandería',
  lema: 'Pan amasado en Maipú, recién salido del horno tres veces al día.',
  descripcion:
    'Marraquetas, hallullas, pan amasado y empanadas hechos a mano cada mañana. Desde 1994 en la misma esquina.',
  // Número ficticio de demostración (formato internacional, sin + ni espacios)
  whatsapp: '56900000000',
  mensajeWhatsapp: 'Hola Doña Rosa, quiero hacer un pedido:',
  direccion: 'Av. Pajaritos 1234, Maipú, Región Metropolitana',
  mapaQuery: 'Plaza de Maipú, Maipú, Chile',
  telefonoVisible: '+56 9 0000 0000',

  // Horas en que sale pan del horno (formato 24 h)
  hornadas: ['07:00', '12:00', '18:00'],

  // Precio en CLP. "unidad" se muestra junto al precio.
  productos: [
    { nombre: 'Marraqueta', precio: 2600, unidad: 'kilo', pizarra: true },
    { nombre: 'Hallulla', precio: 2600, unidad: 'kilo', pizarra: true },
    { nombre: 'Pan amasado', precio: 350, unidad: 'unidad', pizarra: true },
    { nombre: 'Coliza', precio: 2800, unidad: 'kilo', pizarra: false },
    { nombre: 'Empanada de pino', precio: 2200, unidad: 'unidad', pizarra: true },
    { nombre: 'Empanada de queso', precio: 1500, unidad: 'unidad', pizarra: false },
    { nombre: 'Sopaipillas', precio: 250, unidad: 'unidad', pizarra: false },
    { nombre: 'Kuchen de manzana', precio: 9500, unidad: 'entero', pizarra: false },
  ],

  // Encargos para eventos
  encargos: [
    'Empanadas de cóctel por cientos',
    'Pan amasado para asados y cumpleaños',
    'Kuchen y tortas por encargo con 48 h de anticipación',
  ],

  // 0 = domingo ... 6 = sábado. null = cerrado
  horario: [
    { dia: 'Domingo', abre: '08:00', cierra: '14:00' },
    { dia: 'Lunes', abre: '06:30', cierra: '21:00' },
    { dia: 'Martes', abre: '06:30', cierra: '21:00' },
    { dia: 'Miércoles', abre: '06:30', cierra: '21:00' },
    { dia: 'Jueves', abre: '06:30', cierra: '21:00' },
    { dia: 'Viernes', abre: '06:30', cierra: '21:30' },
    { dia: 'Sábado', abre: '07:00', cierra: '21:30' },
  ],
};
