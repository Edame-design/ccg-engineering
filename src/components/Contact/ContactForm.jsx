import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function ContactForm() {
  return (
    <motion.form
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="
        border
        border-white/10
        bg-white/5
        p-8
        lg:p-10
      "
    >
      {/* Heading */}

      <p className="uppercase tracking-[0.3em] text-amber-400">
        Request Consultation
      </p>

      <h2 className="mt-3 text-4xl font-bold uppercase text-white">
        Start Your Project
      </h2>

      <p className="mt-5 leading-7 text-gray-400">
        Tell us about your project and our engineering team will
        contact you as soon as possible.
      </p>

      {/* Form */}

      <div className="mt-10 grid gap-6">

        {/* Row 1 */}

        <div className="grid gap-6 md:grid-cols-2">

          <input
            type="text"
            placeholder="Full Name"
            className="
              border
              border-white/10
              bg-transparent
              px-5
              py-4
              text-white
              outline-none
              transition
              duration-300
              placeholder:text-gray-500
              focus:border-amber-500
            "
          />

          <input
            type="text"
            placeholder="Company Name"
            className="
              border
              border-white/10
              bg-transparent
              px-5
              py-4
              text-white
              outline-none
              transition
              duration-300
              placeholder:text-gray-500
              focus:border-amber-500
            "
          />

        </div>

        {/* Row 2 */}

        <div className="grid gap-6 md:grid-cols-2">

          <input
            type="email"
            placeholder="Email Address"
            className="
              border
              border-white/10
              bg-transparent
              px-5
              py-4
              text-white
              outline-none
              transition
              duration-300
              placeholder:text-gray-500
              focus:border-amber-500
            "
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="
              border
              border-white/10
              bg-transparent
              px-5
              py-4
              text-white
              outline-none
              transition
              duration-300
              placeholder:text-gray-500
              focus:border-amber-500
            "
          />

        </div>

        {/* Row 3 */}

        <div className="grid gap-6 md:grid-cols-2">

          <select
            className="
              border
              border-white/10
              bg-slate-950
              px-5
              py-4
              text-white
              outline-none
              transition
              duration-300
              focus:border-amber-500
            "
          >
            <option>Engineering Consultancy</option>
            <option>Construction</option>
            <option>Procurement</option>
            <option>Infrastructure</option>
            <option>Industrial Project</option>
          </select>

          <select
            className="
              border
              border-white/10
              bg-slate-950
              px-5
              py-4
              text-white
              outline-none
              transition
              duration-300
              focus:border-amber-500
            "
          >
            <option>Project Budget</option>
            <option>Below ₦10 Million</option>
            <option>₦10M - ₦50M</option>
            <option>₦50M - ₦100M</option>
            <option>Above ₦100M</option>
          </select>

        </div>

        {/* Message */}

        <textarea
          rows="6"
          placeholder="Tell us about your project..."
          className="
            resize-none
            border
            border-white/10
            bg-transparent
            px-5
            py-4
            text-white
            outline-none
            transition
            duration-300
            placeholder:text-gray-500
            focus:border-amber-500
          "
        />

        {/* Button */}

        <motion.button
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="
            mt-4
            inline-flex
            items-center
            justify-center
            gap-3
            border
            border-amber-500
            bg-amber-500
            px-8
            py-4
            font-semibold
            uppercase
            tracking-[0.15em]
            text-slate-900
            transition
            duration-300
            hover:bg-transparent
            hover:text-white
          "
        >
          Request Consultation

          <ArrowRight size={18} />
        </motion.button>

      </div>

    </motion.form>
  );
}

export default ContactForm;