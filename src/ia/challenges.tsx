import { Fragment, useContext, type ReactNode } from "react";
import { PresentationContext } from "../result";
import choiceFrontpage from "../assets/valg-forside.jpg";
import choiceMaster from "../assets/valg-master.jpg";
import formBachelor from "../assets/studieform-bachelor.jpg";
import formFurther from "../assets/studieform-videreutdanning.jpg";
import formMasterLevel from "../assets/studieform-masterniva.jpg";
import formOnline from "../assets/studieform-nettstudier.jpg";
import menuShot from "../assets/meny-studier-og-kurs.jpg";
import menuShotLeft from "../assets/meny-studier-og-kurs-venstre.jpg";
import labelBusiness from "../assets/merkelapp-business.jpg";
import labelExecutiveMba from "../assets/merkelapp-executive-mba.jpg";
import labelMasterOfManagement from "../assets/merkelapp-master-of-management.jpg";
import labelTeamledelse from "../assets/merkelapp-teamledelse.jpg";
import course404 from "../assets/kurs-404.jpg";
import courseEffektiveTeam from "../assets/kurs-effektive-team.jpg";
import courseMarketingAnalytics from "../assets/kurs-marketing-analytics.jpg";
import courseGrunnutdanning from "../assets/kurs-grunnutdanning-i-ledelse.jpg";
import nameMasterFinance from "../assets/navn-master-finance.jpg";
import nameSecurity from "../assets/navn-sikkerhetsledelse.jpg";
import nameSpecialisations from "../assets/navn-mom-spesialiseringer.jpg";
import nameMasterList from "../assets/navn-master-liste.jpg";
import { courseFolders, financePages, sourceNote } from "./today";
import { Caption, Code, Panel, Paragraphs, TextAndVisual, TextThenWide, accent, line, mono, muted, softAccent } from "./ui";

const sourceLine = <div style={{ fontSize: "0.75rem", color: muted }}>{sourceNote}</div>;

/** Det som er feil eller mangler, i samme røde som merknadene på skjermbildene av menyen. */
const warn = { padding: "4px 8px", border: "1.5px dashed var(--bi-color-alert-stroke-strong)", background: "var(--bi-color-alert-surface)", color: "var(--bi-color-alert-text-accent)", borderRadius: 5, fontSize: "0.8125rem", fontWeight: 700 } as const;

/**
 * Fargene for merknader på skjermbildene, likt på alle slidene i Utfordringer:
 * blått for studienivå, lilla for studieform, gult for støtte og rødt for det som er feil eller mangler.
 * Etikettene har lys bakgrunn og mørk tekst, og rammene en litt sterkere variant av samme farge.
 */
const notes = {
  level: { background: "var(--bi-color-primary-surface)", color: "var(--bi-color-primary-text-accent)", stroke: "var(--bi-color-primary-stroke-strong)" },
  form: { background: "var(--bi-color-info-surface-strong)", color: "var(--bi-color-info-text-accent)", stroke: "var(--bi-color-info-stroke-strong)" },
  support: { background: "var(--bi-color-warning-surface)", color: "var(--bi-color-warning-text-accent)", stroke: "var(--bi-color-warning-surface)" },
  problem: { background: "var(--bi-color-alert-surface)", color: "var(--bi-color-alert-text-accent)", stroke: "var(--bi-color-alert-stroke-strong)" },
};
type Note = (typeof notes)[keyof typeof notes];
/** Svak fyllfarge i rammen, så skjermbildet under fortsatt kan leses. */
const tint = (stroke: string) => `color-mix(in srgb, ${stroke} 14%, transparent)`;
/** Etikett med lys bakgrunn og mørk tekst. */
const chipStyle = ({ background, color }: { background: string; color: string }, inPresentation: boolean) => ({ padding: "1px 8px", borderRadius: 999, background, color, fontSize: inPresentation ? "0.625rem" : "0.75rem", fontWeight: 700, lineHeight: 1.5, whiteSpace: "nowrap" }) as const;

