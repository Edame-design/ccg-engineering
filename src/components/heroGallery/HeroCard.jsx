function HeroCard({ project, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        relative
        overflow-hidden
        border
        transition-all
        duration-500

        ${
          active
            ? "border-amber-400 scale-105"
            : "border-transparent opacity-70 hover:opacity-100"
        }
      `}
    >
      <img
        src={project.image}
        alt={project.title}
        className="
         h-16
        w-24
        sm:h-20
        sm:w-28
          object-cover
        "
      />

      <div
        className={`
          absolute
          inset-0
          transition

          ${
            active
              ? "bg-transparent"
              : "bg-black/35"
          }
        `}
      />

      {active && (
        <div className="absolute bottom-0 left-0 h-1 w-full bg-amber-400"></div>
      )}
    </button>
  );
}

export default HeroCard;