import { Fragment, type ReactNode, type SVGProps } from "react";
import campusProductPage from "../assets/produktside-campus-markedsforing.jpg";
import onlineProductPage from "../assets/produktside-nett-markedsforingsledelse.jpg";
import partTimeCoursePage from "../assets/produktside-deltid-prosjektledelse.jpg";
import onlineCoursePage from "../assets/produktside-nett-prosjektledelse.jpg";
import { filters, studieformer } from "./data";
import { programs } from "./programs";
import { videreutdanningAxes } from "./today";
import { LaptopIcon } from "./why";
import { Button } from "@bi-digital/react";
import { CartIcon, MailIcon } from "@bi-digital/icons";
import { ArrowRight, Breadcrumb, Caption, Code, DsBadge, Panel, Paragraphs, Tag, TextThenWide, accent, ink, line, mono, muted } from "./ui";

/** Oppsettet for alle slidene i «Hva bør gjøres?»: forklaringen, og under den sliden sin egen illustrasjon av tiltaket. I PPT-visningen vises illustrasjonen med en gang (data-ppt-static). */
function ActionLayout({ text, children, narrow = false, pptTop }: { text: string[]; children?: ReactNode; narrow?: boolean; pptTop?: number }) {
  return (
    <div data-ppt-top={pptTop} style={{ display: "grid", gap: 16, maxWidth: 1200 }}>
      <div style={{ display: "grid", gap: 10, maxWidth: 820 }}>
        <Paragraphs items={text} />
      </div>
      {children && <div data-ppt-static style={{ display: "grid", gap: 10, maxWidth: narrow ? 720 : undefined }}>{children}</div>}
    </div>
  );
}

const formColor = ["#0b4db4", "var(--bi-primary-80)", "#6196f4"];

/** Treet fra den siste versjonen: studieform, så studienivå, med eksempler på programmer under hvert nivå. */
function TreeSlide() {
  return (
    <ActionLayout
      text={[
        "Første valg er studieform: heltid, deltid eller nettstudier. Det er det valget som i praksis avgjør hvordan man søker, finansierer og gjennomfører studiet, og det utelukker de andre. Så følger nivået, og under hvert nivå ligger programmene, med et eksempel i diagrammet.",
        "Hver studieform har nivåene som hører til den: heltid har årsstudium, bachelor, master og Ph.D., deltid har kurs på bachelor- og masternivå, grader og kurs for bedrifter, og nettstudier har årsstudium, kurs og bachelor. Siviløkonom er en bachelor på 300 stp., og majors ligger i masteren.",
        "Hva det betyr å studere på heltid, deltid eller nett, forklares på oversiktssiden for hver studieform. Det blir ingen egne artikkelsider.",
      ]}
    />
  );
}

/** Ekte eksempler fra programlisten, ett per type tilbud: merkelappen og navnet i dag og i forslaget. null betyr at siden ikke har merkelapp i dag. */
const labelExamples: { now: [string | null, string]; next: [string, string]; form: string }[] = [
  { now: ["Årsenhet · 60 stp", "Bedriftsøkonomi"], next: ["Årsstudium · 60 stp", "Årsstudium i bedriftsøkonomi"], form: "Heltid" },
  { now: [null, "Finans"], next: ["Bachelor – Fordypning", "Business Administration – Finans"], form: "Heltid" },
  { now: ["Bachelor · 300 stp", "Siviløkonom (Bachelor + Master)"], next: ["Bachelor + Master · 300 stp", "Siviløkonom"], form: "Heltid" },
  { now: ["Master · 120 stp", "Major in Finance"], next: ["Master – Major · 120 stp", "Master in Business – Major in Finance"], form: "Heltid" },
  { now: [null, "Finans"], next: ["Ph.D.", "Finans"], form: "Heltid" },
  { now: ["Videreutdanning · 90 stp", "Executive MBA"], next: ["Master · 90 stp", "Executive MBA"], form: "Deltid" },
  { now: [null, "Sikkerhetsledelse"], next: ["Master – Spesialisering · 90 stp", "Master of Management – Sikkerhetsledelse"], form: "Deltid" },
  { now: ["Videreutdanning · 30 stp", "Teamledelse"], next: ["Kurs på masternivå · 30 stp", "Teamledelse"], form: "Deltid" },
  { now: ["Videreutdanning · 7,5 stp", "Finans"], next: ["Kurs på bachelornivå · 7,5 stp", "Finans"], form: "Deltid" },
  { now: ["Videreutdanning · 2,5 stp", "Regnskap for nyutdannede jurister"], next: ["Kurs for bedrifter · 2,5 stp", "Regnskap for nyutdannede jurister"], form: "Deltid" },
  { now: [null, "Vil du bli statsautorisert regnskapsfører?"], next: ["Nettstudier – Bachelor – Spesialisering · 45 stp", "Statsautorisert regnskapsfører (ARF)"], form: "Nettstudier" },
  { now: ["Videreutdanning · 15 stp", "Prosjektledelse"], next: ["Nettstudier – Kurs på bachelornivå · 15 stp", "Prosjektledelse"], form: "Nettstudier" },
];

/** Merkelappen over navnet, slik toppen av en programside ser ut på bi.no: mørkeblå flate, tilbudstypen i lyseblått og navnet i museo-slab. Størrelsene følger kortene i søket på bi.no: merkelappen er 14/18 av navnet, og prikken er en sirkel på 2 px med 4 px luft på hver side. */
/** form er studieform-chipen (Heltid, Deltid eller Nettstudier). Den står til høyre for merkelappen. */
export function LabelCard({ label, name, form }: { label: string | null; name: string; form?: string }) {
  const [kind, credits] = label ? label.split(" · ") : [];
  return (
    <div style={{ display: "grid", gap: 2, alignContent: "center", padding: "8px 12px", borderRadius: "var(--bi-radius-medium)", background: "var(--bi-primary-95)" }}>
      <span style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "2px 0", fontSize: "0.75rem", lineHeight: 1.5, fontWeight: 500, color: "rgba(255, 255, 255, 0.7)" }}>
        {label ? <span style={{ fontWeight: 700, color: "var(--bi-primary-30)" }}>{kind}</span> : <span style={{ fontStyle: "italic", color: "rgba(255, 255, 255, 0.55)" }}>Ingen merkelapp</span>}
        {credits && (
          <>
            <span aria-hidden="true" style={{ width: 2, height: 2, margin: "0 4px", borderRadius: "50%", background: "currentColor", flex: "none" }} />
            <span>{credits}</span>
          </>
        )}
        {form && (
          <span style={{ marginLeft: "auto", paddingLeft: 8 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "0 7px", borderRadius: 999, border: "1px solid rgba(255, 255, 255, 0.4)", color: "var(--bi-basic-white)", fontSize: "0.6875rem", lineHeight: 1.5, fontWeight: 500 }}>
              {form === "Nettstudier" && <LaptopIcon aria-hidden="true" style={{ fontSize: "1.1em", flex: "none" }} />}
              {form}
            </span>
          </span>
        )}
      </span>
      <span style={{ fontFamily: "var(--bi-font-family-brand)", fontWeight: 500, fontSize: "0.9375rem", lineHeight: 1.25, color: "var(--bi-basic-white)" }}>{name}</span>
    </div>
  );
}

/** Eksemplene deles på to lysbilder etter studieform: heltid på det første, deltid og nettstudier på det andre. To kolonner, I dag og I forslaget, ved siden av hverandre. */
function LabelSlide({ part }: { part: 0 | 1 }) {
  const examples = labelExamples.filter(({ form }) => (form === "Heltid") === (part === 0));
  return (
    <ActionLayout
      text={
        part === 0
          ? [
              "Hvert tilbud får en merkelapp over navnet med tilbudstype og studiepoeng, etter samme regel overalt. Siviløkonom får «Bachelor + Master» fordi det er to nivåer i ett løp. Majors og fordypninger får graden først, som «Master – Major», så man ser hva man ender med, og Ph.D. får «Ph.D.».",
              "Merkelappen er det som lar en liste skille tilbud som ellers ser like ut.",
            ]
          : [
              "Merkelappen erstatter «Videreutdanning», som ikke skiller bachelor og master. Kursene får nivået sitt, og spesialiseringer får graden først, som «Master – Spesialisering». Nettstudier får «Nettstudier –» foran i merkelappen, så navnet ikke trenger å si det. Studieformen står i tillegg i en egen chip ved siden av. Én regel gjelder alle.",
            ]
      }
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 24px minmax(0, 1fr)", gap: "8px 12px", alignItems: "center", maxWidth: 980 }}>
        <Caption>I dag</Caption>
        <span />
        <Caption>I forslaget</Caption>
        {examples.map(({ now, next, form }) => (
          <Fragment key={`${next[0]}-${next[1]}`}>
            <LabelCard label={now[0]} name={now[1]} />
            <ArrowRight size={20} />
            <LabelCard label={next[0]} name={next[1]} form={form} />
          </Fragment>
        ))}
      </div>
    </ActionLayout>
  );
}