/** Skjermbilder fra bi.no: etter at man har valgt Masterstudier på forsiden, må man velge på nytt. */
function RepeatedChoiceSlide() {
  /** I PPT-visningen ligger bildene ved siden av hverandre, slik at hele sliden får plass på én side. */
  const inPresentation = useContext(PresentationContext);
  const shot = { display: "block", width: "100%", height: "auto" } as const;
  const frame = { position: "relative", overflow: "hidden", borderRadius: 8, border: line, background: "#fff" } as const;
  const master = notes.level;
  const further = notes.form;
  /** Ramme med en merkelapp i samme farge, så man ser hvilke deler av bildene som hører sammen. */
  const mark = (note: Note, label: string, box: { left: string; top: string; width: string; height: string }, labelAtEnd = false) => (
    <span aria-hidden="true" style={{ position: "absolute", ...box, boxSizing: "border-box", border: `3px solid ${note.stroke}`, borderRadius: 6, background: tint(note.stroke) }}>
      <span style={{ position: "absolute", ...(labelAtEnd ? { right: 8, bottom: -1, transform: "translateY(50%)" } : { left: 8, top: -1, transform: "translateY(-50%)" }), ...chipStyle(note, inPresentation) }}>{label}</span>
    </span>
  );
  const step = (n: number, title: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: "0.9375rem" }}>
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 24, height: 24, borderRadius: "50%", background: accent, color: "#fff", fontSize: "0.8125rem" }}>{n}</span>
      {title}
    </div>
  );
  const shot1 = (
    <div style={{ display: "grid", gap: 6, alignContent: "start" }}>
      {step(1, "Forsiden: du velger")}
      <div style={frame}>
        <img src={choiceFrontpage} alt="Forsiden på bi.no med kortene Bachelorstudier, Masterstudier, Videreutdanning og Nettstudier" style={shot} />
        {mark(master, "Masterstudier", { left: "25.5%", top: "6%", width: "24%", height: "88%" })}
        {mark(further, "Videreutdanning", { left: "50.5%", top: "6%", width: "24.2%", height: "88%" })}
      </div>
    </div>
  );
  const shot2 = (
    <div style={{ display: "grid", gap: 6, alignContent: "start" }}>
      {step(2, "Masterstudier: du må velge på nytt")}
      {/* Luft rundt skjermbildet, slik at rammene kan ligge utenfor teksten i bildet i stedet for å kutte den. */}
      <div style={{ ...frame, padding: "14px 14px 22px" }}>
        <div style={{ position: "relative" }}>
          <img src={choiceMaster} alt="Siden Masterstudier med to lister: Masterstudier på heltid og Masterstudier i kombinasjon med jobb" style={shot} />
          {mark(master, "Masterstudier", { left: "-9px", top: "-9px", width: "calc(50% + 5px)", height: "calc(100% + 18px)" }, true)}
          {mark(further, "Videreutdanning", { left: "calc(50% + 4px)", top: "-9px", width: "calc(50% + 5px)", height: "calc(100% + 18px)" }, true)}
        </div>
      </div>
    </div>
  );
  const text = (
    <Paragraphs
      items={[
        "Et valg skal bety noe. Når man har valgt, skal man ikke få de samme valgene presentert på nytt. På bi.no skjer det likevel.",
        "På forsiden velger brukeren mellom Masterstudier og Videreutdanning. Da kommer et nytt valg på siden: «Masterstudier på heltid» eller «Masterstudier i kombinasjon med jobb». Videreutdanning på forsiden og masterstudier i kombinasjon med jobb er det samme tilbudet, så brukeren får presentert det samme valget en gang til.",
      ]}
    />
  );
  const source = <div style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder fra bi.no.</div>;
  if (inPresentation) {
    return (
      <div style={{ display: "grid", gap: 16 }}>
        <div style={{ display: "grid", gap: 8 }}>{text}</div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 36px minmax(0, 1fr)", alignItems: "center", gap: 10 }}>
          {shot1}
          <svg aria-hidden="true" width="36" height="28" viewBox="0 0 36 28" style={{ color: "#475e75", marginTop: 24 }}>
            <line x1="0" y1="14" x2="30" y2="14" stroke="currentColor" strokeWidth="2" />
            <polyline points="22,5 32,14 22,23" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          {shot2}
        </div>
        {source}
      </div>
    );
  }
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 980 }}>
      <div style={{ display: "grid", gap: 10, maxWidth: 820 }}>{text}</div>
      {shot1}
      <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", color: "#475e75" }}>
        <svg width="28" height="36" viewBox="0 0 28 36">
          <line x1="14" y1="0" x2="14" y2="30" stroke="currentColor" strokeWidth="2" />
          <polyline points="5,22 14,32 23,22" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      {shot2}
      {source}
    </div>
  );
}

/** Kortene på forsiden er ulike typer grupperinger som står i samme liste, og to studienivåer og studieformen heltid mangler. */
function IncompleteListsSlide() {
  /** Bare det som mangler på forsiden. Fargene følger grupperingen: blå for studienivå, lilla for studieform. */
  const missingCards = [
    { name: "Ph.D.", kind: "Studienivå som mangler", note: notes.level },
    { name: "Årsstudium", kind: "Studienivå som mangler", note: notes.level },
    { name: "Heltid", kind: "Studieform som mangler", note: notes.form },
    { name: "Deltid", kind: "Studieform som mangler", note: notes.form },
  ];
  const inPresentation = useContext(PresentationContext);
  /** Samme utsnitt av forsiden som på sliden «Valg gjentas», med hvert kort merket med hva slags gruppering det er. */
  const frontpageMarks = [
    { left: "0.5%", note: notes.level, kind: "Studienivå" },
    { left: "25.5%", note: notes.level, kind: "Studienivå" },
    /** Videreutdanning er både en studieform (deltid) og et nivå (bygger på utdanning man har fra før), så etiketten har begge fargene. */
    { left: "50.5%", note: { ...notes.form, background: `linear-gradient(90deg, ${notes.form.background} 50%, ${notes.level.background} 50%)` }, kind: "Studieform og nivå" },
    { left: "75.5%", note: notes.form, kind: "Studieform: nett" },
  ];
  return (
    <TextThenWide
      text={[
        "Forsiden presenterer fire kort som om de var like alternativer. Bachelor og master er studienivåer, og Nettstudier er en studieform. Videreutdanning er begge deler: det tas på deltid, og det bygger på en utdanning man har fra før.",
        "Samtidig mangler to studienivåer som ikke har noe kort: Ph.D. og årsstudium. Brukeren må velge mellom ting som ikke hører til samme gruppe, og de som leter etter Ph.D. eller årsstudium finner ingenting å velge. Det er årsaken til at noen konkluderer med at «BI tilbyr ikke Ph.D.».",
        "Studieformene heltid og deltid mangler også. Nett har et eget kort, men det finnes ikke noe kort for dem som vil studere på heltid. Deltid er gjemt i Videreutdanning, så den som vil studere ved siden av jobb uten utdanning fra før, finner ikke noe kort som passer.",
      ]}
    >
      <div style={{ display: "grid", gap: 6 }}>
        <Caption>Kortene på forsiden</Caption>
        <div style={{ position: "relative", overflow: "hidden", borderRadius: 8, border: line, background: "#fff" }}>
          <img src={choiceFrontpage} alt="Forsiden på bi.no med kortene Bachelorstudier, Masterstudier, Videreutdanning og Nettstudier" style={{ display: "block", width: "100%", height: "auto" }} />
          {frontpageMarks.map(({ left, kind, note }) => (
            <span key={left} aria-hidden="true" style={{ position: "absolute", left, top: "6%", width: "24%", height: "88%", boxSizing: "border-box", border: `3px solid ${note.stroke}`, borderRadius: 6, background: tint(note.stroke) }}>
              <span style={{ position: "absolute", left: 8, top: -1, transform: "translateY(-50%)", ...chipStyle(note, inPresentation) }}>{kind}</span>
            </span>
          ))}
        </div>
      </div>
      <Caption>Det som mangler på forsiden</Caption>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 10 }}>
        {missingCards.map(({ name, kind, note }) => (
          <div key={name} style={{ display: "grid", gap: 6, alignContent: "start" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 84, padding: "8px 10px", boxSizing: "border-box", textAlign: "center", fontWeight: 700, fontSize: "0.9375rem", lineHeight: 1.25, borderRadius: 8, border: `2px dashed ${note.stroke}`, background: tint(note.stroke), color: note.color }}>{name}</div>
            <div style={{ textAlign: "center" }}>
              <span style={chipStyle(note, inPresentation)}>{kind}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: "0.75rem", color: muted }}>Forsiden på bi.no.</div>
    </TextThenWide>
  );
}

