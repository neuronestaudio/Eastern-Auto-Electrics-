import { motion } from "framer-motion";
import { Phone, Mail, Clock, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section className="section-padding bg-secondary">
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-accent">
              Contact Us
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Need an Electrician?
            </h2>
            <p className="mb-8 text-muted-foreground">
              Available 24/7 for emergency electrical work or to discuss your residential, commercial, and industrial electrical needs. Call for a free quote today.
            </p>

            <div className="space-y-6">
              {/* Phone */}
              <a
                href="tel:0424479303"
                className="flex items-start gap-4 rounded-xl bg-card p-4 transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <span className="mb-1 block font-semibold text-foreground">
                    Emergency Line
                  </span>
                  <span className="text-lg font-medium text-accent">
                    0424 479 303
                  </span>
                  <span className="block text-sm text-muted-foreground mt-1">
                    24/7 Response
                  </span>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:info@easternautelectrics.com.au"
                className="flex items-start gap-4 rounded-xl bg-card p-4 transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <span className="mb-1 block font-semibold text-foreground">
                    Email
                  </span>
                  <span className="text-muted-foreground">
                    info@easternautelectrics.com.au
                  </span>
                </div>
              </a>

              {/* Hours */}
              <div className="flex items-start gap-4 rounded-xl bg-card p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <span className="mb-1 block font-semibold text-foreground">
                    Hours
                  </span>
                  <span className="text-muted-foreground">
                    Mon-Fri: 7am - 6pm
                    <br />
                    Sat: 8am - 2pm
                    <br />
                    Emergency: 24/7
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 rounded-xl bg-card p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <span className="mb-1 block font-semibold text-foreground">
                    Service Area
                  </span>
                  <span className="text-muted-foreground">
                    Sydney Metro & All Suburbs
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d211772.30625346993!2d150.63391157419227!3d-33.867134852095196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b129ce733d0c5c3%3A0x5017d681632ccc0!2sSydney%20NSW!5e0!3m2!1sen!2sau!4v1700000000000!5m2!1sen!2sau"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="EASTERN AUTO ELECTRICS Service Area - Sydney"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
