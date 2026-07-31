import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import navData from "./navData";

function MobileMenu({ open, setOpen }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm"
          />

          {/* Drawer */}

          <motion.aside
            initial={{
              opacity: 0,
              x: 80,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              x: 80,
              scale: 0.96,
            }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              fixed
              right-5
              top-5
              bottom-5

              z-50

              flex
              flex-col

              w-[320px]
              max-w-[calc(100vw-2.5rem)]

              rounded-2xl

              border
              border-white/10

              bg-slate-950/95

              backdrop-blur-2xl

              shadow-2xl
              shadow-black/60
            "
          >
            {/* Header */}

            <div className="flex items-center justify-between border-b border-white/10 px-6 py-6">

              <div>

                <h2 className="heading-font text-2xl font-black uppercase text-amber-400">
                  CROWN CREST
                </h2>

                <p className="mt-1 text-[10px] uppercase tracking-[0.4em] text-gray-500">
                  GLOBAL ENGINEERING
                </p>

              </div>

              <button
                onClick={() => setOpen(false)}
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center

                  rounded-full

                  border
                  border-white/10

                  transition-all
                  duration-300

                  hover:border-amber-500
                  hover:bg-amber-500
                  hover:text-black
                "
              >
                <X size={18} />
              </button>

            </div>

            {/* Navigation */}

            <div className="flex-1 overflow-y-auto px-7 py-8">

              <div className="space-y-7">

                {navData.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}

                    initial={{
                      opacity: 0,
                      x: 20,
                    }}

                    animate={{
                      opacity: 1,
                      x: 0,
                    }}

                    transition={{
                      delay: index * 0.08,
                    }}

                    className="group flex items-center gap-5"
                  >
                    <span className="text-xs tracking-[0.3em] text-amber-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="flex-1">

                      <h3
                        className="
                          text-lg
                          uppercase
                          tracking-[0.18em]

                          text-white

                          transition-all
                          duration-300

                          group-hover:text-amber-400
                        "
                      >
                        {item.title}
                      </h3>

                      <div
                        className="
                          mt-2
                          h-[2px]
                          w-0

                          bg-amber-500

                          transition-all
                          duration-500

                          group-hover:w-full
                        "
                      />

                    </div>

                  </motion.a>
                ))}

              </div>

            </div>

            {/* Bottom */}

           {/* Bottom */}

<div className="mt-auto border-t border-white/10 p-6">

  <a
    href="#contact"
    onClick={() => setOpen(false)}
    className="
      group

      flex
      w-full

      items-center
      justify-center
      gap-3

      border
      border-amber-500

      bg-amber-500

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
    Get A Quote

    <ArrowRight
      size={18}
      className="
        transition-transform
        duration-300
        group-hover:translate-x-1
      "
    />
  </a>

  <div className="mt-6 border-t border-white/10 pt-6">

    <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
      CONTACT
    </p>

    <p className="mt-3 text-white">
      info@ccgengineering.org
    </p>

    <p className="mt-1 text-gray-400">
      +234 XXX XXX XXXX
    </p>

  </div>

</div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default MobileMenu;