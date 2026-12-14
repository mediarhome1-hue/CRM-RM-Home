import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Imoveis from '@/components/Imoveis';
import WhatsAppFloatingPopup from '@/components/WhatsAppFloatingPopup';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Imoveis />
      <WhatsAppFloatingPopup />
    </main>
  );
}
