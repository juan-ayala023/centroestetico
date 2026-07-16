"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/site";

/** Botón flotante de WhatsApp: aparece al salir del hero. */
export default function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agenda tu valoración por WhatsApp"
      className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full
        bg-lima-500 text-ink shadow-xl shadow-lima-600/30 transition-all duration-500
        hover:bg-lima-400 focus-visible:outline focus-visible:outline-2
        focus-visible:outline-offset-2 focus-visible:outline-aqua-700
        ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  );
}
