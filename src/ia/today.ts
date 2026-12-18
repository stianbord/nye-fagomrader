/** Fakta om bi.no i dag. Kilde: bi.no/no/sitemap.xml og stikkprøver av 176 sider under /studier-og-kurs/ (desember 2026). */
export const sourceNote = "Kilde: bi.no/no/sitemap.xml og stikkprøver av 176 sider under /studier-og-kurs/, desember 2026.";

export const areaNames = {
  finans: "Finans, økonomi og regnskap",
  ki: "KI, digitalisering og analytics",
  juss: "Juss, skatt og eiendom",
  helse: "Helse, skole og barnehage",
  hr: "HR og organisasjonsutvikling",
  innovasjon: "Innovasjon, bærekraft og logistikk",
  marked: "Markedsføring, kommunikasjon og kultur",
  ledelse: "Ledelse og strategi",
  sikkerhet: "Sikkerhet og beredskap",
} as const;

export const areaSlug = (area: string) =>
  area
    .toLowerCase()
    .replace(/æ/g, "a")
    .replace(/ø/g, "o")
    .replace(/å/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Sider per gren under /studier-og-kurs/ i dag (424 sider, inkludert oversiktssiden). */
export const sectionCounts = [
  { path: "/kurs/", count: 164, note: "Ingen oversiktsside, og ikke med i menyen", flag: true },
  { path: "/videreutdanning/", count: 96, note: "Blander fag, bransje, nivå, format og informasjon", flag: false },
  { path: "/bachelorstudier/", count: 36, note: "", flag: false },
  { path: "/soknad-og-opptak/", count: 34, note: "", flag: false },
  { path: "/masterstudier/", count: 31, note: "", flag: false },
  { path: "/kurs-for-bedrifter-og-virksomheter/", count: 26, note: "", flag: false },
  { path: "/phd/", count: 10, note: "", flag: false },
  { path: "/nettstudier/", count: 8, note: "", flag: false },
  { path: "/studere-finans/, -okonomi/, -markedsforing/", count: 8, note: "Utenfor hierarkiet", flag: true },
  { path: "/fagomrader/", count: 4, note: "Bare Datavitenskap og analyse", flag: true },
  { path: "/stipender/", count: 4, note: "", flag: false },
  { path: "Oversiktssiden og to enkeltsider", count: 3, note: "", flag: false },
];

/** Sidene på nivå 2 i Videreutdanning, sortert etter hvilket prinsipp de er ordnet etter. */
export const videreutdanningAxes = [
  { axis: "Fag", color: "#0b4db4", pages: ["finans-og-okonomi", "strategi-og-innovasjon", "analytics-metode-og-ai", "hr-og-organisasjonsutvikling", "markedsforing-og-kommunikasjon", "forretningsjus-og-styring", "helseledelse", "utdanningsledelse", "prosjektledelse", "lede-mennesker-og-prosjekter"] },
  { axis: "Bransje", color: "#6196f4", pages: ["offentlig-sektor-og-utvalgte-bransjer", "kompetanseheving-bransjeprogram"] },
  { axis: "Nivå", color: "var(--bi-primary-80)", pages: ["bachelorniva", "masterniva", "grader"] },
  { axis: "Format og sted", color: "var(--bi-primary-60)", pages: ["nettstudier", "oslo", "kurs-pa-deltid"] },
  {
    axis: "Informasjon og hjelp",
    color: "var(--bi-primary-40)",
    pages: ["hva-er-videreutdanning", "hvorfor", "videreutdanning-lonner-seg", "deltidsstudent", "finansiering", "veiledning", "webinarer-og-eventer", "bygg-videre-pa-din-fagskoleutdanning", "karriere-etter-videreutdanning", "artikler", "profilintervju"],
  },
];

/** Mappene under /kurs/ i dag. */
export const courseFolders = [
  { folder: "hoyskolekurs", count: 45 },
  { folder: "masterprogram", count: 42 },
  { folder: "spesialkurs", count: 33 },
  { folder: "fordypning", count: 12 },
  { folder: "masterprogram-skole", count: 11 },
  { folder: "masterprogram-skatt", count: 8 },
  { folder: "masterprogram-sikkerhet", count: 5 },
  { folder: "bachelorprogram", count: 4 },
  { folder: "customised", count: 4 },
];

/** Finans-sider på bi.no i dag, med grenen de ligger i. */
export const financePages = [
  { branch: "studere-finans", path: "/studere-finans/" },
  { branch: "bachelorstudier", path: "/bachelorstudier/finans/" },
  { branch: "bachelorstudier", path: "/bachelorstudier/business-administration/finans/" },
  { branch: "masterstudier", path: "/masterstudier/finance/" },
  { branch: "masterstudier", path: "/masterstudier/master-in-quantitative-finance/" },
  { branch: "masterstudier", path: "/masterstudier/baerekraft-og-finans/" },
  { branch: "masterstudier", path: "/masterstudier/business/major-in-finance/" },
  { branch: "phd", path: "/phd/finans/" },
  { branch: "videreutdanning", path: "/videreutdanning/finans-og-okonomi/" },
  { branch: "kurs", path: "/kurs/fordypning/finans-og-okonomi/" },
  { branch: "kurs", path: "/kurs/hoyskolekurs/finans/" },
  { branch: "kurs-for-bedrifter", path: "/kurs-for-bedrifter-og-virksomheter/finans/" },
];

/** Det samme tilbudet kan nås fra flere veier. Eksemplet er Master of Management. */
export const severalPaths = [
  { path: "/masterstudier/", what: "Listet under «Masterstudier i kombinasjon med jobb»" },
  { path: "/videreutdanning/masterniva/", what: "Kurs på masternivå, med «Alle kurs kan inngå i en Master of Management-grad»" },
  { path: "/videreutdanning/utdanningsledelse/", what: "Spesialiseringen lenkes fra Master-oversikten til en side under Videreutdanning" },
  { path: "/masterstudier/executive-mba/", what: "Eget menyvalg, og listet både under Master og som «Mastergrader på deltid» under Videreutdanning" },
];

/** Samme type tilbud med ulike merkelapper, slik de står under Master i dag. */
export const labelMess = [
  { name: "Business", label: "Ingen merkelapp", where: "Master", issue: "Mangler kategori" },
  { name: "Business – Major in Economics", label: "Ingen merkelapp", where: "Master", issue: "Mangler kategori" },
  { name: "Global økonomi", label: "Videreutdanning · 15 stp", where: "Master", issue: "Et kurs, listet som studium" },
  { name: "Bachelor in Management", label: "Videreutdanning · 180 stp", where: "Master", issue: "En bachelorgrad, listet under Master" },
  { name: "Master of Management", label: "Ingen merkelapp", where: "Master", issue: "Ligger i Master, ikke i Executive" },
  { name: "Prosjektledelse", label: "Videreutdanning · Executive · ingen", where: "Videreutdanning", issue: "Tre merkelapper på samme kurs, 30 stp" },
  { name: "Siviløkonom", label: "Bachelor · 300 stp", where: "Bachelor", issue: "Listet to ganger, mangler «Bachelor + Master»" },
];
