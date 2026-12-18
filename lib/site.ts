/** Site-wide settings. Change the WhatsApp number here and every link updates. */
const fallbackOrigin = "http://localhost:3000";

export const siteOrigin = (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackOrigin).replace(/\/+$/, "");

/** Builds an absolute URL on the configured site origin. */
export const absoluteUrl = (path = "/") => `${siteOrigin}${path.startsWith("/") ? path : `/${path}`}`;

export const site = {
  name: "Dr Rahul Reddy G",
  schemaName: "Dr. G. Rahul Reddy",
  alternateNames: ["Dr Rahul Reddy G", "Dr. G. Rahul Kumar Reddy"],
  shortName: "Rahul Reddy",
  jobTitle: "Consultant Microsurgical Andrologist",
  title: "Dr Rahul Reddy G | Consultant Microsurgical Andrologist, Hyderabad",
  description:
    "Dr Rahul Reddy G, MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health. Founder of Androcare, Jubilee Hills, Hyderabad. Male fertility, microsurgery, sexual health and men's health.",
  socialDescription:
    "Consultant microsurgical andrologist and founder of Androcare, Jubilee Hills, Hyderabad. Male fertility, microsurgery, sexual health and men's health.",
  credentials: "MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health",
  registration: "TSMC Reg. No. 58330",
  registrationName: "Telangana State Medical Council Reg. No. 58330",
  email: "info.androcare@gmail.com",
  clinic: "Androcare, Road No. 70, Jubilee Hills, Hyderabad",
  clinicName: "Androcare Andrology and Men's Health Institute",
  clinicAlternateName: "Androcare",
  clinicLegalName: "Androcare Hospitals Private Limited",
  clinicUrl: "https://androcare.in/",
  doctorProfileUrl: "https://androcare.in/dr-rahul-reddy/",
  address: {
    street: "67-A, Journalist Colony-A, Andhra Jyothi Office Road, Road No. 70, Jubilee Hills",
    locality: "Hyderabad",
    region: "Telangana",
    postalCode: "500033",
    country: "IN",
    countryName: "India",
  },
  geo: { latitude: 17.421542, longitude: 78.409582 },
  phoneDisplay: "+91 83328 50090",
  phoneTel: "+918332850090",
  whatsappNumber: "918332850090",
  openingHours: "Mo-Sa 08:00-18:00",
  hoursDisplay: "Monday to Saturday, 8 AM to 6 PM; Sunday closed",
  languages: ["English", "Telugu"],
  languageCodes: ["en", "te"],
  foundingDate: "2014",
  mapUrl: "https://maps.app.goo.gl/ggpCXCK7mxu3F4Az8",
  physicianSameAs: [
    "https://androcare.in/dr-rahul-reddy/",
    "https://www.practo.com/hyderabad/doctor/dr-rahul-reddy-urologist-1",
  ],
  clinicSameAs: [
    "https://maps.app.goo.gl/ggpCXCK7mxu3F4Az8",
    "https://www.practo.com/hyderabad/clinic/androcare-andrology-men-s-health-institute-jubilee-hills",
    "https://www.youtube.com/@androcareandrologyclinic",
    "https://www.instagram.com/androcareandrologyinstitute/",
    "https://www.facebook.com/androcare",
  ],
  poweredBy: { label: "Automize Media Labs", href: "https://www.automizemedialabs.com/" },
};

/** Builds a WhatsApp link with a prefilled message. */
export const wa = (text: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const WA_BOOK = wa("Hello, I would like to book a consultation with Dr Rahul Reddy.");
