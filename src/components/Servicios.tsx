"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Repeat, ArrowUpRight } from "lucide-react";
import { servicios, categorias, type Categoria } from "@/data/servicios";
import { whatsappUrl } from "@/lib/site";
import Reveal from "./Reveal";

type Filtro = "Todos" | Categoria;
const filtros: Filtro[] = ["Todos", ...categorias];

export default function Servicios() {
  const [filtro, setFiltro] = useState<Filtro>("Todos");

  const visibles =
    filtro === "Todos"
      ? servicios
      : servicios.filter((s) => s.categoria === filtro);

  return (
    <section id="servicios" className="scroll-mt-24 bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Tratamientos</p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-light leading-tight text-aqua-900 sm:text-5xl">
            Cada rostro pide un plan{" "}
            <span className="italic text-aqua-600">distinto</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-aqua-700">
            Estos son nuestros tratamientos más solicitados. El plan y la dosis
            se definen siempre después de una valoración profesional.
          </p>
        </Reveal>

        {/* Filtros */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2">
            {filtros.map((f) => (
              <button
                key={f}
                onClick={() => setFiltro(f)}
                aria-pressed={filtro === f}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  filtro === f
                    ? "border-aqua-700 bg-aqua-700 text-white"
                    : "border-aqua-200 bg-white text-aqua-700 hover:border-aqua-400 hover:text-aqua-800"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibles.map((s, i) => (
            <motion.article
              key={s.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: (i % 4) * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-aqua-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-aqua-900/10"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={s.imagen}
                  alt={`Tratamiento de ${s.nombre} en Acuarela Belleza y Salud`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-aqua-900/85 via-aqua-900/25 to-transparent"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-aqua-600/15 mix-blend-multiply"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-aqua-700 backdrop-blur">
                  {s.categoria}
                </span>

                <div className="absolute inset-x-4 bottom-4">
                  <h3 className="font-serif text-2xl font-light leading-tight text-white">
                    {s.nombre}
                  </h3>
                  <p className="mt-1 text-[11px] leading-snug text-white/80">
                    {s.titular}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[13px] leading-relaxed text-aqua-700">
                  {s.descripcion}
                </p>

                <dl className="mt-4 space-y-2 border-t border-aqua-100 pt-4 text-[11px] text-aqua-700">
                  <div className="flex items-start gap-2">
                    <Clock className="mt-px h-3.5 w-3.5 shrink-0 text-aqua-600" aria-hidden />
                    <dt className="sr-only">Duración</dt>
                    <dd>{s.duracion}</dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <Repeat className="mt-px h-3.5 w-3.5 shrink-0 text-aqua-600" aria-hidden />
                    <dt className="sr-only">Sesiones</dt>
                    <dd>{s.sesiones}</dd>
                  </div>
                </dl>

                <a
                  href={whatsappUrl(
                    `Hola, quiero información sobre ${s.nombre} en Acuarela Belleza y Salud.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-aqua-700 transition-colors hover:text-lima-700"
                >
                  Consultar por {s.nombre}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-sm text-aqua-700">
            También realizamos Radiesse, HArmonyCA, PRP, Dermapen, carboxiterapia,
            ultracavitación, corrientes rusas y despigmentación láser.{" "}
            <a
              href={whatsappUrl("Hola, quiero consultar por otro tratamiento.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-aqua-700 underline-offset-4 hover:underline"
            >
              Pregúntanos
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
