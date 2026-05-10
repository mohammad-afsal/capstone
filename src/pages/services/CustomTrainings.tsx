import { motion } from "framer-motion";
import BackgroundEffects from "../../components/BackgroundEffects";
import ScrollReveal from "../../components/ScrollReveal";
import SectionHeading from "../../components/SectionHeading";
import Footer from "../../components/Footer";

const features = [
  {
    title: "Tailored Solutions for Corporate Success",
    description:
      "We understand that every organization has its own set of challenges, goals, and growth aspirations. That's why our training solutions are flexible, customizable, and designed with your organization’s unique culture and objectives in mind. We begin by collaborating closely with you to assess your current skills gaps and organizational needs, whether related to leadership, technical proficiency, process optimization, or team dynamics. Our training programs are not only relevant to the needs of your business but also scalable and adaptable, allowing for effective implementation across different departments or levels within the company. From high-level executives to new hires, we create personalized learning paths that maximize engagement and deliver measurable results.",
  },
  {
    title: "Industry-Leading Expertise and Accreditation",
    description:
      "Capstone Trainings is proud to offer accredited training modules, developed and delivered by esteemed global professionals who are recognized leaders in their respective industries. These trainers bring with them a wealth of practical, real-world experience, ensuring that your employees are equipped with the latest knowledge, tools, and techniques. Our trainers don't just teach theory—they bring their knowledge to life through hands-on insights, practical applications, and real-time problem-solving. By partnering with us, you gain access to world-class instructors who bring global perspectives and cutting-edge industry trends directly into your organization’s learning ecosystem. This ensures that your teams not only gain valuable certifications but also build practical skills that can be applied immediately to tackle business challenges.",
  },
];

export default function CustomTrainings() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/custom-trainings.jpg"
            alt="Custom Trainings"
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
              Capstone B2B Custom Trainings
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Key Highlights of Capstone's B2B Custom Trainings
            </h1>
            <p className="text-md text-white/70 py-4 leading-relaxed text-center">
              At Capstone Trainings, we take immense pride in offering B2B
              Custom Trainings that are meticulously tailored to meet the unique
              needs of your organization. Our comprehensive training solutions
              bridge the gap between traditional in-house methods and advanced
              virtual learning, ensuring an unparalleled educational experience
              for both your teams and your business. Whether you are a small
              enterprise or a large corporation, we work with organizations of
              all sizes to address their specific challenges be they
              corporate-wide or individual hurdles by offering solutions that
              are not only effective but sustainable.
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

      {/* Learning Methodologies Section */}
      <section className="py-24 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Our Approach">
              Engaging and Contemporary Learning Methodologies
            </SectionHeading>
          </ScrollReveal>

          <div className="mt-12 max-w-4xl mx-auto">
            <ScrollReveal>
              <p className="text-white/60 text-lg mb-8 leading-relaxed">
                At Capstone, we embrace modern, interactive learning
                methodologies that go beyond the traditional classroom approach.
                Our training modules incorporate:
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <ul className="space-y-4">
                <li className="flex gap-4 p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#FFB00F]/30 transition-all duration-300">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-[#FFB00F] mt-2" />
                  <p className="text-white/70 leading-relaxed">
                    <strong className="text-white">Case Studies:</strong>{" "}
                    Real-world business scenarios to facilitate experiential
                    learning.
                  </p>
                </li>
                <li className="flex gap-4 p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#FFB00F]/30 transition-all duration-300">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-[#FFB00F] mt-2" />
                  <p className="text-white/70 leading-relaxed">
                    <strong className="text-white">Practical Scenarios:</strong>{" "}
                    Hands-on problem-solving exercises to enhance critical
                    thinking and decision-making.
                  </p>
                </li>
                <li className="flex gap-4 p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#FFB00F]/30 transition-all duration-300">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-[#FFB00F] mt-2" />
                  <p className="text-white/70 leading-relaxed">
                    <strong className="text-white">
                      Self-Assessment Tools:
                    </strong>{" "}
                    Pre-assessments and post-training evaluations to measure
                    knowledge acquisition and identify areas for improvement.
                  </p>
                </li>
                <li className="flex gap-4 p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#FFB00F]/30 transition-all duration-300">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-[#FFB00F] mt-2" />
                  <p className="text-white/70 leading-relaxed">
                    <strong className="text-white">
                      Collaborative Exercises:
                    </strong>{" "}
                    Team-based activities that foster collaboration, leadership,
                    and communication skills.
                  </p>
                </li>
                <li className="flex gap-4 p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#FFB00F]/30 transition-all duration-300">
                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-[#FFB00F] mt-2" />
                  <p className="text-white/70 leading-relaxed">
                    <strong className="text-white">
                      Pre-Course Evaluations:
                    </strong>{" "}
                    Detailed assessments before the course begins to customize
                    the training content according to the specific needs and
                    skill levels of the participants.
                  </p>
                </li>
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-white/60 mt-8 leading-relaxed">
                These methodologies foster a dynamic, engaging learning
                environment, ensuring that employees not only retain knowledge
                but also gain the confidence to apply their newfound skills
                effectively within your organization.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Impactful Results Section */}
      <section className="py-24 bg-gradient-to-b from-zinc-950 to-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Outcomes">
              Impactful Results for Tangible Business Growth
            </SectionHeading>
          </ScrollReveal>

          <div className="mt-12 max-w-4xl mx-auto">
            <ScrollReveal>
              <p className="text-white/60 text-lg text-center mb-12 leading-relaxed">
                The success of our training programs extends far beyond just
                knowledge transfer. At Capstone Trainings, we are focused on
                delivering outcomes that positively impact your organization's
                bottom line. Our training solutions are designed to:
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: "M13 10V3L4 14h7v7l9-11h-7z",
                  title: "Enhance Individual Skills",
                  desc: "Empower your employees with the skills needed to excel in their roles, contributing to improved job performance and higher productivity.",
                },
                {
                  icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
                  title: "Foster Innovation",
                  desc: "Equip your teams with innovative strategies, tools, and techniques that allow them to think creatively and drive business growth.",
                },
                {
                  icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
                  title: "Achieve Certification",
                  desc: "Offer recognized certifications that provide your employees with credible, industry-standard qualifications, boosting both their professional growth and your organization's reputation.",
                },
                {
                  icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                  title: "Drive Financial Growth",
                  desc: "By improving processes, enhancing team collaboration, and fostering innovation, our training programs directly contribute to cost savings, increased efficiency, and greater profitability.",
                },
              ].map((item, index) => (
                <ScrollReveal key={item.title} delay={index * 0.1}>
                  <div className="flex gap-4 p-6 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-[#FFB00F]/30 transition-all duration-300 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-[#FFB00F]/30 to-[#FF4D00]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d={item.icon}
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-sm text-white/50 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.3}>
              <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-[#FFB00F]/10 to-[#FF4D00]/10 border border-[#FFB00F]/20">
                <p className="text-white text-center text-lg leading-relaxed">
                  Our focus is not just on theoretical knowledge but on creating
                  a long-term impact that drives real change within your
                  organization, leading to tangible financial results and
                  business success.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
