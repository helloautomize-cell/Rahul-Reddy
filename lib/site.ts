/** Site-wide settings. Change the WhatsApp number here and every link updates. */
export const site = {
  name: "Dr Rahul Reddy G",
  shortName: "Rahul Reddy",
  credentials: "MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health",
  registration: "TSMC Reg. No. 58330",
  clinic: "Androcare, Road No. 70, Jubilee Hills, Hyderabad",
  phoneDisplay: "+91 83328 50090",
  phoneTel: "+918332850090",
  whatsappNumber: "918332850090",
  poweredBy: { label: "Automize Media Labs", href: "https://www.automizemedialabs.com/" },
};

/** Builds a WhatsApp link with a prefilled message. */
export const wa = (text: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const WA_BOOK = wa("Hello, I would like to book a consultation with Dr Rahul Reddy.");
