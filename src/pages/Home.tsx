import { motion } from "framer-motion";
import BackgroundEffects from "../components/BackgroundEffects";
import ScrollReveal from "../components/ScrollReveal";
import GradientButton from "../components/GradientButton";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import Footer from "../components/Footer";

const services = [
  {
    title: "Exhibitions",
    description:
      "Large-scale trade shows and exhibitions that connect businesses with their target audiences.",
    slug: "exhibitions",
    image: "/images/exhibitions.jpg",
  },
  {
    title: "Conferences",
    description:
      "Premier industry conferences featuring thought leaders and innovative content.",
    slug: "conferences",
    image: "/images/conferences.jpg",
  },
  {
    title: "B2B Events",
    description:
      "Curated networking events designed to foster meaningful business relationships.",
    slug: "b2b-events",
    image: "/images/b2b-events.jpg",
  },
  {
    title: "Custom Trainings",
    description:
      "Immersive corporate training programs that engage participants and deliver lasting impact.",
    slug: "custom-trainings",
    image: "/images/custom-trainings.jpg",
  },
  {
    title: "CXO Boardrooms",
    description:
      "Exclusive executive gatherings for strategic discussions and partnerships.",
    slug: "cxo-boardrooms",
    image: "/images/cxo-boardrooms.jpg",
  },
];

const storyBlocks = [
  {
    title: "Results Driven",
    description:
      "At Capstone, we prioritize delivering measurable Return on Investment (ROI). Our strategies are designed to maximize the impact of every effort and investment, ensuring our clients see significant growth and success.",
    image: "/images/story-strategy.jpg",
  },
  {
    title: "Trusted Alliances",
    description:
      "We prioritize building strong, lasting partnerships with our clients. By understanding their unique needs, earning trust, and consistently adding value, we foster relationships that stand the test of time.",
    image: "/images/story-impact.jpg",
  },
  {
    title: "Customized Pricing",
    description:
      "We recognize that each client has unique needs, so we offer flexible pricing options. By tailoring our pricing structures to suit different budgets and requirements, we ensure high-quality services without compromise.",
    image: "/images/story-global.jpg",
  },
  {
    title: "Expert Network",
    description:
      "Capstone is backed by a strong network of skilled professionals and industry leaders. By tapping into this extensive resource, we provide our clients with top-tier solutions, insights, and support for every aspect of their business needs.",
    image: "/images/story-global.jpg",
  },
  {
    title: "Proven Impact",
    description:
      "Our history of delivering successful solutions highlights our expertise. We consistently drive real results that foster client growth, making us a trusted partner in achieving their objectives.",
    image: "/images/story-global.jpg",
  },
  {
    title: "Efficient Workflow",
    description:
      "We prioritize efficiency in every step. Our streamlined processes remove unnecessary complexities, ensuring a smooth, seamless experience for our clients from start to finish.",
    image: "/images/story-global.jpg",
  },
  {
    title: "Customized Solutions",
    description:
      "Understanding that every client is unique, we craft solutions specifically designed to meet their individual challenges and objectives. Our strategies and services are tailored to ensure the highest level of effectiveness and relevance.",
    image: "/images/story-global.jpg",
  },
];

