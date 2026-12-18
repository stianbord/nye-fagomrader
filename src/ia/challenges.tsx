import { Fragment, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { PresentationContext, usePptStep } from "../result";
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
import nameMasterFinance from "../assets/navn-master-finance.jpg";
import breadcrumbFinance from "../assets/brodsmule-finance.jpg";
import nameMasterList from "../assets/navn-master-liste.jpg";
import applyList from "../assets/sok-liste-bachelor.jpg";
import applyButtonPartTime from "../assets/sok-knapp-deltid.jpg";
import applyButtonOnline from "../assets/sok-knapp-nett.jpg";
import applyDeadlines from "../assets/sok-frister-heltid.jpg";
import { areaNames, areaSlug, courseFolders, financePages, sourceNote } from "./today";
import { Caption, DsBadge, DsList, DsListRow, Paragraphs, TextAndVisual, TextThenWide, accent, line, mono, muted, softAccent, type DsColor } from "./ui";

const sourceLine = <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>{sourceNote}</div>;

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
/** Adresse i større skrift, for slidene der adressen er en viktig del av poenget. */
function Url({ children }: { children: ReactNode }) {
  return <span style={{ ...mono, fontSize: "0.9375rem", fontWeight: 600, color: "var(--bi-color-primary-text)" }}>{children}</span>;
}
/** Svak fyllfarge i rammen, så skjermbildet under fortsatt kan leses. */
const tint = (stroke: string) => `color-mix(in srgb, ${stroke} 14%, transparent)`;
/** Etikett med lys bakgrunn og mørk tekst. */
const chipStyle = ({ background, color }: { background: string; color: string }, inPresentation: boolean) => ({ padding: "1px 8px", borderRadius: "var(--bi-radius-medium)", background, color, fontSize: inPresentation ? "0.875rem" : "0.75rem", fontWeight: 700, lineHeight: 1.5, whiteSpace: "nowrap" }) as const;

/** Skjermbilder fra bi.no: etter at man har valgt Masterstudier på forsiden, må man velge på nytt. */
function RepeatedChoiceSlide() {
  const inPresentation = useContext(PresentationContext);
  const shot = { display: "block", width: "100%", height: "auto" } as const;
  const frame = { position: "relative", overflow: "hidden", borderRadius: "var(--bi-radius-large)", border: line, background: "#fff" } as const;
  const master = notes.level;
  const further = notes.form;
  /** Ramme med en merkelapp i samme farge, så man ser hvilke deler av bildene som hører sammen. */
  const mark = (note: Note, label: string, box: { left: string; top: string; width: string; height: string }, labelAtEnd = false) => (
    <span aria-hidden="true" style={{ position: "absolute", ...box, boxSizing: "border-box", border: `3px solid ${note.stroke}`, borderRadius: "var(--bi-radius-medium)", background: tint(note.stroke) }}>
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
        "Når man har valgt, skal man ikke få de samme valgene presentert på nytt. På bi.no skjer det likevel.",
        "På forsiden velger brukeren mellom Masterstudier og Videreutdanning. Da kommer et nytt valg på siden: «Masterstudier på heltid» eller «Masterstudier i kombinasjon med jobb». Videreutdanning på forsiden og masterstudier i kombinasjon med jobb er det samme tilbudet, så brukeren får presentert det samme valget en gang til.",
      ]}
    />
  );
  const source = <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder fra bi.no.</div>;
  return (
    // I PPT-visningen er bildene smalere, så begge får plass over hverandre på én side og kan forstørres til å fylle lysbildet.
    <div style={{ display: "grid", gap: inPresentation ? 8 : 14, ...(inPresentation ? { width: 760 } : { maxWidth: 980 }) }}>
      <div style={{ display: "grid", gap: 10, maxWidth: 820 }}>{text}</div>
      {shot1}
      <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", color: "var(--bi-primary-80)" }}>
        <svg width="28" height={inPresentation ? 24 : 36} viewBox="0 0 28 36">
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
    { name: "Ph.D.", kind: "Studienivå", note: notes.level },
    { name: "Årsstudium", kind: "Studienivå", note: notes.level },
    { name: "Heltid", kind: "Studieform", note: notes.form },
    { name: "Deltid", kind: "Studieform", note: notes.form },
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
        <div style={{ position: "relative", overflow: "hidden", borderRadius: "var(--bi-radius-large)", border: line, background: "#fff" }}>
          <img src={choiceFrontpage} alt="Forsiden på bi.no med kortene Bachelorstudier, Masterstudier, Videreutdanning og Nettstudier" style={{ display: "block", width: "100%", height: "auto" }} />
          {frontpageMarks.map(({ left, kind, note }) => (
            <span key={left} aria-hidden="true" style={{ position: "absolute", left, top: "6%", width: "24%", height: "88%", boxSizing: "border-box", border: `3px solid ${note.stroke}`, borderRadius: "var(--bi-radius-medium)", background: tint(note.stroke) }}>
              <span style={{ position: "absolute", left: 8, top: -1, transform: "translateY(-50%)", ...chipStyle(note, inPresentation) }}>{kind}</span>
            </span>
          ))}
        </div>
      </div>
      <Caption>Det som mangler</Caption>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 10 }}>
        {missingCards.map(({ name, kind, note }) => (
          <div key={name} style={{ display: "grid", gap: 6, alignContent: "start" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 84, padding: "8px 10px", boxSizing: "border-box", textAlign: "center", fontWeight: 700, fontSize: "0.9375rem", lineHeight: 1.25, borderRadius: "var(--bi-radius-large)", border: `2px dashed ${note.stroke}`, background: tint(note.stroke), color: note.color }}>{name}</div>
            <div style={{ textAlign: "center" }}>
              <span style={chipStyle(note, inPresentation)}>{kind}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Overskriftene sier allerede at det er forsiden, så kilden står bare på nettsiden. */}
      {!inPresentation && <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Forsiden på bi.no.</div>}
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
  /** width er bildets bredde i piksler delt på linjeavstanden i brødteksten, så teksten blir like stor i alle bildene. order styrer plasseringen i rutenettet. */
  const shots: { path: string; src: string; alt: string; width: number; order: number; marks: Mark[] }[] = [
    {
      path: "/bachelorstudier/",
      width: 29.9,
      order: 0,
      src: formBachelor,
      alt: "Siden Bachelorstudier med en bryter mellom Heltid og Deltid og Nettstudier",
      marks: [
        { color: fullTime, left: "49.6%", top: "77%", width: "14.6%", height: "18%" },
        { color: partTime, left: "64%", top: "77%", width: "29.4%", height: "18%" },
      ],
    },
    {
      path: "/masterstudier/",
      width: 59.3,
      order: 3,
      src: choiceMaster,
      alt: "Siden Masterstudier med to lister: Masterstudier på heltid og Masterstudier i kombinasjon med jobb",
      marks: [
        { color: fullTime, left: "0.6%", top: "5%", width: "48.9%", height: "90%" },
        { color: partTime, left: "50.4%", top: "5%", width: "49%", height: "90%" },
      ],
    },
    {
      path: "/videreutdanning/",
      width: 29.9,
      order: 1,
      src: formFurther,
      alt: "Siden Videreutdanning med en bryter mellom Kurs og Studier og grader på deltid",
      marks: [{ color: partTime, left: "59.8%", top: "77%", width: "35.4%", height: "18%" }],
    },
    {
      path: "/videreutdanning/masterniva/",
      width: 43.0,
      order: 4,
      src: formMasterLevel,
      alt: "Siden Masternivå med listen Mastergrader på deltid og en lenke til mastergrader på heltid nederst",
      marks: [
        { color: partTime, left: "36%", top: "1%", width: "28%", height: "11%" },
        { color: fullTime, left: "18.5%", top: "86.5%", width: "43%", height: "11%" },
      ],
    },
    {
      path: "/nettstudier/",
      width: 27.7,
      order: 2,
      src: formOnline,
      alt: "Avsnitt på siden Nettstudier: Du kan studere på heltid eller deltid, avhengig av hvilket studium eller kurs du velger",
      marks: [{ color: unclear, left: "0.5%", top: "52%", width: "91%", height: "25%" }],
    },
  ];
  const legend = (color: string, label: string) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span style={{ width: 14, height: 10, boxSizing: "border-box", border: `2.5px solid ${color}`, borderRadius: 3, background: tint(color) }} />
      {label}
    </span>
  );
  /** I PPT-visningen glir eksemplene inn ett og ett i stort format, og på siste trykk zoomer bildet ut så alle står i rutenettet. */
  const step = usePptStep(shots.length + 1);
  const gridRef = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);
  const [layout, setLayout] = useState<{ width: number; height: number; items: { left: number; top: number; width: number; height: number }[] } | null>(null);
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid || !inPresentation) return;
    const measure = () =>
      setLayout({
        width: grid.offsetWidth,
        height: grid.offsetHeight,
        items: [...grid.children].map((item) => {
          const element = item as HTMLElement;
          return { left: element.offsetLeft, top: element.offsetTop, width: element.offsetWidth, height: element.offsetHeight };
        }),
      });
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    measure();
    // Overgangen slås på først etter at første eksempel står på plass, så sliden ikke starter med å zoome inn.
    const frame = requestAnimationFrame(() => setAnimate(!matchMedia("(prefers-reduced-motion: reduce)").matches));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [inPresentation]);
  const focus = (index: number) => {
    const item = layout?.items[index];
    if (!layout || !item || step >= shots.length) return undefined;
    // Samme skala for alle eksemplene, så teksten er like stor når de glir inn.
    const scale = Math.min(...layout.items.map((each) => Math.min(layout.width / each.width, layout.height / each.height)));
    const left = (layout.width - item.width * scale) / 2 + (index - step) * (layout.width + 48);
    const top = (layout.height - item.height * scale) / 2;
    return `translate(${left - item.left}px, ${top - item.top}px) scale(${scale})`;
  };
  return (
    <TextThenWide text={["Fem sider snakker om studieform på fem ulike måter, og ingen av dem sier tydelig hvor brukeren er. For brukeren blir det en gjettelek: «Er vi ikke på deltid, må vi vel være på heltid?»"]}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: "0.8125rem" }}>
        {legend(fullTime, "Heltid")}
        {legend(partTime, "Deltid")}
        {legend(unclear, "Begge, uten å si hvilken")}
      </div>
      <div
        ref={gridRef}
        data-ppt-carousel={inPresentation ? "" : undefined}
        style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 16, ...(inPresentation && { position: "relative", overflow: "hidden" }) }}
      >
        {shots.map(({ path, src, alt, width, order, marks }, index) => (
          <div
            key={path}
            style={{ display: "grid", gap: 6, alignContent: "start", width: `${width * 0.92}%`, order, ...(inPresentation && { transform: focus(index) ?? "none", transformOrigin: "top left", transition: animate ? "transform 700ms cubic-bezier(0.4, 0, 0.2, 1)" : "none" }) }}
          >
            <Url>{path}</Url>
            <div style={{ overflow: "hidden", padding: 12, borderRadius: "var(--bi-radius-large)", border: line, background: "#fff" }}>
              <div style={{ position: "relative" }}>
                <img src={src} alt={alt} style={{ display: "block", width: "100%", height: "auto" }} />
                {marks.map(({ color, left, top, width, height }) => (
                  <span key={left + top} aria-hidden="true" style={{ position: "absolute", left, top, width, height, boxSizing: "border-box", border: `3px solid ${color}`, borderRadius: "var(--bi-radius-medium)", background: tint(color) }} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder fra bi.no, desember 2026.</div>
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
  Enkeltprogram: { background: "var(--bi-color-primary-background)", color: "var(--bi-color-primary-text)" },
  Målgruppe: { background: "var(--bi-color-success-surface)", color: "var(--bi-color-success-text-accent)" },
  Støtte: { background: "var(--bi-color-warning-surface)", color: "var(--bi-color-warning-text-accent)" },
};

function MenuSlide() {
  const percentX = (value: number) => `${(value / menuShotSize.width) * 100}%`;
  return (
    <TextAndVisual pptLead={false} text={["Menyknappen «Studier og kurs» i toppen går til /studiesok/, et søk som ikke har noen H1 i HTML-en. Kategorien «Studier og kurs» inne i menyen går derimot til /studier-og-kurs/. Det er to forskjellige steder med samme navn."]}>
      <Caption>«Studier og kurs» i hamburgermenyen på bi.no, med hva hvert valg egentlig er</Caption>
      <div style={{ position: "relative", containerType: "inline-size" }}>
        <img src={menuShotLeft} alt="Kolonnen Studier og kurs i hamburgermenyen på bi.no" style={{ display: "block", width: "100%", height: "auto", borderRadius: "var(--bi-radius-large)", border: line }} />
        {menuNow.map(({ label, kind, x, y }) => {
          const top = `${(y / menuShotSize.height) * 100}%`;
          return (
            <Fragment key={label}>
              {/* Strek fra valget til etiketten, så etikettene kan stå på linje. */}
              <span aria-hidden="true" style={{ position: "absolute", left: percentX(x + 6), width: percentX(menuTagX - x - 10), top, height: 1, background: "rgba(255, 255, 255, 0.45)" }} />
              <span style={{ position: "absolute", left: percentX(menuTagX), top, transform: "translateY(-50%)", lineHeight: 0 }}>
                {/* Skrifta følger bredden på bildet, så etikettene ikke overlapper når bildet er lite. */}
                <span style={{ display: "inline-block", padding: "0.1em 0.6em", borderRadius: "var(--bi-radius-medium)", ...kindStyle[kind], fontSize: `min(0.8125rem, ${(13 / menuShotSize.width) * 100}cqw)`, fontWeight: 700, lineHeight: 1.4, whiteSpace: "nowrap" }}>{kind}</span>
              </span>
            </Fragment>
          );
        })}
      </div>
      <div style={warn}>Kurs: 164 sider, ikke i menyen</div>
      <div style={{ display: "grid", gap: 2, fontSize: "0.75rem", color: muted }}>
        <span>
          Menyknappen: <Url>/studiesok/</Url>
        </span>
        <span>
          Kategorien i menyen: <Url>/studier-og-kurs/</Url>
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
  return <span aria-hidden="true" style={{ position: "absolute", ...box, boxSizing: "border-box", border: `3px ${dashed ? "dashed" : "solid"} ${color}`, borderRadius: "var(--bi-radius-medium)" }} />;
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
        <div style={{ position: "relative", borderRadius: "var(--bi-radius-large)", overflow: "hidden", border: line, containerType: "inline-size" }}>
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
  const okColors = { background: "var(--bi-color-primary-background)", color: "var(--bi-color-primary-text)", stroke: "var(--bi-primary-30)" };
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
            style={{ display: "block", width: percentX(menuShotSize.width), height: "auto", borderRadius: "var(--bi-radius-large)", border: line, boxSizing: "border-box" }}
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
        <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Oversikten er siden /studier-og-kurs/. «Bare lenke» betyr en lenke lenger ned på siden, ikke et kort. Sjekket på bi.no, desember 2026.</div>
      </div>
    </TextThenWide>
  );
}

/**
 * Signalene søkemotoren leser på kurssiden Teamledelse, sjekket på bi.no. Kurset kan tas alene eller som en del av
 * Master of Management, og er videreutdanning. De signalene stemmer også, men de konkurrerer med at det er et kurs.
 */
type SignalVerdict = "wrong" | "partly" | "right";
const teamSignals: { signal: string; value: string; says: string; verdict: SignalVerdict }[] = [
  { signal: "Adresse", value: "/kurs/masterprogram/teamledelse/", says: "Et masterprogram", verdict: "wrong" },
  { signal: "Merkelapp", value: "Videreutdanning · 30 stp", says: "Videreutdanning", verdict: "partly" },
  { signal: "H1", value: "Teamledelse", says: "Ingenting om typen", verdict: "wrong" },
  { signal: "Programdata", value: "EducationalOccupationalProgram", says: "Et utdanningsprogram", verdict: "wrong" },
  { signal: "Oversikten kurset ligger i", value: "/videreutdanning/masterniva/, med tilbakelenke til Master of Management", says: "En del av Master of Management", verdict: "partly" },
  { signal: "Sidetittel", value: "Teamledelse – Kurs på masternivå | BI", says: "Et kurs på masternivå", verdict: "right" },
];

/** Plassering for søket «prosjektledelse» i Accuranker. */
const projectRanks = [
  { page: "Kurset Prosjektledelse", rank: 3 },
  { page: "Siden under /videreutdanning/", rank: 30 },
];

function HiddenForSearchSlide() {
  /** På nettsiden står oversikten under kurssiden med en pil ned. I PPT-visningen står de side om side med en pil mot høyre, så begge blir store. */
  const inPresentation = useContext(PresentationContext);
  const verdictColor: Record<SignalVerdict, DsColor> = { wrong: "alert", partly: "warning", right: "success" };
  const verdictLabel: Record<SignalVerdict, string> = { wrong: "Feil eller mangler info", partly: "Stemmer, men konkurrerer med at det er et kurs", right: "Riktig" };
  return (
    <div style={{ display: "grid", gap: 18, maxWidth: 1100 }}>
      <div style={{ display: "grid", gap: 10, maxWidth: 820 }}>
        <Paragraphs
          items={[
            "Søkemotoren finner ut hva en side er ved å lese signalene rundt den: adressen, merkelappen, H1, sidetittelen, programdataene og hvilke sider som lenker til den. Når signalene sier forskjellige ting, blir det uklart hva siden er, og den taper på søkene den burde vinne.",
            "Kurs rammes mest. De får 66 664 klikk fra søk i året, nest flest etter bachelor. Teamledelse er et kurs på masternivå som kan tas alene, eller som en del av mastergraden Master of Management, og det er videreutdanning. Alt dette stemmer, men siden sier det ikke samlet. Bare sidetittelen sier at det er et kurs, merkelappen sier videreutdanning, oversikten peker opp til Master of Management, og adressen sier masterprogram.",
            "Signalene konkurrerer derfor med hverandre, og søkemotoren får ikke et klart svar på om siden er et kurs eller en del av en grad. Siden bør si tydelig at det er et kurs, og at kurset også kan inngå i Master of Management.",
          ]}
        />
      </div>
      {/* Kurssiden øverst, og en pil ned til det søkemotoren leser den som. */}
      <div style={{ display: "grid", gap: inPresentation ? 16 : 8, ...(inPresentation ? { gridTemplateColumns: "minmax(0, 1fr) 32px minmax(0, 1.15fr)", alignItems: "center" } : { maxWidth: 680 }) }}>
        <div style={{ display: "grid", gap: 6 }}>
          <Caption>Kurssiden Teamledelse</Caption>
          <img src={labelTeamledelse} alt="Toppen av kurssiden Teamledelse på bi.no, merket Videreutdanning · 30 stp" style={{ display: "block", width: "100%", height: "auto", borderRadius: "var(--bi-radius-medium)", boxShadow: "0 0 0 var(--bi-stroke-thin) var(--bi-color-primary-stroke)" }} />
          <span style={{ fontSize: "0.8125rem" }}>
            Hva det egentlig er: <strong>et kurs på masternivå, 30 stp</strong>, som kan tas alene eller som en del av Master of Management
          </span>
        </div>
        <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", color: "var(--bi-color-primary-text-secondary)" }}>
          <svg width="28" height="32" viewBox="0 0 28 32" style={inPresentation ? { transform: "rotate(-90deg)" } : undefined}>
            <line x1="14" y1="0" x2="14" y2="26" stroke="currentColor" strokeWidth="2" />
            <polyline points="5,18 14,28 23,18" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <div style={{ display: "grid", gap: 6 }}>
          <Caption>Hva søk leser det som</Caption>
          <DsList>
            {teamSignals.map(({ signal, value, says, verdict }) => (
              <DsListRow key={signal} title={signal} description={value} badge={<DsBadge color={verdictColor[verdict]}>{says}</DsBadge>} />
            ))}
          </DsList>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: "0.75rem", color: muted }}>
            {(["wrong", "partly", "right"] as const).map((verdict) => (
              <span key={verdict} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: "var(--bi-radius-small)", background: `var(--bi-color-${verdictColor[verdict]}-surface)`, border: `1px solid var(--bi-color-${verdictColor[verdict]}-text-accent)` }} />
                {verdictLabel[verdict]}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Signalene er sjekket på bi.no, desember 2026. Klikk fra Google Search Console siste 12 måneder.</div>
    </div>
  );
}

/** Prosjektledelse som kategori og som kurs, i dag og i forslaget. Navn, merkelapper og adresser fra bi.no og programlisten. */
const projectSides = [
  {
    heading: "Prosjektledelse som kategori",
    today: [
      { name: "Fagområdet Prosjektledelse", detail: "Ett av fagområdene på bi.no i dag, ved siden av Ledelse" },
      { name: "Siden Prosjektledelse under Videreutdanning", detail: "/studier-og-kurs/videreutdanning/prosjektledelse/, ved siden av Lede mennesker og prosjekter" },
    ],
    next: [{ name: `${areaNames.ledelse} › Prosjektledelse`, detail: `Underkategori på fagområdesiden /fagomrader/${areaSlug(areaNames.ledelse)}/, som lister alle studier og kurs i prosjektledelse` }],
  },
  {
    heading: "Prosjektledelse som kurs",
    today: [
      { name: "Prosjektledelse", detail: "Videreutdanning · 30 stp (kurs på masternivå)" },
      { name: "Prosjektledelse", detail: "Videreutdanning · 30 stp (kurs på bachelornivå)" },
      { name: "Prosjektledelse", detail: "Videreutdanning · 15 stp (på nett)" },
    ],
    next: [
      { name: "Prosjektledelse", detail: "Kurs på masternivå · 30 stp" },
      { name: "Prosjektledelse", detail: "Kurs på bachelornivå · 30 stp" },
      { name: "Prosjektledelse", detail: "Nettstudier – Kurs på bachelornivå · 15 stp" },
    ],
  },
];

/**
 * Prosjektledelse som kategori og som kurs. problem: bare situasjonen i dag, til Utfordringer.
 * solution: i dag og i forslaget side om side, til Hvorfor.
 */
function CompetingPagesSlide({ part = "problem" }: { part?: "problem" | "solution" }) {
  const solution = part === "solution";
  const maxRank = 32;
  return (
    <div style={{ display: "grid", gap: 18, maxWidth: 1100 }}>
      <div style={{ display: "grid", gap: 10, maxWidth: 820 }}>
        <Paragraphs
          items={
            solution
              ? [
                  "Når kategorien er tydelig en kategori, og hvert kurs sier hvilket kurs det er, slutter sidene å konkurrere. Prosjektledelse blir en underkategori i Ledelse og strategi, som samler studiene og kursene i faget og svarer på brede søk som «prosjektledelse».",
                  "Kursene svarer på søk etter selve kurset, fordi merkelappen sier nivå, studieform og studiepoeng. Kategorien lenker til kursene, og kursene lenker tilbake til kategorien, så sidene forsterker hverandre i stedet for å dele signalene.",
                ]
              : [
                  "Når kategorien og kurset heter det samme, og ingenting sier hva som er kategori og hva som er kurs, konkurrerer de om det samme søket. På «prosjektledelse» (880 i søkevolum) ligger kurset på plass 3, mens siden under /videreutdanning/ ligger på plass 30.",
                  "Prosjektledelse er i dag både et fagområde, en side under Videreutdanning og navnet på tre kurs. Alle tre kursene har H1 Prosjektledelse og merkelappen Videreutdanning, så verken brukeren eller søkemotoren ser hva som er kategorien og hva som er kurset.",
                ]
          }
        />
      </div>
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 20, alignItems: "start" }}>
        {projectSides.map(({ heading, today, next }) => (
          <div key={heading} style={{ display: "grid", gap: 8, alignContent: "start" }}>
            <strong style={{ fontSize: "1rem" }}>{heading}</strong>
            <div style={{ display: "grid", gap: 6 }}>
              <DsBadge color="alert">I dag</DsBadge>
              <DsList>{today.map(({ name, detail }) => <DsListRow key={name + detail} title={name} description={detail} />)}</DsList>
            </div>
            {solution && (
              <div style={{ display: "grid", gap: 6 }}>
                <DsBadge color="success">I forslaget</DsBadge>
                <DsList>{next.map(({ name, detail }) => <DsListRow key={name + detail} title={name} description={detail} />)}</DsList>
              </div>
            )}
          </div>
        ))}
      </div>
      {!solution && (
      <div data-ppt-static style={{ display: "grid", gap: 8, maxWidth: 640 }}>
        <Caption>Plassering for «prosjektledelse» (880 i søkevolum)</Caption>
        <div style={{ position: "relative", height: 64, margin: "0 12px" }}>
          <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 30, height: 4, borderRadius: 2, background: "var(--bi-primary-40)" }} />
          {[1, 10, 20, 30].map((rank) => (
            <span key={rank} style={{ position: "absolute", left: `${((rank - 1) / (maxRank - 1)) * 100}%`, top: 40, transform: "translateX(-50%)", fontSize: "0.6875rem", color: muted }}>
              {rank}
            </span>
          ))}
          {projectRanks.map(({ page, rank }, index) => (
            <Fragment key={page}>
              <span aria-hidden="true" style={{ position: "absolute", left: `${((rank - 1) / (maxRank - 1)) * 100}%`, top: 25, width: 14, height: 14, borderRadius: "50%", transform: "translateX(-50%)", background: index === 0 ? notes.level.stroke : notes.problem.stroke, border: "2px solid var(--bi-basic-white)" }} />
              <span style={{ position: "absolute", left: `${((rank - 1) / (maxRank - 1)) * 100}%`, top: 0, transform: index === 0 ? "translateX(-12px)" : "translateX(calc(-100% + 12px))", fontSize: "0.75rem", fontWeight: 700, whiteSpace: "nowrap" }}>
                {page}: plass {rank}
              </span>
            </Fragment>
          ))}
        </div>
              </div>
      )}
      <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>{solution ? "Navn og merkelapper i dag fra bi.no, desember 2026." : "Plassering og søkevolum fra Accuranker (10.09.2026), hentet fra Dentsus rapport. Navn og merkelapper fra bi.no, desember 2026."}</div>
    </div>
  );
}

