import type { ReactNode } from "react";
import { ArrowRight, Caption, Code, DsBadge, Panel, TextThenWide, ink, muted, type DsColor } from "./ui";

/** Dokumentene fra Merkle-prosessen og hvor mye de sier om strukturen på bi.no. */
const documents: { title: string; text: string; relevance: [DsColor, string] }[] = [
  { title: "Nettstudier", text: "Reisen til nettstudenten, fra kjennskap til studiestart", relevance: ["success", "Mest relevant"] },
  { title: "Explore", text: "Utforske muligheter og finne fram i tilbudene", relevance: ["success", "Mest relevant"] },
  { title: "Consider", text: "Sammenligne tilbud og institusjoner", relevance: ["success", "Mest relevant"] },
  { title: "Apply", text: "Søknaden, frister og dokumentasjon", relevance: ["info", "Noe relevant"] },
  { title: "Financing", text: "Pris, Lånekassen og støtte fra arbeidsgiver", relevance: ["info", "Noe relevant"] },
  { title: "Decide", text: "Tilbud, aksept og tiden før studiestart", relevance: ["neutral", "Lite relevant"] },
];

/** Hva dokumentene handler om, og hva som er relevant for strukturen. */
function OverviewSlide() {
  return (
    <TextThenWide
      text={[
        "Nettstudier-kartet og fasene Explore og Consider sier mest om strukturen. Apply og Financing sier noe om hva programsidene må inneholde, og Decide handler mest om tiden etter at man har fått tilbud.",
        "Merkle-prosessen kartla reisen fra den første tanken om å studere til studiestart. Det meste handler om kommunikasjon, kampanjer og oppfølging, men en del treffer strukturen direkte: hvordan folk finner fram i porteføljen, hvordan nettstudier skilles fra campus, og hva programsidene må svare på.",
      ]}
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}>
        {documents.map(({ title, text, relevance }) => (
          <Panel key={title} style={{ display: "grid", gap: 6, alignContent: "start" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <strong style={{ fontSize: "1rem", color: ink }}>{title}</strong>
              <DsBadge color={relevance[0]}>{relevance[1]}</DsBadge>
            </div>
            <span style={{ fontSize: "0.8125rem", color: muted }}>{text}</span>
          </Panel>
        ))}
      </div>
    </TextThenWide>
  );
}

/** To kolonner: hva innsikten sier, og hva forslaget gjør med det. */
function InsightToProposal({ insights, proposal, source }: { insights: ReactNode[]; proposal: ReactNode[]; source: string }) {
  const column = (title: string, items: ReactNode[], highlight: boolean) => (
    <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
      <Caption>{title}</Caption>
      {items.map((item, index) => (
        <div
          key={index}
          style={{
            padding: "10px 14px",
            borderRadius: "var(--bi-radius-medium)",
            background: highlight ? "var(--bi-color-primary-surface)" : "var(--bi-basic-white)",
            border: highlight ? "none" : "1px solid var(--bi-color-primary-stroke-subtle)",
            fontSize: "0.9375rem",
            color: ink,
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
  return (
    <div data-ppt-static style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 28px minmax(0, 1fr)", gap: 16, alignItems: "center" }}>
        {column("Det Merkle fant", insights, false)}
        <ArrowRight />
        {column("Det forslaget gjør", proposal, true)}
      </div>
      <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Kilde: {source}.</div>
    </div>
  );
}

function PortfolioSlide() {
  return (
    <TextThenWide
      text={[
        "En nettstudent beskrev studier og kurs på bi.no som en lang liste uten sammenheng: er det en grad, et årsstudium, deltid eller heltid?",
        "Det samme går igjen i Explore og Consider: porteføljen er stor, tilbudene ligner hverandre, og det er vanskelig å se hvordan de henger sammen. Det er akkurat de skillene forslaget bygger strukturen på.",
      ]}
    >
      <InsightToProposal
        insights={[
          <>Listen viser ikke om noe er en grad, et årsstudium, deltid eller heltid</>,
          <>Stor portefølje med små forskjeller skaper forvirring</>,
          <>Brukerne trenger å se hvordan tilbudene henger sammen og skiller seg fra hverandre</>,
          <>Søket på bi.no støtter ikke søk på tema</>,
        ]}
        proposal={[
          <>Studieform først: heltid, deltid og nett får hver sin inngang</>,
          <>Merkelapp med tilbudstype og studiepoeng over navnet</>,
          <>Lister per nivå, og deler av en grad viser graden først</>,
          <>Fagområdesider samler tilbudene innen et tema</>,
        ]}
        source="Nettstudier, Explore og Consider"
      />
    </TextThenWide>
  );
}

function OnlineSlide() {
  return (
    <TextThenWide
      text={[
        "«Nettstudier» er det mest søkte ordet på bi.no, men brukerne ser ikke hvilke tilbud de kan ta på nett. Nettstudier må synes som et eget tilbud, ikke som en variant av campus.",
        "Merkle foreslo selv å forbedre strukturen gjennom kategorisering, lage egne produktsider for nettstudier og tydeliggjøre fysisk og nett i porteføljen. Det er det samme forslaget gjør med /nettstudier/ og egne sider for nettkurs.",
      ]}
    >
      <InsightToProposal
        insights={[
          <>«Nettstudier» er det mest søkte ordet på bi.no</>,
          <>Vanskelig å skille nettkurs fra kurs med digitale elementer</>,
          <>Vanskelig å se hvilke tilbud som finnes for nettstudenter</>,
          <>Idé fra Merkle: egne produktsider for nettstudier</>,
        ]}
        proposal={[
          <>
            Egen inngang under <Code>/nettstudier/</Code>
          </>,
          <>Egne sider for nettkurs i stedet for nett og campus på samme side</>,
          <>Merkelappen og studieformen sier «Nettstudier», studiestedet «Digitalt»</>,
          <>«på nett» i tittel og adresse, så søket treffer</>,
        ]}
        source="Nettstudier"
      />
    </TextThenWide>
  );
}

function ThemesSlide() {
  return (
    <TextThenWide
      text={[
        "Google er inngangen, og mange søker på «nettstudier» sammen med et fagområde. På bi.no møter de de spesifikke navnene på tilbudene.",
        "Nettstudentene ber også om flere innganger: fagområde, oppstart og tilgjengelighet. Fagområdesidene i forslaget dekker temaet. Oppstart og tilgjengelighet passer bedre som filtre i listene enn som egne sider.",
      ]}
    >
      <InsightToProposal
        insights={[
          <>Brukerne forholder seg til generelle temaer, BI bruker spesifikke navn</>,
          <>Google er inngangen, ofte «nettstudier» pluss et fagområde</>,
          <>Trenger flere innganger: fagområde, oppstart og tilgjengelighet</>,
        ]}
        proposal={[
          <>Fagområdesider som samler heltid, deltid og nett innen et tema</>,
          <>Navn og titler med ord folk søker på, som «på nett»</>,
          <>Nytt: filtre for oppstart og studieform i listene</>,
        ]}
        source="Nettstudier"
      />
    </TextThenWide>
  );
}

function AiSlide() {
  return (
    <TextThenWide
      text={[
        "Flere nettstudenter brukte AI til å sortere og sammenligne tilbud, og noen fikk feil svar fra eksterne kilder. AI-verktøyene leser bi.no og forteller brukerne hva BI tilbyr.",
        "Merkle peker på at gammelt og utdatert innhold gir dårligere svar, og at BI har lite kontroll over hvordan tilbudene beskrives i AI-svar. En struktur der hvert tilbud har én side med tydelige fakta gjør det lettere for AI å gjengi tilbudene riktig.",
      ]}
    >
      <InsightToProposal
        insights={[
          <>Nettstudenter bruker AI til å sortere og sammenligne tilbud</>,
          <>AI gir feil svar når kildene er utdaterte eller eksterne</>,
          <>BI har lite kontroll over hvordan tilbudene vises i AI-svar</>,
        ]}
        proposal={[
          <>Én side og én canonical per tilbud</>,
          <>Merkelapp, navn og tittel sier hva tilbudet er</>,
          <>Samme begrep for det samme overalt, som årsstudium for et studieår som kan søkes alene</>,
        ]}
        source="Nettstudier og Explore"
      />
    </TextThenWide>
  );
}

/** Spørsmålene brukerne leter etter svar på, og hvilket dokument de kommer fra. */
const pageQuestions: { question: string; source: string }[] = [
  { question: "Er det helt på nett, eller må jeg møte opp?", source: "Nettstudier" },
  { question: "Er eksamen hjemme eller på campus, og når?", source: "Nettstudier" },
  { question: "Hvor mye tid tar det i uka?", source: "Nettstudier og Consider" },
  { question: "Hva lærer jeg, og hva står på pensum?", source: "Nettstudier og Consider" },
  { question: "Hva er opptakskravene og fristene?", source: "Consider og Apply" },
  { question: "Hva koster det, og kan jeg få støtte fra Lånekassen?", source: "Financing og Nettstudier" },
];

function PageQuestionsSlide() {
  return (
    <TextThenWide
      text={[
        "De samme spørsmålene går igjen i nesten alle dokumentene. Strukturen får brukerne til riktig side, men det er programsiden som må svare.",
        "Mange av svarene finnes i dag, men er vanskelige å finne. Ved å gi dem faste plasser på programsidene blir de lettere å finne for både brukere, søkemotorer og AI. Det bygger videre på sliden om produktsidene for deltid og nett.",
      ]}
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 }}>
        {pageQuestions.map(({ question, source }) => (
          <Panel key={question} style={{ display: "grid", gap: 4, padding: "10px 12px" }}>
            <strong style={{ fontSize: "0.9375rem", color: ink }}>{question}</strong>
            <span data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Kilde: {source}</span>
          </Panel>
        ))}
      </div>
    </TextThenWide>
  );
}

/** Forslag til hvordan innsikten kan brukes videre, og om det allerede er med i forslaget. */
const nextSteps: { title: string; text: string; status: [DsColor, string] }[] = [
  { title: "Egne sider for nettstudier", text: "Inngang under /nettstudier/ og egne sider for nettkurs.", status: ["success", "Med i forslaget"] },
  { title: "Merkelapp med tilbudstype", text: "Viser om noe er en grad, en del av en grad eller et kurs.", status: ["success", "Med i forslaget"] },
  { title: "Filtre for oppstart og studieform", text: "Nettstudentene ba om innganger etter oppstart og tilgjengelighet.", status: ["warning", "Bør legges til"] },
  { title: "Faste svar på programsidene", text: "Oppmøte, eksamen, arbeidsmengde, pensum, pris og frister.", status: ["warning", "Bør legges til"] },
  { title: "Side som sammenligner campus, nett og deltid", text: "Merkle foreslo et verktøy som viser hva som er likt og ulikt.", status: ["info", "Kan vurderes"] },
  { title: "Teste strukturen med nettstudenter", text: "Tretest med oppgavene fra Merkle-intervjuene.", status: ["info", "Kan vurderes"] },
];

function NextStepsSlide() {
  return (
    <TextThenWide
      text={[
        "Det meste Merkle fant om strukturen, er allerede med i forslaget. Noe bør legges til, og noe kan vurderes videre.",
        "Filtre for oppstart og studieform og faste svar på programsidene følger direkte av innsikten. En side som sammenligner campus, nett og deltid kan bli en egen inngang for dem som ikke vet hvilken studieform som passer. Oppgavene fra intervjuene kan brukes i en tretest av den nye strukturen.",
      ]}
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 }}>
        {nextSteps.map(({ title, text, status }) => (
          <Panel key={title} style={{ display: "grid", gap: 4, padding: "10px 12px", alignContent: "start" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <strong style={{ fontSize: "0.9375rem", color: ink }}>{title}</strong>
              <DsBadge color={status[0]}>{status[1]}</DsBadge>
            </div>
            <span style={{ fontSize: "0.8125rem", color: muted }}>{text}</span>
          </Panel>
        ))}
      </div>
    </TextThenWide>
  );
}

const merkleSlides: Record<number, () => React.ReactElement> = {
  0: OverviewSlide,
  1: PortfolioSlide,
  2: OnlineSlide,
  3: ThemesSlide,
  4: AiSlide,
  5: PageQuestionsSlide,
  6: NextStepsSlide,
};

export function IaMerkle({ only }: { only: number }) {
  const Slide = merkleSlides[only];
  return <Slide />;
}
