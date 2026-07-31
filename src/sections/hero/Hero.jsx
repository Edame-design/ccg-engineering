import { useEffect, useState } from "react";
import HeroGallery from "../../components/heroGallery/HeroGallery";
import heroData from "../../data/heroData";

function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [resetTimer, setResetTimer] = useState(false);

  const activeProject = heroData[activeIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [resetTimer]);

  const handleSlideChange = (index) => {
    setActiveIndex(index);
    setResetTimer((prev) => !prev);
  };

  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden pt-20"
    >
      {/* Background */}

      <img
        src={activeProject.image}
        alt={activeProject.title}
        className="absolute inset-0 h-full w-full object-cover transition-all duration-700"
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-slate-950/70"></div>

      {/* Hero Content */}

      <div
        className="
          relative
          z-20
          mx-auto
          grid
          grid-cols-1
          items-center
          max-w-7xl
          gap-16
          px-6
          pt-28
          pb-16

          sm:px-8
          md:px-10

          lg:grid-cols-[1.15fr_0.85fr]
          lg:gap-20
          lg:pt-36
          lg:pb-20
        "
      >
        {/* LEFT */}

        <div className="order-1 text-center lg:text-left">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-amber-400 sm:text-sm">
            {activeProject.subtitle}
          </p>

          <h1
            className="
              heading-font
              text-5xl
              font-bold
              uppercase
              leading-[0.9]
              tracking-tight
              text-white

              sm:text-6xl
              md:text-7xl
              xl:text-[5.5rem]
              2xl:text-[6.5rem]
            "
          >
            BUILDING
            <br />
            AFRICA'S
            <br />
            FUTURE
          </h1>

          <p
            className="
              mx-auto
              mt-8
              max-w-xl
              text-base
              leading-8
              text-gray-200

              sm:text-lg

              lg:mx-0
            "
          >
            {activeProject.description}
          </p>

          <div
            className="
              mt-10
              flex
              flex-col
              justify-center
              gap-4

              sm:flex-row

              lg:justify-start
            "
          >
            <button
              className="
                w-full
                border
                border-amber-500
                bg-amber-500
                px-8
                py-4
                font-semibold
                uppercase
                tracking-[0.15em]
                transition-all
                duration-300
                hover:bg-amber-400

                sm:w-auto
              "
            >
              Explore Projects
            </button>

            <button
              className="
                w-full
                border
                border-white
                px-8
                py-4
                font-semibold
                uppercase
                tracking-[0.15em]
                text-white
                transition-all
                duration-300
                hover:bg-white
                hover:text-black

                sm:w-auto
              "
            >
              Our Services
            </button>
          </div>
        </div>

        {/* RIGHT */}

        <div
          className="
            order-2
            mt-12
            flex
            justify-center
            w-full

            lg:mt-0
            lg:justify-end
          "
        >
          <HeroGallery
            activeIndex={activeIndex}
            setActiveIndex={handleSlideChange}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;