type Box = { left: string; top: string; width: string; height: string };

/** Utsnitt av en side på bi.no med en ramme og en etikett ved siden av, i fargene fra notes. Etiketten følger bredden på bildet. */
function LabeledShot({ src, alt, box, chip, note, dashed = false, path, caption }: { src: string; alt: string; box: Box; chip: string; note: keyof typeof notes; dashed?: boolean; path?: string; caption?: ReactNode }) {
  const inPresentation = useContext(PresentationContext);
  const colors = notes[note];
  return (
    <div style={{ display: "grid", gap: 6, alignContent: "start" }}>
      {path && <Url>{path}</Url>}
      <div style={{ position: "relative", borderRadius: "var(--bi-radius-large)", overflow: "hidden", border: line, containerType: "inline-size" }}>
        <img src={src} alt={alt} style={{ display: "block", width: "100%", height: "auto" }} />
        <span aria-hidden="true" style={{ position: "absolute", ...box, boxSizing: "border-box", border: `2.5px ${dashed ? "dashed" : "solid"} ${colors.stroke}`, borderRadius: 5 }} />
        <span style={{ position: "absolute", left: `calc(${box.left} + ${box.width} + 2%)`, top: `calc(${box.top} + ${box.height} / 2)`, transform: "translateY(-50%)", ...chipStyle(colors, inPresentation), fontSize: inPresentation ? "min(0.875rem, 3.4cqw)" : "min(0.75rem, 3cqw)" }}>{chip}</span>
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
      <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder fra bi.no, desember 2026.</div>
    </TextThenWide>
  );
}





