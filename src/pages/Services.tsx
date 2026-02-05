import { Layout } from "../components/layout/Layout";
import { SEOHead } from "../components/seo/SEOHead";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Building2, Home, Zap, Lightbulb, AlertTriangle, Wifi, Wrench, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Switchboard Upgrades",
    description: "Modern switchboard installations and upgrades for improved safety, capacity, and energy efficiency. We handle residential and commercial installations.",
    features: ["Safety Upgrades", "Capacity Improvements", "Load Balancing", "Code Compliance"],
    href: "/services/switchboard-upgrades",
  },
  {
    icon: Home,
    title: "Residential Electrical",
    description: "Complete residential electrical solutions including wiring, power points, lighting installations, and circuit installation for homes across Sydney.",
    features: ["New Wiring", "Power Points", "Lighting Design", "Circuit Installation"],
    href: "/services/residential-electrical",
  },
  {
    icon: Building2,
    title: "Commercial Electrical",
    description: "Professional electrical services for offices, retail, industrial facilities. From installations to maintenance, we keep your business running safely.",
    features: ["Office Fitouts", "Industrial Installations", "Maintenance Contracts", "Compliance & Inspections"],
    href: "/services/commercial-electrical",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design & Installation",
    description: "Modern lighting solutions including LED downlights, accent lighting, energy-efficient designs, and lighting automation systems.",
    features: ["LED Installation", "Downlights", "Accent Lighting", "Smart Systems"],
    href: "/services/lighting-installation",
  },
  {
    icon: AlertTriangle,
    title: "24/7 Emergency Services",
    description: "Fast response for power outages, electrical faults, urgent repairs, and emergency make-safe work. Available round the clock, every day.",
    features: ["Power Outages", "Fault Diagnosis", "Emergency Repairs", "Make Safe Work"],
    href: "/services/emergency-electrical",
  },
  {
    icon: Wifi,
    title: "Data & Network Cabling",
    description: "Professional data cabling installations, network systems, and communication infrastructure for homes and businesses.",
    features: ["Data Cabling", "Network Installation", "Internet Connectivity", "Communication Systems"],
    href: "/services/data-cabling",
  },
  {
    icon: Wrench,
    title: "General Electrical Maintenance",
    description: "Routine electrical maintenance, safety inspections, testing, and preventative work to keep your systems running safely and efficiently.",
    features: ["Safety Inspections", "Testing & Tagging", "Fault Finding", "Preventative Maintenance"],
    href: "/services/maintenance",
  },
];
const Services = () => {
  return (
    <>
      <SEOHead
        title="Our Services | Electrical Services Sydney | EASTERN AUTO ELECTRICS"
        description="Professional electrical services in Sydney. Residential, commercial, industrial. Switchboard upgrades, lighting, data cabling, 24/7 emergency. Free quotes."
        canonical="/services"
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
                Our Services
              </span>
              <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl">
                Professional Electrical Services
              </h1>
              <p className="text-lg text-white/80">
                From residential installations to commercial fit-outs, we deliver expert electrical services across Sydney. 24/7 emergency response available.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services List */}
        <section className="section-padding">
          <div className="section-container">
            <div className="space-y-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={service.href}
                    className="group card-elevated flex flex-col gap-6 p-6 md:flex-row md:items-start md:p-8"
                  >
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-accent/10 transition-colors group-hover:bg-accent">
                      <service.icon className="h-8 w-8 text-accent transition-colors group-hover:text-accent-foreground" />
                    </div>
                    <div className="flex-1">
                      <h2 className="mb-3 text-2xl font-bold text-foreground">
                        {service.title}
                      </h2>
                      <p className="mb-4 text-muted-foreground">
                        {service.description}
                      </p>
                      <div className="mb-4 flex flex-wrap gap-2">
                        {service.features.map((feature) => (
                          <span
                            key={feature}
                            className="rounded-full bg-secondary px-3 py-1 text-sm text-muted-foreground"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-2 font-semibold text-accent">
                        Learn more
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-secondary">
          <div className="section-container text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 text-3xl font-bold text-foreground">
                Need Electrical Work?
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
                Not sure which service you need? Contact us for expert advice and a free, no-obligation quote. Available 24/7 for emergencies.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Link to="/contact" className="btn-primary">
                  Get a Free Quote
                </Link>
                <a
                  href="tel:0424479303"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-3 font-semibold text-foreground transition-colors hover:border-accent"
                >
                  Call 0424 479 303
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Services;
