import { questions } from "./data";
import { absoluteUrl, site, siteOrigin } from "./site";

export const entityIds = {
  website: `${siteOrigin}/#website`,
  webpage: `${siteOrigin}/#webpage`,
  physician: `${siteOrigin}/#dr-rahul-reddy`,
  clinic: `${siteOrigin}/#androcare-clinic`,
  organization: `${siteOrigin}/#androcare-organization`,
  faq: `${siteOrigin}/#patient-questions`,
};

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

const india = { "@type": "Country", name: "India", alternateName: "IN" };
const telangana = { "@type": "State", name: "Telangana", containedInPlace: india };

const areaServed = [
  { "@type": "City", name: "Hyderabad", containedInPlace: telangana },
  { "@type": "City", name: "Secunderabad", containedInPlace: telangana },
  telangana,
  { "@type": "State", name: "Andhra Pradesh", containedInPlace: india },
  india,
];

const contactPoint = {
  "@type": "ContactPoint",
  telephone: site.phoneTel,
  email: site.email,
  contactType: "appointments",
  availableLanguage: site.languages,
  areaServed: "IN",
};

const knowsAbout = [
  "Andrology",
  "Male infertility",
  "Microsurgical varicocelectomy",
  "Surgical sperm retrieval",
  "Micro-TESE",
  "Erectile dysfunction",
  "Penile prosthesis surgery",
  "Premature ejaculation",
  "Stapler circumcision",
  "Preputioplasty",
  "Chronic prostatitis",
  "Chronic pelvic pain syndrome",
  "Low-intensity shockwave therapy",
  "Peyronie's disease",
  "Platelet-rich plasma therapy",
  "Pelvic floor therapy",
  "Testicular pain",
  "Inflatable penile prosthesis",
  "Testosterone deficiency",
  "Sperm banking",
  "Semen analysis",
];

const physicianAwards = [
  "Icon of the Year, Andrology, National Fertility Awards, 2025",
  "Hall of Fame, Andrologist, National Fertility Awards, 2024",
  "Hall of Fame, Andrologist, National Fertility Awards, 2023",
  "Hall of Fame (Andrologists), South, ETHealthWorld National Fertility Awards, 2022",
  "Icon of the Year, Andrology, Times Healthcare Awards, 2022",
  "Dr. A.P.J. Abdul Kalam Health and Medical Excellence Award, 2021",
  "Hall of Fame, Andrologist, National Fertility Awards, 2019",
  "Best Andrologist, Twin States, Times of India, 2017 to 2019",
  "Prathibha Puraskar, 2016",
  "Andrologist of the Year, South India, Zee Tele Healthcare Awards, 2016",
  "Best Andrologist Award, Worldwide Achievers Healthcare Awards, 2015",
  "Vaidya Ratna Award, 2015 and 2017",
  "Best Junior Surgeon Award, Apollo Group, 2010 to 2011",
  "Special felicitation by the Governor of Telangana, Raj Bhavan",
];

const service = (type: "MedicalTest" | "MedicalProcedure", name: string, path: string) => ({
  "@type": type,
  name,
  url: `https://androcare.in${path}`,
});

