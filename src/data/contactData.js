import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

const contactData = [
  {
    id: 1,
    icon: MapPin,

    title: "Head Office",

    value:
      "Enugu, Nigeria",

    description:
      "Visit our engineering office for project consultations and business meetings.",
  },

  {
    id: 2,
    icon: Phone,

    title: "Call Us",

    value:
      "+234 90 6680 5894",

    description:
      "Speak directly with our engineering and project management team.",
  },

  {
    id: 3,
    icon: Mail,

    title: "Email",

    value:
      "info@ccgengineering.org",

    description:
      "Send your project enquiries and we'll respond promptly.",
  },

  {
    id: 4,
    icon: Clock,

    title: "Working Hours",

    value:
      "Mon - Fri | 9:00 AM - 5:00 PM",

    description:
      "Available during business hours for consultations and support.",
  },
];

export default contactData;