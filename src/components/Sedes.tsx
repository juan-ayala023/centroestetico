"use client";

import { MapPin, Clock, Phone, ArrowUpRight } from "lucide-react";
import { sedes } from "@/data/sedes";
import { site, whatsappUrl } from "@/lib/site";
import Reveal from "./Reveal";

export default function Sedes() {
  return (
    <section id="sedes" className="scroll-mt-24 bg-aqua-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Nuestras sedes</p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-light leading-tight text-aqua-900 sm:text-5xl">
            Cuatro clínicas en el{" "}
            <span className="italic text-aqua-600">Valle de Aburrá</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-aqua-700">
            Todas dentro de centros comerciales, con parqueadero y médicos
            profesionales en sede.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sedes.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-aqua-100 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-lima-200 hover:shadow-xl hover:shadow-aqua-900/10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-aqua-600">
                  {s.zona}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-light text-aqua-900">
                  {s.nombre}
                </h3>

                <dl className="mt-5 flex-1 space-y-3.5 text-[13px] text-aqua-700">
                  <div className="flex gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-700" aria-hidden />
                    <div>
                      <dt className="sr-only">Dirección</dt>
                      <dd className="leading-snug">{s.direccion}</dd>
                      <dd className="mt-0.5 text-xs text-aqua-700">{s.piso}</dd>
                    </div>
                  </div>
                  <div className="flex gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-aqua-700" aria-hidden />
                    <div>
                      <dt className="sr-only">Horario</dt>
                      <dd>{s.horario}</dd>
                    </div>
                  </div>
                  <div className="flex gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-aqua-700" aria-hidden />
                    <div>
                      <dt className="sr-only">Teléfono</dt>
                      <dd>
                        <a
                          href={`tel:+57${s.telefono}`}
                          className="transition-colors hover:text-aqua-700"
                        >
                          {site.telefonoSedesDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-2 border-t border-aqua-100 pt-5">
                  <a
                    href={whatsappUrl(
                      `Hola, quiero agendar mi valoración en la ${s.nombre} (${s.zona}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-lima-500 px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-lima-400"
                  >
                    Agendar en esta sede
                  </a>
                  <a
                    href={s.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-aqua-700 transition-colors hover:text-aqua-800"
                  >
                    Cómo llegar
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