/** Siden sier ikke selv om den gjelder heltid, deltid eller nett. Skjermbilder fra bi.no viser hvor heltid og deltid er gjemt. */
function StudyFormSlide() {
  const inPresentation = useContext(PresentationContext);
  /** Heltid i blått og deltid i lilla, som på de andre slidene. Rødt der siden ikke sier hvilken, fordi det er feilen. */
  const fullTime = notes.level.stroke;
  const partTime = notes.form.stroke;
  const unclear = notes.problem.stroke;
  type Mark = { color: string; left: string; top: string; width: string; height: string };
  const shots: { path: string; src: string; alt: string; says: string; marks: Mark[] }[] = [
    {
      path: "/bachelorstudier/",
      src: formBachelor,
      alt: "Siden Bachelorstudier med en bryter mellom Heltid og Deltid og Nettstudier",
      says: "Heltid og deltid er en bryter under ingressen. Står man på Heltid, ser siden ut som om den bare handler om bachelor.",
      marks: [
        { color: fullTime, left: "49.6%", top: "77%", width: "14.6%", height: "18%" },
        { color: partTime, left: "64%", top: "77%", width: "29.4%", height: "18%" },
      ],
    },
    {
      path: "/masterstudier/",
      src: choiceMaster,
      alt: "Siden Masterstudier med to lister: Masterstudier på heltid og Masterstudier i kombinasjon med jobb",
      says: "To lister ved siden av hverandre. Deltid heter her «i kombinasjon med jobb».",
      marks: [
        { color: fullTime, left: "0.6%", top: "5%", width: "48.9%", height: "90%" },
        { color: partTime, left: "50.4%", top: "5%", width: "49%", height: "90%" },
      ],
    },
    {
      path: "/videreutdanning/",
      src: formFurther,
      alt: "Siden Videreutdanning med en bryter mellom Kurs og Studier og grader på deltid",
      says: "Deltid står i overskriften, men bryteren skiller på «Kurs» og «Studier og grader på deltid», som om kursene ikke også var deltid.",
      marks: [{ color: partTime, left: "59.8%", top: "77%", width: "35.4%", height: "18%" }],
    },
    {
      path: "/videreutdanning/masterniva/",
      src: formMasterLevel,
      alt: "Siden Masternivå med listen Mastergrader på deltid og en lenke til mastergrader på heltid nederst",
      says: "Heltid er bare en lenke nederst i en liste om deltid.",
      marks: [
        { color: partTime, left: "36%", top: "1%", width: "28%", height: "11%" },
        { color: fullTime, left: "18.5%", top: "86.5%", width: "43%", height: "11%" },
      ],
    },
    {
      path: "/nettstudier/",
      src: formOnline,
      alt: "Avsnitt på siden Nettstudier: Du kan studere på heltid eller deltid, avhengig av hvilket studium eller kurs du velger",
      says: "Om det er heltid eller deltid, står i en bisetning langt nede i brødteksten.",
      marks: [{ color: unclear, left: "0.5%", top: "52%", width: "91%", height: "25%" }],
    },
  ];
  const legend = (color: string, label: string) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span style={{ width: 14, height: 10, boxSizing: "border-box", border: `2.5px solid ${color}`, borderRadius: 3, background: tint(color) }} />
      {label}
    </span>
  );
  return (
    <TextThenWide text={["Fem sider snakker om studieform på fem ulike måter, og ingen av dem sier tydelig hvor brukeren er. For brukeren blir det en gjettelek: «Er vi ikke på deltid, må vi vel være på heltid?»"]}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: "0.8125rem" }}>
        {legend(fullTime, "Heltid")}
        {legend(partTime, "Deltid")}
        {legend(unclear, "Begge, uten å si hvilken")}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${inPresentation ? 3 : 2}, minmax(0, 1fr))`, gap: 16 }}>
        {shots.map(({ path, src, alt, says, marks }) => (
          <div key={path} style={{ display: "grid", gap: 6, alignContent: "start" }}>
            <Code>{path}</Code>
            <div style={{ overflow: "hidden", padding: 12, borderRadius: 8, border: line, background: "#fff" }}>
              <div style={{ position: "relative" }}>
                <img src={src} alt={alt} style={{ display: "block", width: "100%", height: "auto" }} />
                {marks.map(({ color, left, top, width, height }) => (
                  <span key={left + top} aria-hidden="true" style={{ position: "absolute", left, top, width, height, boxSizing: "border-box", border: `3px solid ${color}`, borderRadius: 6, background: tint(color) }} />
                ))}
              </div>
            </div>
            <span style={{ fontSize: "0.875rem" }}>{says}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder fra bi.no, desember 2026.</div>
    </TextThenWide>
  );
}

/** Menyen «Studier og kurs» i dag, sortert etter hva hvert valg egentlig er. */
const menuNow = [
  { label: "Bachelorstudier", kind: "Nivå", x: 134, y: 72 },
  { label: "Masterstudier", kind: "Nivå", x: 126, y: 107 },
  { label: "Executive MBA", kind: "Enkeltprogram", x: 127, y: 143 },
  { label: "Videreutdanning", kind: "Nivå og form", x: 139, y: 178 },
  { label: "Kurs for bedrifter og virksomheter", kind: "Målgruppe", x: 253, y: 214 },
  { label: "Ph.d.", kind: "Nivå", x: 63, y: 249 },
  { label: "Nettstudier", kind: "Form", x: 104, y: 285 },
  { label: "Stipender og scholarships", kind: "Støtte", x: 199, y: 320 },
  { label: "Hvordan søke studieplass", kind: "Støtte", x: 206, y: 355 },
];
/** Størrelsen på det beskårne skjermbildet, som posisjonene over er målt i, og hvor etikettene står på linje. */
const menuShotSize = { width: 392, height: 384 };
/** Bredden på hele skjermbildet av menyen, med begge kolonnene. */
const menuShotFullWidth = 800;
const menuTagX = 272;
/** Fargen på etiketten for hvert prinsipp, med farger fra designsystemet. Støtte har samme farge som på neste slide. */
const kindStyle: Record<string, { background: string; color: string }> = {
  Nivå: { background: "var(--bi-color-primary-surface)", color: "var(--bi-color-primary-text-accent)" },
  Form: { background: "var(--bi-color-info-surface-strong)", color: "var(--bi-color-info-text-accent)" },
  /** Både nivå og form, så etiketten har fargene til begge. */
  "Nivå og form": { background: "linear-gradient(90deg, var(--bi-color-primary-surface) 50%, var(--bi-color-info-surface-strong) 50%)", color: "var(--bi-color-primary-text-accent)" },
  Enkeltprogram: { background: "var(--bi-color-neutral-surface)", color: "var(--bi-color-neutral-text)" },
  Målgruppe: { background: "var(--bi-color-success-surface)", color: "var(--bi-color-success-text-accent)" },
  Støtte: { background: "var(--bi-color-warning-surface)", color: "var(--bi-color-warning-text-accent)" },
};

function MenuSlide() {
  const percentX = (value: number) => `${(value / menuShotSize.width) * 100}%`;
  return (
    <TextAndVisual text={["Menyknappen «Studier og kurs» i toppen går til /studiesok/, et søk som ikke har noen H1 i HTML-en. Kategorien «Studier og kurs» inne i menyen går derimot til /studier-og-kurs/. Det er to forskjellige steder med samme navn."]}>
      <Caption>«Studier og kurs» i hamburgermenyen på bi.no, med hva hvert valg egentlig er</Caption>
      <div style={{ position: "relative", containerType: "inline-size" }}>
        <img src={menuShotLeft} alt="Kolonnen Studier og kurs i hamburgermenyen på bi.no" style={{ display: "block", width: "100%", height: "auto", borderRadius: 8, border: line }} />
        {menuNow.map(({ label, kind, x, y }) => {
          const top = `${(y / menuShotSize.height) * 100}%`;
          return (
            <Fragment key={label}>
              {/* Strek fra valget til etiketten, så etikettene kan stå på linje. */}
              <span aria-hidden="true" style={{ position: "absolute", left: percentX(x + 6), width: percentX(menuTagX - x - 10), top, height: 1, background: "rgba(255, 255, 255, 0.45)" }} />
              <span style={{ position: "absolute", left: percentX(menuTagX), top, transform: "translateY(-50%)", lineHeight: 0 }}>
                {/* Skrifta følger bredden på bildet, så etikettene ikke overlapper når bildet er lite. */}
                <span style={{ display: "inline-block", padding: "0.1em 0.6em", borderRadius: 999, ...kindStyle[kind], fontSize: `min(0.8125rem, ${(13 / menuShotSize.width) * 100}cqw)`, fontWeight: 700, lineHeight: 1.4, whiteSpace: "nowrap" }}>{kind}</span>
              </span>
            </Fragment>
          );
        })}
      </div>
      <div style={warn}>Kurs: 164 sider, ikke i menyen</div>
      <div style={{ display: "grid", gap: 2, fontSize: "0.75rem", color: muted }}>
        <span>
          Menyknappen: <Code>/studiesok/</Code>
        </span>
        <span>
          Kategorien i menyen: <Code>/studier-og-kurs/</Code>
        </span>
      </div>
    </TextAndVisual>
  );
}

/** Hvor valgene i menyen er synlige som kort eller lenker på forsiden og på siden Studier og kurs, sjekket på bi.no. Støttevalgene er tatt ut, siden de ikke er studier. */
const menuVisibility: Record<string, { text: string; problem: boolean }> = {
  Bachelorstudier: { text: "Kort på forsiden og oversikten", problem: false },
  Masterstudier: { text: "Kort på forsiden og oversikten", problem: false },
  "Executive MBA": { text: "Ikke på forsiden eller oversikten", problem: true },
  Videreutdanning: { text: "Kort på forsiden og oversikten", problem: false },
  "Kurs for bedrifter og virksomheter": { text: "Ikke på forsiden eller oversikten", problem: true },
  "Ph.d.": { text: "Ikke på forsiden, kort på oversikten", problem: true },
  Nettstudier: { text: "Kort på forsiden, bare lenke på oversikten", problem: true },
};
/** Bredden etikettene får plass i, i samme enheter som menuShotSize. Bildet tar 392 av dem, og etikettene står til høyre for bildet. */
const mirrorWidth = 680;
const mirrorTagX = 404;

/** Merknader på skjermbildene av menyen. Bakgrunnen er mørk, så rammene har samme lyse farge som etiketten. */
const menuNotes = {
  support: notes.support,
  home: { ...notes.form, stroke: notes.form.background },
  problem: notes.problem,
};

/** Etikett på et skjermbilde. Skrifta følger bredden på bildet (imageWidth er bredden posisjonene er målt i). */
function MenuChip({ note, text, left, top, maxWidth, imageWidth }: { note: keyof typeof menuNotes; text: string; left: string; top: string; maxWidth?: string; imageWidth: number }) {
  const { background, color } = menuNotes[note];
  return (
    <span style={{ position: "absolute", left, top, maxWidth, transform: "translateY(-50%)", padding: "0.2em 0.7em", borderRadius: maxWidth ? 8 : 999, background, color, fontSize: `min(0.75rem, ${(12.5 / imageWidth) * 100}cqw)`, fontWeight: 700, lineHeight: 1.35, whiteSpace: maxWidth ? "normal" : "nowrap" }}>{text}</span>
  );
}

/** Ramme rundt en del av menybildet. */
function menuMark(color: string, box: { left: string; top: string; width: string; height: string }, dashed = false) {
  return <span aria-hidden="true" style={{ position: "absolute", ...box, boxSizing: "border-box", border: `3px ${dashed ? "dashed" : "solid"} ${color}`, borderRadius: 6 }} />;
}

function SupportSlide() {
  return (
    <TextThenWide
      text={[
        "Menyen har to valg som ikke er studier eller kurs: «Stipender og scholarships» og «Hvordan søke studieplass». Det er støtte for den som har funnet et studium og skal søke. Den hører hjemme i Studere ved BI, sammen med Hvorfor velge BI, Livet som student og Våre campus.",
        "Blandingen går også motsatt vei: «Karriere etter videreutdanning» står under Studere ved BI, men adressen ligger under /studier-og-kurs/videreutdanning/.",
      ]}
    >
      <div style={{ display: "grid", gap: 8, maxWidth: 760 }}>
        <Caption>Hamburgermenyen på bi.no</Caption>
        <div style={{ position: "relative", borderRadius: 8, overflow: "hidden", border: line, containerType: "inline-size" }}>
          <img src={menuShot} alt="Hamburgermenyen på bi.no. Stipender og Hvordan søke studieplass er markert som støtte under Studier og kurs, kolonnen Studere ved BI er markert som stedet støtten hører hjemme, og Karriere etter videreutdanning er markert fordi adressen ligger under Studier og kurs" style={{ display: "block", width: "100%", height: "auto" }} />
          {menuMark(menuNotes.support.stroke, { left: "2%", top: "77%", width: "28%", height: "20%" })}
          {menuMark(menuNotes.home.stroke, { left: "49.5%", top: "2%", width: "30.5%", height: "77%" })}
          {menuMark(menuNotes.problem.stroke, { left: "50.3%", top: "33%", width: "28.9%", height: "8.5%" }, true)}
          <MenuChip note="support" text="Støtte, ikke studier eller kurs" left="31%" top="87%" imageWidth={menuShotFullWidth} />
          <MenuChip note="home" text="Her hører støtten hjemme" left="51%" top="79%" imageWidth={menuShotFullWidth} />
          <MenuChip note="problem" text="Adressen ligger under Studier og kurs" left="80.8%" top="37.2%" maxWidth="17%" imageWidth={menuShotFullWidth} />
        </div>
      </div>
    </TextThenWide>
  );
}

function MenuMirrorSlide() {
  const inPresentation = useContext(PresentationContext);
  const percentX = (value: number) => `${(value / mirrorWidth) * 100}%`;
  const okColors = { background: "var(--bi-color-neutral-surface)", color: "var(--bi-color-neutral-text)", stroke: "rgba(150, 160, 175, 0.8)" };
  return (
    <TextThenWide
      text={[
        "Menyen speiler ikke valgene brukeren ser på sidene. Forsiden viser fire kort: Bachelor, Master, Videreutdanning og Nettstudier. Ph.d., Executive MBA og Kurs for bedrifter står i menyen, men er ikke å finne på forsiden.",
        "Siden Studier og kurs viser Ph.d. som kort, men Nettstudier bare som en lenke lenger ned, og Executive MBA og Kurs for bedrifter mangler helt. Brukeren får tre ulike svar på hva Studier og kurs består av: ett i menyen, ett på forsiden og ett på oversiktssiden.",
      ]}
    >
      <div style={{ display: "grid", gap: 8, maxWidth: 680 }}>
        <Caption>«Studier og kurs» i hamburgermenyen, og hvor valgene finnes på forsiden og oversiktssiden Studier og kurs</Caption>
        <div style={{ position: "relative", containerType: "inline-size" }}>
          <img
            src={menuShotLeft}
            alt="Kolonnen Studier og kurs i hamburgermenyen. Executive MBA og Kurs for bedrifter finnes verken på forsiden eller oversiktssiden, Ph.d. mangler på forsiden, og Nettstudier er bare en lenke på oversiktssiden"
            style={{ display: "block", width: percentX(menuShotSize.width), height: "auto", borderRadius: 8, border: line, boxSizing: "border-box" }}
          />
          {menuNow
            .filter(({ label }) => menuVisibility[label])
            .map(({ label, x, y }) => {
              const { text, problem } = menuVisibility[label];
              const colors = problem ? notes.problem : okColors;
              const top = `${(y / menuShotSize.height) * 100}%`;
              return (
                <Fragment key={label}>
                  {/* Strek fra valget til etiketten, så etikettene står på linje til høyre for bildet. */}
                  <span aria-hidden="true" style={{ position: "absolute", left: percentX(x + 6), width: percentX(mirrorTagX - x - 10), top, height: problem ? 2 : 1, background: colors.stroke }} />
                  <span style={{ position: "absolute", left: percentX(mirrorTagX), top, transform: "translateY(-50%)", ...chipStyle(colors, inPresentation), fontSize: `min(0.75rem, ${(11.5 / mirrorWidth) * 100}cqw)` }}>{text}</span>
                </Fragment>
              );
            })}
        </div>
        <div style={{ fontSize: "0.75rem", color: muted }}>Oversikten er siden /studier-og-kurs/. «Bare lenke» betyr en lenke lenger ned på siden, ikke et kort. Sjekket på bi.no, desember 2026.</div>
      </div>
    </TextThenWide>
  );
}

/** Strukturen gjemmer kurs og grader for søk: kurs henger under en grad, og samme tilbud ligger flere steder. */
const hiddenForSearch = [
  { offer: "Kurs på masternivå, for eksempel Teamledelse", now: "Kurset: /kurs/masterprogram/teamledelse/, merket «Videreutdanning · 30 stp». Oversikten /videreutdanning/masterniva/ har tilbakelenke til Master of Management", effect: "Adressen sier masterprogram, merkelappen videreutdanning og oversikten Master of Management. Bare sidetittelen sier at det er et kurs" },
  { offer: "Spesialiseringer i Master of Management", now: "/masterstudier/master-of-management/sikkerhetsledelse/, med H1 «Sikkerhetsledelse»", effect: "Verken adressen eller H1 sier at det er en master på deltid" },
  { offer: "Utdanningsledelse", now: "Lenkes fra Master-oversikten til /videreutdanning/utdanningsledelse/", effect: "Graden ligger i feil gren og får lenker fra to steder" },
  { offer: "Executive MBA", now: "Under Master, under Videreutdanning og som eget menyvalg", effect: "Ulike navn og veier inn gir et svakere signal om hva siden er" },
  { offer: "Prosjektledelse", now: "«prosjektledelse»: /videreutdanning/ på plass 30, kurset på plass 3", effect: "Oversikten konkurrerer med kurset om samme søk" },
];

function HiddenForSearchSlide() {
  const inPresentation = useContext(PresentationContext);
  const cell = { padding: "6px 10px", borderTop: line, textAlign: "left", verticalAlign: "top", fontSize: "0.8125rem" } as const;
  return (
    <TextThenWide
      text={[
        "Kurs får 66 664 klikk fra søk i året, nest flest etter bachelor, men strukturen gjemmer dem. Et kurs som Teamledelse ligger i en mappe som heter «masterprogram», og oversikten over kursene peker opp til Master of Management. For søkemotoren ser kurset da ut som en del av en grad, ikke som et kurs man kan ta alene. Det samme skjer med gradene når adressen og H1 ikke sier hva de er.",
        "Når samme tilbud ligger flere steder, deles lenkekraften, og sidene konkurrerer med hverandre om samme søk.",
      ]}
    >
      <div style={{ border: line, borderRadius: 8, overflow: "hidden", background: "var(--bi-color-neutral-surface-subtle)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed", color: "var(--bi-color-neutral-text)" }}>
          <caption style={{ captionSide: "bottom", padding: "6px 10px", borderTop: line, textAlign: "left", fontSize: "0.75rem", color: muted }}>Adresser og merkelapper sjekket på bi.no, desember 2026. Klikk fra Google Search Console siste 12 måneder. Rangering fra Accuranker, september 2026.</caption>
          <colgroup>
            <col style={{ width: "22%" }} />
            <col style={{ width: "42%" }} />
            <col style={{ width: "36%" }} />
          </colgroup>
          <thead style={{ background: "var(--bi-color-neutral-surface)" }}>
            <tr>
              <th scope="col" style={{ ...cell, borderTop: "none", fontWeight: 700 }}>Tilbud</th>
              <th scope="col" style={{ ...cell, borderTop: "none", fontWeight: 700 }}>Hvor det ligger i dag</th>
              <th scope="col" style={{ ...cell, borderTop: "none", fontWeight: 700 }}>Hva søkemotoren ser</th>
            </tr>
          </thead>
          <tbody>
            {hiddenForSearch.map(({ offer, now, effect }) => (
              <tr key={offer}>
                <th scope="row" style={{ ...cell, fontWeight: 700 }}>{offer}</th>
                <td style={{ ...cell, ...mono }}>{now}</td>
                <td style={cell}>
                  <span style={{ ...chipStyle(notes.problem, inPresentation), display: "inline-block", whiteSpace: "normal", borderRadius: 8, fontWeight: 400, color: notes.problem.color }}>{effect}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TextThenWide>
  );
}

type Box = { left: string; top: string; width: string; height: string };

/** Utsnitt av en side på bi.no med en ramme og en etikett ved siden av, i fargene fra notes. Etiketten følger bredden på bildet. */
function LabeledShot({ src, alt, box, chip, note, dashed = false, path, caption }: { src: string; alt: string; box: Box; chip: string; note: keyof typeof notes; dashed?: boolean; path?: string; caption?: ReactNode }) {
  const inPresentation = useContext(PresentationContext);
  const colors = notes[note];
  return (
    <div style={{ display: "grid", gap: 6, alignContent: "start" }}>
      {path && <Code>{path}</Code>}
      <div style={{ position: "relative", borderRadius: 8, overflow: "hidden", border: line, containerType: "inline-size" }}>
        <img src={src} alt={alt} style={{ display: "block", width: "100%", height: "auto" }} />
        <span aria-hidden="true" style={{ position: "absolute", ...box, boxSizing: "border-box", border: `2.5px ${dashed ? "dashed" : "solid"} ${colors.stroke}`, borderRadius: 5 }} />
        <span style={{ position: "absolute", left: `calc(${box.left} + ${box.width} + 2%)`, top: `calc(${box.top} + ${box.height} / 2)`, transform: "translateY(-50%)", ...chipStyle(colors, inPresentation), fontSize: "min(0.75rem, 3cqw)" }}>{chip}</span>
      </div>
      {caption && <span style={{ fontSize: "0.8125rem" }}>{caption}</span>}
    </div>
  );
}

/** Merkelappen over programnavnet på fire programsider, sjekket på bi.no. Rammene er målt i prosent av hvert utsnitt, og etiketten sier hva tilbudet egentlig er. */
const labelShots: { name: string; path: string; src: string; note: keyof typeof notes; chip: string; box: { left: string; top: string; width: string; height: string }; missing?: boolean; says: string }[] = [
  { name: "Business", path: "/masterstudier/business/", src: labelBusiness, note: "level", chip: "Master", box: { left: "0.5%", top: "34%", width: "30%", height: "22%" }, says: "En mastergrad på heltid, merket «Master · 120 stp»." },
  { name: "Executive MBA", path: "/masterstudier/executive-mba/", src: labelExecutiveMba, note: "problem", chip: "Master", box: { left: "0.5%", top: "44%", width: "45.5%", height: "22%" }, says: "Også en mastergrad, men merket «Videreutdanning · 90 stp»." },
  { name: "Teamledelse", path: "/kurs/masterprogram/teamledelse/", src: labelTeamledelse, note: "problem", chip: "Kurs på masternivå", box: { left: "0.5%", top: "14%", width: "45.5%", height: "27%" }, says: "Et kurs, merket «Videreutdanning · 30 stp», på samme måte som Executive MBA." },
  { name: "Master of Management", path: "/masterstudier/master-of-management/", src: labelMasterOfManagement, note: "problem", chip: "Master, uten merkelapp", box: { left: "0.5%", top: "26%", width: "35%", height: "20%" }, missing: true, says: "En mastergrad uten merkelapp. Det samme gjelder spesialiseringene." },
];

/** Samme type tilbud har ulike merkelapper, og noen mangler. */
function LabelsSlide() {
  return (
    <TextThenWide
      text={[
        "Merkelappen over programnavnet skal fortelle hva slags tilbud det er, men den følger ingen felles regel. Business har «Master · 120 stp», mens Executive MBA, som også er en mastergrad, har «Videreutdanning · 90 stp». Kurset Teamledelse har den samme typen merkelapp, så den skiller ikke en hel grad fra et enkelt kurs.",
        "Master of Management og spesialiseringene har ingen merkelapp i det hele tatt. Når merkelappene ikke er til å stole på, kan heller ikke lister og filtre bygges på dem.",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
        {labelShots.map(({ name, path, src, note, chip, box, missing, says }) => (
          <LabeledShot key={name} src={src} alt={`Toppen av siden ${name} på bi.no`} path={path} box={box} chip={chip} note={note} dashed={missing} caption={says} />
        ))}
      </div>
      <div style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder fra bi.no, desember 2026.</div>
    </TextThenWide>
  );
}

/** Tre kurs på bachelornivå i tre ulike mapper, med ulik merkelapp og ulik tittel. */
const courseShots = [
  { path: "/kurs/spesialkurs/effektive-team/", src: courseEffektiveTeam, name: "Effektive team", title: "Effektive team – bachelorkurs på deltid | BI", width: "45%" },
  { path: "/kurs/hoyskolekurs/marketing-analytics/", src: courseMarketingAnalytics, name: "Marketing Analytics", title: "Marketing Analytics | Bachelor Course | BI", width: "57.5%" },
  { path: "/kurs/bachelorprogram/grunnutdanning-i-ledelse/", src: courseGrunnutdanning, name: "Grunnutdanning i ledelse", title: "Grunnutdanning i ledelse – samlingsbasert | BI", width: "45%" },
];

function CoursesSlide() {
  const max = courseFolders[0].count;
  return (
    <TextThenWide
      text={[
        "Under /kurs/ ligger 164 sider, 39 % av alt under Studier og kurs. Adressen /studier-og-kurs/kurs/ gir 404, så det finnes ingen oversikt, og kurs er ikke et valg i menyen.",
        "Kursene ligger i ni mapper som følger interne produktnavn, ikke nivå. De tre kursene under er alle på bachelornivå, men ligger i hver sin mappe, har ulik merkelapp og beskriver nivået på tre ulike måter i tittelen. Ett av dem sier ikke nivået i det hele tatt.",
      ]}
    >
      <div style={{ display: "grid", gap: 5, maxWidth: 560 }}>
        <Caption>Sider per mappe under /kurs/</Caption>
        {courseFolders.map(({ folder, count }) => (
          <div key={folder} style={{ display: "grid", gridTemplateColumns: "minmax(0, 150px) minmax(0, 1fr) 24px", alignItems: "center", gap: 8 }}>
            <Code>{folder}</Code>
            <div style={{ height: 12, borderRadius: 3, background: notes.level.stroke, width: `${(count / max) * 100}%`, minWidth: 4 }} />
            <span style={{ fontSize: "0.75rem", color: muted, textAlign: "right" }}>{count}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
        <LabeledShot src={course404} alt="Siden /studier-og-kurs/kurs/ på bi.no viser Oops! 404" path="/studier-og-kurs/kurs/" box={{ left: "1%", top: "8%", width: "16%", height: "52%" }} chip="Ingen oversikt over kurs" note="problem" caption="Adressen som skulle samlet alle kursene, finnes ikke." />
        {courseShots.map(({ path, src, name, title, width }) => (
          <LabeledShot
            key={path}
            src={src}
            alt={`Toppen av kurssiden ${name} på bi.no`}
            path={path}
            box={{ left: "1%", top: "14%", width, height: "27%" }}
            chip="Kurs på bachelornivå"
            note="problem"
            caption={
              <>
                Tittel i søkeresultatet: <strong>{title}</strong>
              </>
            }
          />
        ))}
      </div>
      <div style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder og titler fra bi.no, desember 2026.</div>
    </TextThenWide>
  );
}

/** Søkeresultatkort tegnet etter tittelen på siden. */
function SerpCard({ crumbs, title }: { crumbs: string; title: string }) {
  return (
    <div style={{ display: "grid", gap: 6, alignContent: "start" }}>
      <div style={{ display: "grid", gap: 2, padding: "10px 12px", borderRadius: 8, border: line, background: "var(--bi-basic-white)" }}>
        <span style={{ fontSize: "0.75rem", color: muted, overflowWrap: "anywhere" }}>{crumbs}</span>
        <span style={{ fontSize: "1rem", color: "var(--bi-color-primary-text-accent)" }}>{title}</span>
      </div>
      <span style={{ fontSize: "0.8125rem" }}>Tittel i søkeresultatet</span>
    </div>
  );
}

function NamesSlide() {
  return (
    <TextThenWide
      text={[
        "Samme side har ulike navn avhengig av hvor man ser. Master in Finance heter «Finance» i Master-oversikten, «Finans» som H1 og «Master i finans | BI» som tittel. Brukeren møter tre navn på ett studium.",
        "Spesialiseringene i Master of Management skifter navn på samme måte. På Master of Management heter lenken «Sikkerhetsledelse og kulturforståelse». Siden den leder til, har H1 «Sikkerhetsledelse», og i søkeresultatet heter den «Master of Management i sikkerhetsledelse | BI». Brukeren kan ikke være sikker på at hen har kommet til riktig side, og søkemotoren får ulike signaler om hva siden handler om.",
      ]}
    >
      <Caption>Ett studium, tre navn: /masterstudier/finance/</Caption>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16, alignItems: "start" }}>
        <LabeledShot src={nameMasterList} alt="Listen over masterstudier på bi.no, der studiet heter Finance" box={{ left: "10.5%", top: "52%", width: "17.5%", height: "18%" }} chip="«Finance»" note="problem" caption="Navn i Master-oversikten" />
        <LabeledShot src={nameMasterFinance} alt="Toppen av siden Master i finans på bi.no, der H1 er Finans" box={{ left: "1%", top: "60%", width: "25%", height: "28%" }} chip="«Finans»" note="problem" caption="H1 på siden" />
        <SerpCard crumbs="bi.no › studier-og-kurs › masterstudier › finance" title="Master i finans | BI" />
      </div>
      <Caption>Én spesialisering, tre navn: /masterstudier/master-of-management-sikkerhetsledelse/</Caption>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16, alignItems: "start" }}>
        <LabeledShot src={nameSpecialisations} alt="Listen over spesialiseringer på siden Master of Management, der lenken heter Sikkerhetsledelse og kulturforståelse" box={{ left: "8.3%", top: "42.5%", width: "52%", height: "10%" }} chip="Lenketekst" note="problem" caption="Navn i lista over spesialiseringer" />
        <LabeledShot src={nameSecurity} alt="Toppen av siden for spesialiseringen, der H1 er Sikkerhetsledelse" box={{ left: "1%", top: "47%", width: "57%", height: "32%" }} chip="H1 på siden" note="problem" caption="H1 på siden lenken leder til" />
        <SerpCard crumbs="bi.no › studier-og-kurs › masterstudier › master-of-management-sikkerhetsledelse" title="Master of Management i sikkerhetsledelse | BI" />
      </div>
      <div style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder og titler fra bi.no, desember 2026.</div>
    </TextThenWide>
  );
}

const branchColor: Record<string, string> = { "studere-finans": "#475e75", bachelorstudier: accent, masterstudier: "#6196f4", phd: "#9ec0f1", videreutdanning: "#6b7a8a", kurs: "#6b7a8a", "kurs-for-bedrifter": "#9fb0c2" };

function FinanceSlide() {
  return (
    <TextAndVisual
      text={[
        "Et søk på «finans» gir tolv sider i sju grener, og ingen av dem er en oversikt over alt BI tilbyr i finans. Kampanjesiden /studere-finans/ ligger utenfor hierarkiet.",
        "På engelsk finnes fagområdesiden /en/programmes-and-individual-courses/academic-fields/finance-at-bi/. Den norske programsiden lenker til undersider på den, men det finnes ingen norsk motpart. Fagområde er en inngang brukerne forventer, men ikke har.",
      ]}
    >
      <Caption>Finans-sider i dag, 12 sider i 7 grener</Caption>
      <div style={{ display: "grid", gap: 3 }}>
        {financePages.map(({ branch, path }) => (
          <div key={path} style={{ display: "grid", gridTemplateColumns: "6px minmax(0, 1fr)", gap: 6, alignItems: "stretch" }}>
            <span style={{ borderRadius: 3, background: branchColor[branch] }} />
            <Code>{path}</Code>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 10px", fontSize: "0.6875rem", color: muted }}>
        {Object.entries(branchColor).map(([branch, color]) => (
          <span key={branch} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: color }} />
            {branch}
          </span>
        ))}
      </div>
    </TextAndVisual>
  );
}

function BreadcrumbSlide() {
  return (
    <TextAndVisual
      text={[
        "Ingen av de 176 sidene vi sjekket har brødsmule, verken synlig eller som BreadcrumbList-markering. Det eneste som viser hvor man er, er en tilbakelenke øverst, for eksempel «Master | Finn ditt masterstudium».",
        "86 av sidene har programdata (EducationalOccupationalProgram), men ingen av de 27 videreutdanningssidene har det, og heller ikke Master in Business, som er porten til sju majors. De dypeste sidene ligger fem nivåer ned.",
      ]}
    >
      <Caption>Toppen av /masterstudier/finance/ i dag</Caption>
      <Panel style={{ display: "grid", gap: 8, padding: 10 }}>
        <div style={{ fontSize: "0.75rem", color: accent }}>← Master | Finn ditt masterstudium</div>
        <div style={{ display: "grid", gap: 2 }}>
          <span style={{ fontSize: "0.75rem", color: muted }}>Master 120 stp</span>
          <strong style={{ fontSize: "1.25rem", fontFamily: "var(--bi-font-family-brand)" }}>Finans</strong>
        </div>
        <div style={{ ...warn, fontSize: "0.75rem", padding: "3px 8px" }}>Ingen brødsmule, ingen BreadcrumbList</div>
      </Panel>
      <Caption>Dypeste adresse, 5 nivåer ned</Caption>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 4 }}>
        {["studier-og-kurs", "videreutdanning", "kompetanseheving-bransjeprogram", "ai-i-finansnaringen", "etikk-og-regulering-i-ai"].map((segment, index) => (
          <Fragment key={segment}>
            {index > 0 && <span style={{ color: muted }}>/</span>}
            <span style={{ ...mono, padding: "0 5px", border: `1px solid ${softAccent}`, borderRadius: 4, fontSize: "0.6875rem", lineHeight: 1.6 }}>{segment}</span>
          </Fragment>
        ))}
      </div>
    </TextAndVisual>
  );
}

function UrlRulesSlide() {
  const issues = [
    { issue: "Språk", example: "/masterstudier/finance/ og /bachelorstudier/finans/", count: "Begge språk, uten regel" },
    { issue: "Nivå i adressen", example: "/masterstudier/master-i-rettsvitenskap/ og /bachelorstudier/rettsvitenskap/", count: "Noen har det, de fleste ikke" },
    { issue: "Store bokstaver", example: "/phd/Strategi-entreprenorskap-og-innovasjon/", count: "6 sider" },
    { issue: "Tall bak adressen", example: "/kurs/masterprogram/human-resource-management3/", count: "16 sider, hver med en søsterside uten tall" },
    { issue: "Dobbelt «| BI» i tittelen", example: "Hvorfor ta videreutdanning | BI | BI", count: "8 av 176 sider" },
    { issue: "Canonical til engelsk side", example: "/kurs-for-bedrifter-og-virksomheter/ocean-industry-leadership/", count: "2 av 176 sider" },
    { issue: "Parameter i interne lenker", example: "/slik-bygger-du-graden-din/?remainingurl=Hva+er+master?", count: "Fra Master-oversikten" },
  ];
  return (
    <TextThenWide
      text={[
        "Adresser og titler følger ingen felles regler. Språk, store bokstaver og tall bak adressen varierer fra side til side, og det lager duplikater som deler lenkekraft og forvirrer søkemotorer.",
        "Sidene med tall bak adressen har søstersider med samme tittel og H1 i stikkprøvene, og begge er canonical for seg selv. En canonical til en engelsk side kan føre til at den norske siden ikke vises i norske søkeresultater.",
      ]}
    >
      <div style={{ display: "grid", gap: 0, border: line, borderRadius: 8, overflow: "hidden", background: "var(--bi-basic-white)" }}>
        {issues.map(({ issue, example, count }, index) => (
          <div key={issue} style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 2fr) minmax(0, 1.2fr)", gap: 12, padding: "8px 12px", alignItems: "start", borderTop: index ? line : undefined, fontSize: "0.875rem" }}>
            <strong>{issue}</strong>
            <Code>{example}</Code>
            <span style={{ color: muted, fontSize: "0.8125rem" }}>{count}</span>
          </div>
        ))}
      </div>
      {sourceLine}
    </TextThenWide>
  );
}

const challengeSlides: Record<number, () => React.ReactElement> = {
  0: RepeatedChoiceSlide,
  1: IncompleteListsSlide,
  2: StudyFormSlide,
  3: MenuSlide,
  4: SupportSlide,
  5: MenuMirrorSlide,
  6: HiddenForSearchSlide,
  7: LabelsSlide,
  8: CoursesSlide,
  9: NamesSlide,
  10: FinanceSlide,
  11: BreadcrumbSlide,
  12: UrlRulesSlide,
};

export function IaChallenge({ only }: { only: number }) {
  const Slide = challengeSlides[only];
  return <Slide />;
}
