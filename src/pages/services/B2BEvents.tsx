import { motion } from "framer-motion";
import BackgroundEffects from "../../components/BackgroundEffects";
import ScrollReveal from "../../components/ScrollReveal";
import SectionHeading from "../../components/SectionHeading";
import Footer from "../../components/Footer";

const features = [
  {
    title: "End-to-End Event Management",
    description:
      "From the initial concept to post-event follow-up, Capstone handles every aspect of your B2B event. Our comprehensive approach ensures that every detail is taken care of, so you can focus on your business goals. We manage everything from venue selection, content curation, speaker engagement, delegate management, and marketing campaigns, to creating immersive networking experiences that drive valuable connections.",
  },
  {
    title: "Tailored to Achieve Your Marketing Goals",
    description:
      "We understand that every business has unique objectives when it comes to events. Whether you're looking to build brand awareness, generate high-quality leads, strengthen relationships with existing clients, or showcase thought leadership, we tailor our event strategy to meet your specific goals. By aligning the event with your marketing and business strategies, we ensure that your event drives measurable outcomes and provides a solid return on investment (ROI).  ",
  },
  {
    title: "Expertise in B2B Engagement",
    description:
      "Capstone brings extensive expertise in managing B2B events that create impactful engagements between businesses, stakeholders, and decision-makers. Our team is skilled in curating and managing content that resonates with your target audience—ensuring that every session, panel discussion, and networking opportunity adds value and encourages meaningful interactions. We also facilitate targeted matchmaking, connecting you with high-potential clients, partners, and prospects who are aligned with your business objectives.",
  },
  {
    title: "Streamlined Delegate Management",
    description:
      "One of the keys to a successful B2B event is ensuring that you engage with the right delegates those who have the authority and budget to make decisions that can drive business forward. Through a meticulous delegate pre-qualification process, we ensure that attendees have the appropriate decision-making power and are a good fit for your event. By attracting high-value delegates, we maximize your ROI and ensure that networking efforts are both targeted and productive.",
  },
  {
    title: "Enhanced Networking Opportunities",
    description:
      "Networking is at the core of B2B events, and Capstone’s managed events provide numerous opportunities for delegates and exhibitors to connect. From curated one-on-one meetings to specialized networking zones and matchmaking sessions, we create a collaborative environment that fosters new partnerships, strengthens existing relationships, and opens doors to potential business ventures",
  },
];

export default function B2BEvents() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/b2b-events.jpg"
            alt="B2B Managed Events"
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
              Strategic Business Gatherings
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Capstone's B2B Managed Events
            </h1>
            <p className="text-xl text-white/70 py-4 leading-relaxed text-center">
              Seamlessly Driving Connections and Business Growth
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

          <ScrollReveal delay={0.1}>
            <div className="max-w-4xl mx-auto mb-12 p-6 rounded-xl bg-gradient-to-r from-white/[0.05] to-transparent border-l-4 border-[#FFB00F]">
              <p className="text-white/70 text-sm leading-[1.8]">
                At Capstone, we recognize that events are not just
                gatherings—they are powerful tools for building lasting
                relationships, driving business growth, and achieving your
                organization's core marketing objectives. In today's competitive
                landscape, a well-executed event can make all the difference in
                establishing your brand, engaging with key stakeholders, and
                fostering new business opportunities. However, we understand
                that orchestrating and managing events can be complex, requiring
                a high level of expertise and attention to detail. This is where
                Capstone steps in, offering our B2B Managed Event services to
                take the burden off your shoulders and ensure your event is a
                resounding success.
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
      {/* Trusted Partner Section */}
      <section className="py-24 bg-gradient-to-b from-black to-zinc-950 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFB00F]/20 to-[#FF4D00]/20 mb-8">
                <svg
                  className="w-8 h-8 text-[#FFB00F]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                Capstone: Your Trusted Partner in B2B Event Success
              </h3>
              <p className="text-white/60 text-lg leading-relaxed max-w-4xl mx-auto">
                At Capstone, we take the complexity out of event management by
                offering a seamless, end-to-end service that ensures your event
                exceeds expectations. Our team of event management professionals
                is dedicated to delivering an exceptional experience, handling
                all the logistics and strategic elements so you can focus on
                what matters most: engaging with your target audience and
                achieving your business goals. Whether you're planning a small
                executive roundtable or a large-scale B2B conference, Capstone
                is committed to delivering outstanding results that drive
                business growth, build strong connections, and create lasting
                impact. Let us handle the details while you reap the rewards.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
