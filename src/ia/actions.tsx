import { Fragment, type ReactNode } from "react";
import { filters, studieformer } from "./data";
import { videreutdanningAxes } from "./today";
import { BUILD_STEPS, BuildContext, StructureBuild } from "./structureBuild";
import { ArrowRight, Breadcrumb, Caption, Code, Panel, Paragraphs, Tag, accent, ink, line, mono, muted } from "./ui";

/** Oppsettet for alle slidene i «Hva bør gjøres?»: forklaringen, strukturbildet bygd fram til sliden sitt trinn, og sliden sin egen illustrasjon under. */
function ActionLayout({ text, children, narrow = false }: { text: string[]; children?: ReactNode; narrow?: boolean }) {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 1200 }}>
      {/* Side om side når det er plass, som i PPT-visningen, ellers teksten over bildet. */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "14px 28px" }}>
        <div style={{ flex: "1 1 300px", maxWidth: 820, display: "grid", gap: 10 }}>
          <Paragraphs items={text} />
        </div>
        <div style={{ flex: "3 1 520px", maxWidth: 820 }}>
          <StructureBuild />
        </div>
      </div>
      {children && <div style={{ display: "grid", gap: 10, maxWidth: narrow ? 560 : undefined }}>{children}</div>}
    </div>
  );
}

const formColor = ["#0b4db4", "#475e75", "#6196f4"];

/** Treet fra den siste versjonen: studieform, så studienivå, med eksempler på programmer under hvert nivå. */
function TreeSlide() {
  return (
    <ActionLayout
      text={[
        "Første valg er studieform: heltid, deltid eller nettstudier. Det er det valget som i praksis avgjør hvordan man søker, finansierer og gjennomfører studiet, og det utelukker de andre. Så følger nivået, og under hvert nivå ligger programmene, med et eksempel i diagrammet.",
        "Hver studieform har nivåene som hører til den: heltid har årsstudium, bachelor, master og Ph.D., deltid har kurs på bachelor- og masternivå, grader og kurs for bedrifter, og nettstudier har årsstudium, kurs og bachelor. Siviløkonom er en bachelor på 300 stp., og majors ligger i masteren.",
        "Studere heltid, deltid og nettstudier på BI er artikkelsider som forklarer hva formen betyr, uten å være en egen studieform.",
      ]}
    />
  );
}

const cards = [
  { kicker: "Master", meta: "120 stp.", name: "Finance" },
  { kicker: "Bachelor + Master", meta: "300 stp.", name: "Siviløkonom" },
  { kicker: "Ph.D.", meta: "240 stp.", name: "Regnskap" },
  { kicker: "Årsstudium", meta: "60 stp.", name: "Markedsøkonomi" },
  { kicker: "Nettstudier – Bachelor", meta: "180 stp.", name: "Markedsføringsledelse" },
  { kicker: "Kurs på masternivå", meta: "15 stp.", name: "Global økonomi" },
];

function LabelSlide() {
  return (
    <ActionLayout narrow
      text={[
        "Hvert tilbud får en merkelapp over navnet med tilbudstype og studiepoeng, etter samme regel overalt. Ph.D. får «Ph.D.», nettstudier får «Nettstudier –» foran, og Siviløkonom får «Bachelor + Master» fordi det er to nivåer i ett løp.",
        "Merkelappen er det som lar en liste skille tilbud som ellers ser like ut. Den erstatter «Executive», som ikke skiller bachelor og master, og gir majors og Siviløkonom en kategori de mangler i dag, med én regel som gjelder alle.",
      ]}
    >
      <Caption>Slik leser et kort i en liste</Caption>
      <div style={{ display: "grid", gap: 6 }}>
        {cards.map(({ kicker, meta, name }) => (
          <div key={name} style={{ display: "grid", gap: 1, padding: "6px 10px", background: "var(--bi-basic-white)", border: line, borderRadius: 5 }}>
            <span style={{ fontSize: "0.6875rem", color: accent, fontWeight: 700 }}>
              {kicker} <span style={{ color: muted, fontWeight: 400 }}>· {meta}</span>
            </span>
            <strong style={{ fontSize: "0.875rem" }}>{name}</strong>
          </div>
        ))}
      </div>
    </ActionLayout>
  );
}

