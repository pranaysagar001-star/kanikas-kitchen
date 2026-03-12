import { Clock3, MapPin, PhoneCall } from "lucide-react";

export default function LocationSection() {
  return (
    <section className="container-shell py-20 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="card-surface overflow-hidden p-3">
          <div className="overflow-hidden rounded-[24px] border border-white/10">
            <iframe
              title="Kanikas Kitchen From Delhi location"
              src="https://www.google.com/maps?q=1st+Floor+and+Basement,+Plot+No+14C,+Lanco+Hills+Rd,+Sai+Vaibhav+Layout,+Chitrapuri+Colony,+Hyderabad,+Telangana+500089&output=embed"
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="card-surface p-8 sm:p-10">
          <p className="mb-3 text-xs uppercase tracking-[0.32em] text-gold">Location</p>
          <h2 className="section-heading">Visit us for bold flavours and warm hospitality</h2>

          <div className="mt-8 space-y-6 text-sm leading-7 text-cream/80">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 flex-none text-gold" />
              <p>
                1st Floor and Basement, Plot No 14C
                <br />
                Lanco Hills Rd, Sai Vaibhav Layout
                <br />
                Chitrapuri Colony, Hyderabad
                <br />
                Telangana 500089
              </p>
            </div>

            <div className="flex gap-4">
              <PhoneCall className="mt-1 h-5 w-5 flex-none text-gold" />
              <p>+91 98716 04567</p>
            </div>

            <div className="flex gap-4">
              <Clock3 className="mt-1 h-5 w-5 flex-none text-gold" />
              <p>Opening hours: 11 AM - 11 PM</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="tel:+919871604567" className="gold-button">
              Call Now
            </a>
            <a
              href="https://maps.google.com/?q=1st+Floor+and+Basement,+Plot+No+14C,+Lanco+Hills+Rd,+Sai+Vaibhav+Layout,+Chitrapuri+Colony,+Hyderabad,+Telangana+500089"
              target="_blank"
              rel="noreferrer"
              className="ghost-button"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
