import { Bike, ShoppingBag, UtensilsCrossed } from "lucide-react";

const services = [
  {
    title: "Dine-in",
    description: "Elegant family-friendly seating with a warm Delhi-inspired atmosphere.",
    icon: UtensilsCrossed
  },
  {
    title: "Takeaway",
    description: "Quick pickup for your favourites without compromising freshness or presentation.",
    icon: ShoppingBag
  },
  {
    title: "No-contact delivery",
    description: "Comfort food delivered safely to your doorstep for effortless ordering.",
    icon: Bike
  }
];

export default function Services() {
  return (
    <section className="container-shell py-20 sm:py-24">
      <div className="rounded-[32px] border border-gold/20 bg-gradient-to-br from-wine/60 via-surface to-background p-8 shadow-glow sm:p-10">
        <p className="mb-3 text-xs uppercase tracking-[0.32em] text-gold">Services</p>
        <h2 className="section-heading max-w-2xl">Hospitality that fits every kind of dining plan</h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="rounded-[24px] border border-white/10 bg-white/5 p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-background">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-2xl text-cream">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-cream/75">{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
