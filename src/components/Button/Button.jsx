function Button({

  children,

  variant = "primary"

}) {

  const styles = {

    primary:
      "bg-amber-500 text-black hover:-translate-y-1 hover:shadow-xl",

    secondary:
      "border border-white text-white hover:bg-white hover:text-black"

  };

  return (

    <button
      className={`

      rounded-full

      px-8

      py-4

      font-semibold

      transition-all

      duration-300

      ${styles[variant]}

      `}
    >

      {children}

    </button>

  );

}

export default Button;