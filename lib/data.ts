/* All page content lives here, typed, so copy edits never touch components. */

export type Award = {
  year: string;
  title: string;
  body: string;
  tag: string;
  /** File name in /public/img (without extension). Only the photo of THIS award. */
  photo?: { src: string; w: number; h: number };
  /** Award given to the clinic rather than the doctor; shown on a gold card. */
  clinic?: boolean;
};

export const awards: Award[] = [
  { year: "2025", title: "Icon of the Year, Andrology", body: "National Fertility Awards", tag: "National" },
  { year: "2024", title: "Hall of Fame, Andrologist", body: "National Fertility Awards", tag: "National" },
  { year: "2023", title: "Hall of Fame, Andrologist", body: "National Fertility Awards", tag: "National" },
  { year: "2022", title: "Hall of Fame (Andrologists), South", body: "ETHealthWorld National Fertility Awards", tag: "National", photo: { src: "/img/hof-2022.webp", w: 900, h: 1200 } },
  { year: "2022", title: "Icon of the Year, Andrology", body: "Times Healthcare Awards", tag: "National" },
  { year: "2021", title: "Dr. A.P.J. Abdul Kalam Health and Medical Excellence Award", body: "HITEX, Hyderabad", tag: "Regional", photo: { src: "/img/kalam.webp", w: 450, h: 628 } },
  { year: "2020", title: "Best Male Fertility Centre in India, awarded to Androcare", body: "ETHealthWorld National Fertility Awards, The Economic Times", tag: "To his clinic", clinic: true },
  { year: "2019", title: "Hall of Fame, Andrologist", body: "National Fertility Awards", tag: "National" },
  { year: "2017–19", title: "Best Andrologist, Twin States, three years running", body: "Times of India", tag: "Regional" },
  { year: "2016", title: "Prathibha Puraskar", body: "Presented by the Chief Minister of Andhra Pradesh, Shri N. Chandrababu Naidu", tag: "State", photo: { src: "/img/pratibha.webp", w: 419, h: 710 } },
  { year: "2016", title: "Andrologist of the Year, South India", body: "Zee Tele Healthcare Awards", tag: "Regional" },
  { year: "2015", title: "Best Andrologist Award", body: "Worldwide Achievers Healthcare Awards", tag: "National", photo: { src: "/img/achievers-2015.webp", w: 1200, h: 794 } },
  { year: "2015, 2017", title: "Vaidya Ratna Award", body: "For medical service", tag: "Service" },
  { year: "2010–11", title: "Best Junior Surgeon Award", body: "Apollo Group", tag: "Training" },
  { year: "Raj Bhavan", title: "Special felicitation by the Hon'ble Governor of Telangana, Shri Jishnu Dev Varma", body: "For services to andrology", tag: "State" },
];

export const awardTallies = [
  { n: "4×", label: "Hall of Fame, National Fertility Awards" },
  { n: "2×", label: "Icon of the Year, Andrology" },
  { n: "3 yrs", label: "Best Andrologist, Twin States" },
  { n: "1", label: "National award to his clinic" },
];

export const numbers = [
  { n: "6000", plus: true, kind: "Microsurgery", title: "Varicocele ligations", text: "Only the faulty veins tied, under the operating microscope." },
  { n: "5000", plus: true, kind: "Day-care", title: "Circumcisions", text: "Including stapler and cosmetic techniques." },
  { n: "3000", plus: true, kind: "Fertility", title: "TESA retrievals", text: "Sperm retrieval for men with none in the semen." },
  { n: "650", plus: false, kind: "Sexual health", title: "Penile implants", text: "When other treatment has not worked." },
  { n: "500", plus: true, kind: "Microsurgery", title: "Micro-TESE", text: "Microscope-guided sperm retrieval." },
];

export const marquee = [
  "Icon of the Year 2025",
  "Hall of Fame, four times",
  "Best Male Fertility Centre in India 2020, to Androcare",
  "Dr. A.P.J. Abdul Kalam Award 2021",
  "Prathibha Puraskar 2016",
  "Best Andrologist, Twin States",
];

/* Journey: city coordinates are real longitude / latitude. */
export type CityKey = "g" | "c" | "h" | "b";
export const cities: Record<CityKey, { lon: number; lat: number; name: string; role: string }> = {
  g: { lon: 76.83, lat: 17.33, name: "Gulbarga", role: "Medicine" },
  c: { lon: 79.69, lat: 11.4, name: "Chidambaram", role: "Surgery" },
  h: { lon: 78.49, lat: 17.39, name: "Hyderabad", role: "DNB and Androcare" },
  b: { lon: 77.59, lat: 12.97, name: "Bangalore", role: "Andrology" },
};
/** Order the route is drawn in. */
export const route: CityKey[] = ["g", "c", "h", "b", "h"];