/** Hva kursene egentlig er, og mappene de ligger i under /kurs/ i dag. Antall sider fra sitemap. */
const courseKinds: { kind: string; description: string; folders: string[] }[] = [
  { kind: "Kurs på bachelornivå", description: "Kurs på 7,5 til 30 stp som kan tas alene", folders: ["hoyskolekurs", "spesialkurs", "fordypning", "bachelorprogram"] },
  { kind: "Kurs på masternivå", description: "Kurs på masternivå, ofte også en del av en mastergrad på deltid", folders: ["masterprogram", "masterprogram-skole", "masterprogram-skatt", "masterprogram-sikkerhet"] },
  { kind: "Kurs for bedrifter", description: "Program laget for en oppdragsgiver", folders: ["customised"] },
];

function CoursesSlide() {
  const count = Object.fromEntries(courseFolders.map(({ folder, count }) => [folder, count]));
  const pages = (folders: string[]) => folders.reduce((sum, folder) => sum + (count[folder] ?? 0), 0);
  return (
    <TextThenWide text={["Kursene er bare tre ting, men ligger i ni mapper under /kurs/ med interne produktnavn som brukeren ikke kjenner."]}>
      {/* To sider med en pil i midten: hva kurset er til venstre, og mappenavnene vi bruker i dag til høyre. Alt vises med en gang i PPT-visningen. */}
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 40px minmax(0, 1fr)", gap: "12px 16px", alignItems: "center" }}>
        <Caption>Hva det egentlig er</Caption>
        <span />
        <Caption>Hva vi velger å kalle det</Caption>
        {courseKinds.map(({ kind, description, folders }) => (
          <Fragment key={kind}>
            <DsList>
              <DsListRow title={kind} description={`${description} · ${pages(folders)} sider`} />
            </DsList>
            <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", color: "var(--bi-color-primary-text-secondary)" }}>
              <svg width="32" height="20" viewBox="0 0 32 20">
                <line x1="0" y1="10" x2="28" y2="10" stroke="currentColor" strokeWidth="2" />
                <polyline points="20,2 30,10 20,18" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <DsList>
              {folders.map((folder) => (
                <DsListRow key={folder} title={<Url>/kurs/{folder}/</Url>} badge={<DsBadge color="primary">{count[folder]} sider</DsBadge>} />
              ))}
            </DsList>
          </Fragment>
        ))}
      </div>
      <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Mapper og antall sider fra sitemap på bi.no, desember 2026.</div>
    </TextThenWide>
  );
}

