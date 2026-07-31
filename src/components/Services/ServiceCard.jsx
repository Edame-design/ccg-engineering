import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
      }}
      className="group relative overflow-hidden border border-gray-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-amber-500 hover:shadow-2xl"
    >
      {/* Top Accent */}

      <div className="absolute left-0 top-0 h-1 w-0 bg-amber-500 transition-all duration-500 group-hover:w-full" />

      {/* Number */}

      <span className="text-sm font-semibold tracking-[0.35em] text-gray-400">
        {service.number}
      </span>

      {/* Icon */}

      <div className="mt-6 inline-flex border border-gray-200 p-4 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-amber-500">
        <Icon
          size={34}
          className="text-slate-900 transition-colors group-hover:text-amber-500"
        />
      </div>

      {/* Title */}

      <h3 className="mt-6 text-2xl font-bold text-slate-900 transition-all duration-500 group-hover:translate-x-2">
        {service.title}
      </h3>

      {/* Description */}

      <p className="mt-5 leading-8 text-gray-600">
        {service.description}
      </p>

      {/* Link */}

      <button className="mt-8 flex items-center gap-3 font-semibold uppercase tracking-[0.15em] text-slate-900 transition-all duration-500 group-hover:translate-x-2 group-hover:text-amber-500">
        Learn More

        <ArrowRight
          size={18}
          className="transition-transform duration-500 group-hover:translate-x-2"
        />
      </button>
    </motion.div>
  );
}

export default ServiceCard;