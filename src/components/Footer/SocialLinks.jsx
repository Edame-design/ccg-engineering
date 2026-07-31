import { motion } from "framer-motion";
import footerData from "../../data/footerData";

function SocialLinks() {
  return (
    <div className="flex items-center gap-4">
      {footerData.socials.map((social) => {
        const Icon = social.icon;

        return (
          <motion.a
            key={social.id}
            href={social.href}
            whileHover={{
              y: -4,
              rotate: 8,
            }}
            whileTap={{
              scale: 0.95,
            }}
            transition={{
              duration: 0.25,
            }}
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              border
              border-white/10
              bg-white/5
              text-gray-300
              transition-colors
              duration-300
              hover:border-amber-500
              hover:bg-amber-500
              hover:text-slate-900
            "
          >
            <Icon size={20} />
          </motion.a>
        );
      })}
    </div>
  );
}

export default SocialLinks;