/** Søkeresultatkort tegnet etter tittelen på siden. */
function SerpCard({ crumbs, title }: { crumbs: string; title: string }) {
  return (
    <div style={{ display: "grid", gap: 6, alignContent: "start" }}>
      <div style={{ display: "grid", gap: 2, padding: "10px 12px", borderRadius: "var(--bi-radius-large)", border: line, background: "var(--bi-basic-white)" }}>
        <span style={{ fontSize: "0.75rem", color: muted, overflowWrap: "anywhere" }}>{crumbs}</span>
        <span style={{ fontSize: "1rem", color: "var(--bi-color-primary-text-accent)" }}>{title}</span>
      </div>
      <span style={{ fontSize: "0.8125rem" }}>Tittel i søkeresultatet</span>
    </div>
  );
}

function NamesSlide() {
  /** De tre navnene står i to kolonner, og alt vises med en gang (data-ppt-static), så bildene blir store nok i PPT-visningen. */
  const row = { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16, alignItems: "start" } as const;
  return (
    <TextThenWide
      text={[
        "Samme side har ulike navn avhengig av hvor man ser. Master in Finance heter «Finance» i Master-oversikten, «Finans» som H1 og «Master i finans | BI» som tittel. Brukeren møter tre navn på ett studium.",
        "Brukeren kan ikke være sikker på at hen har kommet til riktig side, og søkemotoren får ulike signaler om hva siden handler om.",
      ]}
    >
      <Caption>
        Ett studium, tre navn: <Url>/masterstudier/finance/</Url>
      </Caption>
      <div data-ppt-static style={row}>
        <LabeledShot src={nameMasterList} alt="Listen over masterstudier på bi.no, der studiet heter Finance" box={{ left: "10.5%", top: "52%", width: "17.5%", height: "18%" }} chip="«Finance»" note="problem" caption="Navn i Master-oversikten" />
        <LabeledShot src={nameMasterFinance} alt="Toppen av siden Master i finans på bi.no, der H1 er Finans" box={{ left: "1%", top: "60%", width: "25%", height: "28%" }} chip="«Finans»" note="problem" caption="H1 på siden" />
        <SerpCard crumbs="bi.no › studier-og-kurs › masterstudier › finance" title="Master i finans | BI" />
      </div>
      <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder og titler fra bi.no, desember 2026.</div>
    </TextThenWide>
  );
}