/** Topp i lysbildet (scenepiksler) for produktsidebildene, så de fire eksemplene står på samme sted og i samme størrelse. Høy nok til den lengste innledningen. */
const pageShotTop = 210;

const pageShot = { display: "block", width: "100%", height: "auto", borderRadius: "var(--bi-radius-large)", boxShadow: "0 0 0 var(--bi-stroke-thin) var(--bi-color-primary-stroke)" } as const;

function OnlineSlide() {
  return (
    <ActionLayout
      pptTop={pageShotTop}
      text={[
        "Nettstudier får en egen gren, og hvert nettstudium får en egen produktside. Merkelappen har «Nettstudier –» foran tilbudstype og studiepoeng, studieformen i faktalinjen sier «Nettstudier», og studiestedet sier «Digitalt». Det synliggjør forskjellen fra campusversjonen uten at navnet gjentar det, og holder strukturen ren: siden hører til ett sted i treet, som brødsmulen viser.",
        "Øverst i innholdet står en blå alert med knappen «Jeg ønsker å studere på campus». For søkemotorer er «bachelor på nett» en annen søkeintensjon enn «bachelor», så siden trenger egen tittel og canonical.",
      ]}
    >
      <img
        src={onlineProductPage}
        alt="Produktsiden Markedsføringsledelse på nett, laget fra dagens side for Markedsføring på nett på bi.no med bildet fra Rettsvitenskap (student med laptop) og ny tekst: brødsmulen Studier og kurs › Nettstudier › Bachelor og spesialiseringer på nett › Markedsføringsledelse, merkelappen Nettstudier – Bachelor · 180 stp, studieform Nettstudier med laptop-ikon, studiested Digitalt, søkemuligheter Åpent så lenge det er ledige plasser med timeglass-ikon og en blå alert med knappen Jeg ønsker å studere på campus"
        style={pageShot}
      />
    </ActionLayout>
  );
}

/** Campusversjonen lenker tilbake til nettversjonen med den samme alerten. */
function CampusLinkSlide() {
  return (
    <ActionLayout
      pptTop={pageShotTop}
      text={[
        "Campussiden har den samme blå alerten, med knappen «Jeg ønsker å studere på nett». Begge versjonene lenker til hverandre, så de ikke konkurrerer, men hjelper brukeren å velge.",
      ]}
    >
      <img
        src={campusProductPage}
        alt="Dagens side for bachelor i markedsføring, kommunikasjon og teknologi på bi.no med brødsmulen Studier og kurs › Heltid › Bachelor › Markedsføring, kommunikasjon og teknologi, søkemuligheter Åpent, prioritert frist 15. april (løpende opptak etter dette) med timeglass-ikon og en blå alert med knappen Jeg ønsker å studere på nett"
        style={pageShot}
      />
    </ActionLayout>
  );
}

/** Produktsiden for et kurs, med samme oppbygging som for gradene: brødsmule, merkelapp, studieform og faktalinje. */
function CoursePageSlide({ form }: { form: "Deltid" | "Nettstudier" }) {
  return form === "Deltid" ? (
    <ActionLayout
      pptTop={pageShotTop}
      text={[
        "Kurset får nivå og studiepoeng i merkelappen i stedet for «Videreutdanning».",
        "Brødsmulen viser at Prosjektledelse ligger under Deltid › Kurs på bachelornivå, og merkelappen sier «Kurs på bachelornivå · 30 stp».",
        "Teksten sier «kurs» og ikke «fordypning», siden fordypning bare brukes om valg inne i en heltidsgrad. En blå infoboks med knappen «Jeg ønsker å studere på nett» peker til nettkurset.",
      ]}
    >
      <img
        src={partTimeCoursePage}
        alt="Dagens side for Prosjektledelse på deltid på bi.no med ny tekst: brødsmulen Studier og kurs › Deltid › Kurs på bachelornivå › Prosjektledelse, merkelappen Kurs på bachelornivå · 30 stp, studieform Deltid, semesterstart Vår 2027, studiested Bergen, Oslo, søkemuligheter Stengt, Vår 2027 har startet med timeglass-ikon, knappen Få varsel når du kan søke og en blå alert med knappen Jeg ønsker å studere på nett"
        style={pageShot}
      />
    </ActionLayout>
  ) : (
    <ActionLayout
      pptTop={pageShotTop}
      text={[
        "Nett står i merkelappen, brødsmulen og faktalinjen.",
        "Merkelappen sier «Nettstudier – Kurs på bachelornivå · 15 stp», og brødsmulen viser Nettstudier › Nettkurs på bachelornivå. Studieformen er Nettstudier med laptop-ikonet, og studiestedet er Digitalt.",
        "I dag står studieformen som Deltid og studiestedet som Nettstudier. Forslaget gjør nett til studieformen, slik den er i strukturen. Infoboksen med knappen «Jeg ønsker å studere på campus» peker tilbake til deltidskurset.",
      ]}
    >
      <img
        src={onlineCoursePage}
        alt="Dagens side for Prosjektledelse på nett på bi.no med ny tekst: brødsmulen Studier og kurs › Nettstudier › Nettkurs på bachelornivå › Prosjektledelse, merkelappen Nettstudier – Kurs på bachelornivå · 15 stp, studieform Nettstudier med laptop-ikon, studiested Digitalt, søkemuligheter Åpent så lenge det er ledige plasser med timeglass-ikon og en blå alert med knappen Jeg ønsker å studere på campus"
        style={pageShot}
      />
    </ActionLayout>
  );
}

/** Timeglasset for søkemuligheter, samme ikon som i faktalinjen på produktsidene. */
function HourglassIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" {...props}>
      <path d="M16 16L8 10V4H24V10L16 16Z" />
      <path strokeLinejoin="round" d="M16 16C12.4 17.3 8 19.9 8 23.35V27C8 27.5523 8.44771 28 9 28H23C23.5523 28 24 27.5523 24 27V23.35C24 19.9 19.6 17.3 16 16Z" />
    </svg>
  );
}

/** Feltet «Søkemuligheter» gjennom året: når på året til venstre, og til høyre faktalinjen med feltet og knappen slik de ser ut på produktsidene. */
function ApplySlide() {
  const variants: { when: string; value: string; open: boolean }[] = [
    { when: "Bachelor på heltid, frem til den prioriterte fristen", value: "Åpent, prioritert frist 15. april (løpende opptak etter dette)", open: true },
    { when: "Master på heltid, frem til den prioriterte fristen", value: "Åpent, prioritert frist 1. mars (løpende opptak etter dette)", open: true },
    { when: "Etter den prioriterte fristen", value: "Åpent frem til studiestart så lenge det er ledige plasser", open: true },
    { when: "Studier uten frist, som nettkurset Prosjektledelse", value: "Åpent så lenge det er ledige plasser", open: true },
    { when: "Linjen eller campus har stengt for nye søkere før studiestart", value: "Stengt, ingen ledige plasser for Vår 2027", open: false },
    { when: "Semesteret har startet, og neste oppstart er ikke åpnet ennå", value: "Stengt, Vår 2027 har startet", open: false },
    { when: "Neste oppstart er senere, for eksempel Vår 2028", value: "Åpner 1. mars 2027", open: false },
  ];
  // Faktalinjen på bi.no: lyseblå flate, ikon 32 px, etikett i fet skrift og verdien under, mørkeblå tekst.
  const factInk = "#042f5b";
  return (
    <ActionLayout
      text={[
        "Feltet heter alltid «Søkemuligheter», men teksten og knappen endrer seg etter når på året siden vises.",
        "Når studiet er åpent, sier feltet hvor lenge det er åpent, og knappen er «Søk nå». Når det er stengt, sier feltet hvorfor: at det er fullt, at semesteret har startet, eller når søknaden åpner for neste oppstart. Da blir knappen «Få varsel når du kan søke».",
        "Den samme statusen kan brukes som filter i listene, «Kan søkes nå», så brukeren ser hva som er åpent uten å gå inn på hver produktside. Frister for særskilte grupper, som søkere utenfor EU, står på søknadssiden og ikke i faktalinjen.",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.8fr) auto minmax(0, 1.3fr)", columnGap: 20, rowGap: 10, alignItems: "center" }}>
        <Caption>Når</Caption>
        <span />
        <Caption>Faktalinjen</Caption>
        {variants.map(({ when, value, open }) => (
          <Fragment key={value}>
            <span style={{ fontSize: "0.9375rem", color: ink }}>{when}</span>
            <ArrowRight />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "12px 16px", background: "#d9e6f9", borderRadius: "var(--bi-radius-medium)", color: factInk }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                <HourglassIcon aria-hidden="true" width={32} height={32} style={{ flex: "none" }} />
                <div style={{ display: "grid", fontSize: 16, lineHeight: "24px" }}>
                  <span style={{ fontWeight: 700 }}>Søkemuligheter</span>
                  <span style={{ fontWeight: 500 }}>{value}</span>
                </div>
              </div>
              <Button tabIndex={-1} style={{ flex: "none", pointerEvents: "none" }} startIcon={open ? <CartIcon /> : <MailIcon />}>
                {open ? "Søk nå" : "Få varsel når du kan søke"}
              </Button>
            </div>
          </Fragment>
        ))}
      </div>
    </ActionLayout>
  );
}