function OnlineSlide() {
  return (
    <ActionLayout narrow
      text={[
        "Nettstudier får en egen gren, og hvert nettstudium får en egen produktside med «Nettstudier –» foran navnet. Det synliggjør forskjellen fra campusversjonen, og holder strukturen ren: siden hører til ett sted i treet.",
        "For søkemotorer er «bachelor på nett» en annen søkeintensjon enn «bachelor», så siden trenger egen H1, tittel og canonical. Begge versjonene lenker til hverandre, slik at de ikke konkurrerer, men hjelper brukeren å velge.",
      ]}
    >
      <Caption>Dedikert produktside</Caption>
      <Panel style={{ display: "grid", gap: 8, padding: 10 }}>
        <Breadcrumb items={["Studier og kurs", "Nettstudier", "Bachelor", "Nettstudier – Markedsføringsledelse"]} />
        <strong style={{ fontSize: "1.125rem", fontFamily: "var(--bi-font-family-brand)" }}>Nettstudier – Markedsføringsledelse</strong>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {["Nettstudier", "Vår 2027", "Norsk", "100 % digitalt"].map((tag) => (
            <Tag key={tag} color="#6196f4">
              {tag}
            </Tag>
          ))}
        </div>
        <div style={{ display: "grid", gap: 2, padding: 8, borderRadius: 5, background: "var(--bi-primary-5)", fontSize: "0.8125rem" }}>
          <strong>Vil du heller studere på campus?</strong>
          <span style={{ color: accent }}>Bachelor i markedsføringsledelse (heltid)</span>
        </div>
      </Panel>
    </ActionLayout>
  );
}

