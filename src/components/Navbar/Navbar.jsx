import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, ArrowRight } from "lucide-react";

import NavLink from "./NavLink";
import MobileMenu from "./MobileMenu";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed top-0 left-0 z-50 w-full"
      >
        <div
          className="
            mx-auto
            mt-5
            max-w-7xl
            px-4
            lg:px-6
          "
        >
          <div
            className={`
              flex
              h-20
              items-center
              justify-between

              rounded-xl

              px-6

              transition-all
              duration-500

              ${
                isScrolled
                  ? `
                    bg-slate-950/94
                    backdrop-blur-2xl
                    border
                    border-white/10
                    shadow-2xl
                  `
                  : `
                    bg-slate-950/45
                    backdrop-blur-md
                    border
                    border-white/5
                  `
              }
            `}
          >
            {/* Logo */}

            <a
              href="#home"
              className="group flex flex-col"
            >
              <h1
                className="
                  heading-font
                  text-2xl
                  font-black
                  uppercase
                  tracking-tight
                  text-amber-400
                  transition-all
                  duration-300
                "
              >
                CROWN CREST
              </h1>

              <span
                className="
                  mt-1
                  text-[10px]
                  uppercase
                  tracking-[0.45em]
                  text-gray-400
                "
              >
                GLOBAL ENGINEERING
              </span>

              <span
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
            </a>

            {/* Desktop Navigation */}

            <nav className="hidden lg:flex">
              <NavLink />
            </nav>

            {/* Desktop CTA */}

            <div className="hidden lg:flex items-center">
  <a
    href="#contact"
    className="
      group
      inline-flex
      items-center
      gap-3

      border-l
      border-amber-500/70

      pl-8

      font-semibold
      uppercase
      tracking-[0.18em]

      text-white

      transition-all
      duration-300

      hover:text-amber-400
    "
  >
    Get A Quote

    <ArrowRight
      size={18}
      className="
        transition-transform
        duration-300
        group-hover:translate-x-2
      "
    />
  </a>
</div>

            {/* Mobile Button */}

            <button
              onClick={() => setMenuOpen(true)}
              className="
                flex
                h-11
                w-11

                items-center
                justify-center

                rounded-full

                border
                border-white/10

                text-white

                transition-all
                duration-300

                hover:border-amber-500
                hover:bg-amber-500
                hover:text-black

                lg:hidden
              "
            >
              <motion.div
                whileTap={{
                  scale: 0.9,
                }}
              >
                <Menu size={22} />
              </motion.div>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        open={menuOpen}
        setOpen={setMenuOpen}
      />
    </>
  );
}

export default Navbar;