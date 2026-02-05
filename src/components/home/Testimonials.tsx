import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Andrew",
    suburb: "North Bondi",
    rating: 5,
    text: "Peter tracked down the fault fast and got my car starting again. Experienced, thorough, and went the extra mile.",
  },
  {
    id: 2,
    name: "Shaz",
    suburb: "Bondi",
    rating: 5,
    text: "Peter was on time, honest, and really knowledgeable. He came to me which made everything easy. I would call him again.",
  },
  {
    id: 3,
    name: "Ron C.",
    suburb: "South Coogee",
    rating: 5,
    text: "Peter solved a tricky electrical issue on my Corolla, sourced parts, and arrived exactly when he said he would. Fair pricing too.",
  },
];

export function Testimonials() {
  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-accent">
            Testimonials
          </span>
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto max-w-2xl text-primary-foreground/70">
            Don't just take our word for it. Here's what Sydney drivers have to say about Peter's auto electrical work.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-xl bg-white/10 p-6 backdrop-blur-sm"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-accent/30" />
              
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="mb-6 text-primary-foreground/90">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-lg font-semibold text-accent-foreground">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <span className="block font-semibold">{testimonial.name}</span>
                  <span className="text-sm text-primary-foreground/60">
                    {testimonial.suburb}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Rating Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col items-center justify-center gap-4 rounded-xl bg-white/5 p-6 sm:flex-row sm:gap-8"
        >
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-xl font-bold">5.0</span>
          </div>
          <span className="text-primary-foreground/70">
            Rated 5 stars on Google Reviews
          </span>
        </motion.div>
      </div>
    </section>
  );
}