function DeltidSlide() {
  const cards = [
    { title: "Kurs på bachelornivå", text: "Alle bachelorkurs på deltid", color: accent },
    { title: "Kurs på masternivå", text: "Alle masterkurs, 30 og 15 stp.", color: "#475e75" },
    { title: "Grader", text: "Mastergrader og bachelorgrader på deltid", color: "#6196f4" },
    { title: "Kurs for bedrifter", text: "Tilpasset sektoren, med bransje som filter", color: "#9fb0c2" },
  ];
  return (
    <ActionLayout narrow
      text={[
        "Deltid deles på nivå og type i stedet for på produktnavn. «Executive» som skilte bachelor og master dårlig, blir ordinære kurs og grader med riktig nivå. Kurs på bachelornivå og masternivå, og Grader, får hver sin side.",
        "I tillegg kommer verktøyet «Bygg din egen grad» (Management, master 90 stp. og bachelor 180 stp.), som får en egen plass under Grader. Mastergradene som i dag står under Masterstudier, flyttes hit, siden de tas ved siden av jobb.",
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
      <div style={{ display: "grid", gap: 2, padding: "8px 10px", borderRadius: 6, border: `1.5px solid ${accent}`, background: "var(--bi-primary-5)" }}>
        <Tag color={accent} solid>
          Ny app
        </Tag>
        <strong style={{ fontSize: "0.8125rem" }}>Management – Bygg din egen grad</strong>
        <span style={{ fontSize: "0.75rem", color: muted }}>Master · 90 stp. og Bachelor · 180 stp.</span>
      </div>
    </ActionLayout>
  );
}

function AreaPagesSlide() {
  return (
    <ActionLayout
      text={[
        "Ved siden av treet ligger temasider og samlesider. De har ikke egne programmer, men lenker som leder direkte til programsidene, i posisjonen de har i strukturen. Hvert tilbud har dermed ett hjem i treet, og kan nås fra mange av disse sidene.",
        "Videreutdanning er her en samleside, ikke et studienivå: den samler master og kurs på masternivå som ligger i Deltid. Det samme gjelder Campuser (Oslo, Bergen, Trondheim, Stavanger) og Studere på engelsk. Egne temasider som Studere markedsføring og Studere økonomi går inn i fagområdesidene, som får underkategorier.",
        "Fagområdene er ni samlesider med underkategorier. De samler studier og kurs fra heltid, deltid og nett, og erstatter kampanjesidene som i dag ligger utenfor hierarkiet (301). Datavitenskap og analyse blir malen.",
      ]}
    />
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
      <div style={{ display: "grid", gap: 4, padding: 8, border: `1.5px solid ${accent}`, borderRadius: 6, background: "var(--bi-primary-5)" }}>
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
              <span style={{ padding: "2px 6px", borderRadius: 4, background: before === "Mangler" ? "var(--bi-neutral-10)" : "var(--bi-neutral-10)", color: before === "Mangler" ? "#475e75" : ink }}>{before}</span>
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
          <Tag color="#6b7a8a">Heltid</Tag>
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
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "#6b7a8a", borderBottom: "2px dashed #6b7a8a", paddingBottom: 3 }}>Fagområder</div>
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
      <div style={{ display: "grid", gap: 0, border: line, borderRadius: 8, overflow: "hidden", background: "var(--bi-basic-white)" }}>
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
        <strong style={{ fontSize: "0.875rem", color: "var(--bi-color-neutral-text)" }}>{step.question}</strong>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {step.options.map(({ label, chosen }) => (
            <span
              key={label}
              style={{
                padding: "3px 10px",
                borderRadius: 999,
                fontSize: "0.8125rem",
                border: `1px solid ${chosen ? "var(--bi-color-primary-fill)" : step.repeat ? "var(--bi-color-warning-stroke-subtle)" : "var(--bi-color-neutral-stroke-subtle)"}`,
                background: chosen ? "var(--bi-color-primary-fill)" : step.repeat ? "var(--bi-color-warning-surface)" : "var(--bi-color-neutral-surface-subtle)",
                color: chosen ? "var(--bi-color-primary-on-fill)" : "var(--bi-color-neutral-text)",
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
    { question: "Hva vil du ta på deltid?", options: [{ label: "Grader" }, { label: "Kurs på bachelornivå" }, { label: "Kurs på masternivå", chosen: true }, { label: "Kurs for bedrifter" }], note: "Bare det som finnes på deltid. Heltid og nett er borte." },
    { question: "Kurs på masternivå", options: [{ label: "Filtrer på fagområde, oppstart og omfang" }], note: "Listen viser bare deltidskurs på masternivå." },
  ];
  const rules = [
    { title: "Valgene utelukker hverandre", text: "Heltid, deltid og nett overlapper ikke, og det gjør heller ikke nivåene under dem." },
    { title: "Et valg spørres ikke om igjen", text: "Studieformen følger med i brødsmulen, merkelappen og filtrene, så brukeren trenger ikke velge den på nytt." },
    { title: "Neste steg passer valget", text: "Hvert steg viser bare det som finnes for det brukeren allerede har valgt." },
  ];
  const column = (title: string, steps: ChoiceStep[]) => (
    <Panel style={{ display: "grid", gap: 14, alignContent: "start", background: "var(--bi-color-neutral-surface-subtle)" }}>
      <Caption>{title}</Caption>
      {steps.map((step, index) => (
        <ChoiceStepView key={step.question} n={index + 1} step={step} />
      ))}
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
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
          {rules.map(({ title, text }) => (
            <Panel key={title} style={{ display: "grid", gap: 4, background: "var(--bi-color-primary-surface)", borderColor: "var(--bi-color-primary-stroke-subtle)" }}>
              <strong style={{ fontSize: "0.875rem", color: "var(--bi-color-primary-text-accent)" }}>{title}</strong>
              <span style={{ fontSize: "0.8125rem", color: "var(--bi-color-neutral-text)" }}>{text}</span>
            </Panel>
          ))}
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
    "Programsidene ligger fortsatt under /bachelorstudier/ og /masterstudier/.",
    "Heltid-siden /studier-og-kurs/heltid/ lenker til nivåsidene.",
  ];
  return (
    <ActionLayout
      text={[
        "Bachelorstudier, Masterstudier og Ph.D. finnes allerede, og de blir nivåsidene under Heltid. Adressene beholdes, mens innholdet, H1 og brødsmulen følger den nye strukturen.",
        "Nivåsidene under Heltid ligger på første nivå under /studier-og-kurs/, slik de mørke boksene i strukturbildet viser. Bare Årsstudium får en ny adresse, /studier-og-kurs/arsstudium/, fordi det ikke finnes noen oversikt over årsstudiene i dag.",
      ]}
    >
      <div style={{ display: "grid", gap: 14 }}>
        <div style={{ border: line, borderRadius: 8, overflow: "hidden", background: "var(--bi-color-neutral-surface-subtle)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed", color: "var(--bi-color-neutral-text)" }}>
            <colgroup>
              <col style={{ width: "16%" }} />
              <col style={{ width: "34%" }} />
              <col style={{ width: "34%" }} />
              <col style={{ width: "16%" }} />
            </colgroup>
            <thead style={{ background: "var(--bi-color-neutral-surface)" }}>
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
                    <Tag color={status === "Beholdes" ? accent : "#475e75"} solid={status === "Beholdes"}>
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
            <div key={item} style={{ display: "grid", gridTemplateColumns: "14px minmax(0, 1fr)", gap: 8, fontSize: "0.8125rem", color: "var(--bi-color-neutral-text)" }}>
              <span aria-hidden="true" style={{ marginTop: 6, width: 6, height: 6, borderRadius: "50%", background: "var(--bi-color-primary-fill)" }} />
              <span>{item}</span>
            </div>
          ))}
        </Panel>
      </div>
    </ActionLayout>
  );
}

/** Hvor hvert av de fem prinsippene i Videreutdanning havner i forslaget. */
const videreutdanningTargets: Record<string, { target: string; kind: string; note: string }> = {
  Fag: { target: "Fagområder", kind: "Temaside og filter", note: "Fagsidene ligner allerede på fagområdene og blir en del av dem. Fagområde blir filter i alle lister." },
  Bransje: { target: "Deltid › Kurs for bedrifter", kind: "Gren og filter", note: "Tilbud tilpasset en sektor samles her, med bransje som filter." },
  Nivå: { target: "Deltid › Kurs på bachelornivå, Kurs på masternivå og Grader på deltid", kind: "Gren", note: "Kurs på masternivå og mastergrader vises også på samlesiden Videreutdanning." },
  "Format og sted": { target: "Nettstudier, Deltid og filteret Sted", kind: "Gren og filter", note: "Nett er en egen studieform, Oslo blir filter, og kurs på deltid er hele Deltid." },
  "Informasjon og hjelp": { target: "Deltid › Studere deltid på BI", kind: "Artikkelside", note: "Det som er felles for deltid, samles på ett sted i stedet for å stå blant fagsidene." },
};

function VidereutdanningRestructureSlide() {
  const total = videreutdanningAxes.reduce((sum, { pages }) => sum + pages.length, 0);
  return (
    <ActionLayout
      text={[
        `I dag har Videreutdanning ${total} sider på nivå to, ordnet etter fem prinsipper: fag, bransje, nivå, format og sted, og informasjon. Den som leter etter et fag, må velge mellom «Finans og økonomi», «Masternivå», «Nettstudier» og «Oslo» i samme liste, og alle fire kan inneholde samme kurs.`,
        "I forslaget får hvert prinsipp ett sted. Nivå blir grener under Deltid, fag blir fagområder, bransje og sted blir filtre, nett blir en egen studieform, og informasjonen samles i én artikkelside. Igjen står Videreutdanning som en samleside med bare kurs på masternivå og mastergrader på deltid.",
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

const actionSlides: Record<number, () => React.ReactElement> = {
  1: TreeSlide,
  2: LabelSlide,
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
};

/** Hvilket trinn strukturbildet står på for hver slide, og hvilket det tones fra. Rekkefølgen følger slidene i seksjonen; slide 1 tones fra studieformene til nivåene. */
const actionBuild: Record<number, { step: number; from?: number }> = {
  11: { from: 1, step: 2 },
  1: { from: 2, step: 3 },
  12: { from: 3, step: 4 },
  2: { from: 4, step: 5 },
  3: { from: 5, step: 6 },
  4: { from: 6, step: 7 },
  13: { from: 7, step: 8 },
  5: { from: 8, step: 9 },
  6: { from: 9, step: 10 },
};

export function IaAction({ only }: { only: number }) {
  const Slide = actionSlides[only];
  const build = actionBuild[only] ?? { step: BUILD_STEPS };
  return (
    <BuildContext.Provider value={build}>
      <Slide />
    </BuildContext.Provider>
  );
}
