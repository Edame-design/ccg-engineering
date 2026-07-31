import footerData from "../../data/footerData";
import SocialLinks from "./SocialLinks";

function FooterBottom() {
  return (
    <div
      className="
        mt-20
        flex
        flex-col
        gap-8
        border-t
        border-white/10
        pt-10

        lg:flex-row
        lg:items-center
        lg:justify-between
      "
    >
      <div>

        <p className="text-gray-400">
          {footerData.copyright}
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Designed & Developed with precision.
        </p>

      </div>

      <SocialLinks />

    </div>
  );
}

export default FooterBottom;