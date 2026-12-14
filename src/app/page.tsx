import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhatsAppFloatingPopup from '@/components/WhatsAppFloatingPopup';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhatsAppFloatingPopup />
    </main>
  );
}
