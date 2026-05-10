import { motion } from "framer-motion";
import BackgroundEffects from "../../components/BackgroundEffects";
import ScrollReveal from "../../components/ScrollReveal";
import SectionHeading from "../../components/SectionHeading";
import Footer from "../../components/Footer";

const features = [
  {
    title: "Pre-Qualified Delegates: Targeting High-Value Decision-Makers   ",
    description:
      "Our events are specifically designed to bring together delegates who are not only influential but also have the authority and budget to make purchasing decisions. We employ a rigorous pre-qualification process to ensure that only the most relevant, high-caliber professionals attend. This means that as an exhibitor or sponsor, you can be confident that the individuals you meet have the decision-making capability and budget to drive meaningful business outcomes.",
  },
  {
    title: "Targeted Networking for Maximum ROI",
    description:
      "Networking at Capstone conferences is more than just an opportunity to meet new people—it’s about making the right connections. Our events attract delegates with significant purchasing power, senior decision-makers, and influential leaders who are actively seeking solutions that can enhance their operations. By focusing on individuals with relevant budgets and decision-making authority, we help you optimize every networking opportunity and maximize your ROI.",
  },
  {
    title: "Data-Driven Insights for Better Decision-Making",
    description:
      "Capstone conferences leverage data-driven insights to pre-qualify delegates based on factors such as spending capacity, decision-making role, and industry relevance. This ensures that our events attract only the most qualified attendees, making every interaction a potential business opportunity. As a result, you can focus your efforts on high-potential leads, optimizing your return on time and investment.",
  },
  {
    title: "Optimized for Business Growth and Strategic Partnerships",
    description:
      "The ultimate goal of any Capstone conference is to create lasting business growth. We carefully curate event content and experiences that align with the interests, pain points, and business objectives of both exhibitors and delegates. Whether through one-on-one matchmaking, dedicated networking sessions, or highly relevant conference tracks, we ensure you leave the event with actionable insights, valuable connections, and new business opportunities that directly impact your bottom line.",
  },
];

export default function Conferences() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/conferences.jpg"
            alt="Capstone Conferences"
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
              Maximizing ROI and Connecting with High-Value Delegatess
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Capstone Conferences:
            </h1>
            <p className="text-md text-white/70 py-4 leading-relaxed text-center">
              At Capstone, we understand that your participation in a conference
              or exhibition is not just an event it’s a strategic investment.
              That’s why we prioritize delivering tangible Return on Investment
              (ROI) for our exhibitors, sponsors, and delegates. By carefully
              curating events and attracting pre-qualified delegates, we ensure
              that you connect with the right individuals who can help drive
              your business forward.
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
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

      {/* Closing Statement */}
      <section className="py-24 bg-black border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent mb-6 leading-tight">
              Capstone: Delivering Measurable ROI Through Targeted Engagement
            </h3>
            <p className="text-white/60 text-base md:text-lg leading-relaxed">
              When you partner with Capstone for your next conference or
              exhibition, you're not just attending another industry event.
              You're entering a strategically designed platform where ROI is
              built into every session, networking opportunity, and business
              connection. Our commitment to attracting pre-qualified delegates
              ensures that your time and investment are spent with the right
              people—those with the budget and decision-making power to make a
              real difference in your business. Join us at Capstone conferences
              and experience how connecting with high-value delegates, building
              meaningful partnerships, and leveraging the power of targeted
              networking can translate into substantial business growth and
              long-term success.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
