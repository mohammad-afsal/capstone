import BackgroundEffects from "../components/BackgroundEffects";
import ScrollReveal from "../components/ScrollReveal";
import GradientButton from "../components/GradientButton";
import SectionHeading from "../components/SectionHeading";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

const services = [
  {
    title: "Exhibitions",
    subtitle: "Large-Scale Trade Shows",
    description:
      "Transform your industry presence with world-class exhibitions that captivate audiences and drive business results. From intimate showcases to massive trade shows, we deliver immersive environments that tell your story.",
    features: [
      "Custom Booth Design",
      "Attendee Engagement",
      "Lead Generation",
      "Brand Activation",
    ],
    image: "/images/exhibitions.jpg",
    slug: "exhibitions",
  },
  {
    title: "Conferences",
    subtitle: "Premier Industry Events",
    description:
      "Host conferences that inspire, educate, and connect. Our end-to-end conference management ensures every aspect—from speaker curation to attendee experience—exceeds expectations.",
    features: [
      "Speaker Management",
      "Content Curation",
      "Hybrid Solutions",
      "Networking Programs",
    ],
    image: "/images/conferences.jpg",
    slug: "conferences",
  },
  {
    title: "B2B Managed Events",
    subtitle: "Strategic Business Gatherings",
    description:
      "Purpose-built business events designed to foster meaningful connections and drive tangible outcomes. We specialize in creating environments where deals happen and partnerships form.",
    features: [
      "Matchmaking Systems",
      "Private Meetings",
      "Networking Events",
      "ROI Tracking",
    ],
    image: "/images/b2b-events.jpg",
    slug: "b2b-events",
  },
  {
    title: "Custom Trainings",
    subtitle: "Professional Development",
    description:
      "Capstone your team with immersive training experiences. We design and execute corporate training programs that engage participants and deliver lasting impact.",
    features: [
      "Interactive Workshops",
      "Leadership Programs",
      "Team Building",
      "Certification Events",
    ],
    image: "/images/custom-trainings.jpg",
    slug: "custom-trainings",
  },
  {
    title: "CXO Boardrooms",
    subtitle: "Executive Experiences",
    description:
      "Exclusive gatherings for C-suite executives where strategic discussions shape industry futures. Intimate, high-impact sessions designed for decision-makers.",
    features: [
      "Invite-Only Forums",
      "Strategic Roundtables",
      "Private Dinners",
      "Executive Retreats",
    ],
    image: "/images/cxo-boardrooms.jpg",
    slug: "cxo-boardrooms",
  },
];

export default function Services() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        <BackgroundEffects variant="hero" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-[#FFB00F] font-medium text-sm tracking-wider uppercase mb-6 block">
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
              Comprehensive Event
              <br />
              <span className="bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent">
                Solutions
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-8 text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed"
          >
            From intimate executive gatherings to large-scale exhibitions, we
            deliver exceptional experiences tailored to your business
            objectives.
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {services.map((service, index) => (
            <ScrollReveal key={service.title}>
              <div
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-center gap-12 lg:gap-20 py-20 ${
                  index !== services.length - 1
                    ? "border-b border-white/10"
                    : ""
                }`}
              >
                {/* Content */}
                <div className="flex-1">
                  <span className="text-[#FFB00F] font-medium text-sm tracking-wider uppercase mb-2 block">
                    {service.subtitle}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                    {service.title}
                  </h2>
                  <p className="text-white/60 text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-4">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-white/80"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FFB00F]" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-10">
                    <GradientButton to={service.slug}>Read More</GradientButton>
                  </div>
                </div>

                {/* Visual */}
                <div className="flex-1 w-full">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#FFB00F]/15 to-[#FF4D00]/15 border border-white/10 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="text-white/80 font-semibold text-lg">
                        {service.title}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Our Process">How We Work</SectionHeading>
            <p className="text-white/60 max-w-2xl mx-auto text-lg text-center mb-16">
              A proven approach to delivering exceptional events
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                desc: "Understanding your vision and objectives",
              },
              {
                step: "02",
                title: "Strategy",
                desc: "Crafting a tailored event approach",
              },
              {
                step: "03",
                title: "Execution",
                desc: "Bringing your event to life",
              },
              {
                step: "04",
                title: "Analysis",
                desc: "Measuring success and insights",
              },
            ].map((item, index) => (
              <ScrollReveal key={item.step} delay={index * 0.1}>
                <div className="text-center p-6">
                  <span className="text-4xl font-bold bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent block mb-4">
                    {item.step}
                  </span>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/60">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-32 bg-black relative overflow-hidden">
        <BackgroundEffects variant="section" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight text-balance">
              Ready to Transform Your Events?
            </h2>
            <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
              Schedule a consultation with our team to discuss your next event
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <GradientButton>Schedule Consultation</GradientButton>
              <GradientButton variant="secondary" to="/about">
                Learn More About Us
              </GradientButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
