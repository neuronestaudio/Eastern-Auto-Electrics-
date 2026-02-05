import { Layout } from "../components/layout/Layout";
import { SEOHead } from "../components/seo/SEOHead";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Award, Users, Target, Wrench } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Safety First",
    description: "Every installation meets Australian electrical standards. We prioritize safety in everything we do to protect your property and family.",
  },
  {
    icon: Users,
    title: "Professional Service",
    description: "Our certified electricians arrive on time, communicate clearly, and treat your home with respect. You'll understand what we're doing and why.",
  },
  {
    icon: Target,
    title: "Transparent Pricing",
    description: "No hidden fees, no surprises. We provide upfront quotes and explain all costs before we start any work.",
  },
  {
    icon: Wrench,
    title: "Expert Excellence",
    description: "With years of experience across Melbourne, our team has the skills and knowledge to handle any electrical challenge.",
  },
];

const About = () => {
  return (
    <>
      <SEOHead
        title="About Us | EASTERN AUTO ELECTRICS - Sydney Electricians"
        description="Learn about EASTERN AUTO ELECTRICS - Sydney's trusted electricians with 24/7 emergency service. Licensed, insured, and committed to safety and quality."
        canonical="/about"
      />
      <Layout>
        {/* Hero */}
        <section className="hero-bg pb-20 pt-32">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl"
            >
              <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-accent">
                About Us
              </span>
              <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl">
                Sydney's Trusted 24/7 Electricians
              </h1>
              <p className="text-lg text-white/80">
                EASTERN AUTO ELECTRICS has been providing reliable residential, commercial, and industrial electrical services to Sydney since day one.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding">
          <div className="section-container">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="mb-6 text-3xl font-bold text-foreground">
                  Who We Are
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    EASTERN AUTO ELECTRICS is your go-to electrical service provider for Sydney and surrounding suburbs. We're fully licensed, insured, and 24/7 available for emergencies and scheduled work.
                  </p>
                  <p>
                    Our team of certified electricians specializes in residential rewiring, commercial installations, switchboard upgrades, lighting design, data cabling, and emergency electrical repairs. Whether it's a small repair or a complete electrical fitout, we handle it with professionalism and expertise.
                  </p>
                  <p>
                    We're committed to transparent pricing, safety compliance, and customer satisfaction. Every job comes with proper certification and warranties, because you deserve to know your electrical systems are safe and reliable.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=600&fit=crop"
                    alt="Professional electrician at work"
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-secondary">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12 text-center"
            >
              <h2 className="mb-4 text-3xl font-bold text-foreground">
                Our Principles
              </h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                These values define how we work and the service you'll receive from us.
              </p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card-elevated p-6 text-center"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                    <value.icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="section-container text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 text-3xl font-bold text-foreground">
                Need Electrical Work Done?
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
                Call today for a free quote or emergency service available 24/7.
              </p>
              <Link to="/contact" className="btn-primary">
                Get a Free Quote
              </Link>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default About;
