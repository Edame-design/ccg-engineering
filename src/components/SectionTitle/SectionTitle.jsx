function SectionTitle({

  eyebrow,

  title,

  description

}) {

  return (

    <div className="max-w-3xl">

      <p className="uppercase tracking-[0.35em] text-amber-500">

        {eyebrow}

      </p>

      <h2 className="mt-3 text-4xl font-black text-slate-900">

        {title}

      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">

        {description}

      </p>

    </div>

  );

}

export default SectionTitle;