const availableService = [
  service("MedicalTest", "Male infertility evaluation", "/male-infertility/"),
  service("MedicalTest", "Semen analysis", "/semen-analysis/"),
  service("MedicalTest", "Sperm DNA fragmentation testing", "/andrology-lab/"),
  service("MedicalTest", "Couple fertility evaluation", "/couple-fertility-evaluation/"),
  service("MedicalProcedure", "Microsurgical varicocelectomy", "/varicocele-treatment/"),
  service("MedicalProcedure", "Surgical sperm retrieval", "/azoospermia-sperm-retrieval/"),
  service("MedicalTest", "Penile Doppler ultrasound", "/erectile-dysfunction-penile-doppler/"),
  service("MedicalProcedure", "Penile prosthesis implantation", "/penile-implants/"),
  service("MedicalProcedure", "Stapler circumcision", "/stapler-circumcision/"),
  service("MedicalProcedure", "Preputioplasty", "/cosmetic-circumcision-preputioplasty/"),
  service("MedicalProcedure", "Sperm cryopreservation", "/sperm-banking/"),
  service("MedicalProcedure", "Low-intensity shockwave therapy", "/shockwave-therapy/"),
  service("MedicalProcedure", "Platelet-rich plasma injection", "/prp-p-shot/"),
  service("MedicalProcedure", "Pelvic floor magnetic stimulation therapy", "/pelvic-floor-therapy/"),
  service("MedicalProcedure", "Microsurgical denervation of the spermatic cord", "/testicular-pain-clinic/"),
  service("MedicalProcedure", "Hydrocelectomy", "/hydrocele-surgery/"),
  service("MedicalProcedure", "Inguinal hernia repair with mesh", "/inguinal-hernia-surgery/"),
  service("MedicalProcedure", "Testicular prosthesis implantation", "/testicular-implants/"),
];

