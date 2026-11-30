import bd, { RUTA_BD, asegurarEsquema } from "./conexion.js";

const PRODUCTOS_INICIALES = [
  {
    nombre: "Bombillo LED 9 W",
    categoria: "iluminacion",
    precio: 8900,
    potenciaVieja: 60,
    potenciaNueva: 9,
    horasDia: 5,
    descripcion: "Alumbra igual que uno incandescente de 60 W y gasta mucho menos.",
    caracteristicas: ["Dura unas 15.000 horas", "Casi no se calienta", "Luz cálida o blanca"]
  },
  {
    nombre: "Bombillo LED 12 W",
    categoria: "iluminacion",
    precio: 12500,
    potenciaVieja: 100,
    potenciaNueva: 12,
    horasDia: 5,
    descripcion: "Da la luz de un bombillo de 100 W para salas y cocinas.",
    caracteristicas: ["Dura unas 15.000 horas", "Luz más potente", "Enciende al instante"]
  },
  {
    nombre: "Panel LED 18 W",
    categoria: "iluminacion",
    precio: 28000,
    potenciaVieja: 36,
    potenciaNueva: 18,
    horasDia: 6,
    descripcion: "Reemplaza el tubo fluorescente con una luz pareja y sin parpadeo.",
    caracteristicas: ["Luz uniforme", "Diseño delgado", "Sin parpadeo"]
  },
  {
    nombre: "Air fryer 1500 W",
    categoria: "cocina",
    precio: 289000,
    potenciaVieja: 2000,
    potenciaNueva: 1500,
    horasDia: 0.5,
    descripcion: "Cocina con aire caliente y sin aceite, y calienta más rápido que un horno.",
    caracteristicas: ["Cocina sin aceite", "Calienta rápido", "Fácil de limpiar"]
  },
  {
    nombre: "Olla multifuncional 1000 W",
    categoria: "cocina",
    precio: 259000,
    potenciaVieja: 1800,
    potenciaNueva: 1000,
    horasDia: 1,
    descripcion: "Cocina a presión y programable: lentejas y fríjoles en menos tiempo.",
    caracteristicas: ["Cocción a presión", "Programable", "Capacidad de 5,5 litros"]
  },
  {
    nombre: "Nevera inverter",
    categoria: "refrigeracion",
    precio: 1890000,
    potenciaVieja: 90,
    potenciaNueva: 35,
    horasDia: 24,
    descripcion: "Su compresor inverter ajusta la potencia y gasta menos que una nevera vieja.",
    caracteristicas: ["Compresor inverter", "Funciona más silenciosa", "Etiqueta energética A"]
  },
  {
    nombre: "Ventilador DC 30 W",
    categoria: "refrigeracion",
    precio: 189000,
    potenciaVieja: 60,
    potenciaNueva: 30,
    horasDia: 8,
    descripcion: "Su motor DC mueve el mismo aire con la mitad de la energía.",
    caracteristicas: ["Motor DC eficiente", "Varias velocidades", "Muy silencioso"]
  },
  {
    nombre: "Portátil eficiente 45 W",
    categoria: "oficina",
    precio: 2200000,
    potenciaVieja: 250,
    potenciaNueva: 45,
    horasDia: 6,
    descripcion: "Reemplaza un computador de escritorio: más moderno, portátil y con batería.",
    caracteristicas: ["Batería de varias horas", "Pantalla integrada", "Carga rápida"]
  }
];

function crearBaseDeDatos() {
  asegurarEsquema();

  const { total } = bd.prepare("SELECT COUNT(*) AS total FROM productos").get();

  if (total === 0) {
    const insertar = bd.prepare(`
      INSERT INTO productos (
        nombre,
        categoria,
        precio,
        potencia_vieja,
        potencia_nueva,
        horas_dia,
        descripcion,
        caracteristicas
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const producto of PRODUCTOS_INICIALES) {
      insertar.run(
        producto.nombre,
        producto.categoria,
        producto.precio,
        producto.potenciaVieja,
        producto.potenciaNueva,
        producto.horasDia,
        producto.descripcion,
        JSON.stringify(producto.caracteristicas)
      );
    }

    console.log(
      `Base de datos creada en ${RUTA_BD} con ${PRODUCTOS_INICIALES.length} productos iniciales.`
    );
  } else {
    console.log(
      `La base de datos en ${RUTA_BD} ya existe y tiene ${total} productos registrados.`
    );
  }
}

crearBaseDeDatos();
