import { areaNames, areaSlug } from "./today";

export { areaNames, areaSlug };

/** Den foreslåtte strukturen: studieform først, så studienivå, så filtre. Fagområdene er en egen vei inn på tvers. */
export const studieformer = [
  {
    form: "Heltid",
    path: "/studier-og-kurs/heltid/",
    levels: [
      { level: "Årsstudium", example: "Markedsøkonomi", meta: "60 stp." },
      { level: "Bachelor", example: "Markedsføringsledelse", meta: "180 stp." },
      { level: "Master", example: "Finance", meta: "120 stp." },
      { level: "Ph.D.", example: "Regnskap", meta: "240 stp." },
    ],
  },
  {
    form: "Deltid",
    path: "/studier-og-kurs/videreutdanning/",
    levels: [
      { level: "Kurs på bachelornivå", example: "Effektive team", meta: "7,5 stp." },
      { level: "Kurs på masternivå", example: "Global økonomi", meta: "15 stp." },
      { level: "Grader og spesialiseringer", example: "Management – Bygg din egen grad", meta: "90 / 180 stp." },
      { level: "Kurs for bedrifter", example: "Tilpasset sektoren", meta: "Finansnæringen" },
    ],
  },
  {
    form: "Nettstudier – digitalt",
    path: "/studier-og-kurs/nettstudier/",
    levels: [
      { level: "Årsstudium", example: "Markedsøkonomi", meta: "60 stp." },
      { level: "Kurs på bachelornivå", example: "Effektiv ledelse", meta: "15 stp." },
      { level: "Bachelor", example: "Markedsføringsledelse", meta: "180 stp." },
    ],
  },
];

export const filters = [
  { name: "Fagområde", note: "Ni fagområder med underkategorier" },
  { name: "Bransje (B2B)", note: "For kurs for bedrifter, f.eks. Finansnæringen og Helse" },
  { name: "Sted", note: "Oslo, Bergen, Trondheim, Stavanger" },
  { name: "Oppstart", note: "Høst, vår, og start gjennom året for deltid" },
  { name: "Undervisningsspråk", note: "Norsk og engelsk" },
  { name: "KI-veiledning", note: "Beskriv ønsker og erfaring, så foreslår søket tilbud" },
];

export type Change = "Samme sted" | "Flyttes" | "Slås sammen" | "Blir filter" | "Ny side" | "Rettes";
export const changeOrder: Change[] = ["Samme sted", "Rettes", "Flyttes", "Slås sammen", "Blir filter", "Ny side"];
export const changeHelp: Record<Change, string> = {
  "Samme sted": "Samme nivå og adresse, brødsmulen får studieform",
  Rettes: "Som over, men navn, H1, tittel eller adresse rettes",
  Flyttes: "Siden får ny plass i treet, f.eks. i en annen studieform",
  "Slås sammen": "Siden peker (301) til en annen side",
  "Blir filter": "Grenen blir et filter, og siden en forhåndsvalgt visning",
  "Ny side": "Siden finnes ikke i dag",
};

export type Group = "Heltid" | "Deltid" | "Nettstudier" | "Fagområder" | "Andre sider";
export const groupOrder: Group[] = ["Heltid", "Deltid", "Nettstudier", "Fagområder", "Andre sider"];

export type PageEntry = {
  group: Group;
  title: string;
  /** Sti i dag, under /studier-og-kurs/ */
  now: string;
  h1Now?: string;
  /** Foreslått brødsmule, uten «Studier og kurs» */
  next: string[];
  /** Ny sti, bare når den endres */
  nextPath?: string;
  h1Next?: string;
  area: string;
  changes: Change[];
  reason: string;
  /** Antall sider raden gjelder, når den samler flere */
  count?: number;
};

const { finans, ki, juss, helse, hr, innovasjon, marked, ledelse, sikkerhet } = areaNames;
export const severalAreas = "Flere fagområder";

/** Hva hver fagområdeside erstatter eller samler. */
const areaPageReason: Record<string, string> = {
  [finans]: "Samler Finans-sidene som i dag ligger i sju grener, på tvers av heltid, deltid og nett, og erstatter /studere-finans/ og /studere-okonomi/ (301). Underkategorier: Bedriftsøkonomi og økonomistyring, Finans og investering, Bærekraftig finans, Fintech, Regnskap og revisjon, Samfunnsøkonomi og matematikk.",
  [ki]: "Bygger videre på /fagomrader/Datavitenskap-og-analyse/ og samler studier fra alle studieformer.",
  [juss]: "Samler juss, skatt og eiendom fra heltid og deltid i én liste per underkategori.",
  [helse]: "Samler helse-, skole- og barnehageledelse, som i dag ligger spredt i Videreutdanning og kurs. Fagsiden Helseledelse blir en del av den.",
  [hr]: "Samler HR, organisasjonspsykologi og arbeidsmiljø fra alle studieformer.",
  [innovasjon]: "Samler innovasjon, bærekraft og logistikk, inkludert majorene i Master in Business.",
  [marked]: "Samler markedsføring, kommunikasjon og kultur, og erstatter /studere-markedsforing/ (301).",
  [ledelse]: "Samler ledelse og strategi, inkludert prosjektledelse og Executive MBA. Størst av fagområdene, så siden bruker underkategoriene som inndeling.",
  [sikkerhet]: "Samler sikkerhet og beredskap. Lite fagområde, så siden viser alt i én liste med to underkategorier.",
};

const same: Change[] = ["Samme sted"];
const fixed: Change[] = ["Rettes"];
const moved: Change[] = ["Flyttes"];
const movedFixed: Change[] = ["Flyttes", "Rettes"];

const lowerFirst = (text: string) => `${text.charAt(0).toLowerCase()}${text.slice(1)}`;

