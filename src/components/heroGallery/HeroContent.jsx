import Button from "../Button/Button";

function HeroContent({ project }) {
  return (
    <div className="max-w-2xl">

      <p className="mb-4 uppercase tracking-[0.35em] text-amber-400">
        {project.subtitle}
      </p>

      <h1
        className="
          text-5xl
          font-black
          leading-tight
          text-white

          md:text-6xl

          xl:text-7xl
        "
      >
        {project.title}
      </h1>

      <p
        className="
          mt-8
          max-w-xl
          text-base
          leading-8
          text-slate-200

          md:text-lg
        "
      >
        {project.description}
      </p>

      <div className="mt-12 flex flex-wrap gap-4">

        <Button>

          Explore Projects

        </Button>

        <Button variant="secondary">

          Our Services

        </Button>

      </div>

    </div>
  );
}

export default HeroContent;