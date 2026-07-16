import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";
import Confianza from "@/components/Confianza";
import Sedes from "@/components/Sedes";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <Confianza />
        <Sedes />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