function DeltidSlide() {
  const cards = [
    { title: "Kurs på bachelornivå", text: "Alle bachelorkurs på deltid", color: accent },
    { title: "Kurs på masternivå", text: "Alle masterkurs, 30 og 15 stp.", color: "var(--bi-primary-80)" },
    { title: "Grader og spesialiseringer", text: "Mastergrader og bachelorgrader på deltid, med spesialiseringene", color: "#6196f4" },
    { title: "Kurs for bedrifter", text: "Tilpasset sektoren, med bransje som filter", color: "var(--bi-primary-20)" },
  ];
  return (
    <ActionLayout narrow
      text={[
        "Deltid deles på nivå og type i stedet for på produktnavn. «Executive» som skilte bachelor og master dårlig, blir ordinære kurs og grader med riktig nivå. Kurs på bachelornivå og masternivå, og Grader og spesialiseringer, får hver sin side.",
        "I tillegg kommer verktøyet «Bygg din egen grad» (Management, master 90 stp. og bachelor 180 stp.), som får en egen plass under Grader og spesialiseringer. Mastergradene som i dag står under Masterstudier, flyttes hit, siden de tas ved siden av jobb.",
        "Oversiktssiden heter Grader og spesialiseringer i meny, brødsmule og H1. Tittelen i søkeresultatet begynner med «Master og bachelor på deltid», så siden treffer søk på master og bachelor på deltid uten å konkurrere med heltid, og mellomoverskriftene gir søket de samme ordene.",
      ]}
    >
      <Caption>Deltid</Caption>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 6 }}>
        {cards.map(({ title, text, color }) => (
          <div key={title} style={{ display: "grid", gap: 2, padding: "6px 8px", background: "var(--bi-basic-white)", border: line, borderTop: `4px solid ${color}`, borderRadius: 5 }}>
            <strong style={{ fontSize: "0.8125rem" }}>{title}</strong>
            <span style={{ fontSize: "0.6875rem", color: muted }}>{text}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gap: 2, padding: "8px 10px", borderRadius: "var(--bi-radius-medium)", border: `1.5px solid ${accent}`, background: "var(--bi-primary-5)" }}>
        <span>
          <Tag color={accent} solid>
            Ny app
          </Tag>
        </span>
        <strong style={{ fontSize: "0.8125rem" }}>Management – Bygg din egen grad</strong>
        <span style={{ fontSize: "0.75rem", color: muted }}>Master · 90 stp. og Bachelor · 180 stp.</span>
      </div>
      <Caption>Oversiktssiden Grader og spesialiseringer</Caption>
      <div style={{ display: "grid", gap: 10, padding: "10px 12px", borderRadius: "var(--bi-radius-medium)", background: "var(--bi-basic-white)", border: line }}>
        <div style={{ display: "grid", gap: 2 }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: muted }}>Tittel i søkeresultatet</span>
          <span style={{ fontSize: "0.75rem", color: muted }}>bi.no › studier-og-kurs › deltid › grader-og-spesialiseringer</span>
          <span style={{ fontSize: "1rem", color: "#1a0dab" }}>Master og bachelor på deltid – grader og spesialiseringer | BI</span>
        </div>
        <div style={{ display: "grid", gap: 4, paddingTop: 10, borderTop: line }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: muted }}>H1 og mellomoverskrifter på siden</span>
          <span style={{ fontFamily: "var(--bi-font-family-brand)", fontWeight: 500, fontSize: "1.25rem", color: ink }}>Grader og spesialiseringer på deltid</span>
          {["Mastergrader på deltid", "Spesialiseringer i Master of Management", "Bachelor på deltid"].map((heading) => (
            <span key={heading} style={{ paddingLeft: 12, borderLeft: `3px solid var(--bi-color-primary-stroke-strong)`, fontSize: "0.875rem", fontWeight: 700, color: ink }}>
              {heading}
            </span>
          ))}
        </div>
      </div>
    </ActionLayout>
  );
}

/** Sidene som lenker til kurset Teamledelse i forslaget, og stedet kurset selv ligger i treet. */
const teamLinks = [
  { kind: "Fagområde", name: "Ledelse og strategi", note: "Lister studier og kurs i faget fra heltid, deltid og nett" },
  { kind: "Underkategori", name: "HR-ledelse og endringsledelse", note: "Smalere utvalg i samme fagområde" },
  { kind: "Samleside", name: "Videreutdanning", note: "Samler kurs på masternivå og mastergrader på deltid" },
];

function AreaPagesSlide() {
  return (
    <ActionLayout
      text={[
        "Ved siden av treet ligger temasider og samlesider. De har ikke egne programmer, men lenker som leder direkte til programsidene, i posisjonen de har i strukturen. Hvert tilbud har dermed ett hjem i treet, og kan nås fra mange av disse sidene.",
        "Videreutdanning er her en samleside, ikke et studienivå: den samler master og kurs på masternivå som ligger i Deltid. Det samme gjelder Campuser og Studere på engelsk. Egne temasider som Studere markedsføring og Studere økonomi går inn i fagområdesidene, som får underkategorier.",
      ]}
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 40px minmax(0, 1fr)", gap: "8px 12px", alignItems: "center" }}>
        <Caption>Sider som lenker til kurset</Caption>
        <span />
        <Caption>Ett hjem i treet</Caption>
        <div style={{ display: "grid", gap: 8 }}>
          {teamLinks.map(({ kind, name, note }) => (
            <div key={name} style={{ display: "grid", gap: 2, padding: "8px 12px", borderRadius: "var(--bi-radius-medium)", background: "var(--bi-basic-white)", border: line }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--bi-primary-60)" }}>{kind}</span>
              <strong style={{ fontSize: "0.9375rem", color: ink }}>{name}</strong>
              <span style={{ fontSize: "0.8125rem", color: muted }}>{note}</span>
            </div>
          ))}
        </div>
        <ArrowRight size={28} />
        <div style={{ display: "grid", gap: 8, padding: "12px 14px", borderRadius: "var(--bi-radius-large)", background: "var(--bi-basic-white)", border: "1.5px solid var(--bi-color-primary-stroke-strong)" }}>
          <Breadcrumb items={["Studier og kurs", "Deltid", "Kurs på masternivå"]} />
          <LabelCard label="Kurs på masternivå · 30 stp" name="Teamledelse" />
          <Code>/studier-og-kurs/deltid/kurs-pa-masterniva/teamledelse/</Code>
        </div>
      </div>
    </ActionLayout>
  );
}

const suggestions = ["Jobber som sykepleier fra 9–4", "Interessert i ledelse", "Henter i barnehagen kl. 3", "Ta vår videreutdanningsquiz"];

function FiltersSlide() {
  return (
    <ActionLayout narrow
      text={[
        "Det som ikke er en gren, blir et filter som virker likt på alle lister: fagområde, bransje (for bedrifter), sted, oppstart og undervisningsspråk. Filtrene erstatter mapper som Oslo og Høstens kurs, og gjør at en bruker aldri må velge mellom to sider som viser det samme.",
        "Det siste filteret er KI-veiledning. Brukeren beskriver ønsker og erfaring med egne ord («jobber som sykepleier fra 9–4»), og søket foreslår tilbud. Det er en måte å svare på det brukerne faktisk lurer på, uten at de må forstå hvordan BI har ordnet tilbudene.",
      ]}
    >
      <Caption>Filtrering og sortering</Caption>
      <div style={{ display: "grid", gap: 3 }}>
        {filters.map(({ name, note }) => (
          <div key={name} style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.6fr)", gap: 8, padding: "3px 8px", background: "var(--bi-basic-white)", border: line, borderRadius: 5, fontSize: "0.8125rem" }}>
            <strong>{name}</strong>
            <span style={{ color: muted, fontSize: "0.75rem" }}>{note}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gap: 4, padding: 8, border: `1.5px solid ${accent}`, borderRadius: "var(--bi-radius-medium)", background: "var(--bi-primary-5)" }}>
        <span style={{ fontSize: "0.75rem", color: muted }}>Skriv om dine ønsker og din erfaring, så hjelper vi deg</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
          {suggestions.map((suggestion) => (
            <Tag key={suggestion} color={accent}>
              {suggestion}
            </Tag>
          ))}
        </div>
      </div>
    </ActionLayout>
  );
}

