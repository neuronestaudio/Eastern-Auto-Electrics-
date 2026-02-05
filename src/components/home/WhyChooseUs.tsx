import { motion } from "framer-motion";
import { Shield, Award, Clock, Sparkles, FileCheck } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Fully Licensed & Insured",
    description: "All work completed by licensed electricians with comprehensive insurance coverage and police checks.",
  },
  {
    icon: Award,
    title: "Certified & Qualified",
    description: "Our team holds current electrical licenses and certifications with ongoing professional development.",
  },
  {
    icon: Clock,
    title: "24/7 Emergency Response",
    description: "Available around the clock for urgent electrical issues - no job too big or small.",
  },
  {
    icon: Sparkles,
    title: "Professional Service",
    description: "Punctual, courteous, and professional service with clean-up and minimal disruption to your property.",
  },
  {
    icon: FileCheck,
    title: "Safety Compliance First",
    description: "All work meets Australian electrical standards with compliance certificates provided for every job.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-secondary">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-accent">
              Why Choose Us
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Electrical Expertise You Can Trust
            </h2>
            <p className="mb-8 text-muted-foreground">
              With years of experience serving Melbourne's residential and commercial clients, we've built a reputation for reliable, professional electrical services backed by expertise and integrity.
            </p>

            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                    <reason.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {reason.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src="/6.webp"
                alt="Licensed electrician at work"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 rounded-xl bg-card p-4 shadow-xl md:p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent">
                  <span className="text-xl font-bold text-accent-foreground">10+</span>
                </div>
                <div>
                  <span className="block text-2xl font-bold text-foreground">Years</span>
                  <span className="text-sm text-muted-foreground">of Excellence</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
