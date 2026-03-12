export default function ContactSection() {
  return (
    <section id="contact" className="container-shell py-20 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.32em] text-gold">Contact</p>
          <h2 className="section-heading">Reserve a table or place your order</h2>
          <p className="section-copy mt-4">
            Reach out for family dining, takeaway requests or quick questions about the menu. We will get back to you as soon as possible during operating hours.
          </p>
        </div>

        <form className="card-surface p-6 sm:p-8">
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm text-cream/80">
              Name
              <input
                type="text"
                placeholder="Your name"
                className="rounded-2xl border border-white/10 bg-background/60 px-4 py-3 text-cream outline-none transition focus:border-gold/60"
              />
            </label>

            <label className="grid gap-2 text-sm text-cream/80">
              Phone number
              <input
                type="tel"
                placeholder="+91"
                className="rounded-2xl border border-white/10 bg-background/60 px-4 py-3 text-cream outline-none transition focus:border-gold/60"
              />
            </label>

            <label className="grid gap-2 text-sm text-cream/80">
              Message
              <textarea
                rows={5}
                placeholder="Tell us what you'd like to order or reserve"
                className="rounded-2xl border border-white/10 bg-background/60 px-4 py-3 text-cream outline-none transition focus:border-gold/60"
              />
            </label>

            <button type="submit" className="gold-button w-full sm:w-fit">
              Send Enquiry
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