const credentials = [
  ["MBBS", "2002", "MR Medical College, Gulbarga"],
  ["MS, General Surgery", "2007", "Rajah Muthiah Medical College, Chidambaram"],
  ["DNB", "2010", "Apollo Hospitals, Jubilee Hills"],
  ["Fellowship in Andrology & Men's Health", "2013", "Rajiv Gandhi University of Health Sciences"],
].map(([name, dateCreated, institution]) => ({
  "@type": "EducationalOccupationalCredential",
  credentialCategory: "degree",
  name,
  dateCreated,
  recognizedBy: { "@type": "Organization", name: institution },
}));

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": entityIds.website,
      url: `${siteOrigin}/`,
      name: site.name,
      alternateName: site.schemaName,
      description: site.socialDescription,
      inLanguage: "en-IN",
      publisher: { "@id": entityIds.physician },
      creator: { "@id": entityIds.physician },
      about: [{ "@id": entityIds.physician }, { "@id": entityIds.clinic }],
    },
    {
      "@type": "WebPage",
      "@id": entityIds.webpage,
      url: `${siteOrigin}/`,
      name: site.title,
      description: site.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": entityIds.website },
      publisher: { "@id": entityIds.physician },
      about: [{ "@id": entityIds.physician }, { "@id": entityIds.clinic }],
      mainEntity: { "@id": entityIds.physician },
      isAccessibleForFree: true,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: absoluteUrl("/img/og-dr-rahul-reddy.png"),
        width: 1200,
        height: 630,
      },
    },
    {
      "@type": ["Physician", "Person"],
      "@id": entityIds.physician,
      name: site.schemaName,
      alternateName: site.alternateNames,
      honorificPrefix: "Dr.",
      honorificSuffix: site.credentials,
      jobTitle: site.jobTitle,
      url: `${siteOrigin}/`,
      image: absoluteUrl("/img/portrait-awards-wall.webp"),
      worksFor: { "@id": entityIds.clinic },
      workLocation: { "@id": entityIds.clinic },
      address: postalAddress,
      telephone: site.phoneTel,
      email: site.email,
      description:
        "Consultant Microsurgical Andrologist and founder of Androcare, Jubilee Hills, Hyderabad. MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health.",
      knowsAbout,
      knowsLanguage: site.languageCodes,
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "MR Medical College, Gulbarga" },
        { "@type": "CollegeOrUniversity", name: "Rajah Muthiah Medical College, Chidambaram" },
        { "@type": "Hospital", name: "Apollo Hospitals, Jubilee Hills, Hyderabad" },
        { "@type": "CollegeOrUniversity", name: "Rajiv Gandhi University of Health Sciences, Bangalore" },
      ],
      hasCredential: [
        ...credentials,
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "license",
          name: site.registrationName,
          recognizedBy: { "@type": "Organization", name: "Telangana State Medical Council" },
        },
      ],
      identifier: {
        "@type": "PropertyValue",
        propertyID: "Telangana State Medical Council Registration",
        value: "58330",
      },
      memberOf: [
        { "@type": "MedicalOrganization", name: "Urological Society of India" },
        { "@type": "MedicalOrganization", name: "South Zone, Urological Society of India" },
        { "@type": "MedicalOrganization", name: "AP Urological Society" },
        { "@type": "MedicalOrganization", name: "Association of Surgeons of India" },
        { "@type": "MedicalOrganization", name: "International Society for Sexual Medicine" },
        { "@type": "MedicalOrganization", name: "South Asian Society for Sexual Medicine" },
      ],
      award: physicianAwards,
      areaServed,
      sameAs: site.physicianSameAs,
    },
    {
      "@type": "Organization",
      "@id": entityIds.organization,
      name: site.clinicName,
      alternateName: site.clinicAlternateName,
      legalName: site.clinicLegalName,
      url: site.clinicUrl,
      description:
        "Androcare Andrology and Men's Health Institute is an andrology and men's health clinic in Jubilee Hills, Hyderabad, founded in 2014 by Dr. G. Rahul Reddy and operated by Androcare Hospitals Private Limited.",
      founder: { "@id": entityIds.physician },
      foundingDate: site.foundingDate,
      telephone: site.phoneTel,
      email: site.email,
      address: postalAddress,
      contactPoint,
      sameAs: site.clinicSameAs,
    },
    {
      "@type": ["MedicalClinic", "LocalBusiness"],
      "@id": entityIds.clinic,
      name: site.clinicName,
      alternateName: site.clinicAlternateName,
      legalName: site.clinicLegalName,
      url: site.clinicUrl,
      description: "Appointment-based andrology and men's health clinic with an in-house andrology laboratory in Jubilee Hills, Hyderabad.",
      image: "https://androcare.in/images/clinic/androcare-entrance.jpg",
      logo: "https://androcare.in/images/brand/androcare-logo.png",
      telephone: site.phoneTel,
      email: site.email,
      address: postalAddress,
      geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
      openingHours: site.openingHours,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "08:00",
          closes: "18:00",
        },
      ],
      medicalSpecialty: "https://schema.org/Urologic",
      foundingDate: site.foundingDate,
      founder: { "@id": entityIds.physician },
      employee: { "@id": entityIds.physician },
      parentOrganization: { "@id": entityIds.organization },
      isAcceptingNewPatients: true,
      award: ["Best Male Fertility Centre in India, awarded to Androcare, ETHealthWorld National Fertility Awards, 2020"],
      knowsLanguage: site.languageCodes,
      areaServed,
      hasMap: site.mapUrl,
      contactPoint,
      availableService,
      knowsAbout,
      department: {
        "@type": "DiagnosticLab",
        "@id": `${entityIds.clinic}-andrology-lab`,
        name: "Androcare Andrology Laboratory",
        url: "https://androcare.in/andrology-lab/",
        address: postalAddress,
        telephone: site.phoneTel,
        image: "https://androcare.in/images/clinic/androcare-entrance.jpg",
        availableTest: [
          service("MedicalTest", "Semen analysis", "/semen-analysis/"),
          service("MedicalTest", "Sperm DNA fragmentation test", "/andrology-lab/"),
        ],
      },
      sameAs: site.clinicSameAs,
    },
    {
      "@type": "FAQPage",
      "@id": entityIds.faq,
      name: "Questions men ask before a first consultation",
      url: `${siteOrigin}/#ask`,
      inLanguage: "en-IN",
      isPartOf: { "@id": entityIds.webpage },
      about: { "@id": entityIds.physician },
      mainEntity: questions.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export const structuredDataJson = JSON.stringify(structuredData).replace(/</g, "\\u003c");
