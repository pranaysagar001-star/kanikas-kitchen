import Image from "next/image";

const dishes = [
  {
    name: "Pani Puri",
    description: "Crisp puris filled with tangy spiced water and classic Delhi-style chaat flavours.",
    image: "/dishes/pani-puri.jpg"
  },
  {
    name: "Chole Bhature",
    description: "Fluffy bhature served with slow-cooked chole, pickles and onion salad.",
    image: "/dishes/chole-bhature.jpg"
  },
  {
    name: "Paneer Bread Pakoda",
    description: "Golden fried bread pockets with paneer filling and masala chutney on the side.",
    image: "/dishes/paneer-bread-pakoda.jpg"
  },
  {
    name: "Chicken Tikka with Chutney",
    description: "Char-grilled tikka, smoky and juicy, finished with mint chutney.",
    image: "/dishes/chicken-tikka.jpg"
  },
  {
    name: "Chowmein Noodles",
    description: "Wok-tossed noodles with bold sauces, fresh vegetables and street-style spice.",
    image: "/dishes/chowmein-noodles.jpg"
  },
  {
    name: "Moong Dal Halwa",
    description: "A rich festive dessert slow-roasted in ghee with nuts and saffron warmth.",
    image: "/dishes/moong-dal-halwa.jpg"
  }
];

export default function PopularDishes() {
  return (
    <section className="container-shell py-20 sm:py-24">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.32em] text-gold">Popular Dishes</p>
          <h2 className="section-heading">Food that looks as indulgent as it tastes</h2>
        </div>
        <p className="section-copy">
          Crafted for comfort, color and craving. These signature dishes celebrate the full spectrum of Delhi street food and hearty restaurant classics.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {dishes.map((dish, index) => (
          <article
            key={dish.name}
            className="group card-surface overflow-hidden transition duration-500 hover:-translate-y-2"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <div className="relative h-64 overflow-hidden">
              <Image
                src={dish.image}
                alt={dish.name}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
            </div>
            <div className="p-6">
              <h3 className="font-serif text-2xl text-cream">{dish.name}</h3>
              <p className="mt-3 text-sm leading-7 text-cream/70">{dish.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}