"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#confianza", label: "Por qué nosotros" },
  { href: "#sedes", label: "Sedes" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-aqua-100 bg-cream/85 py-3 backdrop-blur-md"
          : "border-b border-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <a href="#top" aria-label={`${site.name} — inicio`}>
          <Image
            src="/brand/logo.png"
            alt={site.name}
            width={150}
            height={101}
            priority
            className="h-11 w-auto sm:h-12"
          />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-aqua-700 transition-colors hover:text-aqua-700"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-6 py-3"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Agenda tu valoración
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-full p-2 text-aqua-800 md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="animate-fade-up border-t border-aqua-100 bg-cream/95 px-5 py-6 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-5">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-2xl text-aqua-800"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6 w-full"
            onClick={() => setOpen(false)}
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Agenda tu valoración
          </a>
          <p className="mt-4 text-center text-xs text-aqua-700">
            {site.whatsappDisplay}
          </p>
        </div>
      )}
    </header>
  );
}
