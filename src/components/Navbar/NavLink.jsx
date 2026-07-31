import navData from "./navData";

function NavLink({ mobile = false, onClick }) {
  return (
    <>
      {navData.map((item, index) => (
        <div
          key={item.id}
          className={`flex items-center ${
            mobile ? "w-full" : ""
          }`}
        >
          <a
            href={item.href}
            onClick={onClick}
            className={`
              group
              relative
              uppercase
              font-medium
              tracking-[0.18em]
              transition-all
              duration-300

              ${
                mobile
                  ? `
                    block
                    w-full
                    py-3
                    text-xl
                    text-white
                  `
                  : `
                    text-sm
                    text-white/90
                    hover:text-white
                  `
              }
            `}
          >
            {item.title}

            {/* Underline */}

            <span
              className="
                absolute
                left-0
                -bottom-2

                h-[2px]
                w-0

                bg-amber-500

                transition-all
                duration-300

                group-hover:w-full
              "
            />
          </a>

          {/* Desktop Separator */}

          {!mobile && index !== navData.length - 1 && (
            <span
              className="
                mx-5

                text-[8px]

                text-amber-500/70

                select-none
              "
            >
              ●
            </span>
          )}
        </div>
      ))}
    </>
  );
}

export default NavLink;