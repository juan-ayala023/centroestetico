"use client";

import { Award, Building2, Users, ShieldCheck, Stethoscope } from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";
import Reveal from "./Reveal";

const cifras = [
  {
    icon: Award,
    valor: "2026",
    label: "Top Injector Society",
    detalle: "Reconocimiento otorgado por Galderma",
  },
  {
    icon: Building2,
    valor: `${site.anios} años`,
    label: "de trayectoria",
    detalle: `Desde ${site.fundacion}, cuando abrimos en Sabaneta`,
  },
  {
    icon: Users,
    valor: site.colaboradores,
    label: "colaboradores",
    detalle: "Un equipo que crece contigo",
  },
  {
    icon: Stethoscope,
    valor: "4",
    label: "clínicas en la ciudad",
    detalle: "Médicos profesionales en cada sede",
  },
];

export default function Confianza() {
  return (
    <section
      id="confianza"
      className="relative scroll-mt-24 overflow-hidden bg-aqua-800 py-24 text-white sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-32 top-0 h-[30rem] w-[30rem] rounded-full bg-aqua-600/40 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-lima-500/15 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-aqua-300">
              Por qué nosotros
            </p>
            <h2 className="mt-3 text-balance font-serif text-4xl font-light leading-tight sm:text-5xl">
              Una IPS, no un{" "}
              <span className="italic text-lima-300">spa</span>
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-aqua-100">
              Fundados en {site.fundacion} con una pequeña sede en Sabaneta, hoy
              somos más de 80 colaboradores en 4 clínicas distribuidas en la
              ciudad. Médicos profesionales permanecen en cada sede.
            </p>

            <p className="mt-5 font-serif text-2xl font-light italic leading-snug text-lima-200">
              “{site.proposito}”
            </p>

            <p className="mt-5 leading-relaxed text-aqua-200">
              Una tarea que hacemos desde afuera, pero con la firme intención de
              hacer brillar eso que tienes dentro.
            </p>

            <div className="mt-8 inline-flex items-start gap-3 rounded-2xl border border-aqua-600/60 bg-aqua-900/40 p-4 backdrop-blur">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-lima-300" aria-hidden />
              <p className="text-sm leading-relaxed text-aqua-100">
                Somos una <strong className="font-semibold text-white">IPS</strong>{" "}
                habilitada: medicina estética, depilación láser diodo y
                cosmetología bajo criterio médico.
              </p>
            </div>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8"
            >
              Agenda tu valoración
            </a>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {cifras.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-aqua-600/50 bg-aqua-900/30 p-6 backdrop-blur transition-colors duration-500 hover:border-lima-400/50">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lima-500/20">
                    <c.icon className="h-5 w-5 text-lima-300" aria-hidden />
                  </span>
                  <p className="mt-5 font-serif text-4xl font-light leading-none">
                    {c.valor}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-aqua-100">
                    {c.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-aqua-300">
                    {c.detalle}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
