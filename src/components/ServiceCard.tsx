import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  slug: string;
  backgroundImage?: string;
}

export default function ServiceCard({
  title,
  description,
  slug,
  backgroundImage,
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative h-80 rounded-2xl overflow-hidden"
    >
      {/* Background Image or Gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
        style={{
          backgroundImage: backgroundImage
            ? `url(${backgroundImage})`
            : "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)",
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />

      {/* Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6">
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#FFB00F] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-white/60 text-sm leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>

        {/* Read More Button */}
        <Link
          to={`/services/${slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#FFB00F] group-hover:text-white transition-colors duration-300"
        >
          <span>Read More</span>
          <svg
            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>
      </div>

      {/* Border Glow on Hover */}
      <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-[#FFB00F]/30 transition-colors duration-300" />
    </motion.div>
  );
}
