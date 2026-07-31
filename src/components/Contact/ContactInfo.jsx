import { motion } from "framer-motion";
import contactData from "../../data/contactData";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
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

function ContactInfo() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="grid gap-6"
    >
      {contactData.map((item) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.id}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="
              group
              relative
              overflow-hidden
              border
              border-white/10
              bg-white/5
              p-7
              transition-all
              duration-500
              hover:border-amber-500/70
              hover:bg-white/10
            "
          >
            {/* Top Amber Line */}

            <div
              className="
                absolute
                left-0
                top-0
                h-1
                w-0
                bg-amber-500
                transition-all
                duration-500
                group-hover:w-full
              "
            />

            <div className="flex items-start gap-5">

              {/* Icon */}

              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  border
                  border-amber-500/30
                  bg-amber-500/10
                  text-amber-400
                  transition-all
                  duration-500
                  group-hover:rotate-6
                  group-hover:border-amber-500
                  group-hover:bg-amber-500
                  group-hover:text-slate-900
                "
              >
                <Icon size={28} />
              </div>

              {/* Text */}

              <div className="flex-1">

                <p className="uppercase tracking-[0.25em] text-xs text-amber-400">
                  {item.title}
                </p>

                <h3 className="mt-2 text-xl font-bold text-white">
                  {item.value}
                </h3>

                <p className="mt-3 leading-7 text-gray-400">
                  {item.description}
                </p>

              </div>

            </div>

          </motion.div>
        );
      })}
    </motion.div>
  );
}

export default ContactInfo;