/** Programside under /bachelorstudier/ som blir værende i Heltid. */
const bachelor = (title: string, slug: string, h1Now: string, h1Next: string, area: string, reason: string, changes: Change[] = fixed, next?: string[], extra: Partial<PageEntry> = {}): PageEntry => ({
  group: "Heltid",
  title,
  now: `/bachelorstudier/${slug}/`,
  h1Now,
  next: next ?? ["Heltid", "Bachelor", h1Next],
  h1Next,
  area,
  changes,
  reason,
  ...extra,
});

const master = (title: string, slug: string, h1Now: string, h1Next: string, area: string, reason: string, changes: Change[] = fixed, next?: string[], extra: Partial<PageEntry> = {}): PageEntry => ({
  group: "Heltid",
  title,
  now: `/masterstudier/${slug}/`,
  h1Now,
  next: next ?? ["Heltid", "Master", h1Next],
  h1Next,
  area,
  changes,
  reason,
  ...extra,
});

const phd = (title: string, slug: string, area: string, reason = "H1 er navnet på spesialiseringen. Nivået står i merkelappen «Ph.D.» og i sidetittelen («Ph.D. i …»), slik at siden ikke deler tittel med bachelor- og masterstudiene i samme fag.", changes: Change[] = fixed, extra: Partial<PageEntry> = {}): PageEntry => ({
  group: "Heltid",
  title: `Ph.D. i ${lowerFirst(title)}`,
  now: `/phd/${slug}/`,
  h1Now: title,
  next: ["Heltid", "Ph.D.", title],
  h1Next: title,
  area,
  changes,
  reason,
  ...extra,
});

const majorReason = "Major i Master in Business. Hovedfagområdet følger fagområdeforslaget, og majoren vises også på fagområdesiden den handler om.";
const major = (name: string, slug: string, area: string, extraReason = ""): PageEntry =>
  master(`Major in ${name}`, `business/${slug}`, `Major in ${name}`, `Master in Business – Major in ${name}`, area, `${majorReason} ${extraReason}`.trim(), fixed, ["Heltid", "Master", "Master in Business", `Major in ${name}`]);

/** Mastergrader som tas ved siden av jobb. De ligger under Master i dag, men hører til Deltid › Grader og spesialiseringer. */
const deltidDegree = (title: string, slug: string, h1Now: string, h1Next: string, area: string, reason: string, extra: Partial<PageEntry> = {}): PageEntry => ({
  group: "Deltid",
  title,
  now: `/masterstudier/${slug}/`,
  h1Now,
  next: ["Deltid", "Grader og spesialiseringer", h1Next],
  h1Next,
  area,
  changes: movedFixed,
  reason,
  ...extra,
});

