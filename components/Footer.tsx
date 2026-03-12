import { Facebook, Instagram, MapPin, PhoneCall } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" }
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0908]">
      <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <p className="font-serif text-3xl text-gold">Kanikas Kitchen From Delhi</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-cream/70">
            Crafted for Hyderabad diners who crave the rich comfort of authentic North Indian taste, vibrant street food and indulgent Mughlai-style plates.
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-gold">Quick Links</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-cream/75">
            {quickLinks.map((link) => (
              <a key={link.label} href={link.href} className="transition hover:text-gold">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4 text-sm text-cream/75">
          <div className="flex gap-3">
            <PhoneCall className="mt-1 h-4 w-4 text-gold" />
            <a href="tel:+919871604567" className="transition hover:text-gold">
              +91 98716 04567
            </a>
          </div>
          <div className="flex gap-3">
            <MapPin className="mt-1 h-4 w-4 text-gold" />
            <p>
              Plot No 14C, Lanco Hills Rd, Chitrapuri Colony,
              <br />
              Hyderabad, Telangana 500089
            </p>
          </div>
          <div className="flex gap-3 text-gold">
            <a href="#" aria-label="Instagram" className="rounded-full border border-gold/30 p-2 transition hover:bg-gold hover:text-background">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Facebook" className="rounded-full border border-gold/30 p-2 transition hover:bg-gold hover:text-background">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-cream/55">
        © Kanikas Kitchen From Delhi – Authentic North Indian Taste in Hyderabad
      </div>
    </footer>
  );
}
