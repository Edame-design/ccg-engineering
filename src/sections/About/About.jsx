import { motion } from "framer-motion";
import aboutImage from "../../assets/images/about/about.jpg";

// Parent animation
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

// Fade Up Animation
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

// Image Animation
const imageAnimation = {
  hidden: {
    opacity: 0,
    x: -70,
    scale: 1.08,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },
};

function About() {
  return (
    <section
      id="about"
      className="bg-white py-24 lg:py-32 overflow-hidden"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.25 }}
        className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-16 px-6 lg:flex-row lg:gap-20"
      >
        {/* IMAGE */}

        <motion.div
          variants={imageAnimation}
          className="flex-1 overflow-hidden shadow-2xl"
        >
          <img
            src={aboutImage}
            alt="About CCG Engineering"
            className="h-full w-full object-cover transition duration-700 hover:scale-105"
          />
        </motion.div>

        {/* CONTENT */}

        <motion.div
          variants={containerVariants}
          className="flex-1"
        >
          <motion.div
            variants={fadeUp}
            className="mb-5 h-1 w-20 bg-amber-500"
          />

          <motion.p
            variants={fadeUp}
            className="uppercase tracking-[0.35em] text-amber-500"
          >
            About Us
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
              text-slate-900

              md:text-5xl

              lg:text-6xl
            "
          >
            Engineering Excellence
            <br />
            That Builds The Future
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-8 text-lg leading-8 text-slate-600"
          >
            Crown Crest Global Engineering delivers innovative
            engineering, procurement, construction and
            infrastructure solutions across Nigeria. Our commitment
            to quality, safety and innovation enables us to deliver
            projects that create lasting value for industries,
            businesses and communities.
          </motion.p>

          {/* STATS */}

          <motion.div
            variants={containerVariants}
            className="mt-10 grid grid-cols-3 gap-6 border-y border-gray-200 py-8"
          >
            <motion.div
              variants={fadeUp}
              className="text-center"
            >
              <h3 className="text-4xl font-bold text-amber-500">
                15+
              </h3>

              <p className="mt-2 text-sm uppercase tracking-wider text-gray-500">
                Years
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="text-center"
            >
              <h3 className="text-4xl font-bold text-amber-500">
                120+
              </h3>

              <p className="mt-2 text-sm uppercase tracking-wider text-gray-500">
                Projects
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="text-center"
            >
              <h3 className="text-4xl font-bold text-amber-500">
                98%
              </h3>

              <p className="mt-2 text-sm uppercase tracking-wider text-gray-500">
                Satisfaction
              </p>
            </motion.div>
          </motion.div>

          <motion.button
            variants={fadeUp}
            className="
              mt-10
              border
              border-slate-900
              bg-slate-900
              px-8
              py-4
              font-semibold
              uppercase
              tracking-[0.15em]
              text-white
              transition-all
              duration-300
              hover:border-amber-500
              hover:bg-amber-500
            "
          >
            Learn More →
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default About;