export type Stop = { year: string; title: string; place: string; text: string; leg: number; city: CityKey };
export const stops: Stop[] = [
  { year: "1997", title: "MBBS", place: "MR Medical College, Gulbarga", text: "Five years of medicine and an internship across every speciality.", leg: 0, city: "g" },
  { year: "2004", title: "MS, General Surgery", place: "Rajah Muthiah Medical College, Chidambaram", text: "Three years as a surgical resident, learning gentle tissue handling and recovery care.", leg: 1, city: "c" },
  { year: "2007", title: "DNB", place: "Apollo Hospitals, Jubilee Hills", text: "Three years of specialist surgical training at Apollo Hospitals, Hyderabad, the city where he would later build his practice.", leg: 2, city: "h" },
  { year: "2010", title: "Best Junior Surgeon", place: "Apollo Group, Hyderabad", text: "The first of fifteen honours, at the end of his DNB training.", leg: 2, city: "h" },
  { year: "2013", title: "Fellowship in Andrology", place: "RGUHS, Bangalore", text: "Male infertility, sexual medicine and the microsurgery he now performs every week.", leg: 3, city: "b" },
  { year: "2014", title: "Founded Androcare", place: "Jubilee Hills, Hyderabad", text: "A clinic for men's health alone, with its own andrology lab and day-care theatre.", leg: 4, city: "h" },
  { year: "2025", title: "Icon of the Year", place: "National Fertility Awards", text: "Andrology. The most recent of his national honours.", leg: 4, city: "h" },
];

export type Service = { name: string; art: "fert" | "micro" | "sex" | "day" | "men"; intro: string; items: string[] };
export const services: Service[] = [
  { name: "Fertility", art: "fert", intro: "Seeing the male side of a couple's question clearly, so they can plan with real answers rather than guesses.", items: ["Male fertility clinic", "Semen analysis and sperm DNA tests", "Sperm retrieval: TESA, PESA and Micro-TESE", "Sperm banking"] },
  { name: "Microsurgery", art: "micro", intro: "Under the operating microscope, fine structures can be told apart and protected. He uses it for veins, nerves and sperm retrieval.", items: ["Microsurgical selective varicocele ligation", "Varicocele embolization", "Microsurgical spermatic cord denervation for testicular pain", "Penile selective dorsal neurectomy for premature ejaculation"] },
  { name: "Sexual health", art: "sex", intro: "Erection and ejaculation problems, talked through plainly and privately, with treatment matched to the cause.", items: ["Erectile dysfunction", "Sexual dysfunction", "Premature ejaculation", "Shockwave therapy for erectile dysfunction, Peyronie's disease and prostatitis or CPPS, with four shockwave systems: ED1000 and Renova (Direx), Dornier, and Piezowave 2 (Richard Wolf, Germany)", "PRP (P-shot) for erectile dysfunction"] },
  { name: "Implants and surgery", art: "day", intro: "Planned procedures under one roof, most of them as day care.", items: ["Penile implant surgery, including the 3-piece inflatable prosthesis with scrotal pump", "Implants used: Rigicon Rigi10, Tactra (Boston Scientific), Tube (Promedon), Zephyr and Shah Prosthesis", "Certified centre for Rigicon implants", "Testicular implants", "Circumcision clinic: stapler, cosmetic and prepucioplasty", "Certified centre for ZSR stapler circumcision", "Hydrocele surgery", "Hernioplasty (meshplasty) for inguinal hernia"] },
  { name: "Men's health", art: "men", intro: "The conditions men often put off asking about, from pelvic pain to hormones to growing up.", items: ["Prostatitis clinic", "CPPS (chronic pelvic pain) clinic", "Testicular pain clinic", "Pelvic floor therapy (Tesla chair, Kegel chair) for premature ejaculation, prostatitis, seminal vesiculitis and CPPS", "Puberty clinic for boys"] },
];

export const questions = [
  { q: "Is it normal to feel embarrassed?", a: "Most men do, and it is the main reason they wait. The consultation is private, and you can begin by writing your question before you ever visit." },
  { q: "Should I come alone or with my partner?", a: "Either is fine. For fertility questions it helps to come together, and you can ask to speak privately for part of the visit." },
  { q: "Do I need tests before the first visit?", a: "No. Bring any reports you already have. Tests are chosen after the consultation, and most are done in the clinic's own andrology lab." },
  { q: "Can I speak in Telugu?", a: "Yes. Consultations are in English or Telugu, and medical terms are explained in plain words." },
];

export const beyond = [
  { label: "Teacher", title: "Professor of General Surgery", text: "He has taught surgery at GEMS Medical College, Srikakulam, training the next generation of surgeons." },
  { label: "Speaker", title: "Best Paper Presentation", text: "Recognised for his research presentation at the South Asian Society for Sexual Medicine." },
  { label: "Member", title: "Six professional societies", text: "Connected to national and international research and guidelines.", tags: ["USI", "SZUSI", "APUS", "ASI", "ISSM", "SASSM"] },
];

export const chapters = [
  { n: "I", title: "The question", text: "Many men wait years before speaking to anyone about fertility or sexual health, unsure which doctor to see. He built his working life around closing that gap." },
  { n: "II", title: "The training", text: "Medicine in Gulbarga, surgery in Chidambaram, DNB training at Apollo Hyderabad, then a fellowship in andrology in Bangalore. Each step narrowed the focus." },
  { n: "III", title: "The practice", text: "In 2014 he founded Androcare in Jubilee Hills. He still sees each patient and performs each procedure himself, in English or Telugu." },
];
