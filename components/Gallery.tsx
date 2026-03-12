import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
    alt: "Plated North Indian curry"
  },
  {
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80",
    alt: "Restaurant interior ambience"
  },
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
    alt: "Tandoori platter"
  },
  {
    src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80",
    alt: "Fine dining table setting"
  },
  {
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=80",
    alt: "Street food chaat spread"
  },
  {
    src: "https://images.unsplash.com/photo-1515669097368-22e68427d265?auto=format&fit=crop&w=1000&q=80",
    alt: "Dessert and tea presentation"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="container-shell py-20 sm:py-24">
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.32em] text-gold">Gallery</p>
        <h2 className="section-heading">A closer look at the food and the mood</h2>
        <p className="section-copy mx-auto mt-4">
          Every plate is layered with colour, aroma and texture, while the ambience is shaped for relaxed family meals and elevated comfort dining.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image, index) => (
          <div
            key={image.src}
            className={`group relative overflow-hidden rounded-[28px] border border-white/10 ${index % 3 === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}
          >
            <div className="relative h-72 sm:h-80 lg:h-96">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
