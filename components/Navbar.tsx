const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between gap-4 py-4">
        <a href="#home" className="flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-[0.18em] text-gold">
            KK
          </span>
          <span className="text-xs uppercase tracking-[0.34em] text-cream/70">
            From Delhi
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-cream/80 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="tel:+919871604567" className="gold-button px-4 py-2.5">
          Call Now
        </a>
      </div>
    </header>
  );
}
