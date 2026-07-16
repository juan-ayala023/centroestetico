"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Send, Check, AlertCircle } from "lucide-react";
import { servicios } from "@/data/servicios";
import { sedes } from "@/data/sedes";
import { site, whatsappUrl } from "@/lib/site";
import Reveal from "./Reveal";

type Estado = "idle" | "enviando" | "ok" | "error";

const WEBHOOK = process.env.NEXT_PUBLIC_LEAD_WEBHOOK;

export default function Contacto() {
  const [estado, setEstado] = useState<Estado>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const mensaje =
      `Hola, soy ${datos.nombre}. Quiero agendar mi valoración.\n` +
      `Servicio de interés: ${datos.servicio}\n` +
      `Sede: ${datos.sede}\n` +
      `Teléfono: ${datos.telefono}`;

    // Sin webhook configurado: el lead se va directo por WhatsApp.
    if (!WEBHOOK) {
      window.open(whatsappUrl(mensaje), "_blank", "noopener,noreferrer");
      return;
    }

    setEstado("enviando");
    try {
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...datos, mensaje, origen: "landing" }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setEstado("ok");
      form.reset();
    } catch {
      // Si el webhook falla, no perdemos el lead: cae a WhatsApp.
      setEstado("error");
      window.open(whatsappUrl(mensaje), "_blank", "noopener,noreferrer");
    }
  }

  return (
    <section
      id="contacto"
      className="relative scroll-mt-24 overflow-hidden bg-cream py-24 sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-lima-100/50 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-aqua-200/40 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal>
          <p className="eyebrow">Agenda</p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-light leading-tight text-aqua-900 sm:text-5xl">
            Tu valoración empieza con un{" "}
            <span className="italic text-aqua-600">mensaje</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-aqua-700">
            Cuéntanos qué te gustaría mejorar. Un profesional te orienta sobre el
            tratamiento adecuado, la cantidad de sesiones y el valor — sin
            compromiso.
          </p>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Escríbenos por WhatsApp
          </a>

          <p className="mt-5 text-sm text-aqua-700">
            O llámanos al{" "}
            <a
              href={`tel:+57${site.telefono}`}
              className="font-semibold text-aqua-700 underline-offset-4 hover:underline"
            >
              {site.telefonoDisplay}
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-aqua-100 bg-white p-6 shadow-xl shadow-aqua-900/5 sm:p-8"
          >
            <div className="space-y-4">
              <Campo label="Nombre" htmlFor="nombre">
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Tu nombre"
                  className={inputCls}
                />
              </Campo>

              <Campo label="Teléfono" htmlFor="telefono">
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[0-9+\s()-]{7,}"
                  placeholder="300 000 0000"
                  className={inputCls}
                />
              </Campo>

              <Campo label="Servicio de interés" htmlFor="servicio">
                <select id="servicio" name="servicio" required className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Selecciona un tratamiento
                  </option>
                  {servicios.map((s) => (
                    <option key={s.slug} value={s.nombre}>
                      {s.nombre}
                    </option>
                  ))}
                  <option value="Otro / no estoy segura">Otro / no estoy segura</option>
                </select>
              </Campo>

              <Campo label="Sede de preferencia" htmlFor="sede">
                <select id="sede" name="sede" required className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Selecciona una sede
                  </option>
                  {sedes.map((s) => (
                    <option key={s.slug} value={`${s.nombre} (${s.zona})`}>
                      {s.nombre} — {s.zona}
                    </option>
                  ))}
                </select>
              </Campo>
            </div>

            <button
              type="submit"
              disabled={estado === "enviando"}
              className="btn-primary mt-6 w-full disabled:opacity-60"
            >
              {estado === "enviando" ? (
                "Enviando…"
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden />
                  Agenda tu valoración
                </>
              )}
            </button>

            <p aria-live="polite" className="mt-4 min-h-5 text-center text-xs">
              {estado === "ok" && (
                <span className="inline-flex items-center gap-1.5 font-medium text-aqua-700">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                  ¡Listo! Te contactamos muy pronto.
                </span>
              )}
              {estado === "error" && (
                <span className="inline-flex items-center gap-1.5 font-medium text-aqua-700">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden />
                  Te abrimos WhatsApp para completar el envío.
                </span>
              )}
              {estado === "idle" && (
                <span className="text-aqua-700">
                  Al enviar aceptas ser contactada por WhatsApp o teléfono.
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-aqua-200 bg-cream/50 px-4 py-3 text-sm text-ink " +
  "outline-none transition-colors placeholder:text-aqua-600 " +
  "focus:border-lima-400 focus:bg-white focus:ring-2 focus:ring-lima-100";

function Campo({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-semibold text-aqua-700"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
