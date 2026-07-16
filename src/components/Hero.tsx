"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Award, MapPin } from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* Fondo: gradiente suave + manchas de acuarela */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-aqua-50 via-cream to-cream" />
        <div className="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-aqua-200/45 blur-3xl" />
        <div className="absolute -right-20 top-1/3 h-[24rem] w-[24rem] rounded-full bg-lima-100/60 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-aqua-100/70 blur-3xl" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-aqua-200 bg-white/70 py-2 pl-2 pr-4 backdrop-blur"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lima-500">
              <Award className="h-3.5 w-3.5 text-ink" aria-hidden />
            </span>
            <span className="text-xs font-medium text-aqua-700">
              Top Injector Society 2026 · Galderma
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-balance font-serif text-5xl font-light leading-[1.04] text-aqua-900 sm:text-6xl lg:text-7xl"
          >
            Medicina estética
            <br />
            <span className="italic text-aqua-600">con criterio médico</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-lg text-balance text-lg leading-relaxed text-aqua-700"
          >
            Tratamientos faciales, bioestimuladores de colágeno y depilación
            láser en Medellín. Resultados naturales, diseñados para tu rostro —
            no para un molde.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Agenda tu valoración
            </a>
            <a href="#servicios" className="btn-ghost">
              Ver tratamientos
            </a>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 flex items-center gap-2 text-sm text-aqua-700"
          >
            <MapPin className="h-4 w-4 shrink-0" aria-hidden />
            4 sedes en Medellín · Bello · Sabaneta · Belén
          </motion.p>
        </motion.div>

        {/* Foto */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/60 shadow-2xl shadow-aqua-900/15">
            <Image
              src="/images/hero.jpg"
              alt="Paciente de Acuarela Belleza y Salud tras un tratamiento facial"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="scale-[1.35] object-cover object-[52%_28%] lg:scale-[1.6] lg:object-[54%_26%]"
            />
            {/* La foto original es gris azulada: este tinte la lleva al turquesa del logo. */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-aqua-900/55 via-aqua-800/10 to-transparent mix-blend-multiply"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-tr from-aqua-500/30 to-lima-300/15"
            />

            <p className="absolute inset-x-6 bottom-6 font-serif text-2xl font-light italic leading-snug text-white drop-shadow-sm sm:text-[1.75rem]">
              “{site.tagline}”
            </p>
          </div>

          {/* Métricas */}
          <motion.dl
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.6 }}
            className="absolute -bottom-6 left-1/2 grid w-[88%] -translate-x-1/2 grid-cols-3 gap-2 rounded-2xl border border-aqua-100 bg-white/95 px-5 py-4 shadow-xl shadow-aqua-900/10 backdrop-blur"
          >
            {[
              { k: "4", v: "sedes" },
              { k: "2026", v: "Top Injector" },
              { k: "100%", v: "criterio médico" },
            ].map((s) => (
              <div key={s.v} className="text-center">
                <dt className="font-serif text-2xl leading-none text-aqua-800">
                  {s.k}
                </dt>
                <dd className="mt-1.5 text-[10px] leading-tight text-aqua-700">
                  {s.v}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>
    </section>
  );
}
