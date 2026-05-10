import BackgroundEffects from "../components/BackgroundEffects";
import ScrollReveal from "../components/ScrollReveal";
import GradientButton from "../components/GradientButton";
import SectionHeading from "../components/SectionHeading";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

const stats = [
  { value: "61+", label: "Global Conferences Executed" },
  { value: "500+", label: "Sponsors & Partners" },
  { value: "35+", label: "CXO Roundtables Hosted" },
  { value: "18+", label: "CXO Roundtables Hosted" },
  { value: "25+", label: "Years of Combined Experience" },
  { value: "18+", label: "Managed B2B Conferences" },
];

const values = [
  {
    title: "Innovation and Excellence",
    tagline: "Cutting-edge thinking, uncompromising quality",
    description:
      "At Capstone Middle East, we prioritize innovation as the cornerstone of our approach. By fostering creativity and embracing cutting-edge technologies & Innovative Business Development Ideas, we deliver exceptional solutions and events that redefine industry standards. Excellence drives everything we do, ensuring the highest quality in our services and outcomes.",
    image: "/images/story-strategy.jpg",
  },
  {
    title: "Collaboration and Inclusivity",
    description:
      "We believe in the power of collaboration to achieve transformative results. By connecting diverse perspectives and fostering inclusive partnerships, we create environments where businesses, governments, and individuals can thrive together. Our commitment to inclusivity ensures equal opportunities and shared success for all stakeholders.",
    image: "/images/story-impact.jpg",
  },
  {
    title: "Integrity and Sustainability",
    description:
      "Integrity is at the heart of our operations, reflecting our dedication to ethical practices and transparency. We are also committed to promoting sustainability, aligning our initiatives with long-term growth and environmental responsibility, ensuring a better future for the global community.",
    image: "/images/story-global.jpg",
  },
];

export default function About() {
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
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
              We trust
              <br />
              <span className="bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent">
                "Unity Amplifies Success"
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-8 text-sm md:text-lg text-white/70  mx-auto leading-relaxed"
          >
            Capstone Middle East is a trailblazer in the global business
            intelligence and events sector, dedicated to bridging businesses
            with transformative global opportunities. Since our inception, we
            have been at the forefront of driving the adoption of emerging
            technologies and fostering innovation, collaboration, and growth
            across industries. With a strong focus on enabling sustainable
            business leadership, we are committed to empowering enterprises,
            governments, and individuals to thrive in a rapidly evolving digital
            landscape.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 0.1}>
                <div className="text-center p-6">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/60">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-32 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <span className="text-[#FFB00F] font-medium text-sm tracking-wider uppercase mb-4 block">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                The Premier B2B Event Partner
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                Capstone Events is a global leader in B2B event management,
                specializing in exhibitions, conferences, and executive
                experiences that drive meaningful business outcomes.
              </p>
              <p className="text-white/60 text-lg leading-relaxed">
                We combine strategic insight with creative excellence to deliver
                events that not only meet expectations but redefine what is
                possible in business gatherings.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="aspect-square rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="/images/about-team.jpg"
                  alt="Our event management team in action"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ScrollReveal>
              <div className="p-10 rounded-2xl bg-white/5 border border-white/10 h-full">
                <span className="text-[#FFB00F] font-medium text-sm tracking-wider uppercase mb-4 block">
                  Our Mission
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                  Connecting Business Through Exceptional Experiences
                </h3>
                <p className="text-white/60 text-lg leading-relaxed">
                  To create transformative event experiences that foster
                  meaningful connections, drive business growth, and set new
                  standards for excellence in the B2B event industry.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="p-10 rounded-2xl bg-white/5 border border-white/10 h-full">
                <span className="text-[#FF4D00] font-medium text-sm tracking-wider uppercase mb-4 block">
                  Our Vision
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                  Leading the Future of Business Events
                </h3>
                <p className="text-white/60 text-lg leading-relaxed">
                  To be the most trusted and innovative B2B event partner
                  globally, recognized for our unwavering commitment to
                  excellence and our ability to deliver measurable results.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-black border-t border-white/10 relative overflow-hidden">
        <BackgroundEffects variant="section" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Why Choose Us">
              Our Core Values
            </SectionHeading>
            <p className="text-white/60 max-w-2xl mx-auto text-lg text-center mb-16">
              The principles that guide everything we do
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative h-full rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] hover:border-[#FFB00F]/40 transition-colors duration-500"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={value.image}
                      alt={value.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                    <div className="absolute top-5 left-5 flex items-center gap-3">
                      <span className="flex items-center justify-center w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 text-sm font-semibold bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-6 right-6">
                      <h3 className="text-xl md:text-2xl font-semibold text-[#FFB00F]">
                        {value.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-7">
                    <p className="text-white/60 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-black relative overflow-hidden">
        <BackgroundEffects variant="section" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight text-balance">
              Ready to Create Something Extraordinary?
            </h2>
            <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
              {"Let's discuss how we can bring your vision to life"}
            </p>
            {/* <GradientButton to="/">View Our Services</GradientButton> */}
            <GradientButton>View Our Services</GradientButton>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