function NamesSlide() {
  const rows = [
    ["Lenke i oversikten", "Finance", "Master in Finance"],
    ["Brødsmule", "Mangler", "Studier og kurs › Heltid › Master › Master in Finance"],
    ["H1", "Finans", "Master in Finance"],
    ["Tittel", "Master i finans | BI", "Master in Finance – master i finans | BI"],
    ["URL", "/masterstudier/finance/", "Uendret"],
  ];
  return (
    <ActionLayout narrow
      text={[
        "Hvert studium får ett navn, det offisielle, og det brukes likt overalt: i oversikten, i brødsmulen, i H1 og i tittelen. H1 har nivå («Master in Finance»), så fire sider ikke lenger heter «Finans».",
        "Tittelen kan i tillegg ha den norske søkefrasen, siden mange søker «master i finans» selv om programmet har et engelsk navn. Adresser som fungerer endres ikke. Bare duplikater, store bokstaver og tall bak adressen rettes, med 301.",
      ]}
    >
      <Caption>Master in Finance, i dag og foreslått</Caption>
      <div style={{ display: "grid", gap: 6 }}>
        {rows.map(([place, before, after]) => (
          <div key={place} style={{ display: "grid", gap: 2 }}>
            <span style={{ fontSize: "0.75rem", fontWeight: 700, color: muted }}>{place}</span>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 20px minmax(0, 1.3fr)", alignItems: "center", gap: 6, fontSize: "0.8125rem" }}>
              <span style={{ padding: "2px 6px", borderRadius: 4, background: before === "Mangler" ? "var(--bi-primary-0)" : "var(--bi-primary-0)", color: before === "Mangler" ? "var(--bi-primary-80)" : ink }}>{before}</span>
              <ArrowRight size={18} />
              <span style={{ padding: "2px 6px", borderRadius: 4, background: "var(--bi-primary-5)", fontWeight: 700 }}>{after}</span>
            </div>
          </div>
        ))}
      </div>
    </ActionLayout>
  );
}

function PathSlide() {
  return (
    <ActionLayout narrow
      text={[
        "Hver programside får brødsmule med studieform og nivå («Studier og kurs › Heltid › Master › Master in Finance»), og brødsmulen merkes opp som BreadcrumbList. Brødsmulen følger treet selv om adressen ikke er flyttet.",
        "Programsiden får også studieveien i faget: Bachelor i finans, Master in Finance og Ph.D. i finans, lenket etter samme fagområde og underkategori. Og den viser andre studier i samme underkategori i stedet for tre tilfeldige kort.",
      ]}
    >
      <Caption>Toppen av en programside</Caption>
      <Panel style={{ display: "grid", gap: 8, padding: 10 }}>
        <Breadcrumb items={["Studier og kurs", "Heltid", "Master", "Master in Finance"]} />
        <div style={{ fontSize: "0.75rem", color: accent, fontWeight: 700 }}>
          Master <span style={{ color: muted, fontWeight: 400 }}>· 120 stp.</span>
        </div>
        <strong style={{ fontSize: "1.25rem", fontFamily: "var(--bi-font-family-brand)" }}>Master in Finance</strong>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          <Tag color={accent}>Finans, økonomi og regnskap</Tag>
          <Tag color="#6196f4">Finans og investering</Tag>
          <Tag color="var(--bi-primary-60)">Heltid</Tag>
        </div>
      </Panel>
      <Caption>Studieveien i finans</Caption>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 20px minmax(0, 1fr) 20px minmax(0, 1fr)", alignItems: "center", gap: 4, fontSize: "0.75rem" }}>
        {["Bachelor i finans", "Master in Finance", "Ph.D. i finans"].map((step, index) => (
          <div key={step} style={{ display: "contents" }}>
            {index > 0 && <ArrowRight size={18} />}
            <span style={{ padding: "4px 6px", textAlign: "center", borderRadius: 5, border: index === 1 ? `1.5px solid ${accent}` : line, background: index === 1 ? "var(--bi-primary-5)" : "var(--bi-basic-white)", fontWeight: index === 1 ? 700 : 400 }}>{step}</span>
          </div>
        ))}
      </div>
    </ActionLayout>
  );
}

function MenuSlide() {
  return (
    <ActionLayout
      text={[
        "Forsiden og menyen får samme innhold: et søkefelt og fire innganger (heltid, deltid, nettstudier og fagområder), med nivåene vist under hver. Alle tilbud er synlige på en gang, så ingen må gjette seg til at et Ph.D.-tilbud eller nettstudier finnes.",
        "Menyknappen «Studier og kurs» går til oversiktssiden i stedet for til søket, og søket blir et eget valg. Executive MBA er ikke lenger et eget menyvalg, men en grad under Deltid. Stipender og søknad ligger i en egen støttekolonne.",
      ]}
    >
      <Panel style={{ display: "grid", gap: 10, padding: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <strong style={{ fontSize: "0.9375rem" }}>Utforsk studier og kurs på BI</strong>
          <Code color={muted}>/studier-og-kurs/</Code>
        </div>
        <div style={{ padding: "6px 10px", border: line, borderRadius: 5, background: "var(--bi-basic-white)", fontSize: "0.8125rem", color: muted }}>🔍 Søk blant alle studier og kurs på BI</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 14 }}>
          {studieformer.map(({ form, levels }, index) => (
            <div key={form} style={{ display: "grid", gap: 4, alignContent: "start" }}>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: formColor[index], borderBottom: `2px solid ${formColor[index]}`, paddingBottom: 3 }}>{form}</div>
              {levels.map(({ level }) => (
                <div key={level} style={{ fontSize: "0.8125rem" }}>
                  {level}
                </div>
              ))}
            </div>
          ))}
          <div style={{ display: "grid", gap: 4, alignContent: "start" }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--bi-primary-60)", borderBottom: "2px dashed #6b7a8a", paddingBottom: 3 }}>Fagområder</div>
            <div style={{ fontSize: "0.8125rem" }}>Ni temasider</div>
            <div style={{ fontSize: "0.8125rem", color: muted, marginTop: 6 }}>Søknad og opptak</div>
            <div style={{ fontSize: "0.8125rem", color: muted }}>Stipender og scholarships</div>
            <div style={{ fontSize: "0.8125rem", color: muted }}>Bygg din egen grad</div>
          </div>
        </div>
      </Panel>
    </ActionLayout>
  );
}

function TechnicalSlide() {
  const tasks = [
    { task: "Brødsmule og BreadcrumbList på alle sider", effect: "SEO og navigasjon", note: "0 av 176 har det i dag" },
    { task: "H1 og tittel etter én mal: «{Nivå} i {fag} | BI»", effect: "SEO", note: "Fire sider med H1 «Finans», 8 titler med «| BI | BI»" },
    { task: "301 for duplikater og store bokstaver", effect: "SEO", note: "16 adresser med tall bak, 6 med store bokstaver" },
    { task: "Canonical og hreflang uten kryss mellom språk", effect: "SEO", note: "2 norske sider har canonical til /en/" },
    { task: "Programdata på alle programsider, kursdata på kurs", effect: "SEO", note: "Mangler på 27 av 27 videreutdanningssider og på Master in Business" },
    { task: "Menyknappen til oversiktssiden, og Studiesøk får H1", effect: "Navigasjon og SEO", note: "Går til /studiesok/ i dag" },
    { task: "Ingen parametere i interne lenker", effect: "SEO", note: "«?remainingurl=…» i Master-oversikten" },
    { task: "Alle nye oversikter og fagområdesider i sitemap", effect: "SEO", note: "Brukes også til å måle effekten" },
  ];
  return (
    <ActionLayout
      text={[
        "En del av arbeidet endrer ingen adresser. Det er rettinger i brødsmuler, titler, H1, canonical og programdata som kan gjøres først, og som gir effekt på både søk og navigasjon.",
      ]}
    >
      <div style={{ display: "grid", gap: 0, border: line, borderRadius: "var(--bi-radius-large)", overflow: "hidden", background: "var(--bi-basic-white)" }}>
        {tasks.map(({ task, effect, note }, index) => (
          <div key={task} style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 0.8fr) minmax(0, 1.4fr)", gap: 12, padding: "8px 12px", alignItems: "start", borderTop: index ? line : undefined, fontSize: "0.875rem" }}>
            <strong>{task}</strong>
            <Tag color={effect.startsWith("SEO") ? accent : "#6196f4"}>{effect}</Tag>
            <span style={{ color: muted, fontSize: "0.8125rem" }}>{note}</span>
          </div>
        ))}
      </div>
    </ActionLayout>
  );
}

type Choice = { label: string; chosen?: boolean };
type ChoiceStep = { question: string; options: Choice[]; note?: string; repeat?: boolean };

/** Et steg i en valgflyt: spørsmålet, alternativene og hvilket som er valgt. */
function ChoiceStepView({ n, step }: { n: number; step: ChoiceStep }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "24px minmax(0, 1fr)", gap: 10, alignItems: "start" }}>
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 24, height: 24, borderRadius: "50%", background: step.repeat ? "var(--bi-color-warning-fill)" : "var(--bi-color-primary-fill)", color: step.repeat ? "var(--bi-color-warning-on-fill)" : "var(--bi-color-primary-on-fill)", fontSize: "0.75rem", fontWeight: 700 }}>{n}</span>
      <div style={{ display: "grid", gap: 6 }}>
        <strong style={{ fontSize: "0.875rem", color: "var(--bi-color-primary-text)" }}>{step.question}</strong>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {step.options.map(({ label, chosen }) => (
            <span
              key={label}
              style={{
                padding: "3px 10px",
                borderRadius: 999,
                fontSize: "0.8125rem",
                border: `1px solid ${chosen ? "var(--bi-color-primary-fill)" : step.repeat ? "var(--bi-color-warning-stroke-subtle)" : "var(--bi-color-primary-stroke-subtle)"}`,
                background: chosen ? "var(--bi-color-primary-fill)" : step.repeat ? "var(--bi-color-warning-surface)" : "var(--bi-color-primary-surface-subtle)",
                color: chosen ? "var(--bi-color-primary-on-fill)" : "var(--bi-color-primary-text)",
                fontWeight: chosen ? 700 : 400,
              }}
            >
              {label}
            </span>
          ))}
        </div>
        {step.note && <span style={{ fontSize: "0.75rem", color: step.repeat ? "var(--bi-color-warning-text-accent)" : muted }}>{step.note}</span>}
      </div>
    </div>
  );
}