export const pages: PageEntry[] = [
  // Heltid: oversikter
  { group: "Heltid", title: "Heltid (oversikt)", now: "Finnes ikke", next: ["Heltid"], nextPath: "/studier-og-kurs/heltid/", h1Next: "Heltidsstudier ved BI", area: "–", changes: ["Ny side"], reason: "Første valg på Studier og kurs. Viser alle nivåer samtidig (årsstudium, bachelor, master, Ph.D.), så ingen må gjette seg til at BI har et Ph.D.-tilbud. Forklarer også hva det betyr å studere på heltid, med lenker til Søknad og opptak." },
  { group: "Heltid", title: "Informasjon om heltid", now: "/bachelorstudier/hvorfor-ta-en-bachelor-pa-bi/, /masterstudier/hvorfor-ta-en-master-pa-bi/, /soknad-og-opptak/…heltid/", next: ["Heltid"], area: "–", changes: ["Slås sammen"], reason: "Det som er felles for heltid, som hvorfor BI, står på oversiktssiden Heltid. Hvordan man søker og finansiering via Lånekassen blir i Søknad og opptak. Det blir ingen egen artikkelside. I dag ligger dette spredt på fem sider.", count: 5 },
  { group: "Heltid", title: "Bachelor (oversikt)", now: "/bachelorstudier/", h1Now: "Bachelorstudier", next: ["Heltid", "Bachelor"], h1Next: "Bachelor på heltid", area: "–", changes: ["Rettes"], reason: "Adressen er godt kjent og beholdes. Bryteren «Heltid | Deltid og Nettstudier» fjernes, siden studieform nå er valgt før nivå. Listen er allerede gruppert etter fagområde, og beholder det." },
  { group: "Heltid", title: "Master (oversikt)", now: "/masterstudier/", h1Now: "Masterstudier", next: ["Heltid", "Master"], h1Next: "Master på heltid", area: "–", changes: ["Rettes"], reason: "Adressen er godt kjent og beholdes. Listen over 14 heltidsstudier i alfabetisk rekkefølge grupperes etter fagområde. Listen «i kombinasjon med jobb» flyttes til Deltid › Grader." },
  { group: "Heltid", title: "Ph.D. (oversikt)", now: "/phd/", h1Now: "Ph.D.", next: ["Heltid", "Ph.D."], h1Next: "Ph.D. ved BI", area: "–", changes: ["Rettes"], reason: "Ph.D. er et heltidsstudium og ligger under Heltid, og vises med merkelapp «Ph.D.» over programnavnet. Oversikten lenkes både fra Heltid og fra forsiden." },
  { group: "Heltid", title: "Årsstudium (oversikt)", now: "Finnes ikke", next: ["Heltid", "Årsstudium"], nextPath: "/studier-og-kurs/arsstudium/", h1Next: "Årsstudium på heltid", area: "–", changes: ["Ny side"], reason: "Årsstudiene (60 stp.) ligger i dag blant bachelorstudiene uten egen gruppe, under navnet årsenhet. De får en egen oversikt, slik at de ikke forveksles med hele bachelorgrader. «Årsstudium» brukes overalt, fordi det har 2 470 i søkevolum, mot 70 for «årsenhet» (Dentsu)." },

  // Heltid: bachelor
  bachelor("Økonomi og administrasjon", "okonomi-og-administrasjon", "Økonomi og administrasjon", "Bachelor i økonomi og administrasjon", finans, "Plassering og URL beholdes. Nivået i H1 skiller siden fra årsstudiet og kursene med nesten samme navn."),
  bachelor("Business Administration (BBA)", "business-administration", "Business Administration (BBA)", "Bachelor in Business Administration (BBA)", finans, "Spesialiseringene ligger under programmet i dag, og det beholdes."),
  bachelor("BBA: Finans", "business-administration/finans", "Finans", "Finans i Business Administration (BBA)", finans, "Samme H1 og tittel («Finans | BI») som Ph.D. i finans, og samme H1 som Bachelor i finans og Master in Finance. Siden må si at den er en spesialisering, og lenke til det frittstående studiet.", fixed, ["Heltid", "Bachelor", "Bachelor in Business Administration (BBA)", "Finans"]),
  bachelor("BBA: Internasjonal økonomi", "business-administration/internasjonal-okonomi", "Internasjonal økonomi", "Internasjonal økonomi i Business Administration (BBA)", finans, "Spesialisering i BBA. H1 sier ikke hvilket studium siden hører til.", fixed, ["Heltid", "Bachelor", "Bachelor in Business Administration (BBA)", "Internasjonal økonomi"]),
  bachelor("BBA: Shipping", "business-administration/shipping", "Shipping", "Shipping i Business Administration (BBA)", innovasjon, "Spesialisering i BBA. Vises også på fagområdesiden for logistikk og forsyningskjeder.", fixed, ["Heltid", "Bachelor", "Bachelor in Business Administration (BBA)", "Shipping"]),
  bachelor("BBA: KI, kultur og transformasjon", "business-administration/ki-kultur-og-transformasjon", "KI, kultur og transformasjon", "KI, kultur og transformasjon i Business Administration (BBA)", ki, "Spesialisering i BBA. Vises også på fagområdesiden for KI, digitalisering og analytics.", fixed, ["Heltid", "Bachelor", "Bachelor in Business Administration (BBA)", "KI, kultur og transformasjon"]),
  bachelor("Finans", "finans", "Finans", "Bachelor i finans", finans, "H1 «Finans» brukes også av Master, Ph.D. og BBA-spesialiseringen. Nivået i H1 gir «bachelor finans» en tydelig treffside."),
  bachelor("Siviløkonom (Bachelor + Master)", "sivilokonom", "Siviløkonom (Bachelor + Master)", "Siviløkonom", finans, "Ett løp over to nivåer, og får merkelappen «Bachelor + Master · 300 stp». Nivåene står i merkelappen, så H1 er bare «Siviløkonom». I dag listes den to ganger under Bachelor. Den ligger der studenten starter, og vises også i Master-oversikten med lenke.", same),
  bachelor("Årsenhet i bedriftsøkonomi", "arsenhet-i-bedriftsokonomi", "Bedriftsøkonomi", "Årsstudium i bedriftsøkonomi", finans, "H1 mangler nivået, og «årsenhet» byttes til «årsstudium», som er ordet folk søker på. Flyttes til Heltid › Årsstudium.", movedFixed, ["Heltid", "Årsstudium", "Årsstudium i bedriftsøkonomi"]),
  bachelor("Årsenhet i markedsøkonomi", "arsenhet-i-markedsokonomi", "Markedsøkonomi", "Årsstudium i markedsøkonomi", marked, "H1 mangler nivået, og «årsenhet» byttes til «årsstudium», som er ordet folk søker på. Flyttes til Heltid › Årsstudium, som «Markedsøkonomi · 60 stp.».", movedFixed, ["Heltid", "Årsstudium", "Årsstudium i markedsøkonomi"]),
  bachelor("Data Science for Business", "data-science-for-business", "Data Science for Business", "Bachelor in Data Science for Business", ki, "Samme H1 som masterstudiet. Nivået i H1 skiller dem."),
  bachelor("Digital Business", "digital-business", "Digital Business", "Bachelor i digital business", ki, "Plasseringen er riktig. H1 får nivå."),
  bachelor("Markedsføring, kommunikasjon og teknologi", "markedsforing-kommunikasjon-og-teknologi", "Markedsføring, kommunikasjon og teknologi", "Bachelor i markedsføring, kommunikasjon og teknologi", marked, "Plassering beholdes. H1 får nivå. Nettversjonen får egen produktside under Nettstudier."),
  bachelor("Fordypninger og valgkurs i markedsføring, kommunikasjon og teknologi", "markedsforing-kommunikasjon-og-teknologi/{fordypning}", "F.eks. «Markedsutvikling og vekst»", "Fordypning i {navn}", marked, "Seks fordypningssider under programmet. H1 sier at hver er en fordypning i bachelorprogrammet.", fixed, ["Heltid", "Bachelor", "Bachelor i markedsføring, kommunikasjon og teknologi", "Fordypninger"], { count: 6 }),
  bachelor("International Management", "international-management", "International Management", "Bachelor in International Management", marked, "H1 får nivå."),
  bachelor("International Management i Italia", "international-management/italia", "Italia", "International Management i Italia", marked, "H1 «Italia» sier ingenting uten kontekst, verken i søkeresultater eller i en liste.", fixed, ["Heltid", "Bachelor", "Bachelor in International Management", "Italia"]),
  bachelor("Eiendomsmegling, jus og økonomi", "eiendomsmegling-jus-og-okonomi", "Eiendomsmegling, jus og økonomi", "Bachelor i eiendomsmegling, jus og økonomi", juss, "H1 får nivå."),
  bachelor("Forretningsjus og økonomi", "forretningsjus-og-okonomi", "Forretningsjus og økonomi", "Bachelor i forretningsjus og økonomi", juss, "Samme H1 som masterstudiet. Nivået skiller dem."),
  bachelor("Rettsvitenskap", "rettsvitenskap", "Rettsvitenskap", "Bachelor i rettsvitenskap", juss, "Samme H1 som masterstudiet. Nivået skiller dem."),
  bachelor("Forretningsutvikling og entreprenørskap", "forretningsutvikling-og-entreprenorskap", "Forretningsutvikling og entreprenørskap", "Bachelor i forretningsutvikling og entreprenørskap", innovasjon, "H1 får nivå."),
  bachelor("Organisasjonspsykologi, HR og ledelse", "organisasjonspsykologi-hr-og-ledelse", "Organisasjonspsykologi, HR og ledelse", "Bachelor i organisasjonspsykologi, HR og ledelse", hr, "H1 får nivå."),

  // Heltid: master
  master("Master in Business", "business", "Business", "Master in Business", finans, "Porten til sju majors, men eneste masterprogram uten programdata (schema), og uten kategori i oversikten. I dag står den sammen med kurs og bachelorgrader. Vises i Master-oversikten under Finans, økonomi og regnskap, med majorene som egne oppføringer i sine fagområder."),
  major("Finance", "major-in-finance", finans, "Overlapper Master in Finance, så begge sidene får en «Major eller eget program?»-sammenligning."),
  major("Economics", "major-in-economics", finans, "Står i strukturen som «Master · Business – Major in Economics»."),
  major("Accounting and Business Control", "major-in-accounting-and-business-control", finans),
  major("Leadership, Change and Analytics", "major-in-leadership-change-and-analytics", finans, "Har ekstra fagområder i Ledelse og strategi, HR og KI."),
  major("Marketing", "major-in-marketing", finans, "Har Markedsføring, kommunikasjon og kultur som ekstra fagområde. Overlapper Strategic Marketing Management."),
  major("Strategy", "major-in-strategy", ledelse),
  major("Logistics, Operations, and Supply Chain Management", "major-in-logistics-operations-and-supply-chain-management", innovasjon),
  master("Master in Finance", "finance", "Finans", "Master in Finance", finans, "Siden heter «Finance» i oversikten, «Finans» i H1 og «Master i finans» i tittelen. Ett navn overalt: «Master in Finance». Tittelen kan være «Master in Finance – master i finans | BI» for å fange norske søk.", fixed, undefined, { h1Now: "Finans (i oversikten: «Finance»)" }),
  master("Master in Quantitative Finance", "master-in-quantitative-finance", "Quantitative Finance", "Master in Quantitative Finance", finans, "H1 får nivå, og navnet matcher oversikten."),
  master("Master i bærekraft og finans", "baerekraft-og-finans", "Bærekraft og finans", "Master i bærekraft og finans", finans, "Hovedfagområde Finans, med underkategorien Bærekraftig finans. Valgkurset Sustainable Finance beholder plassen under programmet."),
  master("Master i regnskap og revisjon", "regnskap-og-revisjon", "Regnskap og revisjon", "Master i regnskap og revisjon", finans, "H1 får nivå. +1-modellen ligger fortsatt under programmet."),
  master("Master in Business Analytics", "business-analytics", "Business Analytics", "Master in Business Analytics", ki, "H1 får nivå."),
  master("Master in Data Science for Business", "data-science-for-business", "Data Science for Business", "Master in Data Science for Business", ki, "Samme H1 som bachelorstudiet. Nivået skiller dem."),
  master("Master in Business Communication", "business-communication", "Business Communication", "Master in Business Communication", marked, "H1 får nivå."),
  master("Master in Strategic Marketing Management", "strategic-marketing-management", "Strategic Marketing Management", "Master in Strategic Marketing Management", marked, "Oversikten og tittelen bruker ulike navn («Strategic Marketing Management» og «strategisk markedsføringsledelse»). Ett navn overalt."),
  master("BI–Luiss Joint Master in Marketing", "biluiss-joint-master-in-marketing", "BI–Luiss Joint Master in Marketing", "BI–Luiss Joint Master in Marketing", marked, "Navnet har allerede nivået. Eneste endring er brødsmulen.", same),
  master("Master in Innovation and Entrepreneurship", "innovation-and-entrepreneurship", "Innovation and Entrepreneurship", "Master in Innovation and Entrepreneurship", innovasjon, "H1 får nivå."),
  master("Master in Leadership and Organisational Psychology", "leadership-and-organisational-psychology", "Leadership and Organisational Psychology", "Master in Leadership and Organisational Psychology", hr, "Tittelen er norsk («Master i ledelse og organisasjonspsykologi»), mens H1 og oversikten er engelske. Ett navn."),
  master("Master i forretningsjus og økonomi", "master-i-forretningsjus-og-okonomi", "Forretningsjus og økonomi", "Master i forretningsjus og økonomi", juss, "Samme H1 som bachelorstudiet. URL-en har «master-i-» i seg, det har ikke de andre. Beholdes, siden den fungerer."),
  master("Master i rettsvitenskap", "master-i-rettsvitenskap", "Rettsvitenskap", "Master i rettsvitenskap", juss, "Samme H1 som bachelorstudiet. Nivået skiller dem."),

  // Heltid: Ph.D.
  phd("Finans", "finans", finans, "H1 «Finans» er identisk med Bachelor i finans, Master in Finance og BBA-spesialiseringen, og tittelen «Finans | BI» deles med BBA-siden. Merkelappen «Ph.D.» skiller siden i listene, og nivået i sidetittelen gir hver side sitt eget søk."),
  phd("Regnskap", "regnskap", finans),
  phd("Samfunnsøkonomi", "samfunnsokonomi", finans),
  phd("Data and Decision Science", "data-and-decision-science", ki, "Nivået står i merkelappen «Ph.D.» og i sidetittelen («Ph.D. in Data and Decision Science»).", fixed, { title: "Ph.D. in Data and Decision Science" }),
  phd("Kommunikasjon", "kommunikasjon", marked),
  phd("Markedsføring", "markedsforing", marked),
  phd("Ledelse og organisasjon", "ledelse-og-organisasjon", ledelse),
  phd("Strategi, entreprenørskap og innovasjon", "Strategi-entreprenorskap-og-innovasjon", innovasjon, "Store bokstaver i URL-en gir to varianter av samme adresse. Rettes til små bokstaver med 301.", fixed, { nextPath: "/phd/strategi-entreprenorskap-og-innovasjon/" }),

  // Deltid: oversikter
  { group: "Deltid", title: "Deltid (oversikt)", now: "Finnes ikke", next: ["Deltid"], nextPath: "/studier-og-kurs/deltid/", h1Next: "Deltidsstudier ved BI", area: "–", changes: ["Ny side"], reason: "Ny side for alt som tas ved siden av jobb, med og uten utdanning fra før: grader, kurs på bachelor- og masternivå og kurs for bedrifter. I dag gjør /videreutdanning/ denne jobben, men der står også tilbud som ikke er videreutdanning. Bryteren «Kurs | Studier og grader på deltid» forsvinner, siden nivåene blir egne sider i treet." },
  { group: "Deltid", title: "Informasjon om deltid", now: "/videreutdanning/{hva-er-videreutdanning, hvorfor, deltidsstudent, finansiering, veiledning, …}/", next: ["Deltid"], nextPath: "/studier-og-kurs/deltid/", area: "–", changes: ["Slås sammen"], reason: "Det som er felles for deltid, som hva det er og hvordan det går med jobb ved siden av, står på oversiktssiden Deltid. Finansiering og veiledning går til Søknad og opptak, med 301. Det blir ingen egen artikkelside. I dag er dette ni sider blandet inn blant fagsidene, og tre av dem har tittelen «… | BI | BI».", count: 9 },
  { group: "Deltid", title: "Kurs på bachelornivå (oversikt)", now: "/videreutdanning/bachelorniva/", h1Now: "Kurs på bachelornivå", next: ["Deltid", "Kurs på bachelornivå"], nextPath: "/studier-og-kurs/deltid/kurs-pa-bachelorniva/", area: "–", changes: movedFixed, reason: "Kurs på bachelornivå krever ingen utdanning fra før, så de er ikke videreutdanning. Listen flyttes til Deltid (301 fra den gamle adressen) og viser alle bachelorkurs på deltid, med filtre for fagområde, sted og oppstart. «Nettstudier» fjernes fra nivålisten, siden det er en studieform, ikke et nivå." },
  { group: "Deltid", title: "Kurs på masternivå (oversikt)", now: "/videreutdanning/masterniva/", h1Now: "Kurs på masternivå", next: ["Deltid", "Kurs på masternivå"], nextPath: "/studier-og-kurs/deltid/kurs-pa-masterniva/", area: "–", changes: movedFixed, reason: "Flyttes til Deltid (301), og samlesiden Videreutdanning lenker hit. «Kurs på masternivå» har ikke søkevolum, så flyttingen koster lite. Tilbakelenken peker i dag på Master of Management, og med riktig brødsmule hører siden til Deltid. Kursene grupperes etter oppstart og omfang (30 og 15 stp.), og «Bygg din egen grad» ligger som verktøy øverst." },
  { group: "Deltid", title: "Grader og spesialiseringer (oversikt)", now: "/videreutdanning/grader/", h1Now: "Videreutdanning – deltidsstudier og kurs", next: ["Deltid", "Grader og spesialiseringer"], nextPath: "/studier-og-kurs/deltid/grader-og-spesialiseringer/", h1Next: "Grader og spesialiseringer på deltid", area: "–", changes: movedFixed, reason: "Har i dag samme H1 og tittel som oversiktssiden. Flyttes til Deltid (301) og blir listen over mastergrader og bachelorgrader på deltid, inkludert de seks som i dag står under Masterstudier. Bare mastergradene vises også på samlesiden Videreutdanning. Tittelen blir «Master og bachelor på deltid – grader og spesialiseringer | BI», så søk på master og bachelor på deltid treffer siden uten å konkurrere med heltid. Mellomoverskriftene er «Mastergrader på deltid», «Spesialiseringer i Master of Management» og «Bachelor på deltid»." },
  { group: "Deltid", title: "Bygg din egen grad (ny app)", now: "Finnes ikke", next: ["Deltid", "Grader og spesialiseringer", "Bygg din egen grad"], area: ledelse, changes: ["Ny side"], reason: "Ny app i strukturen: «Management – Bygg din egen grad», som master (90 stp.) og som bachelor (180 stp.). Lenkes fra alle kursoversikter, og erstatter lenkene til Slik bygger du graden din." },
  { group: "Deltid", title: "Kurs for bedrifter og virksomheter (26)", now: "/kurs-for-bedrifter-og-virksomheter/…", next: ["Deltid", "Kurs for bedrifter"], nextPath: "/studier-og-kurs/deltid/kurs-for-bedrifter/", area: severalAreas, changes: movedFixed, reason: "Kurs for bedrifter blir en egen gruppe under Deltid, med bransje (B2B) som filter. Retter «Skreddersom-for-virksomheter» (store bokstaver), «…handtering3» (duplikat) og «ocean-industry-leadership» (canonical peker til /en/).", count: 26 },
  { group: "Deltid", title: "Bransjeprogram for finansnæringen (21)", now: "/videreutdanning/kompetanseheving-bransjeprogram/…", next: ["Deltid", "Kurs for bedrifter", "Finansnæringen"], area: finans, changes: moved, reason: "Det er et tilpasset tilbud for en sektor, i strukturen «Tilpasset sektoren: Finansnæringen». Bransje: Finansnæringen blir filterverdi. Modulene ligger tre nivåer ned og kan listes på programsiden i stedet for å ha egne sider.", count: 21 },
  { group: "Deltid", title: "Offentlig sektor og utvalgte bransjer", now: "/videreutdanning/offentlig-sektor-og-utvalgte-bransjer/", h1Now: "Offentlig sektor og utvalgte bransjer", next: ["Deltid", "Kurs for bedrifter"], area: "–", changes: ["Blir filter"], reason: "Offentlig sektor er ikke lenger et fagområde i forslaget. Bransje blir et filter, og siden blir den forhåndsvalgte visningen for filteret." },

  // Deltid: grader
  deltidDegree("Master of Management", "master-of-management", "Master of Management", "Master of Management", ledelse, "Står under «Masterstudier i kombinasjon med jobb» i dag, og mangler kategori. Blir porten til spesialiseringene i Deltid › Grader."),
  deltidDegree("Master of Management: skatte- og avgiftsrett", "master-skatte-og-avgiftsrett", "Master of Management med spesialisering i skatte- og avgiftsrett", "Master of Management – Skatte- og avgiftsrett", juss, "Spesialisering i Master of Management som står flatt i oversikten. Brødsmulen viser sammenhengen med en gang, og URL-en kan flyttes senere.", { nextPath: "/masterstudier/master-of-management/skatte-og-avgiftsrett/", next: ["Deltid", "Grader", "Master of Management", "Skatte- og avgiftsrett"] }),
  deltidDegree("Master of Management: sikkerhetsledelse", "master-of-management-sikkerhetsledelse", "Sikkerhetsledelse", "Master of Management – Sikkerhetsledelse", sikkerhet, "H1 «Sikkerhetsledelse» sier ikke at dette er en master.", { nextPath: "/masterstudier/master-of-management/sikkerhetsledelse/", next: ["Deltid", "Grader", "Master of Management", "Sikkerhetsledelse"] }),
  deltidDegree("Master of Management: utdanningsledelse", "utdanningsledelse", "Utdanningsledelse – deltidsstudier", "Master of Management – Utdanningsledelse", helse, "Oversikten lenker til en side under Videreutdanning i stedet for en programside. Den hører hjemme under Grader som «Master 90 stp. · Management – Spesialisering i utdanningsledelse».", { now: "/videreutdanning/utdanningsledelse/", nextPath: "/masterstudier/master-of-management/utdanningsledelse/", next: ["Deltid", "Grader", "Master of Management", "Utdanningsledelse"] }),
  deltidDegree("Executive MBA", "executive-mba", "Executive MBA", "Executive MBA", ledelse, "Har eget menyvalg, og er listet både under Master og under Videreutdanning. Blir én oppføring under Deltid › Grader, og er ikke lenger en egen kategori («Executive») som blander bachelor og master."),
  deltidDegree("Executive Master of Management in Energy", "executive-master-of-management-in-energy", "Executive Master of Management in Energy", "Executive Master of Management in Energy", ledelse, "Bransjen (Energi) blir en filterverdi i stedet for et eget fagområde."),
  { group: "Deltid", title: "Bachelor in Management", now: "/bachelorstudier/bachelor-in-management/", h1Now: "Bachelor in Management", next: ["Deltid", "Grader og spesialiseringer", "Bachelor in Management"], h1Next: "Bachelor in Management", area: ledelse, changes: moved, reason: "En bachelorgrad på deltid (180 stp.) som står under Bachelorstudier i dag. Den er merket «Videreutdanning · 180 stp.» og listet blant mastergradene, men krever ingen utdanning fra før og er derfor ikke videreutdanning. Den får riktig plass i Deltid › Grader." },
  { group: "Nettstudier", title: "Statsautorisert regnskapsfører (ARF)", now: "/bachelorstudier/okonomi-og-administrasjon/regnskapsforer-arf/ og /nettstudier/arf/", h1Now: "Vil du bli statsautorisert regnskapsfører?", next: ["Nettstudier", "Bachelor", "Økonomi og administrasjon", "Statsautorisert regnskapsfører (ARF)"], h1Next: "Statsautorisert regnskapsfører (ARF)", area: finans, changes: ["Slås sammen"], reason: "ARF er en spesialisering i regnskap i Bachelor i økonomi og administrasjon, ikke en egen grad, og alle de fire kursene går på nett. To sider handler om det samme, og H1 er et spørsmål mens tittelen er et navn. Siden under bacheloren beholdes med samme adresse, og /nettstudier/arf/ peker hit (301). Har man en grad fra før, tar man de fire kursene som nettkurs på bachelornivå.", count: 2 },
  { group: "Deltid", title: "Årsenhet i ledelse", now: "/bachelorstudier/arsenhet-i-ledelse/", h1Now: "Årsenhet i ledelse", next: ["Deltid", "Kurs på bachelornivå", "Årsstudium i ledelse"], h1Next: "Årsstudium i ledelse", area: ledelse, changes: movedFixed, reason: "Årsstudiet tas på deltid (to emner à 30 stp.), og tittelen ender på «| BI | BI». Strukturen har ikke Årsstudium under Deltid, så den legges som bachelorpakke under kursene. Må bekreftes." },

  // Deltid: fagsider og filtre
  { group: "Deltid", title: "Fagsider i Videreutdanning (10)", now: "/videreutdanning/{finans-og-okonomi, strategi-og-innovasjon, analytics-metode-og-ai, …}/", h1Now: "F.eks. «Finans og økonomi.»", next: ["Deltid", "{Fagområde}"], area: severalAreas, changes: ["Blir filter"], reason: "Ti sider som allerede fungerer som fagområder for deltid. De beholder adresse og navn som forhåndsvalgte visninger av filteret Fagområde, og lenker til fagområdesiden. Prosjektledelse og Lede mennesker og prosjekter overlapper og må få tydelig ulik rolle eller slås sammen.", count: 10 },
  { group: "Deltid", title: "Oslo og Kurs på deltid", now: "/videreutdanning/{oslo, kurs-pa-deltid}/", h1Now: "Videreutdanning – deltidsstudier og kurs / Høstens kurs og studier", next: ["Deltid"], area: "–", changes: ["Blir filter"], reason: "Sted og oppstart er filtre, ikke mapper. Oslo-siden har samme H1 og tittel som oversikten.", count: 2 },
  { group: "Deltid", title: "Kurs: høyskolekurs, spesialkurs, fordypning og bachelorprogram", now: "/kurs/{hoyskolekurs, spesialkurs, fordypning, bachelorprogram}/{kurs}/", h1Now: "Kursnavnet", next: ["Deltid", "Kurs på bachelornivå", "{Kurs}"], area: severalAreas, changes: ["Flyttes"], reason: "De fire mappene (94 sider) er produktnavn, og nivået står bare i tittelen, med 11 ulike formuleringer. Alle får brødsmule under Kurs på bachelornivå, merkelapp for nivå og studiepoeng, og beholder adressen inntil videre. Noen spesialkurs er masterkurs, og flyttes dit.", count: 94 },
  { group: "Deltid", title: "Kurs: masterprogram, skole, skatt og sikkerhet", now: "/kurs/{masterprogram, masterprogram-skole, masterprogram-skatt, masterprogram-sikkerhet}/{kurs}/", h1Now: "Kursnavnet", next: ["Deltid", "Kurs på masternivå", "{Kurs}"], area: severalAreas, changes: ["Flyttes"], reason: "De fire mappene (66 sider) er kurs på masternivå, og inngår i Master of Management. De får brødsmule under Kurs på masternivå og lenke til graden.", count: 66 },
  { group: "Deltid", title: "Kurs: customised", now: "/kurs/customised/{kurs}/", next: ["Deltid", "Kurs for bedrifter", "{Kurs}"], area: severalAreas, changes: ["Flyttes"], reason: "Kurs tilpasset en virksomhet hører til Kurs for bedrifter.", count: 4 },
  { group: "Deltid", title: "Kurs med tall bak adressen (…3)", now: "/kurs/…3/", h1Now: "Samme som søstersiden uten tall", next: ["Deltid", "Kurs på bachelornivå / masternivå"], area: severalAreas, changes: ["Slås sammen"], reason: "15 kurs har en søsterside med samme adresse uten tallet. Stikkprøver viser samme tittel og H1, og begge sidene er canonical for seg selv. Én side beholdes, eller de får ulike titler hvis de er ulike kurs.", count: 15 },

  // Nettstudier
  { group: "Nettstudier", title: "Nettstudier (oversikt)", now: "/nettstudier/", h1Now: "Nettstudier", next: ["Nettstudier"], h1Next: "Nettstudier – digitalt", area: "–", changes: fixed, reason: "Egen studieform med egen gren. Viser nivåene Årsstudium, Kurs på bachelornivå og Bachelor, og forklarer hva det betyr å studere på nett. Fem av sidene i dag har H1 «Nettstudier», så hver får en H1 som passer sin egen søkeintensjon." },
  { group: "Nettstudier", title: "Informasjon om nettstudier", now: "/nettstudier/{prov-nettstudier-gratis, samlinger-for-nettstudenter, oversikt-over-valgkurs-og-fordypninger}/", next: ["Nettstudier"], area: "–", changes: ["Samme sted"], reason: "Informasjonssidene beholdes der de er, og lenkes fra oversiktssiden Nettstudier. Det blir ingen egen artikkelside.", count: 3 },
  { group: "Nettstudier", title: "Årsenheter og fordypninger på nett", now: "/nettstudier/nettbaserte-arsenheter-og-fordypninger/", h1Now: "Nettstudier", next: ["Nettstudier", "Årsstudium"], h1Next: "Årsstudium på nett", area: "–", changes: fixed, reason: "Egen H1 som sier hva siden er, og med årsstudiene som egne produktsider. Fordypningene på nett er kurs på 30 stp og flyttes til Nettkurs på bachelornivå, siden «fordypning» i forslaget bare brukes om valg inne i en heltidsgrad." },
  { group: "Nettstudier", title: "Enkeltkurs på nett", now: "/nettstudier/enkeltkurs-pa-nett/", h1Now: "Nettstudier", next: ["Nettstudier", "Kurs på bachelornivå"], h1Next: "Nettkurs på bachelornivå", area: "–", changes: fixed, reason: "Gruppen heter Kurs på bachelornivå under alle studieformer, og H1 sier hva siden er." },
  { group: "Nettstudier", title: "Hele bachelorgrader på nett", now: "/nettstudier/hele-bachelorgrader-pa-nett/", h1Now: "Nettstudier", next: ["Nettstudier", "Bachelor"], h1Next: "Bachelor og spesialiseringer på nett", area: "–", changes: fixed, reason: "Oversikten over bachelorgrader på nett, med én dedikert produktside per grad." },
  { group: "Nettstudier", title: "Økonomi og administrasjon på nett", now: "/bachelorstudier/okonomi-og-administrasjon/nettbasert-gjennomforing/", h1Now: "Økonomi og administrasjon på nett", next: ["Nettstudier", "Bachelor", "Økonomi og administrasjon"], h1Next: "Økonomi og administrasjon", area: finans, changes: movedFixed, reason: "Dedikert produktside for nettversjonen, med merkelappen «Nettstudier – Bachelor · 180 stp» over navnet og studieform og studiested i faktalinjen (Nettstudier, Digitalt). Egen søkeintensjon («bachelor på nett»), egen canonical og lenke til heltidsversjonen." },
  { group: "Nettstudier", title: "Markedsføring på nett", now: "/bachelorstudier/markedsforing-kommunikasjon-og-teknologi/markedsforing-pa-nett/", h1Now: "Markedsføring på nett", next: ["Nettstudier", "Bachelor", "Markedsføring, kommunikasjon og teknologi"], h1Next: "Markedsføring, kommunikasjon og teknologi", area: marked, changes: movedFixed, reason: "Markedsføringsledelse finnes både som Bachelor under Heltid og som Bachelor under Nettstudier, med dedikerte produktsider for nettversjonen. Siden får egen plass og lenke til heltidsversjonen." },
  { group: "Nettstudier", title: "Videreutdanning: Nettstudier", now: "/videreutdanning/nettstudier/", h1Now: "Nettbaserte kurs og studier", next: ["Nettstudier"], area: "–", changes: ["Slås sammen"], reason: "Peker til /nettstudier/, siden nettstudier nå er en egen studieform og ikke et filter på deltid." },

  // Fagområder
  ...Object.values(areaNames).map(
    (area): PageEntry => ({
      group: "Fagområder",
      title: area,
      now: "Finnes ikke",
      next: ["Fagområder", area],
      nextPath: `/fagomrader/${areaSlug(area)}/`,
      h1Next: area,
      area,
      changes: ["Ny side"],
      reason: areaPageReason[area],
    }),
  ),
  { group: "Fagområder", title: "Datavitenskap og analyse", now: "/fagomrader/Datavitenskap-og-analyse/ (+ studier, nettverk, eksperter)", h1Now: "Datavitenskap og analyse", next: ["Fagområder", ki], nextPath: `/fagomrader/${areaSlug(ki)}/`, area: ki, changes: ["Flyttes", "Rettes"], reason: "Den eneste fagområdesiden på norsk i dag, med store bokstaver i URL-en. Blir fagområdesiden for KI, digitalisering og analytics, og undersidene Studier, Nettverk og Eksperter blir en mal for alle ni.", count: 4 },

  // Andre sider
  { group: "Andre sider", title: "Studier og kurs (oversikt)", now: "/", h1Now: "Studier og kurs", next: ["Studier og kurs"], h1Next: "Utforsk studier og kurs på BI", area: "–", changes: fixed, reason: "Får søkefelt og fire kort: Heltid, Deltid, Nettstudier og Fagområder, med nivåene vist under hvert kort. Alle fem tilbudene vises likt, så ingen må gjette at et Ph.D.-tilbud finnes. Blir målet for menyknappen «Studier og kurs»." },
  { group: "Andre sider", title: "Videreutdanning (samleside)", now: "/videreutdanning/", h1Now: "Videreutdanning – deltidsstudier og kurs", next: ["Videreutdanning"], nextPath: "/studier-og-kurs/videreutdanning/", h1Next: "Videreutdanning", area: "–", changes: fixed, reason: "Beholder adressen og rangeringen på «videreutdanning» (1 000 søk i måneden), men rommer bare det som er videreutdanning: kurs på masternivå og mastergrader på deltid, som krever høyere utdanning fra før. Lenker til Deltid for den som ikke har utdanning fra før." },
  { group: "Andre sider", title: "Studiesøk", now: "/studiesok/ (utenfor /studier-og-kurs/)", h1Now: "Ingen H1 i HTML-en", next: ["Studier og kurs", "Søk i alle studier og kurs"], area: "–", changes: ["Rettes"], reason: "Dagens menyknapp «Studier og kurs» går hit, til en side uten H1 i HTML-en. Søket blir et verktøy på oversiktssiden og på alle lister, med filtrene Fagområde, Bransje, Sted, Oppstart og Undervisningsspråk og KI-veiledning." },
  { group: "Andre sider", title: "Studere finans ved BI", now: "/studere-finans/", h1Now: "Studere finans ved BI", next: ["Fagområder", finans], nextPath: `/fagomrader/${areaSlug(finans)}/`, area: finans, changes: ["Slås sammen"], reason: "Kampanjeside utenfor hierarkiet. Innholdet flyttes inn på fagområdesiden, og adressen peker dit (301)." },
  { group: "Andre sider", title: "Studere økonomi ved BI (3)", now: "/studere-okonomi/…", h1Now: "Studere økonomi ved BI", next: ["Fagområder", finans], nextPath: `/fagomrader/${areaSlug(finans)}/`, area: finans, changes: ["Slås sammen"], reason: "Siden og de to artiklene flyttes til fagområdesiden for Finans, økonomi og regnskap, hvor artiklene blir en egen liste.", count: 3 },
  { group: "Andre sider", title: "Studere markedsføring ved BI (4)", now: "/studere-markedsforing/…", h1Now: "Studere markedsføring ved BI", next: ["Fagområder", marked], nextPath: `/fagomrader/${areaSlug(marked)}/`, area: marked, changes: ["Slås sammen"], reason: "Siden og de tre artiklene flyttes til fagområdesiden for Markedsføring, kommunikasjon og kultur.", count: 4 },
  { group: "Andre sider", title: "Søknad og opptak (34)", now: "/soknad-og-opptak/…", next: ["Søknad og opptak"], area: "–", changes: same, reason: "Støtteinnhold som allerede skiller heltid og deltid (egne sider for hvordan man søker og for finansiering). Lenkes fra oversiktssidene Heltid, Deltid og Nettstudier.", count: 34 },
  { group: "Andre sider", title: "Stipender og scholarships (4)", now: "/stipender/…", next: ["Stipender og scholarships"], area: "–", changes: same, reason: "Beholdes. Lenkes fra programsidene.", count: 4 },
  { group: "Andre sider", title: "Slik bygger du graden din", now: "/slik-bygger-du-graden-din/", h1Now: "Slik bygger du graden din", next: ["Studier og kurs", "Slik bygger du graden din"], area: "–", changes: ["Rettes"], reason: "Oversiktssidene lenker hit med en parameter (?remainingurl=…). Parametere i interne lenker lager duplikater og fjernes. Lenker videre til «Bygg din egen grad»." },
];
