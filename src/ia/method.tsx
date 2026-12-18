import { Fragment, type ReactNode } from "react";
import { CheckmarkSmallIcon } from "@bi-digital/icons";
import { LabelCard } from "./actions";
import { programs } from "./programs";
import { ArrowRight, Caption, Code, Panel, TextThenWide, accent, ink, line, muted } from "./ui";

/** Kurs som i dag har nett og campus på samme side, og som får en egen side for nettversjonen i forslaget. */
const sharedOnlinePages = programs.filter((program) => program.kind === "online").length;

const ladder: { title: string; text: string; search?: boolean }[] = [
  { title: "Søk og navn", text: "Navn, H1, tittel og adresse velges så de treffer det folk søker på.", search: true },
  { title: "Bygg lag for lag", text: "Programside, så listene, så studieformene og til slutt menyen.", },
  { title: "Test skillene", text: "Hører hvert tilbud hjemme i én liste? Forstår brukerne hvor grensen går?" },
  { title: "Prøv ulike grupperinger", text: "Nivå, studieform, fagområde, målgruppe og omfang. Søkedata viser hvilke skiller folk bryr seg om." },
  { title: "Start med porteføljen", text: "Alle studier og kurs, ett og ett, med det som skiller dem." },
];

function Step({ number, title, text, highlight }: { number: number; title: string; text: string; highlight?: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "30px minmax(0, 1fr)", gap: 10, alignItems: "start", padding: "8px 12px", borderRadius: "var(--bi-radius-medium)", border: line, background: highlight ? "var(--bi-color-primary-surface)" : "var(--bi-basic-white)" }}>
      <span style={{ display: "grid", placeItems: "center", width: 26, height: 26, borderRadius: "50%", background: highlight ? accent : "var(--bi-primary-80)", color: "var(--bi-basic-white)", fontSize: "0.8125rem", fontWeight: 700 }}>{number}</span>
      <span style={{ display: "grid", gap: 2 }}>
        <strong style={{ fontSize: "0.9375rem", color: ink }}>{title}</strong>
        <span style={{ fontSize: "0.8125rem", color: muted }}>{text}</span>
      </span>
    </div>
  );
}

function VerticalArrow({ up, label }: { up: boolean; label: string }) {
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 6, alignContent: "stretch", gridTemplateRows: "auto 1fr auto" }}>
      <span style={{ transform: up ? "rotate(-90deg)" : "rotate(90deg)", height: 20, display: "grid", placeItems: "center", visibility: up ? "visible" : "hidden" }}>
        <ArrowRight size={20} />
      </span>
      <span style={{ width: 3, borderRadius: 2, background: "var(--bi-primary-60)", justifySelf: "center" }} />
      <span style={{ transform: "rotate(90deg)", height: 20, display: "grid", placeItems: "center", visibility: up ? "hidden" : "visible" }}>
        <ArrowRight size={20} />
      </span>
      <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{label}</span>
    </div>
  );
}

