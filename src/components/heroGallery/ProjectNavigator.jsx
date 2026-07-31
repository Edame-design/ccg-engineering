function ProjectNavigator({
  projects,
  activeProject,
  setActiveProject,
}) {
  return (
    <div
      className="
        mt-20

        flex

        flex-wrap

        justify-center

        gap-5
      "
    >
      {projects.map((project, index) => (
        <button
          key={project.id}
          onClick={() => setActiveProject(project)}
          className="group text-left"
        >
          <p
            className={`
              text-4xl
              font-black
              transition

              ${
                activeProject.id === project.id
                  ? "text-amber-500"
                  : "text-white/30"
              }
            `}
          >
            0{index + 1}
          </p>

          <div
            className={`
              mt-2
              h-[3px]
              rounded-full
              transition-all

              ${
                activeProject.id === project.id
                  ? "w-full bg-amber-500"
                  : "w-0 bg-white group-hover:w-full"
              }
            `}
          />

          <p className="mt-3 text-sm uppercase tracking-wide text-white">

            {project.category}

          </p>
        </button>
      ))}
    </div>
  );
}

export default ProjectNavigator;