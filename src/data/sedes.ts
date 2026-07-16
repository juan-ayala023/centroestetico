/** Datos extraídos de acuarelabelleza.com/nuestras-sedes/ */

export type Sede = {
  slug: string;
  nombre: string;
  zona: string;
  direccion: string;
  piso: string;
  horario: string;
  telefono: string;
  mapsUrl: string;
};

export const sedes: Sede[] = [
  {
    slug: "fabricato",
    nombre: "Sede Fabricato",
    zona: "Bello",
    direccion: "Parque Fabricato, local 2346",
    piso: "Piso 2",
    horario: "8:00 a.m. – 8:00 p.m.",
    telefono: "3044000909",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Acuarela+Belleza+y+Salud+Parque+Fabricato+Bello",
  },
  {
    slug: "aves-maria",
    nombre: "Sede Aves María",
    zona: "Sabaneta",
    direccion: "Aves María, local 224",
    piso: "Piso 2",
    horario: "10:00 a.m. – 7:00 p.m.",
    telefono: "3044000909",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Acuarela+Belleza+y+Salud+Aves+Maria+Sabaneta",
  },
  {
    slug: "arkadia",
    nombre: "Sede Arkadia",
    zona: "Belén",
    direccion: "Centro Comercial Arkadia, local 0329",
    piso: "Piso 3",
    horario: "10:00 a.m. – 9:00 p.m.",
    telefono: "3044000909",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Acuarela+Belleza+y+Salud+Centro+Comercial+Arkadia+Medellin",
  },
  {
    slug: "florida",
    nombre: "Sede Florida",
    zona: "Medellín",
    direccion: "Florida Parque Comercial, Etapa 2, locales 02001 – 02003",
    piso: "Piso 2",
    horario: "10:00 a.m. – 8:00 p.m.",
    telefono: "3044000909",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Acuarela+Belleza+y+Salud+Florida+Parque+Comercial+Medellin",
  },
];