/** Prosessen: porteføljen først, søk til slutt. */
function BottomUpSlide() {
  const topDown = [
    { title: "Søkedata", text: "Hvilke ord gir flest søk og klikk?" },
    { title: "Grupper etter søkeordet", text: "Ordet med mest trafikk blir navnet på gruppen." },
    { title: "Tilbudene presses inn", text: "Det som ikke passer, havner der likevel." },
  ];
  return (
    <TextThenWide
      text={[
        "Søk er et av flere signaler, ikke det som avgjør gruppene. En struktur for studier og kurs må starte med porteføljen: hva BI tilbyr, og hva som skiller tilbudene fra hverandre.",
        "Først prøver man ulike måter å gruppere porteføljen på. Her er søkedata nyttig, fordi de viser hvilke skiller folk bryr seg om, som deltid, nett, by og fag. Så testes det med brukerne hvilke grupper som gir mening og har tydelige skiller. Strukturen bygges lag for lag fra programsidene og opp, og til slutt velges ordene som treffer søkene.",
      ]}
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 1fr)", gap: 24 }}>
        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          <Caption>Nedenfra og opp</Caption>
          <div style={{ display: "grid", gridTemplateColumns: "24px minmax(0, 1fr)", gap: 10 }}>
            <VerticalArrow up label="Bygges nedenfra og opp" />
            <div style={{ display: "grid", gap: 6 }}>
              {ladder.map(({ title, text, search }, index) => (
                <Step key={title} number={ladder.length - index} title={title} text={text} highlight={search} />
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          <Caption>Ovenfra og ned, bare fra søk</Caption>
          <div style={{ display: "grid", gridTemplateColumns: "24px minmax(0, 1fr)", gap: 10 }}>
            <VerticalArrow up={false} label="Bygges ovenfra og ned" />
            <div style={{ display: "grid", gap: 6 }}>
              {topDown.map(({ title, text }, index) => (
                <Step key={title} number={index + 1} title={title} text={text} />
              ))}
            </div>
          </div>
          <div style={{ padding: "8px 12px", borderRadius: "var(--bi-radius-medium)", background: "var(--bi-color-warning-surface)", color: ink, fontSize: "0.8125rem" }}>
            Gruppene får navn etter det som gir trafikk, ikke etter det som er inni dem.
          </div>
        </div>
      </div>
    </TextThenWide>
  );
}

const groupRules = [
  "Hvert tilbud hører hjemme i én liste",
  "Navnet sier hva som er i listen, og hva som ikke er det",
  "Listene på samme nivå er delt etter samme prinsipp",
  "Brukerne kan gjette hvor et tilbud ligger før de klikker",
];

const groupTests: { title: string; text: string }[] = [
  { title: "Gå gjennom porteføljen", text: "Plasser hvert studium og kurs. Det som passer i flere lister eller ingen, viser et svakt skille." },
  { title: "Kortsortering", text: "Brukerne grupperer tilbudene selv og gir gruppene navn. Det viser hvilke skiller de ser." },
  { title: "Tretest", text: "Brukerne finner et tilbud i strukturen uten design. Det viser om navnene leder riktig." },
];

/** Hva som gjør en gruppe god, og hvordan det testes før søk kommer inn. */
function GoodGroupsSlide() {
  return (
    <TextThenWide
      text={[
        "En god gruppe har et tydelig skille mot gruppene ved siden av. Skillet må komme fra tilbudene selv, som nivå, studieform eller fag, ikke fra hvilket ord som gir mest trafikk.",
        "Grupperingene testes før navnene finpusses for søk. Da vet man at strukturen holder, og søkeordene kan legges på uten å flytte tilbudene.",
      ]}
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 24 }}>
        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          <Caption>En god gruppe</Caption>
          {groupRules.map((rule) => (
            <Panel key={rule} style={{ display: "flex", gap: 8, alignItems: "center", padding: "10px 12px", background: "var(--bi-basic-white)", fontSize: "0.9375rem", color: ink }}>
              <CheckmarkSmallIcon aria-hidden="true" style={{ flex: "none" }} />
              <span>{rule}</span>
            </Panel>
          ))}
        </div>
        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          <Caption>Slik testes det</Caption>
          {groupTests.map(({ title, text }) => (
            <Panel key={title} style={{ display: "grid", gap: 2, padding: "10px 12px", background: "var(--bi-basic-white)" }}>
              <strong style={{ fontSize: "0.9375rem", color: ink }}>{title}</strong>
              <span style={{ fontSize: "0.8125rem", color: muted }}>{text}</span>
            </Panel>
          ))}
        </div>
      </div>
    </TextThenWide>
  );
}

function ClickBar({ path, clicks, max }: { path: string; clicks: number; max: number }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "150px minmax(0, 1fr)", gap: 10, alignItems: "center" }}>
      <Code>{path}</Code>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ height: 18, width: `${(clicks / max) * 80}%`, borderRadius: 4, background: "var(--bi-primary-60)" }} />
        <strong style={{ fontSize: "0.875rem", color: ink, whiteSpace: "nowrap" }}>{clicks.toLocaleString("nb-NO")}</strong>
      </div>
    </div>
  );
}

const renamed: { now: [string, string]; next: [string, string] }[] = [
  { now: ["Bachelor · 180 stp", "Økonomi og administrasjon"], next: ["Master · 180 stp", "Økonomi og administrasjon"] },
  { now: ["Kurs på bachelornivå · 7,5 stp", "Finans"], next: ["Kurs på masternivå · 7,5 stp", "Finans"] },
];

const renameCosts = [
  "Den som kommer fra videregående, tror hen må ha en bachelor før hen kan søke.",
  "Den som har en bachelor, finner ikke ut hva som er neste steg.",
  "Siden lover noe innholdet ikke holder, så de som klikker, går tilbake til søket.",
];

