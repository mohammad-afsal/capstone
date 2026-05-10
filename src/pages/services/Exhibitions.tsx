import { motion } from "framer-motion";
import BackgroundEffects from "../../components/BackgroundEffects";
import ScrollReveal from "../../components/ScrollReveal";
import SectionHeading from "../../components/SectionHeading";
import Footer from "../../components/Footer";

const features = [
  {
    title: "Targeted Networking",
    description:
      "In addition to the exhibition itself, Capstone provides dedicated networking zones and matchmaking opportunities to facilitate meaningful connections between exhibitors and potential clients. These focused networking sessions allow exhibitors to engage with senior executives, decision-makers, and influencers in a structured environment, ensuring that each connection is strategically valuable. Whether through pre-arranged one-on-one meetings or informal networking events, Capstone’s exhibitions ensure that your time and efforts lead to valuable conversations and long-term business relationships.",
  },
  {
    title: "A Tailored Experience for Maximum Exposure",
    description:
      "Capstone understands that every brand and product is unique, and as such, we ensure that our exhibitions are tailored to meet your specific needs and objectives. Whether you’re looking to expand your market presence, launch a new product, or establish a stronger foothold in a competitive industry, Capstone creates an exhibition environment that highlights your strengths and provides you with maximum exposure to the right audience. Our expert team works closely with you to design your exhibition booth and presentation, ensuring that your message is clearly communicated and resonates with the people who matter most to your business. With targeted outreach and a personalized approach, we help you position your brand effectively and give you the tools to capture attention and drive engagement.",
  },
  {
    title: "Maximize Your Exhibition ROI with Capstone",
    description:
      "Capstone is committed to helping you achieve tangible business results through our world-class exhibitions. From lead generation to strategic partnerships, our exhibitions offer a powerful avenue to grow your business and reach new heights. With our expert planning, targeted audience, and dedicated event support, Capstone exhibitions are designed to deliver real impact and lasting value for your brand.",
  },
];

export default function Exhibitions() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/exhibitions.jpg"
            alt="Exhibitions at Capstone"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black" />
        </div>
        <BackgroundEffects variant="hero" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-[#FFB00F] font-medium text-sm tracking-wider uppercase mb-4 block">
              Large-Scale Trade Shows
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Exhibitions at Capstone
            </h1>
            <p className="text-md text-white/70 py-4 leading-relaxed text-center">
              Capstone’s exhibitions provide a unique and dynamic platform for
              world-class solution providers to showcase their cutting-edge
              technologies and innovative products to a highly targeted audience
              of potential customers. Whether you're launching a new product,
              expanding your brand presence, or seeking to generate business
              leads, Capstone’s exhibitions create the perfect environment to
              meet your objectives and make a lasting impact on your industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="What We Offer">
              Key Highlights of Capstone Global's Exhibitions
            </SectionHeading>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="max-w-4xl mx-auto mb-12 p-6 rounded-xl bg-gradient-to-r from-white/[0.05] to-transparent border-l-4 border-[#FFB00F]">
              <p className="text-white/70 text-sm leading-[1.8]">
                <strong className="text-[#FFB00F]">
                  Pre-Qualified Audience:
                </strong>{" "}
                Capstone's exhibitions are built to maximize business outcomes
                by ensuring that only relevant, decision-making buyers attend.
                Through our rigorous pre-qualification process, we ensure that
                exhibitors connect with the right audience—those who are
                actively seeking innovative solutions, have purchasing
                authority, and are ready to explore new business partnerships.
                This highly selective approach guarantees that exhibitors meet
                prospective customers who can drive real business results.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <ScrollReveal
                key={feature.title}
                delay={index * 0.1}
                className={`w-full ${
                  // ✅ if last item and odd number, center it
                  features.length % 2 !== 0 && index === features.length - 1
                    ? "lg:col-span-2 lg:w-1/2 lg:mx-auto"
                    : ""
                }`}
              >
                <div className="group h-full p-6 rounded-xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 hover:border-[#FFB00F]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#FFB00F]/5">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#FFB00F]/30 to-[#FF4D00]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-[#FFB00F] font-bold text-sm">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#FFB00F] transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-white/60 leading-[1.7] line-clamp-6">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