const locations = [
  {
    country: "India",
    city: "Bangalore",
    address:
      "Floor 7, Prestige Tech Park II, Marathahalli-Sarjapur Outer Ring Road, Bangalore 560103, Karnataka",
  },
  {
    country: "Saudi Arabia",
    city: "Dammam",
    address: "Level 12, Al-Khobar Business Tower, Dhahran Street, Dammam 34448",
  },
  {
    country: "Oman",
    city: "Muscat",
    address:
      "Level 4, Al Khuwair Business Center, Sultan Qaboos Street, Muscat 115",
  },
  {
    country: "Qatar",
    city: "Doha",
    address: "Suite 1803, West Bay Business Tower, Al Corniche Street, Doha",
  },
  {
    country: "South Africa",
    city: "Johannesburg",
    address:
      "Suite 1502, Sandton City Business Tower, 5th Street, Sandton, Johannesburg 2196, Gauteng",
  },
  {
    country: "Indonesia",
    city: "Jakarta",
    address:
      "Tower 10, Sudirman Central Business District (SCBD), Jl. Jendral Sudirman No.52-53, Jakarta 12190",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <BackgroundEffects variant="hero" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent">
                Collaboration ignites change,
              </span>
              <br />
              <span className="text-white">
                and Capstone is your path to global innovation
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-8 text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed"
          >
            Engage with Decision Makers
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <GradientButton to="/services">
              Schedule a Consultation
            </GradientButton>
            <GradientButton to="/services" variant="secondary">
              Explore Services
            </GradientButton>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Us Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <BackgroundEffects variant="section" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-5">
              <span className="text-[#FFB00F] font-medium text-sm tracking-[0.2em] uppercase mb-6 block">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold tracking-tight leading-[1.10]">
                <span className="text-white">
                  Empowering leaders to shape a{" "}
                </span>
                <span className="bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent">
                  better future
                </span>
              </h2>
              <div className="mt-8 h-px w-16 bg-gradient-to-r from-[#FFB00F] to-[#FF4D00]" />
              <p className="mt-8 text-white/70 text-base md:text-lg leading-relaxed">
                Capstone is a global organization dedicated to empowering
                leaders worldwide to shape a better future. We are committed to
                addressing the world’s most pressing challenges through the
                power of collaboration. By uniting innovative ideas and
                solutions, we help businesses build a sustainable future.
              </p>
              <div className="mt-10">
                <GradientButton to="/about">Read More</GradientButton>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15} className="lg:col-span-7">
              <div className="space-y-6 text-white/70 text-base md:text-lg leading-relaxed">
                <p>
                  Our strategic insights and premium services foster trust and
                  confidence, creating groundbreaking alliances between academic
                  research and industry practitioners. This synergy equips
                  organizations to thrive in the age of digital transformation.
                </p>
                <p>
                  With extensive cross-industry connections, we bring together
                  high-Caliber leaders to provide the latest policy updates,
                  strategic insights, and practical guidance. We offer a diverse
                  range of industry-specific services that foster valuable
                  relationships among clients, customers, employees, and
                  regulatory bodies. Through our cross-functional expertise, we
                  drive transformation and enable organizations to excel in
                  today’s rapidly evolving landscape.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
                {[
                  { value: "6+", label: "Global Offices" },
                  { value: "10+", label: "Years of Expertise" },
                  { value: "500+", label: "Industry Leaders" },
                  { value: "20+", label: "Sectors Served" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-black p-6 flex flex-col items-start justify-center"
                  >
                    <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent">
                      {stat.value}
                    </span>
                    <span className="mt-2 text-xs tracking-wider uppercase text-white/50">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      {/* Services Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <BackgroundEffects variant="section" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="What We Do">Our Services</SectionHeading>
            <p className="text-white/60 max-w-2xl mx-auto text-lg text-center mb-16">
              Comprehensive event solutions tailored to your business objectives
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.1}>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  slug={service.slug}
                  backgroundImage={service.image}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      {/* Scroll Story Section */}
      <section className="py-16 bg-black relative overflow-hidden">
        {" "}
        <BackgroundEffects variant="hero" />
        {/* py-32 → py-16 */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Our Approach">
              Why Choose Us
            </SectionHeading>
          </ScrollReveal>
          <p className="text-center">
            At{" "}
            <span className="bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent">
              Capstone
            </span>{" "}
            , we draw on years of collective expertise to tackle the world’s
            most complex challenges. Our team is equipped with the knowledge and
            experience to craft customized strategies and solutions that align
            with the unique needs of each client. Thanks to our deep
            understanding of global dynamics, we’re able to foresee obstacles
            and implement proactive solutions, ensuring that our clients stay
            ahead in an ever-changing world. Our dedication to client success
            goes beyond just providing services; it's about building lasting
            relationships and exceeding expectations. We focus on understanding
            our clients' goals and are committed to delivering more than they
            anticipate. Even after the service is delivered, our support
            continues, our post-sales commitment is ongoing, ensuring that our
            clients continuously gain value from our partnership.
          </p>

          {storyBlocks.map((block, index) => (
            <ScrollReveal key={block.title} delay={0.1}>
              <div
                className={`flex flex-col ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-center gap-8 md:gap-12 py-10 ${
                  index !== storyBlocks.length - 1
                    ? "border-b border-white/10"
                    : ""
                }`}
              >
                <div className="flex-[2]">
                  <span className="text-[#FFB00F] font-medium text-sm tracking-wider uppercase mb-3 block">
                    0{index + 1}
                  </span>
                  <h3 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
                    {block.title}
                  </h3>
                  <p className="text-white/60 text-base leading-relaxed">
                    {block.description}
                  </p>
                </div>
                <div className="flex-[1] w-full">
                  <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 max-h-52">
                    <img
                      src={block.image}
                      alt={block.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
      {/* Global Locations Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <BackgroundEffects variant="section" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Where We Operate">
              Our Global Locations
            </SectionHeading>
            <p className="text-white/60 max-w-2xl mx-auto text-lg text-center mb-16">
              A worldwide presence enabling us to deliver exceptional
              experiences across borders
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/10">
            {locations.map((location, index) => (
              <ScrollReveal key={location.country} delay={index * 0.05}>
                <div className="group relative h-full bg-black p-8 lg:p-10 transition-colors duration-300 hover:bg-white/[0.02]">
                  <div className="absolute top-0 left-0 h-px w-0 bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] group-hover:w-full transition-all duration-500" />

                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="text-xs font-medium tracking-[0.2em] uppercase text-white/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 text-2xl font-semibold text-white tracking-tight">
                        {location.city}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#FFB00F]">
                        {location.country}
                      </p>
                    </div>
                    <svg
                      className="w-5 h-5 text-[#FFB00F] group-hover:text-[#FFB00F] transition-colors duration-300"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                  </div>

                  <div className="h-px w-12 bg-white/10 mb-6" />

                  <p className="text-white/60 text-sm leading-relaxed">
                    {location.address}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      {/* Final CTA */}
      <section className="py-32 bg-black relative overflow-hidden">
        <BackgroundEffects variant="section" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal>
            <SectionHeading>
              {"Let's Build Your Next Signature Event"}
            </SectionHeading>
            <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
              Partner with us to create exceptional experiences that drive
              results
            </p>
            <GradientButton to="/">Get Started</GradientButton>
          </ScrollReveal>
        </div>
      </section>
      <Footer />
    </main>
  );
}