function ChoicesMatterSlide() {
  const today: ChoiceStep[] = [
    { question: "Forsiden", options: [{ label: "Bachelorstudier" }, { label: "Masterstudier", chosen: true }, { label: "Videreutdanning" }, { label: "Nettstudier" }] },
    { question: "Masterstudier", options: [{ label: "Masterstudier på heltid" }, { label: "Masterstudier i kombinasjon med jobb" }], note: "Samme valg en gang til: i kombinasjon med jobb er det samme som Videreutdanning.", repeat: true },
  ];
  const proposal: ChoiceStep[] = [
    { question: "Hvordan vil du studere?", options: [{ label: "Heltid" }, { label: "Deltid", chosen: true }, { label: "Nettstudier" }] },
    { question: "Hva vil du ta på deltid?", options: [{ label: "Grader og spesialiseringer" }, { label: "Kurs på bachelornivå" }, { label: "Kurs på masternivå", chosen: true }, { label: "Kurs for bedrifter" }], note: "Bare det som finnes på deltid. Heltid og nett er borte." },
    { question: "Kurs på masternivå", options: [{ label: "Filtrer på fagområde, semesterstart, studiepoeng, språk og campus" }], note: "Listen viser bare deltidskurs på masternivå." },
  ];
  const column = (title: string, steps: ChoiceStep[], footer?: ReactNode) => (
    <Panel style={{ display: "grid", gap: 14, alignContent: "start", background: "var(--bi-color-primary-surface-subtle)" }}>
      <Caption>{title}</Caption>
      {steps.map((step, index) => (
        <ChoiceStepView key={step.question} n={index + 1} step={step} />
      ))}
      {footer}
    </Panel>
  );
  return (
    <ActionLayout
      text={[
        "I den nye strukturen tar hvert valg bort alternativer. Den som har valgt deltid, ser bare det som finnes på deltid, og blir aldri spurt om heltid eller deltid igjen.",
        "Det er det motsatte av i dag, der brukeren velger Masterstudier og så må velge mellom heltid og «i kombinasjon med jobb», som er det samme valget som Videreutdanning på forsiden.",
      ]}
    >
      <div style={{ display: "grid", gap: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 12, alignItems: "start" }}>
          {column("I dag", today)}
          {column("I den nye strukturen", proposal)}
        </div>
      </div>
    </ActionLayout>
  );
}