const branchColor: Record<string, string> = { "studere-finans": "var(--bi-primary-80)", bachelorstudier: accent, masterstudier: "#6196f4", phd: "#9ec0f1", videreutdanning: "var(--bi-primary-60)", kurs: "var(--bi-primary-60)", "kurs-for-bedrifter": "var(--bi-primary-20)" };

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
            <Url>{path}</Url>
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
    <TextThenWide
      text={[
        "Ingen av de 176 sidene vi sjekket har brødsmule, verken synlig eller som BreadcrumbList-markering. Det eneste som viser hvor man er, er en tilbakelenke øverst, for eksempel «Master | Finn ditt masterstudium».",
        "86 av sidene har programdata (EducationalOccupationalProgram), men ingen av de 27 videreutdanningssidene har det, og heller ikke Master in Business, som er porten til sju majors. De dypeste sidene ligger fem nivåer ned.",
      ]}
    >
      <div style={{ maxWidth: 820, display: "grid", gap: 14 }}>
      <LabeledShot
        src={breadcrumbFinance}
        alt="Toppen av siden Finans på bi.no: menylinjen, så tilbakelenken «Master | Finn ditt masterstudium», merkelappen og navnet Finans"
        path="/masterstudier/finance/"
        box={{ left: "34.5%", top: "46%", width: "24.5%", height: "14%" }}
        chip="Ingen brødsmule"
        note="problem"
        caption="Under menyen kommer bare en tilbakelenke. Siden har heller ingen BreadcrumbList-markering."
      />
      <div style={{ display: "grid", gap: 6 }}>
      <Caption>Dypeste adresse, 5 nivåer ned</Caption>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 4 }}>
        {["studier-og-kurs", "videreutdanning", "kompetanseheving-bransjeprogram", "ai-i-finansnaringen", "etikk-og-regulering-i-ai"].map((segment, index) => (
          <Fragment key={segment}>
            {index > 0 && <span style={{ color: muted }}>/</span>}
            <span style={{ ...mono, padding: "0 5px", border: `1px solid ${softAccent}`, borderRadius: 4, fontSize: "0.6875rem", lineHeight: 1.6 }}>{segment}</span>
          </Fragment>
        ))}
      </div>
      </div>
      </div>
    </TextThenWide>
  );
}

