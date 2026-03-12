const menu = [
  {
    title: "Veg Specials",
    items: ["Paneer Butter Masala", "Dal Makhani", "Kadai Paneer", "Veg Pulao"]
  },
  {
    title: "Non-Veg Specials",
    items: ["Butter Chicken", "Chicken Tikka", "Mutton Rogan Josh", "Afghani Chicken"]
  },
  {
    title: "Chinese",
    items: ["Hakka Noodles", "Chilli Chicken", "Veg Manchurian", "Schezwan Fried Rice"]
  },
  {
    title: "Street Food / Chaat",
    items: ["Pani Puri", "Aloo Tikki Chaat", "Papdi Chaat", "Raj Kachori"]
  },
  {
    title: "Breads & Parathas",
    items: ["Butter Naan", "Lachha Paratha", "Aloo Paratha", "Paneer Kulcha"]
  },
  {
    title: "Desserts",
    items: ["Moong Dal Halwa", "Gulab Jamun", "Rabri Falooda", "Kulfi"]
  }
];

export default function MenuSection() {
  return (
    <section id="menu" className="container-shell py-20 sm:py-24">
      <div className="card-surface overflow-hidden p-6 sm:p-8 lg:p-10">
        <div className="mb-10 flex flex-col gap-4 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.32em] text-gold">Restaurant Menu</p>
            <h2 className="section-heading">A menu built for generous, satisfying dining</h2>
          </div>
          <p className="section-copy">
            From tandoor favourites to chaat, noodles and desserts, the menu balances indulgent mains with street-food nostalgia and comfort-first classics.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {menu.map((category) => (
            <article key={category.title} className="rounded-[24px] border border-gold/20 bg-background/50 p-6">
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <h3 className="font-serif text-2xl text-cream">{category.title}</h3>
                <span className="text-xs uppercase tracking-[0.25em] text-gold">Chef Pick</span>
              </div>

              <ul className="space-y-4">
                {category.items.map((item) => (
                  <li key={item} className="flex items-center justify-between gap-3 text-sm text-cream/80">
                    <span>{item}</span>
                    <span className="h-px flex-1 bg-white/10" />
                    <span className="text-gold">Signature</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
