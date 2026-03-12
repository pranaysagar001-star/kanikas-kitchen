import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import LocationSection from "@/components/LocationSection";
import MenuSection from "@/components/MenuSection";
import Navbar from "@/components/Navbar";
import PopularDishes from "@/components/PopularDishes";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import { MessageCircle, PhoneCall } from "lucide-react";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <PopularDishes />
      <MenuSection />
      <Gallery />
      <Reviews />
      <Services />
      <LocationSection />
      <ContactSection />
      <Footer />

      <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
        <a
          href="https://wa.me/919871604567"
          target="_blank"
          rel="noreferrer"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:-translate-y-1"
          aria-label="Order on WhatsApp"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
        <a
          href="tel:+919871604567"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-background shadow-2xl transition hover:-translate-y-1"
          aria-label="Call restaurant"
        >
          <PhoneCall className="h-6 w-6" />
        </a>
      </div>
    </main>
  );
}
