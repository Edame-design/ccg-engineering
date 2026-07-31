import { motion, AnimatePresence } from "framer-motion";

function HeroShowcase({ project }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={project.id}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        {/* Main Image */}
        <div className="overflow-hidden  shadow-2xl">

          <img
            src={project.image}
            alt={project.title}
            className="
              h-[420px]
              w-full
              object-cover
              transition-transform
              duration-700
              hover:scale-105
            "
          />

        </div>

        {/* Floating Information Panel */}
        <div
          className="
            absolute
            -bottom-10
            left-8
            right-8

           

            bg-white/90

            backdrop-blur-xl

            p-6

            shadow-xl
          "
        >
          <span className="text-xs uppercase tracking-[0.3em] text-amber-500">

            {project.category}

          </span>

          <h3 className="mt-2 text-2xl font-bold text-slate-900">

            {project.title}

          </h3>

          <div className="mt-5 flex justify-between">

            <div>

              <p className="text-xs uppercase text-slate-400">

                Location

              </p>

              <p className="font-semibold">

                {project.location}

              </p>

            </div>

            <div>

              <p className="text-xs uppercase text-slate-400">

                Year

              </p>

              <p className="font-semibold">

                {project.year}

              </p>

            </div>

            <div>

              <p className="text-xs uppercase text-slate-400">

                Status

              </p>

              <p className="font-semibold text-green-600">

                Completed

              </p>

            </div>

          </div>

        </div>

      </motion.div>
    </AnimatePresence>
  );
}

export default HeroShowcase;