function UrlRulesSlide() {
  const issues = [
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
        "Adresser og titler følger ingen felles regler. Nivå, store bokstaver og tall bak adressen varierer fra side til side, og det lager duplikater som deler lenkekraft og forvirrer søkemotorer.",
        "Sidene med tall bak adressen har søstersider med samme tittel og H1 i stikkprøvene, og begge er canonical for seg selv. En canonical til en engelsk side kan føre til at den norske siden ikke vises i norske søkeresultater.",
      ]}
    >
      <div style={{ display: "grid", gap: 0, border: line, borderRadius: "var(--bi-radius-large)", overflow: "hidden", background: "var(--bi-basic-white)" }}>
        {issues.map(({ issue, example, count }, index) => (
          <div key={issue} style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 2fr) minmax(0, 1.2fr)", gap: 12, padding: "8px 12px", alignItems: "start", borderTop: index ? line : undefined, fontSize: "0.875rem" }}>
            <strong>{issue}</strong>
            <Url>{example}</Url>
            <span style={{ color: muted, fontSize: "0.8125rem" }}>{count}</span>
          </div>
        ))}
      </div>
      {sourceLine}
    </TextThenWide>
  );
}

/** Søknadsstatus finnes bare på produktsiden, og fristene på en egen side: brukeren må åpne studiene ett og ett. Skjermbildene er fra bi.no. */
function ApplyStatusSlide() {
  const shot = { display: "block", width: "100%", height: "auto", borderRadius: "var(--bi-radius-medium)", boxShadow: "0 0 0 var(--bi-stroke-thin) var(--bi-color-primary-stroke)" } as const;
  const note = { fontSize: "0.8125rem", color: "var(--bi-color-primary-text)" } as const;
  return (
    <TextThenWide
      text={[
        "Svaret finnes bare på hver enkelt produktside.",
        "Listene viser ingen søknadsstatus. Det eneste tegnet er knappen på produktsiden: «Søk nå» når studiet er åpent, og «Når kan jeg søke?» når det ikke er det. Ingen produktside sier når fristen er.",
        "Fristene står på egne sider om hvordan man søker studieplass. Der står det også at BI har løpende opptak etter de prioriterte fristene, men at linjer eller hele campus kan stenge. Den som vil vite hva som er åpent nå, må derfor sjekke studiene ett og ett.",
      ]}
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.2fr) minmax(0, 0.9fr)", gap: 20, alignItems: "start" }}>
        <div style={{ display: "grid", gap: 6 }}>
          <Caption>1. Listen</Caption>
          <img src={applyList} alt="Utsnitt av siden Bachelorstudier på bi.no: en liste med navn på studiene, uten noe om søknad eller frist" style={shot} />
          <span style={note}>Bare navnet. Ingen frist og ingen status.</span>
        </div>
        <div style={{ display: "grid", gap: 6 }}>
          <Caption>2. Produktsiden</Caption>
          <img src={applyButtonPartTime} alt="Faktalinjen på produktsiden Prosjektledelse på deltid, med knappen Når kan jeg søke?" style={shot} />
          <img src={applyButtonOnline} alt="Faktalinjen på produktsiden Prosjektledelse på nett, med knappen Søk nå" style={shot} />
          <span style={note}>Knappen er det eneste tegnet: «Når kan jeg søke?» på deltid og «Søk nå» på nett.</span>
        </div>
        <div style={{ display: "grid", gap: 6 }}>
          <Caption>3. Hvordan søke studieplass</Caption>
          <img src={applyDeadlines} alt="Søknadsfrister på siden Hvordan søke studieplass for heltid på bi.no: løpende opptak, prioriterte frister 1. mars og 15. april, og at linjer eller hele campus kan stenge" style={shot} />
          <span style={note}>Fristene står her, på en egen side.</span>
        </div>
      </div>
      <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder fra bi.no: /studier-og-kurs/bachelorstudier/, produktsidene for Prosjektledelse på deltid og nett, og /studier-og-kurs/soknad-og-opptak/hvordan-soke-studieplass-heltid/, desember 2026.</div>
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
  13: () => <CompetingPagesSlide />,
  14: () => <CompetingPagesSlide part="solution" />,
  15: ApplyStatusSlide,
};

export function IaChallenge({ only }: { only: number }) {
  const Slide = challengeSlides[only];
  return <Slide />;
}
