import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import footerData from "../../data/footerData";

import FooterColumn from "../../components/Footer/FooterColumn";
import FooterBottom from "../../components/Footer/FooterBottom";

const fade = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        bg-black
        pt-28
      "
    >
      {/* Blueprint Grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          pointer-events-none
        "
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Giant Watermark */}

      <h1
        className="
          pointer-events-none
          absolute
          left-1/2
          top-20
          -translate-x-1/2
          text-[170px]
          font-black
          uppercase
          tracking-widest
          text-white/[0.02]
          select-none
        "
      >
        CCG
      </h1>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Top Statement */}

       <motion.div
  initial={{
    opacity: 0,
    y: 80,
  }}
  whileInView={{
    opacity: 1,
    y: 0,
  }}
  exit={{
    opacity: 0,
    y: -80,
  }}
  viewport={{
    once: false,
    amount: 0.35,
  }}
  transition={{
    duration: 1,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="mb-24 text-center"
>
  <motion.div
    initial={{ width: 0 }}
    whileInView={{ width: 96 }}
    viewport={{ once: false }}
    transition={{ duration: 0.8 }}
    className="mx-auto mb-6 h-1 bg-amber-500"
  />

  <motion.h2
    initial={{
      opacity: 0,
      y: 60,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{
      once: false,
      amount: 0.4,
    }}
    transition={{
      duration: 1,
      delay: 0.15,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="
      heading-font
      text-5xl
      font-bold
      uppercase
      leading-tight
      text-white

      md:text-6xl

      lg:text-7xl
    "
  >
    ENGINEERING
    <br />
    WITHOUT
    <br />
    COMPROMISE.
  </motion.h2>

  <motion.p
    initial={{
      opacity: 0,
      y: 40,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{
      once: false,
      amount: 0.4,
    }}
    transition={{
      duration: 1,
      delay: 0.35,
    }}
    className="
      mx-auto
      mt-8
      max-w-3xl
      text-lg
      leading-8
      text-gray-400
    "
  >
    Building innovative engineering solutions that shape industries,
    strengthen infrastructure and create sustainable value across Africa.
  </motion.p>
</motion.div>

        {/* Main Footer */}

        <div
          className="
            grid
            gap-16

            md:grid-cols-2

            lg:grid-cols-4
          "
        >
          {/* Company */}

          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h2
              className="
                heading-font
                text-4xl
                font-bold
                uppercase
                text-white
              "
            >
              BUILDING
              <br />
              TOMORROW'S
              <br />
              INFRASTRUCTURE.
            </h2>

            <p className="mt-8 leading-8 text-gray-400">
              {footerData.company.description}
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
                transition
                duration-300
                hover:bg-transparent
                hover:text-white
              "
            >
              {footerData.company.button}

              <ArrowRight size={18} />
            </button>
          </motion.div>

          <FooterColumn
            title="Quick Links"
            items={footerData.quickLinks}
            type="links"
          />

          <FooterColumn
            title="Services"
            items={footerData.services}
            type="services"
          />

          <FooterColumn
            title="Contact"
            items={footerData.contact}
            type="contact"
          />
        </div>

        <FooterBottom />

      </div>

    </footer>
  );
}

export default Footer;