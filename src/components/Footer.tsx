import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { Instagram, Facebook, Youtube, TikTok } from "./SocialIcons";
import { sedes } from "@/data/sedes";
import { site, whatsappUrl } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-aqua-900 py-16 text-aqua-300">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/brand/logo-blanco.png"
              alt={site.name}
              width={268}
              height={79}
              className="h-9 w-auto"
            />
            <p className="mt-5 text-sm leading-relaxed">{site.descripcion}</p>
            <p className="mt-4 font-serif text-lg font-light italic text-lima-200">
              “{site.tagline}”
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Sedes
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {sedes.map((s) => (
                <li key={s.slug}>
                  <a
                    href={s.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-lima-300"
                  >
                    {s.nombre} — {s.zona}
                  </a>
                  <p className="text-xs text-aqua-500">{s.horario}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Atención administrativa
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {site.horariosAdmin.map((h) => (
                <li key={h.dias}>
                  <span className="block font-medium text-aqua-200">{h.dias}</span>
                  <span className="text-xs text-aqua-500">{h.horas}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-aqua-500">
              El horario de cada sede aparece arriba.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Contacto
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-lima-300"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {site.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+57${site.telefono}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-lima-300"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {site.telefonoDisplay}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              {[
                { href: site.redes.instagram, Icon: Instagram, label: "Instagram" },
                { href: site.redes.tiktok, Icon: TikTok, label: "TikTok" },
                { href: site.redes.facebook, Icon: Facebook, label: "Facebook" },
                { href: site.redes.youtube, Icon: Youtube, label: "YouTube" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-aqua-700 transition-colors hover:border-lima-400 hover:text-lima-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-aqua-800 pt-6 text-xs text-aqua-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. IPS habilitada · Medellín,
            Colombia.
          </p>
          <p>{site.premio}</p>
        </div>
      </div>
    </footer>
  );
}
