import Image from "next/image";
import { MapPin, PhoneCall, UtensilsCrossed } from "lucide-react";

const heroImage =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80";

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Premium dining spread"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120c0a] via-[#120c0ad9] to-[#120c0a99]" />
        <div className="absolute inset-0 bg-radial-luxe" />
      </div>

      <div className="container-shell relative flex min-h-[88vh] items-center py-20 sm:py-24 lg:min-h-screen">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-gold">
            <UtensilsCrossed className="h-4 w-4" />
            North Indian . Chinese . Kebab . Mughlai
          </div>

          <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-none text-cream sm:text-6xl lg:text-7xl">
            Authentic Delhi Street Flavours in Hyderabad
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-cream/80 sm:text-lg">
            Experience the rich taste of North Indian, Mughlai and Chinese cuisine at Kanikas Kitchen From Delhi.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#menu" className="gold-button">
              View Menu
            </a>
            <a href="tel:+919871604567" className="ghost-button">
              <PhoneCall className="mr-2 h-4 w-4" />
              Call Now
            </a>
            <a
              href="https://maps.google.com/?q=Kanikas+Kitchen+From+Delhi+Lanco+Hills+Road+Hyderabad"
              target="_blank"
              rel="noreferrer"
              className="ghost-button"
            >
              <MapPin className="mr-2 h-4 w-4" />
              Get Directions
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ["50+", "Signature plates and street food favorites"],
              ["11 AM - 11 PM", "Open daily for lunch, dinner and cravings"],
              ["Hyderabad", "Delhi-inspired dining in Chitrapuri Colony"]
            ].map(([title, copy]) => (
              <div key={title} className="card-surface p-5 shadow-glow">
                <p className="font-serif text-2xl text-gold">{title}</p>
                <p className="mt-2 text-sm leading-6 text-cream/70">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