/** Tankeeksperimentet: Master har mest trafikk, så alt kalles Master. */
function OnlySearchSlide() {
  return (
    <TextThenWide
      text={[
        "Ser man bare på søk, kan man ende med en struktur som er logisk for søkemotoren og forvirrende for brukerne. /masterstudier/ har nesten dobbelt så mange klikk som /bachelorstudier/. Leser man bare trafikken, kunne man kalt alle bachelorstudier og kurs for Master.",
        "Ordet ville kanskje gitt flere treff, men navnet ville vært feil. Navnet er det som forteller brukeren hva tilbudet er, og må komme fra tilbudet.",
        "Klikkene viser dessuten dagens struktur. /masterstudier/ får også mange klikk fordi siden har en sterk plass på nettstedet i dag. Trafikk sier hvor folk kommer inn, ikke hvordan tilbudene bør grupperes.",
      ]}
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) 28px minmax(0, 1.1fr)", gap: 16, alignItems: "start" }}>
        <div style={{ display: "grid", gap: 10 }}>
          <Caption>Klikk fra søk siste 12 måneder</Caption>
          <ClickBar path="/masterstudier/" clicks={6093} max={6093} />
          <ClickBar path="/bachelorstudier/" clicks={3638} max={6093} />
          <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Kilde: Dentsu.</div>
          <div style={{ fontSize: "0.8125rem", color: muted }}>Klikkene viser også dagens struktur: /masterstudier/ har en sterk plass på nettstedet i dag. De sier hvor folk kommer inn, ikke hvordan tilbudene bør grupperes.</div>
          <div style={{ padding: "8px 12px", borderRadius: "var(--bi-radius-medium)", background: "var(--bi-color-warning-surface)", fontSize: "0.875rem", color: ink }}>
            Konklusjon bare fra søk: <strong>Kall alt Master</strong>
          </div>
        </div>
        <div style={{ paddingTop: 70 }}>
          <ArrowRight />
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 20px minmax(0, 1fr)", gap: "8px 10px", alignItems: "center" }}>
            <Caption>I dag</Caption>
            <span />
            <Caption>Bare fra søk</Caption>
            {renamed.map(({ now, next }) => (
              <Fragment key={now[0]}>
                <LabelCard label={now[0]} name={now[1]} />
                <ArrowRight size={18} />
                <LabelCard label={next[0]} name={next[1]} />
              </Fragment>
            ))}
          </div>
          <Caption>Det brukerne møter</Caption>
          <div style={{ display: "grid", gap: 6 }}>
            {renameCosts.map((cost) => (
              <div key={cost} style={{ paddingLeft: 10, borderLeft: "3px solid var(--bi-color-alert-stroke, #c4314b)", fontSize: "0.8125rem", color: ink }}>{cost}</div>
            ))}
          </div>
        </div>
      </div>
    </TextThenWide>
  );
}

function CaseCard({ title, search, group, user }: { title: string; search: ReactNode; group: ReactNode; user: ReactNode }) {
  const row = (label: string, text: ReactNode, warn = false) => (
    <div style={{ display: "grid", gap: 2, padding: "8px 12px", borderRadius: "var(--bi-radius-medium)", background: warn ? "var(--bi-color-warning-surface)" : "var(--bi-color-primary-background)" }}>
      <span style={{ fontSize: "0.75rem", fontWeight: 700, color: muted }}>{label}</span>
      <span style={{ fontSize: "0.8125rem", color: ink }}>{text}</span>
    </div>
  );
  return (
    <Panel style={{ display: "grid", gap: 8, alignContent: "start", background: "var(--bi-basic-white)" }}>
      <strong style={{ fontSize: "1rem", color: ink }}>{title}</strong>
      {row("Det søket ser", search)}
      {row("Det gruppen blir", group)}
      {row("Det brukeren møter", user, true)}
    </Panel>
  );
}

/** To steder der ordet eller adressen har styrt gruppen i dag. */
function SearchLedGroupsSlide() {
  return (
    <TextThenWide
      text={[
        "Når et ord eller en adresse får bestemme gruppen, blandes tilbud som ikke hører sammen. Søkeord og trafikk er nyttige for å velge ord, men de sier ikke om en gruppe henger sammen.",
        "Hvorfor gruppene ble sånn, kan ha flere grunner, som historikk og organisering, ikke bare søk. For nett og campus er det også gode grunner til én side: innholdet er likt, og det blir ingen duplikater. Problemet er hva brukerne møter: grupper som ikke sier hva som er inni dem.",
      ]}
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
        <CaseCard
          title="Videreutdanning"
          search={<>«Videreutdanning» er ordet folk søker på (1 000 i søkevolum).</>}
          group={<>Alt på deltid står under /videreutdanning/, også kurs på bachelornivå og bachelorgrader som ikke krever utdanning fra før.</>}
          user={<>Den som ikke har studert før, tror tilbudene ikke er for dem. Den som har en master, må lete gjennom kurs de ikke kan bruke.</>}
        />
        <CaseCard
          title="Nett og campus på samme side"
          search={<>Én adresse per kurs samler lenker og klikk på én side i stedet for to.</>}
          group={<>{sharedOnlinePages} kurs har nettversjonen og campusversjonen på samme side.</>}
          user={<>Nettstudenten ser ikke at kurset går på nett uten å lese seg fram, og nettkursene finnes ikke som en egen liste.</>}
        />
      </div>
      <div style={{ fontSize: "0.8125rem", color: muted, maxWidth: 900 }}>Gruppene kan ha blitt sånn av flere grunner, som historikk og organisering, ikke bare søk. For nett og campus er det også gode grunner til én side: likt innhold og ingen duplikater. Problemet er at gruppene ikke sier hva som er inni dem.</div>
    </TextThenWide>
  );
}

const methodSlides: Record<number, () => React.ReactElement> = {
  0: BottomUpSlide,
  1: GoodGroupsSlide,
  2: OnlySearchSlide,
  3: SearchLedGroupsSlide,
};

export function IaMethod({ only }: { only: number }) {
  const Slide = methodSlides[only];
  return <Slide />;
}
