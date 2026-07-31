import { motion } from "framer-motion";
import ContactInfo from "../../components/Contact/ContactInfo";
import ContactForm from "../../components/Contact/ContactForm";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -60,
  },

  show: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 60,
  },

  show: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

function Contact() {
  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        bg-slate-950
        py-24
        lg:py-32
      "
    >
      {/* Blueprint Background */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          pointer-events-none
        "
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
        }}
      />

      {/* Amber Glow */}

      <div className="absolute left-0 top-0 h-96 w-96 bg-amber-500/10 blur-[160px]" />

      <div className="absolute right-0 bottom-0 h-96 w-96 bg-blue-500/5 blur-[180px]" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="
          relative
          z-10
          mx-auto
          grid
          max-w-7xl
          gap-20
          px-6
          lg:grid-cols-2
        "
      >
        {/* LEFT */}

        <motion.div variants={fadeLeft}>

          <div className="mb-5 h-1 w-20 bg-amber-500" />

          <p className="uppercase tracking-[0.35em] text-amber-400">
            Contact Us
          </p>

          <h2
            className="
              heading-font
              mt-6
              text-5xl
              font-bold
              uppercase
              leading-[0.95]
              text-white

              lg:text-7xl
            "
          >
            LET'S BUILD
            <br />
            THE FUTURE
            <br />
            TOGETHER.
          </h2>

          <p
            className="
              mt-8
              max-w-xl
              text-lg
              leading-8
              text-gray-400
            "
          >
            Whether you're planning an engineering project,
            commercial development, industrial facility or
            infrastructure investment, our experienced team is
            ready to deliver innovative solutions tailored to
            your needs.
          </p>

          <div className="mt-14">
            <ContactInfo />
          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div variants={fadeRight}>
          <ContactForm />
        </motion.div>

      </motion.div>

      {/* Bottom Banner */}

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.8,
        }}
        className="
          relative
          z-10
          mx-auto
          mt-28
          max-w-7xl
          border-t
          border-white/10
          px-6
          pt-16
          text-center
        "
      >
        <h2
          className="
            heading-font
            text-5xl
            font-bold
            uppercase
            text-white

            md:text-6xl

            lg:text-8xl
          "
        >
          BUILDING
          <br />
          AFRICA'S
          <br />
          FUTURE.
        </h2>

        <p
          className="
            mx-auto
            mt-8
            max-w-3xl
            text-lg
            leading-8
            text-gray-400
          "
        >
          Engineering excellence. Construction innovation.
          Infrastructure that creates lasting impact for
          businesses, governments and communities across Africa.
        </p>
      </motion.div>
    </section>
  );
}

export default Contact;