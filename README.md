# Acuarela Belleza y Salud — Landing de conversión

Landing page de una sola página para [Acuarela Belleza y Salud](https://www.acuarelabelleza.com/),
IPS de medicina estética y depilación láser en Medellín (4 sedes).

**Meta única:** que el visitante agende su valoración. Todos los CTA llevan a WhatsApp
con un mensaje prellenado según el contexto (servicio o sede desde donde se hace clic).

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** — paleta derivada del logo (ver abajo)
- **Framer Motion** (animaciones) + **Lenis** (smooth scroll)
- **lucide-react** (iconos)
- Sin base de datos ni backend: la página es 100% estática.

## Correr en local

```bash
npm install
cp .env.example .env.local   # opcional
npm run dev                  # http://localhost:3000
```

Otros comandos:

```bash
npm run build   # build de producción
npm start       # servir el build
npm run lint
```

## Paleta

Los colores no son inventados: se muestrearon del logo (`public/brand/isotipo.png`) y
las escalas se generaron desde esos dos anclajes, validando cada tono contra WCAG AA.

| Token | Anclaje | Rol |
| --- | --- | --- |
| `aqua-*` | `#6dcbd9` — turquesa del isotipo | Color base: títulos, fondos oscuros, texto |
| `lima-*` | `#6fc33e` — verde de la hoja | Acento y botones de CTA |
| `cream` / `ink` | `#fbfaf7` / `#22271f` | Neutros |

**Los botones CTA usan `bg-lima-500` con `text-ink`, no texto blanco.** El lima vivo del
logo contra blanco da 2.2:1 (ilegible); contra `ink` da 6.9:1. Por eso el botón conserva
el verde real de la marca en vez de una versión oscurecida y apagada. Que sea verde
además refuerza el destino: todos los CTA abren WhatsApp.

Sobre fondos claros el texto usa `aqua-700` o más oscuro (`aqua-600` solo en títulos
grandes, donde aplica el umbral AA de texto grande). Sobre los fondos oscuros
(`aqua-800`/`aqua-900` en Confianza y el footer) se usan los tonos claros `aqua-100/200/300`
y `lima-200/300`.

## Configuración

Toda la información editable vive en 3 archivos, sin tocar componentes:

| Archivo | Contiene |
| --- | --- |
| `src/lib/site.ts` | Teléfonos, WhatsApp, redes, horarios, propósito, año de fundación |
| `src/data/servicios.ts` | Los 8 tratamientos: copy, beneficios, duración, sesiones, imagen |
| `src/data/sedes.ts` | Las 4 sedes: dirección, piso, horario, teléfono, link a Maps |

Los años de trayectoria se calculan solos a partir de `fundacion: 2018`.

### Variables de entorno

| Variable | Requerida | Descripción |
| --- | --- | --- |
| `NEXT_PUBLIC_LEAD_WEBHOOK` | No | Endpoint que recibe los leads del formulario (Formspree, n8n, Make…). |

El formulario tiene doble red de seguridad:

1. **Sin webhook configurado** → abre WhatsApp con el mensaje prellenado.
2. **Con webhook, pero falla el POST** → también cae a WhatsApp.

Así el lead nunca se pierde. El webhook recibe un JSON:

```json
{
  "nombre": "...",
  "telefono": "...",
  "servicio": "...",
  "sede": "...",
  "mensaje": "texto ya formateado",
  "origen": "landing"
}
```

## Desplegar en Vercel

1. Sube el repo a GitHub.
2. En [vercel.com/new](https://vercel.com/new) importa el repositorio.
   Vercel detecta Next.js solo — no hay que tocar la configuración del build.
3. Si vas a usar webhook, agrega `NEXT_PUBLIC_LEAD_WEBHOOK` en
   **Settings → Environment Variables** y vuelve a desplegar.

Alternativa por CLI:

```bash
npx vercel        # preview
npx vercel --prod # producción
```

## Contenido e imágenes

El texto y las imágenes se extrajeron de acuarelabelleza.com (home, `/quienes-somos/`,
`/nuestras-sedes/` y las 8 páginas de servicio). Las imágenes viven en `public/` y las
sirve `next/image`, que las convierte a WebP automáticamente — la foto del hero baja de
57 KB a ~10 KB, y la de hidrafacial de 274 KB a ~17 KB.

### Pendientes de contenido

- **Watermark:** las fotos de servicio traen la "A" de Acuarela incrustada en el JPG.
  Conviene pedir los originales limpios al cliente.
- **Horarios en conflicto:** la home publica horario administrativo
  (lun–jue 9–1 / 2:30–6) y `/nuestras-sedes/` publica horarios de sede distintos
  (8–8, 10–7, 10–9, 10–8). Aquí se muestran los de cada sede en su tarjeta y el
  administrativo en el footer, pero hay que confirmar cuál es el correcto.
- **Teléfonos:** conviven el WhatsApp general (301 777 7717), el fijo (604 320 7324)
  y el de sedes (304 400 0909). Los tres están en la web actual.
- **Pacientes atendidas:** la clínica no publica la cifra. Si la dan, es un buen dato
  para la sección de confianza.
