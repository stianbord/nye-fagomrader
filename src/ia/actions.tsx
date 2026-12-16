import structureLeft from "../assets/struktur-venstre.jpg";
import structureThemes from "../assets/struktur-temasider.jpg";
import { filters, studieformer } from "./data";
import { ArrowRight, Breadcrumb, Caption, Code, ImageWithText, Panel, Tag, TextAndVisual, TextThenWide, accent, ink, line, muted } from "./ui";

const formColor = ["#0b4db4", "#475e75", "#6196f4"];

/** Treet fra den siste versjonen: studieform, så studienivå, med eksempler på programmer under hvert nivå. */
function TreeSlide() {
  return (
    <ImageWithText
      src={structureLeft}
      ratio={1700 / 1136}
      pageWidth={780}
      alt="Trediagram: Studier og kurs deler seg i Heltid, Deltid og Nettstudier, med nivåene og eksempler på programmer under hver"
      text={[
        "Første valg er studieform: heltid, deltid eller nettstudier. Det er det valget som i praksis avgjør hvordan man søker, finansierer og gjennomfører studiet, og det utelukker de andre. Så følger nivået, og under hvert nivå ligger programmene, med et eksempel i diagrammet.",
        "Hver studieform har nivåene som hører til den: heltid har årsstudium, bachelor, master og Ph.D., deltid har kurs på bachelor- og masternivå, grader og kurs for bedrifter, og nettstudier har årsenhet, kurs og bachelor. Siviløkonom er en bachelor på 300 stp., og majors ligger i masteren.",
        "Studere heltid, deltid og nettstudier på BI er artikkelsider som forklarer hva formen betyr, uten å være en egen studieform.",
      ]}
    />
  );
}

const cards = [
  { kicker: "Master", meta: "120 stp.", name: "Finance" },
  { kicker: "Bachelor + Master", meta: "300 stp.", name: "Siviløkonom" },
  { kicker: "Ph.D.", meta: "240 stp.", name: "Regnskap" },
  { kicker: "Årsenhet", meta: "60 stp.", name: "Markedsøkonomi" },
  { kicker: "Nettstudier – Bachelor", meta: "180 stp.", name: "Markedsføringsledelse" },
  { kicker: "Kurs på masternivå", meta: "15 stp.", name: "Global økonomi" },
];

function LabelSlide() {
  return (
    <TextAndVisual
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
    </TextAndVisual>
  );
}

function OnlineSlide() {
  return (
    <TextAndVisual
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
    </TextAndVisual>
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
    <TextAndVisual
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
    </TextAndVisual>
  );
}

function AreaPagesSlide() {
  return (
    <ImageWithText
      src={structureThemes}
      ratio={1100 / 1432}
      pageWidth={420}
      alt="Temasider: Videreutdanning, Språk, Campuser, Studere markedsføring, Studere økonomi og Fagområder med ni fagområder"
      text={[
        "Ved siden av treet ligger Temasider. De har ikke egne programmer, men lenker som leder direkte til programsidene, i posisjonen de har i strukturen. Hvert tilbud har dermed ett hjem i treet, og kan nås fra mange temasider.",
        "Videreutdanning er her en temaside, ikke et studienivå: den samler master og kurs på masternivå som ligger i Deltid. Det samme gjelder Språk (norsk og engelsk), Campuser (Oslo, Bergen, Trondheim, Stavanger) og kampanjesidene Studere markedsføring og Studere økonomi.",
        "Fagområdene er ni temasider med underkategorier. De samler studier og kurs fra heltid, deltid og nett, og erstatter kampanjesidene som i dag ligger utenfor hierarkiet (301). Datavitenskap og analyse blir malen.",
      ]}
    />
  );
}

const suggestions = ["Jobber som sykepleier fra 9–4", "Interessert i ledelse", "Henter i barnehagen kl. 3", "Ta vår videreutdanningsquiz"];

function FiltersSlide() {
  return (
    <TextAndVisual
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
    </TextAndVisual>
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
    <TextAndVisual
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
    </TextAndVisual>
  );
}

function PathSlide() {
  return (
    <TextAndVisual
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
    </TextAndVisual>
  );
}

function MenuSlide() {
  return (
    <TextThenWide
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
    </TextThenWide>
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
    <TextThenWide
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
    </TextThenWide>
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
};

export function IaAction({ only }: { only: number }) {
  const Slide = actionSlides[only];
  return <Slide />;
}
