import { Star } from "lucide-react";

const reviews = [
  {
    name: "Rakesh Vadnala",
    review:
      "Absolutely loved the authentic Delhi street food taste. The chole bhature and pani puri were amazing."
  },
  {
    name: "Sharmila Srinivas",
    review:
      "Great ambience, delicious food and very friendly staff. One of the best places for North Indian food in Hyderabad."
  },
  {
    name: "Jagadeesh Chandra",
    review:
      "The chicken tikka and noodles were fantastic. Fresh food and quick service."
  },
  {
    name: "Soundharya Suresh",
    review:
      "Perfect place for family dining. The flavors truly remind you of Delhi street food."
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="container-shell py-20 sm:py-24">
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.32em] text-gold">Reviews</p>
          <h2 className="section-heading">Guests remember the flavours and the warmth</h2>
        </div>
        <p className="section-copy">
          A premium dining experience works when service, ambience and food all feel memorable together. These reviews lean into exactly that.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {reviews.map((review) => (
          <article key={review.name} className="card-surface p-6 transition duration-300 hover:-translate-y-1">
            <div className="mb-4 flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star key={starIndex} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-sm leading-7 text-cream/80">{review.review}</p>
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="font-serif text-xl text-cream">{review.name}</p>
              <p className="text-xs uppercase tracking-[0.25em] text-cream/55">Verified diner</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}