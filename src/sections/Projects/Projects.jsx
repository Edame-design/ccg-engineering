import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProjectCard from "../../components/Projects/ProjectCard";
import projectsData from "../../data/projectsData";

const container = {
  hidden: {},
  show: {
    transition: {
     staggerChildren:0.12,
     delayChildren:0.15
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },

  show: {
    opacity: 1,
    scale: 1,

    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Projects() {
  const featured = projectsData[0];
  const projects = projectsData.slice(1);

  return (
    <section
      id="projects"
      className="bg-slate-950 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{
          once:true,
          amount:0.25
        }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <motion.div
            variants={fadeUp}
            className="mx-auto mb-5 h-1 w-20 bg-amber-500"
          />

          <motion.p
            variants={fadeUp}
            className="uppercase tracking-[0.35em] text-amber-400"
          >
            Featured Projects
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="
              heading-font
              mt-5
              text-4xl
              font-bold
              uppercase
              leading-tight
              text-white

              md:text-5xl

              lg:text-6xl
            "
          >
            PROJECTS THAT
            <br />
            DEFINE EXCELLENCE
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-8 text-lg leading-8 text-gray-400"
          >
            Every project reflects our commitment to engineering
            excellence, innovation and delivering long-term value
            for our clients.
          </motion.p>
        </motion.div>

        {/* Featured Project */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
         viewport={{
         once:true,
         amount:0.25
        }}
        >
          <ProjectCard
            project={featured}
            featured
          />
        </motion.div>

        {/* Other Projects */}

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
          className="mt-10 grid gap-8 md:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={fadeUp}
            >
              <ProjectCard
                project={project}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false }}
          className="mt-24 border border-white/10 bg-white/5 px-10 py-14 text-center backdrop-blur-sm"
        >
          <h3 className="heading-font text-4xl font-bold uppercase text-white">
            Ready To See More?
          </h3>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Explore our portfolio to discover engineering,
            construction and infrastructure projects completed
            across Nigeria with excellence and professionalism.
          </p>

          <button
            className="
              mt-10
              inline-flex
              items-center
              gap-3
              border
              border-amber-500
              bg-amber-500
              px-8
              py-4
              font-semibold
              uppercase
              tracking-[0.15em]
              text-slate-900
              transition-all
              duration-300
              hover:bg-transparent
              hover:text-white
            "
          >
            View All Projects

            <ArrowRight size={18} />
          </button>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;