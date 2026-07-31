import heroData from "../../data/heroData";

function HeroGallery({ activeIndex, setActiveIndex }) {
  const activeProject = heroData[activeIndex];

  return (
    <div
      className="
        w-full
        max-w-full

        lg:max-w-2xl
      "
    >
      {/* Main Slide */}

      <div
        className="
          overflow-hidden
          rounded-lg
          border
          border-white/10
          bg-slate-900
          shadow-2xl
        "
      >
        <img
          src={activeProject.image}
          alt={activeProject.title}
          className="
            w-full
            h-72
            object-cover
            transition-all
            duration-700

            sm:h-80
            md:h-[380px]
            lg:h-[450px]
            xl:h-[520px]
          "
        />

        <div className="p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-400">
            {activeProject.category}
          </p>

          <h3 className="mt-2 text-2xl font-semibold text-white">
            {activeProject.title}
          </h3>

          <p className="mt-4 text-gray-300">
            {activeProject.location}
          </p>
        </div>
      </div>

      {/* Indicators */}

      <div className="mt-6 flex justify-center gap-3">
        {heroData.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-2 rounded-full transition-all duration-500 ${
              activeIndex === index
                ? "w-10 bg-amber-400"
                : "w-2 bg-gray-500 hover:bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroGallery;