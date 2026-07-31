import { motion } from "framer-motion";
import ServiceCard from "../../components/Services/ServiceCard";
import servicesData from "../../data/servicesData";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function Services() {
  return (
    <section
      id="services"
      className="bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <motion.div
            variants={fadeUp}
            className="mx-auto mb-5 h-1 w-20 bg-amber-500"
          />

          <motion.p
            variants={fadeUp}
            className="uppercase tracking-[0.35em] text-amber-500"
          >
            Our Services
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="heading-font mt-5 text-4xl font-bold uppercase leading-tight text-slate-900 md:text-5xl lg:text-6xl"
          >
            ENGINEERING SOLUTIONS
            <br />
            BUILT FOR THE FUTURE
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-8 text-lg leading-8 text-gray-600"
          >
            We provide innovative engineering, construction,
            procurement and infrastructure solutions that
            deliver long-term value across multiple industries.
          </motion.p>
        </motion.div>

        {/* Cards */}

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.15 }}
          className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {servicesData.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Services;