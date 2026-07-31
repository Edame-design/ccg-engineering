import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

function FooterColumn({
  title,
  items,
  type = "links",
}) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.2,
      }}
    >
      {/* Heading */}

      <h3
        className="
          mb-8
          text-lg
          font-bold
          uppercase
          tracking-[0.15em]
          text-white
        "
      >
        {title}
      </h3>

      <div className="space-y-5">

        {items.map((itemData) => {

          const Icon = itemData.icon;

          return (
            <motion.div
              key={itemData.id}
              variants={item}
            >
              {/* QUICK LINKS */}

              {type === "links" && (
                <a
                  href={itemData.href}
                  className="
                    group
                    inline-flex
                    items-center
                    gap-3
                    text-gray-400
                    transition-colors
                    duration-300
                    hover:text-amber-400
                  "
                >
                  <ArrowRight
                    size={15}
                    className="
                      -translate-x-3
                      opacity-0
                      transition-all
                      duration-300
                      group-hover:translate-x-0
                      group-hover:opacity-100
                    "
                  />

                  {itemData.title}
                </a>
              )}

              {/* SERVICES */}

              {type === "services" && (
                <div
                  className="
                    group
                    flex
                    items-center
                    gap-3
                    text-gray-400
                    transition-colors
                    duration-300
                    hover:text-amber-400
                  "
                >
                  <Icon
                    size={18}
                    className="
                      transition-transform
                      duration-300
                      group-hover:rotate-6
                    "
                  />

                  <span>{itemData.title}</span>
                </div>
              )}

              {/* CONTACT */}

              {type === "contact" && (
                <div className="flex items-start gap-4">

                  <div
                    className="
                      mt-1
                      text-amber-400
                    "
                  >
                    <Icon size={18} />
                  </div>

                  <div>

                    <p
                      className="
                        text-xs
                        uppercase
                        tracking-[0.2em]
                        text-gray-500
                      "
                    >
                      {itemData.title}
                    </p>

                    <p
                      className="
                        mt-1
                        text-gray-300
                      "
                    >
                      {itemData.value}
                    </p>

                  </div>

                </div>
              )}

            </motion.div>
          );

        })}

      </div>

    </motion.div>
  );
}

export default FooterColumn;