/** Datos institucionales extraídos de acuarelabelleza.com */

const FUNDACION = 2018;

export const site = {
  name: "Acuarela Belleza y Salud",
  tagline: "Descubre todo tu potencial, tú lo mereces",
  proposito: "Acompañar tu sueño de verte y sentirte bien",
  descripcion:
    "IPS que ofrece servicios seguros de medicina estética, depilación láser diodo y cosmetología.",
  fundacion: FUNDACION,
  anios: new Date().getFullYear() - FUNDACION,
  colaboradores: "+80",
  premio: "Top Injector Society 2026 · Galderma",
  whatsapp: "573017777717",
  whatsappDisplay: "+57 301 777 7717",
  telefono: "6043207324",
  telefonoDisplay: "(604) 320 7324",
  telefonoSedes: "3044000909",
  telefonoSedesDisplay: "304 400 0909",
  /** Horario de atención administrativa publicado en la home. */
  horariosAdmin: [
    { dias: "Lunes a jueves", horas: "9:00 a.m. – 1:00 p.m. / 2:30 p.m. – 6:00 p.m." },
    { dias: "Viernes y sábado", horas: "10:00 a.m. – 2:00 p.m." },
  ],
  redes: {
    instagram: "https://www.instagram.com/acuarelabellezaysalud",
    facebook: "https://www.facebook.com/acuarelabellezaysalud",
    tiktok: "https://www.tiktok.com/@acuarelabellezaysalud",
    youtube: "https://www.youtube.com/@acuarelabellezaysalud",
  },
} as const;

/** Construye el link de WhatsApp con mensaje prellenado. */
export function whatsappUrl(mensaje?: string) {
  const texto =
    mensaje ?? "Hola, quiero agendar mi valoración en Acuarela Belleza y Salud.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;
}
