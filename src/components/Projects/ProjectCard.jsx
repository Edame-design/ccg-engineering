import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function ProjectCard({
  project,
  featured = false,
}) {
  return (
    <motion.div
      className={`
        group
        relative
        overflow-hidden
        cursor-pointer
        transform-gpu
        transition-all
        duration-700
        ease-out
        hover:-translate-y-1

        ${
          featured
            ? "h-[520px]"
            : "h-[250px]"
        }
      `}
    >
      {/* Image */}

      <img
        src={project.image}
        alt={project.title}
        className="
          h-full
          w-full
          object-cover
          transition-all
         duration-[1800ms]
         ease-out
         
        
        "
      />

      {/* Overlay */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/90
          via-black/30
          to-transparent
          transition-all
          duration-700
          group-hover:from-black
        "
      />

      {/* Amber Line */}

      <div
        className="
          absolute
          left-0
          top-0
          h-1
          w-0
          bg-amber-500
          transition-transform
          duration-500
          group-hover:w-full
        "
      />

      {/* Content */}

      <div
        className="
          absolute
          bottom-0
          left-0
          w-full
          p-8
        "
      >
        <p
          className="
            uppercase
            tracking-[0.25em]
            text-amber-400
            text-sm
          "
        >
          {project.category}
        </p>

        <h3
          className={`
            mt-3
            font-bold
            text-white
            transition-all
            duration-500
            group-hover:-translate-y-1

            ${
              featured
                ? "text-4xl"
                : "text-2xl"
            }
          `}
        >
          {project.title}
        </h3>

        <p
          className="
            mt-4
            max-w-xl
            leading-7
            text-gray-300
          "
        >
          {project.description}
        </p>

        <div
          className="
            mt-6
            flex
            items-center
            justify-between
          "
        >
          <div className="flex gap-6 text-sm text-gray-400">
            <span>{project.location}</span>

            <span>{project.year}</span>
          </div>

          <button
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              border
              border-white/30
              bg-white/10
              backdrop-blur-md
              transition
              duration-300
              group-hover:border-amber-400
              group-hover:bg-amber-500
            "
          >
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;