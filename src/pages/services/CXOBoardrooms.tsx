import { motion } from "framer-motion";
import BackgroundEffects from "../../components/BackgroundEffects";
import ScrollReveal from "../../components/ScrollReveal";
import SectionHeading from "../../components/SectionHeading";
import Footer from "../../components/Footer";

const features = [
  {
    title: "Tailored Events for Targeted Business Growth",
    description:
      "Capstone’s B2B CXO Boardrooms are customized and private platforms specifically designed to meet your unique business objectives. We work with a range of corporate organizations, industry associations, and government agencies across the globe to conceptualize and execute bespoke events that are meticulously tailored to your needs. Whether your goal is to showcase new solutions, accelerate business discussions, or cultivate strategic partnerships, we create an event agenda that directly addresses your requirements and delivers measurable results. These bespoke platforms allow you to present your solutions in front of a highly targeted audience of decision-makers and influencers—those with the authority and influence to make impactful business decisions. Our intimate, invite-only format ensures that every interaction is meaningful and productive, providing a significant opportunity for you to engage with the right people in a focused, results-oriented setting. Our training programs are not only relevant to the needs of your business but also scalable and adaptable, allowing for effective implementation across different departments or levels within the company. From high-level executives to new hires, we create personalized learning paths that maximize engagement and deliver measurable results.",
  },
  {
    title: "Strategic Networking with Decision-Makers",
    description:
      "One of the key benefits of Capstone’s CXO Boardrooms is the ability to network and engage directly with senior decision-makers who are actively seeking innovative solutions. These exclusive events bring together C-level executives, founders, industry leaders, and other key stakeholders, providing you with a highly curated environment to foster business discussions that matter. By focusing on a select group of top executives, our boardrooms facilitate in-depth, strategic conversations where you can explore mutual opportunities, discuss shared goals, and build enduring relationships. Through structured one-on-one meetings, panel discussions, and roundtable sessions, you can delve into specific challenges, uncover new opportunities, and build valuable business partnerships.",
  },
  {
    title: "Showcase Your Solutions to a Targeted Audience",
    description:
      "Capstone’s B2B CXO Boardrooms are designed to provide you with the ideal showcase platform to present your latest products, services, and solutions. With a customized approach to each event, we ensure that your offerings are presented to a highly relevant audience—business leaders and decision-makers looking to address current and future challenges. Our bespoke events allow you to demonstrate the unique value propositions of your solutions through product demonstrations, case studies, and solution-based presentations. This personalized format ensures that your brand is seen as a trusted industry leader and partner, positioning you at the forefront of innovation and thought leadership within your sector. Additionally, these platforms allow you to highlight how your solutions can directly solve real-world business challenges, offering a clear path to value and ROI for your potential clients.",
  },
  {
    title: "Fostering Enduring Relationships with Existing Customers",
    description:
      "In addition to providing an opportunity to engage with new business prospects, Capstone’s B2B CXO Boardrooms also offer an invaluable opportunity to reconnect with your existing customers. These exclusive events are designed to help you strengthen and nurture long-term relationships, ensuring that your current clients feel valued while exploring additional ways to collaborate. By providing a dedicated space for meaningful conversations with your existing customer base, you not only reinforce your commitment to their success but also open doors for future collaboration. These discussions help identify new needs, areas of growth, and opportunities for upselling, fostering sustainable relationships that drive continued success and business growth.",
  },
  {
    title: "Global Reach with Local Insights",
    description:
      "Capstone collaborates with a broad range of stakeholders—including corporate organizations, industry associations, and government agencies—across the globe. Our global network ensures that our CXO Boardrooms bring together diverse perspectives, enabling a truly international exchange of ideas. We recognize, however, that each market has its own unique dynamics. By maintaining a focus on local market insights, we ensure that every interaction at our events is strategically relevant and grounded in the needs and priorities of the region, helping you make the most of your time and investment. This combination of global expertise and local relevance ensures that your participation is impactful and actionable, enabling you to build relationships and drive business outcomes across markets.",
  },
];

export default function CXOBoardrooms() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/cxo-boardrooms.jpg"
            alt="CXO Boardrooms"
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
              Capstone B2B CXO Boardrooms
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Key Highlights of Capstone's B2B Custom Trainings
            </h1>
            <p className="text-md text-white/70 py-4 leading-relaxed text-center">
              At Capstone, we specialize in creating exclusive B2B CXO
              Boardrooms that offer a dynamic and high-value platform for
              solution and service providers to engage directly with top-tier
              executives, decision-makers, and influencers. Designed for
              corporate organizations, industry associations, and government
              agencies worldwide, our bespoke events serve as powerful business
              development opportunities, enabling you to expand your reach,
              enhance brand visibility, and drive strategic partnerships.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="What We Offer">
              Key Highlights
            </SectionHeading>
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

      {/* Why Choose Section */}
      <section className="py-24 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Benefits">
              Why Choose Capstone's B2B CXO Boardrooms?
            </SectionHeading>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {[
              {
                num: "01",
                title: "Exclusivity",
                desc: "Our events are invite-only, guaranteeing access to only the highest-level decision-makers and influencers in the industry.",
              },
              {
                num: "02",
                title: "Tailored Business Development",
                desc: "Each event is customized to suit your company's unique objectives, providing a platform to present your solutions, network, and engage with the right people.",
              },
              {
                num: "03",
                title: "Targeted Audience",
                desc: "We ensure that the audience at each boardroom consists of decision-makers actively seeking solutions, creating immediate opportunities for meaningful conversations.",
              },
              {
                num: "04",
                title: "Strategic Networking",
                desc: "Engage with C-level executives, key industry leaders, and potential partners in a collaborative, results-driven environment.",
              },
              {
                num: "05",
                title: "Exclusive Showcase Platform",
                desc: "Present your offerings in a highly relevant context, demonstrating value to a carefully curated audience.",
              },
              {
                num: "06",
                title: "Enduring Relationships",
                desc: "Reconnect with existing clients, enhance customer loyalty, and explore new business opportunities to drive long-term success.",
              },
              {
                num: "07",
                title: "Global Reach with Local Relevance",
                desc: "Participate in events that offer both international exposure and insights tailored to specific regional markets.",
              },
              {
                num: "08",
                title: "Measurable Results",
                desc: "Every interaction at Capstone's events is designed to deliver tangible outcomes whether securing new business, deepening customer relationships, or forming strategic partnerships.",
              },
            ].map((item, index) => (
              <ScrollReveal key={item.num} delay={index * 0.05}>
                <div className="group p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-[#FFB00F]/30 transition-all duration-300 h-full">
                  <span className="text-4xl font-bold text-[#FFB00F]/30 group-hover:text-[#FFB00F]/50 transition-colors block mb-4">
                    {item.num}
                  </span>
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {item.desc}
                  </p>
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
