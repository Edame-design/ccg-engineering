import {
  Building2,
  BriefcaseBusiness,
  HardHat,
  Hammer,
  Factory,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

const footerData = {
  company: {
    name: "Crown Crest Global Engineering Ltd.",

    slogan:
      "Engineering • Procurement • Construction • Infrastructure",

    description:
      "Delivering innovative engineering, procurement, construction and infrastructure solutions that create lasting value for governments, industries and communities across Nigeria.",

    button: "Start Your Project",
  },

  quickLinks: [
    {
      id: 1,
      title: "Home",
      href: "#home",
    },
    {
      id: 2,
      title: "About",
      href: "#about",
    },
    {
      id: 3,
      title: "Services",
      href: "#services",
    },
    {
      id: 4,
      title: "Projects",
      href: "#projects",
    },
    {
      id: 5,
      title: "Contact",
      href: "#contact",
    },
  ],

  services: [
    {
      id: 1,
      icon: Building2,
      title: "Engineering",
    },
    {
      id: 2,
      icon: HardHat,
      title: "Construction",
    },
    {
      id: 3,
      icon: BriefcaseBusiness,
      title: "Procurement",
    },
    {
      id: 4,
      icon: Factory,
      title: "Industrial Projects",
    },
    {
      id: 5,
      icon: Hammer,
      title: "Infrastructure",
    },
  ],

  contact: [
    {
      id: 1,
      icon: MapPin,
      title: "Address",
      value: "Enugu, Nigeria",
    },
    {
      id: 2,
      icon: Phone,
      title: "Phone",
      value: "+234 XXX XXX XXXX",
    },
    {
      id: 3,
      icon: Mail,
      title: "Email",
      value: "info@ccgengineering.org",
    },
  ],

  socials: [
    {
      id: 1,
      icon: FaLinkedinIn,
      href: "https://linkedin.com",
    },
    {
      id: 2,
      icon: FaFacebookF,
      href: "https://facebook.com",
    },
    {
      id: 3,
      icon: FaInstagram,
      href: "https://instagram.com",
    },
    {
      id: 4,
      icon: FaXTwitter,
      href: "https://x.com",
    },
  ],

  copyright: `© ${new Date().getFullYear()} Crown Crest Global Engineering Ltd. All Rights Reserved.`,
};

export default footerData;