function LevelPagesSlide() {
  const levels = [
    { level: "Bachelor", url: "/studier-og-kurs/bachelorstudier/", h1: "Bachelor på heltid", status: "Beholdes" },
    { level: "Master", url: "/studier-og-kurs/masterstudier/", h1: "Master på heltid", status: "Beholdes" },
    { level: "Ph.D.", url: "/studier-og-kurs/phd/", h1: "Ph.D. ved BI", status: "Beholdes" },
    { level: "Årsstudium", url: "/studier-og-kurs/arsstudium/", h1: "Årsstudium på heltid", status: "Ny side" },
  ];
  const changes = [
    "Det lages ingen nye sider som /heltid/bachelorstudier/ eller /heltid/masterstudier/.",
    "Listene viser bare heltidsstudier, gruppert etter fagområde. Bryteren «Heltid | Deltid og nettstudier» og listen «i kombinasjon med jobb» flyttes til Deltid.",
    "Brødsmulen og BreadcrumbList viser Heltid, selv om adressen ikke gjør det.",
    "Programsidene på heltid ligger fortsatt under /bachelorstudier/ og /masterstudier/. Gradene på deltid flyttes til /deltid/grader-og-spesialiseringer/.",
    "Heltid-siden /studier-og-kurs/heltid/ lenker til nivåsidene.",
  ];
  return (
    <ActionLayout
      text={[
        "Bachelorstudier, Masterstudier og Ph.D. finnes allerede, og de blir nivåsidene under Heltid. Adressene beholdes, mens innholdet, H1 og brødsmulen følger den nye strukturen.",
        "Nivåsidene under Heltid ligger på første nivå under /studier-og-kurs/. Bare Årsstudium får en ny adresse, /studier-og-kurs/arsstudium/, fordi det ikke finnes noen oversikt over årsstudiene i dag.",
      ]}
    >
      <div style={{ display: "grid", gap: 14 }}>
        <div style={{ border: line, borderRadius: "var(--bi-radius-large)", overflow: "hidden", background: "var(--bi-color-primary-surface-subtle)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed", color: "var(--bi-color-primary-text)" }}>
            <colgroup>
              <col style={{ width: "16%" }} />
              <col style={{ width: "34%" }} />
              <col style={{ width: "34%" }} />
              <col style={{ width: "16%" }} />
            </colgroup>
            <thead style={{ background: "var(--bi-color-primary-background)" }}>
              <tr>
                {["Nivå", "Adresse", "Brødsmule og H1", "Adressen"].map((head) => (
                  <th key={head} scope="col" style={{ padding: "8px 12px", textAlign: "left", fontSize: "0.8125rem" }}>
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {levels.map(({ level, url, h1, status }) => (
                <tr key={level}>
                  <th scope="row" style={{ padding: "8px 12px", borderTop: line, textAlign: "left", verticalAlign: "top", fontSize: "0.875rem" }}>
                    {level}
                  </th>
                  <td style={{ padding: "8px 12px", borderTop: line, verticalAlign: "top" }}>
                    <Code>{url}</Code>
                  </td>
                  <td style={{ padding: "8px 12px", borderTop: line, verticalAlign: "top", display: "grid", gap: 4 }}>
                    <Breadcrumb items={["Studier og kurs", "Heltid", level]} />
                    <strong style={{ fontSize: "0.8125rem" }}>{h1}</strong>
                  </td>
                  <td style={{ padding: "8px 12px", borderTop: line, verticalAlign: "top" }}>
                    <Tag color={status === "Beholdes" ? accent : "var(--bi-primary-80)"} solid={status === "Beholdes"}>
                      {status}
                    </Tag>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Panel style={{ display: "grid", gap: 8, background: "var(--bi-color-primary-surface)", borderColor: "var(--bi-color-primary-stroke-subtle)" }}>
          <strong style={{ fontSize: "0.9375rem", color: "var(--bi-color-primary-text-accent)" }}>Dette gjøres</strong>
          {changes.map((item) => (
            <div key={item} style={{ display: "grid", gridTemplateColumns: "14px minmax(0, 1fr)", gap: 8, fontSize: "0.8125rem", color: "var(--bi-color-primary-text)" }}>
              <span aria-hidden="true" style={{ marginTop: 6, width: 6, height: 6, borderRadius: "50%", background: "var(--bi-color-primary-fill)" }} />
              <span>{item}</span>
            </div>
          ))}
        </Panel>
      </div>
    </ActionLayout>
  );
}

/** Mappen en adresse ligger i, uten /studier-og-kurs/ foran og uten selve siden, kortet ned til de to første leddene. */
function folderOf(url: string) {
  const parts = url.replace(/^\/studier-og-kurs/, "").split("/").filter(Boolean);
  return `/${parts.slice(0, -1).slice(0, 2).join("/")}/`;
}

/** Nivåene under Deltid og Nettstudier, med hvor mange sider som flyttes og hvor mange som er nye, regnet ut fra programlisten. */
const formLevels: { form: "Deltid" | "Nettstudier"; levels: string[] }[] = [
  { form: "Deltid", levels: ["Grader", "Kurs på bachelornivå", "Kurs på masternivå", "Kurs for bedrifter"] },
  { form: "Nettstudier", levels: ["Årsstudium", "Bachelor", "Kurs på bachelornivå"] },
];
/** Navnene slik de står i menyen og H1 i forslaget. Dataene bruker de korte nivånavnene. */
const levelNames: Record<string, Record<string, string>> = {
  Deltid: { Grader: "Grader og spesialiseringer" },
  Nettstudier: { Årsstudium: "Årsstudium på nett", Bachelor: "Bachelor og spesialiseringer på nett", "Kurs på bachelornivå": "Nettkurs på bachelornivå" },
};

function levelMoves(form: string, level: string) {
  const pages = programs.filter((entry) => entry.form === form && entry.level === level && entry.next);
  const moved = pages.filter((entry) => entry.now && entry.now !== entry.next);
  const added = pages.filter((entry) => !entry.now);
  // Mappen i forslaget er de to første leddene etter /studier-og-kurs/, som /deltid/kurs-pa-bachelorniva/.
  const target = pages[0] ? `/${pages[0].next!.replace(/^\/studier-og-kurs/, "").split("/").filter(Boolean).slice(0, 2).join("/")}/` : "";
  // Mappene sidene ligger i i dag, med flest sider først.
  const counts = new Map<string, number>();
  for (const entry of moved) counts.set(folderOf(entry.now!), (counts.get(folderOf(entry.now!)) ?? 0) + 1);
  const fromFolders = [...counts].sort((first, second) => second[1] - first[1]);
  return { moved: moved.length, added: added.length, target, fromFolders };
}

function FormUrlsSlide({ form }: { form: "Deltid" | "Nettstudier" }) {
  const card = { display: "grid", gap: 6, padding: "10px 12px", borderRadius: "var(--bi-radius-medium)", background: "var(--bi-basic-white)", border: line, alignContent: "start" } as const;
  return (
    <ActionLayout
      text={
        form === "Deltid"
          ? ["Deltid får en egen mappe i adressen, med nivået i neste ledd. Kursene og gradene flyttes fra mapper med interne navn, som /kurs/hoyskolekurs/ og /videreutdanning/, og de gamle adressene sendes videre med 301."]
          : ["Nettstudier får en egen mappe i adressen, med nivået i neste ledd. Sidene som finnes i dag, flyttes med 301, og nettstudier som i dag bare står som et avsnitt på siden for campusstudiet, får en ny produktside."]
      }
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 32px minmax(0, 1fr)", gap: "8px 12px", alignItems: "center" }}>
        <Caption>Nåværende</Caption>
        <span />
        <Caption>
          Nytt forslag: <Code>/studier-og-kurs/{form === "Deltid" ? "deltid" : "nettstudier"}/</Code>
        </Caption>
        {formLevels
          .filter((entry) => entry.form === form)
          .map(({ levels }) => (
          <Fragment key={form}>
            {levels.map((level) => {
              const { moved, added, target, fromFolders } = levelMoves(form, level);
              return (
                <Fragment key={level}>
                  <div style={fromFolders.length ? card : { ...card, border: `1px dashed var(--bi-color-primary-stroke-strong)`, background: "transparent" }}>
                    {fromFolders.length ? (
                      fromFolders.map(([folder, count]) => (
                        <div key={folder} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, fontSize: "0.8125rem" }}>
                          <Code>{folder}</Code>
                          <span style={{ flexShrink: 0, color: muted }}>{count} {count === 1 ? "side" : "sider"}</span>
                        </div>
                      ))
                    ) : (
                      <span style={{ fontSize: "0.8125rem", color: muted }}>Finnes ikke som egne sider i dag</span>
                    )}
                  </div>
                  <ArrowRight size={22} />
                  <div style={{ ...card, border: "1.5px solid var(--bi-color-primary-stroke-strong)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 8 }}>
                      <strong style={{ fontSize: "0.9375rem", color: ink }}>{levelNames[form]?.[level] ?? level}</strong>
                      <span style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                        {moved > 0 && <DsBadge color="primary">{moved} flyttes</DsBadge>}
                        {added > 0 && <DsBadge color="success">{added} {added === 1 ? "ny" : "nye"}</DsBadge>}
                      </span>
                    </div>
                    <Code>{target}</Code>
                  </div>
                </Fragment>
              );
            })}
          </Fragment>
        ))}
      </div>
    </ActionLayout>
  );
}

/** Hvor hvert av de fem prinsippene i Videreutdanning havner i forslaget. */
const videreutdanningTargets: Record<string, { target: string; kind: string; note: string }> = {
  Fag: { target: "Fagområder", kind: "Temaside og filter", note: "Fagsidene ligner allerede på fagområdene og blir en del av dem. Fagområde blir filter i alle lister." },
  Bransje: { target: "Deltid › Kurs for bedrifter", kind: "Gren og filter", note: "Tilbud tilpasset en sektor samles her, med bransje som filter." },
  Nivå: { target: "Deltid › Kurs på bachelornivå, Kurs på masternivå og Grader og spesialiseringer", kind: "Gren", note: "Kurs på masternivå og mastergrader vises også på samlesiden Videreutdanning." },
  "Format og sted": { target: "Nettstudier, Deltid og filteret Sted", kind: "Gren og filter", note: "Nett er en egen studieform, Oslo blir filter, og kurs på deltid er hele Deltid." },
  "Informasjon og hjelp": { target: "Oversiktssiden Deltid og Søknad og opptak", kind: "Slås sammen", note: "Det som er felles for deltid, står på oversiktssiden Deltid. Finansiering og veiledning går til Søknad og opptak." },
};

function VidereutdanningRestructureSlide() {
  const total = videreutdanningAxes.reduce((sum, { pages }) => sum + pages.length, 0);
  return (
    <ActionLayout
      text={[
        `I dag har Videreutdanning ${total} sider på nivå to, ordnet etter fem prinsipper: fag, bransje, nivå, format og sted, og informasjon. Den som leter etter et fag, må velge mellom «Finans og økonomi», «Masternivå», «Nettstudier» og «Oslo» i samme liste, og alle fire kan inneholde samme kurs.`,
        "I forslaget får hvert prinsipp ett sted. Nivå blir grener under Deltid, fag blir fagområder, bransje og sted blir filtre, nett blir en egen studieform, og informasjonen går til oversiktssiden Deltid og til Søknad og opptak. Igjen står Videreutdanning som en samleside med bare kurs på masternivå og mastergrader på deltid.",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.25fr) auto minmax(0, 1fr)", gap: "8px 12px", alignItems: "center" }}>
        <Caption>I dag: nivå to i Videreutdanning, {total} sider</Caption>
        <span />
        <Caption>I forslaget</Caption>
        {videreutdanningAxes.map(({ axis, color, pages }) => {
          const { target, kind, note } = videreutdanningTargets[axis];
          return (
            <Fragment key={axis}>
              <div style={{ display: "grid", gap: 4, padding: "6px 8px", background: "var(--bi-basic-white)", border: line, borderLeft: `4px solid ${color}`, borderRadius: 5 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Tag color={color} solid>
                    {axis}
                  </Tag>
                  <span style={{ fontSize: "0.75rem", color: muted }}>{pages.length} sider</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                  {pages.map((page) => (
                    <span key={page} style={{ ...mono, padding: "0 5px", border: `1px solid ${color}`, borderRadius: 4, fontSize: "0.6875rem", lineHeight: 1.5 }}>
                      {page}
                    </span>
                  ))}
                </div>
              </div>
              <ArrowRight />
              <div style={{ display: "grid", gap: 3, padding: "6px 8px", background: "var(--bi-primary-5)", border: `1.5px solid ${accent}`, borderRadius: 5 }}>
                <span>
                  <Tag color={accent}>{kind}</Tag>
                </span>
                <strong style={{ fontSize: "0.8125rem" }}>{target}</strong>
                <span style={{ fontSize: "0.75rem", color: muted }}>{note}</span>
              </div>
            </Fragment>
          );
        })}
        <span />
        <span />
        <div style={{ display: "grid", gap: 3, padding: "6px 8px", background: "var(--bi-basic-white)", border: `1.5px dashed ${accent}`, borderRadius: 5 }}>
          <span>
            <Tag color={accent} solid>
              Samleside
            </Tag>
          </span>
          <strong style={{ fontSize: "0.8125rem" }}>Videreutdanning</strong>
          <span style={{ fontSize: "0.75rem", color: muted }}>Bare kurs på masternivå og mastergrader på deltid. Lenker til Deltid for resten.</span>
        </div>
      </div>
    </ActionLayout>
  );
}

/** Begrepene i forslaget: hva hvert ord betyr, hvor det brukes, og hvor sidene på bi.no bruker det annerledes i dag. */
const terms: { term: string; forms: string; meaning: string; cleanup: string }[] = [
  { term: "Grad", forms: "Alle", meaning: "Bachelor, master eller ph.d. man søker opptak til.", cleanup: "EMBA og Energy merket «Videreutdanning». BiM og MoM mangler merkelapp." },
  { term: "Årsstudium", forms: "Heltid, nett", meaning: "60 stp, ett år av en bachelor, for eksempel det første. Kan tas alene.", cleanup: "Heter «Årsenhet» i H1, merkelapp og adresse." },
  { term: "Fordypning", forms: "Heltid", meaning: "Valg inne i graden. Kan ikke søkes alene.", cleanup: "8 retninger i BBA og MKT heter «spesialisering»." },
  { term: "Major", forms: "Heltid", meaning: "Retning i Master in Business man søker opptak til.", cleanup: "Titlene blander «Major in» og «Major i»." },
  { term: "Spesialisering", forms: "Deltid, nett", meaning: "Kurs man setter sammen for en grad eller et krav, som ARF.", cleanup: "MoM-spesialiseringene ligger spredt. To ARF-sider." },
  { term: "Kurs på bachelor- og masternivå", forms: "Deltid, nett", meaning: "Kurs som søkes alene.", cleanup: "Interne mappenavn, merket «Videreutdanning». 12 heter «fordypning»." },
  { term: "Kurs for bedrifter", forms: "Deltid", meaning: "Kurs for én organisasjon eller bransje.", cleanup: "Ligger i tre ulike mapper." },
];

function TermsSlide() {
  const cell = { padding: "6px 10px", borderTop: line, textAlign: "left", verticalAlign: "top" } as const;
  const head = { ...cell, borderTop: "none", fontSize: "0.75rem", fontWeight: 700, color: muted } as const;
  return (
    <TextThenWide
      text={[
        "Samme ord betyr i dag forskjellige ting: «fordypning» er både et kurs som søkes alene og et valg inne i en bachelor. Forslaget gir hvert begrep én betydning, ut fra hva man søker på og hva man får, og merkelappen, H1 og tittelen bruker det.",
      ]}
    >
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8125rem", color: ink }}>
        <thead>
          <tr>
            <th scope="col" style={{ ...head, width: "24%" }}>Begrep</th>
            <th scope="col" style={{ ...head, width: "36%" }}>Betyr</th>
            <th scope="col" style={head}>Må ryddes på bi.no</th>
          </tr>
        </thead>
        <tbody>
          {terms.map(({ term, forms, meaning, cleanup }) => (
            <tr key={term}>
              <th scope="row" style={{ ...cell, fontWeight: 400 }}>
                <strong style={{ color: accent }}>{term}</strong>
                <span style={{ color: muted }}> · {forms}</span>
              </th>
              <td style={cell}>{meaning}</td>
              <td style={cell}>{cleanup}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </TextThenWide>
  );
}

/** Eksempler på hvordan delene av en grad får navn, merkelapp og plass i forslaget. */
type PartName = { h1: string; label: string; place: string };
const partExamples: { kind: string; now: PartName; next: PartName }[] = [
  {
    kind: "Spesialisering",
    now: { h1: "Sikkerhetsledelse", label: "Ingen merkelapp", place: "Masterstudier, som en egen master" },
    next: { h1: "Master of Management – Sikkerhetsledelse", label: "Master – Spesialisering · 90 stp", place: "Deltid › Grader og spesialiseringer › Master of Management" },
  },

  {
    kind: "Spesialisering",
    now: { h1: "Vil du bli statsautorisert regnskapsfører?", label: "«Nettkurs» i tittelen", place: "Under heltidsbacheloren i økonomi og administrasjon" },
    next: { h1: "Statsautorisert regnskapsfører (ARF)", label: "Nettstudier – Bachelor – Spesialisering · 45 stp", place: "Nettstudier › Bachelor › Økonomi og administrasjon" },
  },
  {
    kind: "Major",
    now: { h1: "Major in Finance", label: "Master · 120 stp", place: "Masterstudier › Business. Tittelen sier «Major i Finance»" },
    next: { h1: "Master in Business – Major in Finance", label: "Master – Major · 120 stp", place: "Heltid › Master › Master in Business" },
  },
  {
    kind: "Fordypning",
    now: { h1: "Finans", label: "Samme H1 som Bachelor i finans. Kalles «spesialisering»", place: "Bachelorstudier › Business Administration" },
    next: { h1: "Business Administration – Finans", label: "Bachelor – Fordypning", place: "Bare på siden for BBA, ikke i listene" },
  },
  {
    kind: "Kurs",
    now: { h1: "Ledelse og endring", label: "Videreutdanning · 30 stp", place: "Mappen /kurs/fordypning/" },
    next: { h1: "Ledelse og endring", label: "Kurs på bachelornivå · 30 stp", place: "Deltid › Kurs på bachelornivå" },
  },
];

function PartsSlide() {
  const cell = { padding: "6px 10px", borderTop: line, textAlign: "left", verticalAlign: "top" } as const;
  const head = { ...cell, borderTop: "none", fontSize: "0.75rem", fontWeight: 700, color: muted } as const;
  const name = ({ h1, label, place }: PartName, changed: boolean) => (
    <div style={{ display: "grid", gap: 2 }}>
      <strong style={{ color: ink }}>{h1}</strong>
      <span style={{ fontSize: "0.75rem", color: muted }}>
        <span style={changed ? { color: accent, fontWeight: 700 } : undefined}>{label}</span> · {place}
      </span>
    </div>
  );
  return (
    <TextThenWide
      text={[
        "Delene av en grad får gradens navn først, så man ser hva man får og hvor de hører til, også i søk. Merkelappen sier graden først og så hva slags del det er, som «Master – Major», og siden ligger under graden i strukturen. Kurs som søkes alene, heter kurs, selv om de ligger i en mappe som heter «fordypning».",
      ]}
    >
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8125rem", color: ink }}>
        <thead>
          <tr>
            <th scope="col" style={{ ...head, width: "14%" }}>Type</th>
            <th scope="col" style={{ ...head, width: "40%" }}>I dag</th>
            <th scope="col" style={head}>Forslag</th>
          </tr>
        </thead>
        <tbody>
          {partExamples.map(({ kind, now, next }) => (
            <tr key={next.h1}>
              <th scope="row" style={{ ...cell, fontWeight: 700, color: accent }}>
                {kind}
              </th>
              <td style={cell}>{name(now, false)}</td>
              <td style={cell}>{name(next, true)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </TextThenWide>
  );
}

/** Seksjonene på en produktside for deltid (fra Prosjektledelse på bi.no), og hva hver seksjon bør si på deltid og på nett. Nettsidene sier i tillegg at kvaliteten er den samme som med fysisk oppmøte, med funnet fra Merkle som begrunnelse. Deltidssidene sammenligner ikke med nett, så de ikke leder brukeren til nett på grunn av prisen. */
const pageSections: { section: string; deltid: string; online: string; merkle: string }[] = [
  { section: "Hva lærer du?", deltid: "Læringsmålene for faget.", online: "Læringsmålene for faget, **og at de er de samme som med fysisk oppmøte.**", merkle: "Nettstudentene var bekymret for mindre læringsutbytte." },
  { section: "Hvorfor velge dette kurset?", deltid: "Hva du kan gjøre etter kurset, og læringen på samlingene: caser og erfaringsutveksling med medstudentene.", online: "Hva du kan gjøre etter kurset, **og fleksibiliteten: du studerer hjemmefra, uten reise, ved siden av jobb. Erfaringer fra nettstudenter om å kombinere studiene med jobb og familie.**", merkle: "Fleksibilitet er det viktigste enkeltkriteriet, for eksempel å se opptak av forelesninger når det passer." },
  { section: "Forelesere", deltid: "Hvem som underviser, og hvilken erfaring de har.", online: "Hvem som underviser, **og at det er de samme foreleserne og det samme fagmiljøet som med fysisk oppmøte.**", merkle: "Mange tror at de beste foreleserne og fagmiljøene er forbeholdt campus." },
  { section: "Hvem passer dette kurset for?", deltid: "Deg som jobber med faget og kan sette av hele dager til samlinger på campus.", online: "Deg som jobber med faget **og vil studere hjemmefra, for eksempel fordi du bor langt fra campus.**", merkle: "Nettstudentene bor langt fra campus eller har en hverdag uten rom for fysisk oppmøte." },
  { section: "Kursplan", deltid: "Heldagssamlinger på campus, med datoene og hvilken campus. **Hvor mange webinarer det er mellom samlingene, og når. Eksamensform og hvor eksamen tas.**", online: "**Hvor mange webinarer det er, på 1–2 timer kl. 17–21 mandag til torsdag, og om de tas opp. Eksamensform, for eksempel hjemmeeksamen, hvor eksamen kan tas, som Alta, og om noe krever oppmøte.**", merkle: "Det er vanskelig å vurdere nettstudier uten å vite hvordan de foregår i praksis, og informasjonen om oppmøtekrav og eksamen mangler." },
  { section: "Forventet tidsbruk", deltid: "Fulle arbeidsdager til samlingene, i tillegg til lesing og oppgaver du legger opp selv.", online: "**En vanlig studieuke i kalenderen: webinarer, videoer, oppgaver og frister, og selvstudier du legger rundt jobben.**", merkle: "Informasjonen om arbeidsbelastning er mangelfull, og mange er redde for at det krever mer selvdisiplin." },
  { section: "Slik studerer du på nett", deltid: "Ikke en egen seksjon.", online: "**Utstyr og programmer du trenger, hvem du spør om fag og praktiske ting, studiegrupper og hvordan du blir kjent med medstudentene, og om du kan studere og ta eksamen fra utlandet.**", merkle: "Nettstudentene ønsket bedre informasjon om utstyr og programvare, og å bli kjent med medstudentene før studiestart." },
  { section: "Ta kurset alene eller som del av en grad", deltid: "Hvilke grader kurset kan inngå i, og hva det ikke kan kombineres med.", online: "Hvilke grader kurset kan inngå i, **og at det gir like mange studiepoeng og teller i graden på samme måte som med fysisk oppmøte. At kurset er på nett, begrenser ikke hva det kan kombineres med, også kurs med fysisk oppmøte på campus.**", merkle: "Mange visste ikke at nettstudier gir like mange studiepoeng." },
  { section: "Studieavgift", deltid: "Prisen og hva den dekker. !!Prisen for nettstudier fjernes fra seksjonen.!!", online: "Prisen og hva den dekker, og om kurset gir støtte fra Lånekassen. **Vilkårene i Lånekassen når du studerer på nett.** Ingen sammenligning med prisen for fysisk oppmøte.", merkle: "Prisen oppleves høy, og nettstudentene manglet informasjon om støtte fra Lånekassen." },
  { section: "Opptakskrav", deltid: "Opptakskravene og eventuelle forkunnskaper.", online: "Opptakskravene, **og at de er de samme som med fysisk oppmøte. Du får samme diplom når du fullfører.**", merkle: "Mange er usikre på verdien av vitnemålet for nettstudier." },
];

const marks = {
  new: { background: "var(--bi-color-success-surface)", color: "var(--bi-color-success-text-accent)" },
  remove: { background: "var(--bi-color-alert-surface)", color: "var(--bi-color-alert-text-accent)" },
};

/** Tekst der **dette** er nytt innhold som må lages (grønt), og !!dette!! er noe som må fjernes fra sidene i dag (rødt). */
function NewContent({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*|!!.+?!!)/).map((part, index) => {
        const mark = part.startsWith("**") ? marks.new : part.startsWith("!!") ? marks.remove : null;
        return mark ? (
          <span key={index} style={{ ...mark, boxShadow: `0 0 0 2px ${mark.background}`, borderRadius: 2, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
            {part.slice(2, -2)}
          </span>
        ) : (
          part
        );
      })}
    </>
  );
}

function OnlinePagesSlide() {
  const cell = { padding: "8px 12px", borderTop: line, textAlign: "left", verticalAlign: "top" } as const;
  const head = { ...cell, borderTop: "none", fontSize: "0.75rem", fontWeight: 700, color: muted } as const;
  return (
    <TextThenWide
      pptLead={false}
      text={[
        "Nettsidene må i tillegg vise at kvaliteten er den samme som med fysisk oppmøte.",
        "Utgangspunktet er seksjonene på produktsiden for Prosjektledelse på deltid. Hver seksjon skrives for sin studieform: hvorfor man velger det, hvem det passer for, kursplanen og tidsbruken er ulike, og i resten sier nettsiden i tillegg at det er det samme som med fysisk oppmøte. Det en nettstudent lurer på før de søker, som studieuken, eksamenssteder og utstyr, får også plass i seksjonene.",
        "Merkle fant en tydelig skepsis til nettstudier: de oppfattes som mindre verdt, mange er usikre på vitnemålet og tror at de beste foreleserne er på campus. Skepsisen forsvinner ofte når studentene først har begynt (Merkle, 2026). Derfor viser nettsidene at læringsmålene, foreleserne, studiepoengene, opptakskravene og diplomet er de samme.",
        "Deltidssidene sammenligner ikke med nett. Nett er noen ganger billigere, og sidene skal ikke lede brukeren bort fra fysisk oppmøte på grunn av prisen.",
      ]}
    >
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 24px", fontSize: "0.875rem", color: ink }}>
        {[
          { color: marks.new.background, text: "Nytt innhold som må lages." },
          { color: marks.remove.background, text: "Må fjernes fra sidene i dag." },
        ].map(({ color, text }) => (
          <span key={text} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 20, height: 20, flex: "none", borderRadius: 2, background: color }} />
            {text}
          </span>
        ))}
        <span>Resten finnes på sidene i dag.</span>
      </div>
      {[pageSections.slice(0, 5), pageSections.slice(5)].map((rows, part) => (
        <table key={part} style={{ width: "100%", tableLayout: "fixed", borderCollapse: "collapse", fontSize: "0.8125rem", lineHeight: 1.4, color: ink, marginTop: part ? -16 : 0 }}>
          <colgroup>
            <col style={{ width: "16%" }} />
            <col style={{ width: "28%" }} />
            <col style={{ width: "32%" }} />
            <col />
          </colgroup>
          {/* Del 2 gjentar overskriftene bare i PPT-visningen, der tabellen deles på to lysbilder. */}
          <thead data-ppt-only={part ? "" : undefined} style={part ? { display: "none" } : undefined}>
            <tr>
              <th scope="col" style={head}>Seksjon</th>
              <th scope="col" style={head}>Deltid</th>
              <th scope="col" style={head}>Nettstudier</th>
              <th scope="col" style={head}>Innsikt fra Merkle</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ section, deltid, online, merkle }) => (
              <tr key={section}>
                <th scope="row" style={{ ...cell, fontWeight: 700, color: accent }}>
                  {section}
                </th>
                <td style={cell}>
                  <NewContent text={deltid} />
                </td>
                <td style={cell}>
                  <NewContent text={online} />
                </td>
                <td style={{ ...cell, color: ink }}>
                  {merkle.replace(/\.$/, "")} (Merkle, 2026).
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
      <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Kilde: bi.no, produktsidene for Prosjektledelse på deltid (30 stp) og på nett (15 stp), desember 2026, og Merkles innsikt om nettstudier.</div>
    </TextThenWide>
  );
}

/** Nettsidene som selger ett studieår i en bachelor. Forslaget er å gjøre dem til årsstudier med egen side, siden studieåret kan søkes alene. */
const studyYearPages = programs.filter((entry) => ["Høyskolekandidat i økonomi og administrasjon", "Bachelor i markedsføringsledelse, 3. studieår", "Markedskandidat"].includes(entry.title));
const studyYearNotes: Record<string, string> = {
  "Høyskolekandidat i økonomi og administrasjon": "«Høyskolekandidat» er tittelen man får, ikke navnet på studiet, og forklares ikke på siden. Den står i parentes etter navnet.",
  "Bachelor i markedsføringsledelse, 3. studieår": "H1 sier ikke hvilket år det er. Gjelder bare studenter i det tidligere løpet.",
  Markedskandidat: "«Markedskandidat» er tittelen man får, ikke navnet på studiet. Den står i parentes etter navnet. Gjelder bare studenter i det tidligere løpet.",
};

function StudyYearPagesSlide() {
  return (
    <ActionLayout
      text={[
        "Studieåret kan søkes alene, uten resten av bacheloren, så det trenger en egen side og en egen plass.",
        "Tre sider under Nettstudier selger ett studieår i en bachelor. I dag heter de «Høyskolekandidat», «Markedskandidat» og «Bachelor i markedsføringsledelse», og merkelappen sier «Årsenhet».",
        "Forslaget er å kalle dem årsstudium, som de andre studiene på ett år som kan søkes alene, og la navnet si hvilken bachelor det gjelder. Gir studieåret en tittel, som høyskolekandidat, står den i parentes. Ellers sier navnet hvilket år det er, for eksempel «3. året i markedsføringsledelse». Da er det tydelig hva man søker på, og begrepene er de samme overalt.",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 32px minmax(0, 1fr)", gap: "8px 12px", alignItems: "stretch", maxWidth: 1100 }}>
        <Caption>I dag</Caption>
        <span />
        <Caption>Forslag: årsstudium med egen side</Caption>
        {studyYearPages.map((entry) => (
          <Fragment key={entry.title}>
            {/* Kortene står på samme rad, så de blir like høye, og pilen står midt mellom dem. Adressene står på raden under. */}
            <LabelCard label={entry.labelNow ?? null} name={entry.h1Now ?? entry.title} />
            <span style={{ alignSelf: "center", display: "flex", justifyContent: "center" }}>
              <ArrowRight size={22} />
            </span>
            <LabelCard label={entry.labelNext ?? null} name={entry.h1Next ?? entry.title} />
            <Code>{(entry.now ?? "").replace(/^\/studier-og-kurs/, "")}</Code>
            <span />
            <Code>{(entry.next ?? "").replace(/^\/studier-og-kurs/, "")}</Code>
            <span style={{ gridColumn: "1 / -1", marginTop: -2, marginBottom: 6, fontSize: "0.8125rem", color: muted }}>{studyYearNotes[entry.title]}</span>
          </Fragment>
        ))}
      </div>
    </ActionLayout>
  );
}

const actionSlides: Record<number, () => React.ReactElement> = {
  1: TreeSlide,
  2: () => <LabelSlide part={0} />,
  3: OnlineSlide,
  4: DeltidSlide,
  5: AreaPagesSlide,
  6: FiltersSlide,
  7: NamesSlide,
  8: PathSlide,
  9: MenuSlide,
  10: TechnicalSlide,
  11: ChoicesMatterSlide,
  12: LevelPagesSlide,
  13: VidereutdanningRestructureSlide,
  14: TermsSlide,
  15: PartsSlide,
  16: OnlinePagesSlide,
  18: () => <FormUrlsSlide form="Deltid" />,
  19: () => <FormUrlsSlide form="Nettstudier" />,
  20: () => <LabelSlide part={1} />,
  21: StudyYearPagesSlide,
  22: CampusLinkSlide,
  23: () => <CoursePageSlide form="Deltid" />,
  24: () => <CoursePageSlide form="Nettstudier" />,
  25: ApplySlide,
};

export function IaAction({ only }: { only: number }) {
  const Slide = actionSlides[only];
  return <Slide />;
}
