/**
 * Contenido extraído de las páginas de servicio de acuarelabelleza.com.
 * Los textos conservan las cifras publicadas por la clínica (duración, sesiones).
 */

export type Servicio = {
  slug: string;
  nombre: string;
  categoria: Categoria;
  titular: string;
  descripcion: string;
  beneficios: string[];
  duracion: string;
  sesiones: string;
  zonas: string;
  imagen: string;
};

export type Categoria =
  | "Rejuvenecimiento facial"
  | "Bioestimuladores de colágeno"
  | "Depilación láser"
  | "Corporal";

export const categorias: Categoria[] = [
  "Rejuvenecimiento facial",
  "Bioestimuladores de colágeno",
  "Depilación láser",
  "Corporal",
];

export const servicios: Servicio[] = [
  {
    slug: "botox",
    nombre: "Botox",
    categoria: "Rejuvenecimiento facial",
    titular: "Rejuvenecimiento facial seguro y natural",
    descripcion:
      "Uno de los tratamientos estéticos más efectivos para suavizar las líneas de expresión, relajando los músculos que las producen.",
    beneficios: [
      "Suaviza arrugas y líneas de expresión de manera natural",
      "Previene la formación de nuevas arrugas",
      "Procedimiento rápido y sin incapacidad",
      "Efecto temporal y reversible",
    ],
    duracion: "4 a 6 meses",
    sesiones: "Sesión única",
    zonas: "Frente, entrecejo, patas de gallina, líneas peribucales y más",
    imagen: "/images/botox.jpg",
  },
  {
    slug: "sculptra",
    nombre: "Sculptra",
    categoria: "Bioestimuladores de colágeno",
    titular: "Rejuvenece tu piel desde el interior",
    descripcion:
      "Bioestimulación con ácido poli-L-láctico que estimula la producción natural de colágeno. No es un relleno: restaura la estructura de la piel.",
    beneficios: [
      "Estimula la producción de colágeno natural",
      "Efecto progresivo, sin cambios abruptos en la expresión",
      "Restaura la estructura de la piel desde adentro",
    ],
    duracion: "Hasta 24 meses",
    sesiones: "2 a 3 sesiones cada 4–6 semanas",
    zonas: "Rostro, glúteos, brazos, muslos y manos",
    imagen: "/images/sculptra.jpg",
  },
  {
    slug: "hidrafacial",
    nombre: "Hidrafacial",
    categoria: "Rejuvenecimiento facial",
    titular: "Limpieza, hidratación y rejuvenecimiento en un solo paso",
    descripcion:
      "Combina limpieza profunda, exfoliación, extracción de impurezas, hidratación y antioxidantes en una sola sesión de 30 a 45 minutos.",
    beneficios: [
      "Limpia profundamente los poros sin irritación",
      "Hidratación intensa: piel suave y radiante",
      "Reduce arrugas, líneas de expresión y manchas",
      "Resultados visibles desde la primera sesión",
    ],
    duracion: "2 a 4 semanas",
    sesiones: "Una sesión al mes",
    zonas: "Rostro",
    imagen: "/images/hidrafacial.jpg",
  },
  {
    slug: "laser-co2",
    nombre: "Láser CO2",
    categoria: "Rejuvenecimiento facial",
    titular: "Rejuvenecimiento profundo para una piel renovada",
    descripcion:
      "Láser CO2 fraccionado que rejuvenece la piel, reduce cicatrices, manchas y arrugas, y estimula colágeno sin cirugía.",
    beneficios: [
      "Rejuvenecimiento facial sin cirugía",
      "Estimula el colágeno y mejora la firmeza",
      "Reduce cicatrices, arrugas y manchas",
      "Tono más uniforme desde la primera sesión",
    ],
    duracion: "Regeneración completa hasta 3 meses",
    sesiones: "1 a 3 sesiones cada 4–6 semanas",
    zonas: "Rostro, cuello, escote y manos",
    imagen: "/images/laser-co2.jpg",
  },
  {
    slug: "nctf",
    nombre: "NCTF",
    categoria: "Rejuvenecimiento facial",
    titular: "Nutrición celular para una piel radiante",
    descripcion:
      "Mesoterapia facial que rejuvenece, hidrata y mejora la calidad de la piel desde el interior mediante bioestimulación.",
    beneficios: [
      "Hidrata profundamente y mejora la luminosidad",
      "Reduce líneas finas y signos de envejecimiento",
      "Aporta firmeza y elasticidad",
      "Repara daños por estrés y contaminación",
    ],
    duracion: "6 a 12 meses",
    sesiones: "3 a 5 sesiones cada 2–4 semanas",
    zonas: "Rostro, cuello, escote y manos",
    imagen: "/images/nctf.jpg",
  },
  {
    slug: "skin-booster",
    nombre: "Skin Booster",
    categoria: "Bioestimuladores de colágeno",
    titular: "Hidratación, luminosidad y firmeza en un solo tratamiento",
    descripcion:
      "Hidratación profunda con ácido hialurónico de baja densidad para mejorar la calidad de la piel desde el interior.",
    beneficios: [
      "Hidrata profundamente desde el interior",
      "Estimula colágeno y elastina",
      "Piel más luminosa y uniforme",
      "Disminuye líneas finas y arrugas superficiales",
    ],
    duracion: "6 a 12 meses",
    sesiones: "2 a 4 sesiones cada 4–6 semanas",
    zonas: "Rostro, cuello, escote y manos",
    imagen: "/images/skin-booster.jpg",
  },
  {
    slug: "depilacion-laser-diodo",
    nombre: "Depilación láser diodo",
    categoria: "Depilación láser",
    titular: "Adiós al vello, hola a una piel suave",
    descripcion:
      "Tecnología de diodo para eliminar el vello de forma efectiva y duradera, con sesiones cortas y menos molestas que la cera.",
    beneficios: [
      "Elimina el vello hasta en un 90%",
      "Piel suave, sin irritaciones ni vellos encarnados",
      "Sesiones cortas, rápidas y seguras",
      "Reduce pigmentación y foliculitis",
    ],
    duracion: "Mantenimiento anual",
    sesiones: "6 a 10 sesiones",
    zonas: "Corporal, facial e íntima",
    imagen: "/images/depilacion-laser-diodo.jpg",
  },
  {
    slug: "micropigmentacion-cejas",
    nombre: "Micropigmentación de cejas",
    categoria: "Corporal",
    titular: "Cejas perfectas y definidas por más tiempo",
    descripcion:
      "Procedimiento semipermanente que define, rellena y mejora la forma de las cejas con un acabado natural y simétrico.",
    beneficios: [
      "Corrige asimetrías y rellena zonas despobladas",
      "Aporta definición y estructura a la mirada",
      "Ahorra tiempo en la rutina de maquillaje",
      "Resultados personalizados según tu rostro",
    ],
    duracion: "1 a 2 años",
    sesiones: "Retoque a los 30–45 días",
    zonas: "Cejas",
    imagen: "/images/micropigmentacion-cejas.jpg",
  },
];
