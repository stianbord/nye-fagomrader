import type { ReactNode, SVGProps } from "react";
import { CalendarStartDateIcon, CheckmarkSmallIcon, ClockIcon, CreditCardIcon, DocumentIcon, EllipseFilledIcon, EllipseHalfIcon, HomeIcon } from "@bi-digital/icons";
import { AreaIcon } from "../areaIcons";
import { areaNames } from "./data";
import { VerdictMark, type Verdict } from "./process";
import { ArrowRight, Caption, Panel, Tag, TextAndVisual, TextThenWide, accent, ink, line, muted } from "./ui";

/** Hvorfor studieform må kommuniseres tydelig: studieformen avgjør om tilbudet passer i livet til brukeren. */
/** Laptop-ikonet fra Phosphor Icons (regular, MIT-lisens), uten hakket øverst, slik Nettstudier ser ut i strukturbildet. */
export function LaptopIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="1em" height="1em" fill="currentColor" {...props}>
      <path d="M232,168h-8V72a24,24,0,0,0-24-24H56A24,24,0,0,0,32,72v96H24a8,8,0,0,0-8,8v16a24,24,0,0,0,24,24H216a24,24,0,0,0,24-24V176A8,8,0,0,0,232,168ZM48,72a8,8,0,0,1,8-8H200a8,8,0,0,1,8,8v96H48ZM224,192a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8v-8H224Z" />
    </svg>
  );
}

const studyFormReasons: { title: string; icon: ReactNode; text: string; heltid: string; deltid: string; nett: string }[] = [
  {
    title: "Livssituasjon og fleksibilitet",
    icon: <HomeIcon aria-hidden="true" />,
    text: "Studiet må passe med jobb, familie og hvor man bor.",
    heltid: "For dem som kan prioritere studiene fullt ut og vil ha raskere progresjon",
    deltid: "For dem som vil kombinere studier med jobb, reising eller familieliv, med samlinger på campus",
    nett: "For dem som vil studere når og hvor det passer, uten fast oppmøte på campus. Webinarer på kveldstid, ofte med opptak",
  },
  { title: "Tid", icon: <ClockIcon aria-hidden="true" />, text: "Velger man feil, passer ikke studiet inn i hverdagen.", heltid: "Som en vanlig arbeidsuke, ofte 35–40 timer", deltid: "Ofte 10–20 timer, ved siden av jobb", nett: "Heltid eller deltid, ofte 10–20 timer i uken på deltid" },
  { title: "Finansiering", icon: <CreditCardIcon aria-hidden="true" />, text: "Studieformen påvirker hvordan studiet kan finansieres.", heltid: "Lån og stipend fra Lånekassen", deltid: "Finansiering via jobb, Lånekassen, NAV m.m.", nett: "Lån og stipend fra Lånekassen hvis vilkårene er oppfylt" },
  { title: "Søknad", icon: <DocumentIcon aria-hidden="true" />, text: "Heltid og deltid har ulike krav til dokumentasjon.", heltid: "Som oftest generell studiekompetanse eller nylig utdanning, som BI kan hente inn automatisk", deltid: "Dokumentasjon av arbeidserfaring m.m.", nett: "Opptakskravene varierer mellom enkeltkurs, årsstudier og bachelorgrader" },
  { title: "Oppstart", icon: <CalendarStartDateIcon aria-hidden="true" />, text: "Frister og oppstart er ulike.", heltid: "Oppstart om høsten, med prioriterte søknadsfrister for bachelor og master", deltid: "Høst og vår, og man kan søke gjennom hele året", nett: "Fristene varierer mellom enkeltkurs, årsstudier og bachelorgrader" },
];
const studyFormChecklist = [
  "Stå tydelig på alle oversikter",
  "Stå på hver programside, også når man kommer rett fra søk",
  "Være et valg som teller: den som har valgt deltid, skal ikke måtte vurdere heltid på nytt",
];

function StudyFormMattersSlide() {
  const reasons = studyFormReasons;
  const checklist = studyFormChecklist;
  const cell = { padding: "10px 12px", borderTop: line, verticalAlign: "top", textAlign: "left", fontSize: "0.875rem" } as const;
  const head = (icon: ReactNode, label: string) => (
    <th scope="col" style={{ padding: "10px 12px", textAlign: "left", fontSize: "0.9375rem", fontWeight: 700 }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <span style={{ display: "inline-flex", color: "inherit", fontSize: 18 }}>{icon}</span>
        {label}
      </span>
    </th>
  );
  return (
    <TextThenWide
      text={[
        "Studieform er noe av det første den som søker må vite. Den avgjør om et tilbud i det hele tatt er aktuelt, før nivå, fagområde og innhold. BI skiller allerede heltid og deltid i tekstene og på støttesidene, men ikke i strukturen.",
        "Når brukeren må gjette, kan de lese seg opp på feil tilbud, søke på feil måte eller gi opp.",
      ]}
    >
      <div style={{ border: line, borderRadius: "var(--bi-radius-large)", overflow: "hidden", background: "var(--bi-color-primary-surface-subtle)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed", color: "var(--bi-color-primary-text)" }}>
          <colgroup>
            <col style={{ width: "28%" }} />
            <col style={{ width: "24%" }} />
            <col style={{ width: "24%" }} />
            <col style={{ width: "24%" }} />
          </colgroup>
          <thead style={{ background: "var(--bi-color-primary-background)" }}>
            <tr>
              <th scope="col" style={{ padding: "10px 12px" }}>
                <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Tema</span>
              </th>
              {head(<EllipseFilledIcon aria-hidden="true" />, "Heltid")}
              {head(<EllipseHalfIcon aria-hidden="true" />, "Deltid")}
              {head(<LaptopIcon aria-hidden="true" />, "Nettstudier")}
            </tr>
          </thead>
          <tbody>
            {reasons.map(({ title, icon, text, heltid, deltid, nett }) => (
              <tr key={title}>
                <th scope="row" style={{ ...cell, fontWeight: 400 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "36px minmax(0, 1fr)", alignItems: "start", gap: 10 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, borderRadius: "50%", background: "var(--bi-color-primary-surface)", color: "var(--bi-color-primary-text-accent)", fontSize: 20 }}>{icon}</span>
                    <div style={{ display: "grid", gap: 2 }}>
                      <strong style={{ fontSize: "0.9375rem" }}>{title}</strong>
                      <span style={{ fontSize: "0.8125rem", color: muted }}>{text}</span>
                    </div>
                  </div>
                </th>
                <td style={cell}>{heltid}</td>
                <td style={cell}>{deltid}</td>
                <td style={cell}>{nett}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Panel style={{ display: "grid", gap: 8, background: "var(--bi-color-primary-surface)", borderColor: "var(--bi-color-primary-stroke-subtle)" }}>
        <strong style={{ fontSize: "0.9375rem" }}>Derfor bør studieform</strong>
        {checklist.map((item) => (
          <div key={item} style={{ display: "grid", gridTemplateColumns: "22px minmax(0, 1fr)", alignItems: "start", gap: 8, fontSize: "0.875rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: "50%", background: "var(--bi-color-primary-fill)", color: "var(--bi-color-primary-on-fill)", fontSize: 16 }}>
              <CheckmarkSmallIcon aria-hidden="true" />
            </span>
            <span style={{ paddingTop: 2 }}>{item}</span>
          </div>
        ))}
      </Panel>
      <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Kilde: bi.no, sidene Nettstudier, Bachelorstudier, Videreutdanning og Hvordan søke studieplass.</div>
    </TextThenWide>
  );
}

/** Reglene som gjør at hvert valg fjerner alternativer, som en sjekkliste. */
const choiceRules = [
  { title: "Valgene utelukker hverandre", text: "Heltid, deltid og nett overlapper ikke, og det gjør heller ikke nivåene under dem." },
  { title: "Et valg spørres ikke om igjen", text: "Studieformen følger med i brødsmulen, merkelappen og filtrene, så brukeren trenger ikke velge den på nytt." },
  { title: "Neste steg passer valget", text: "Hvert steg viser bare det som finnes for det brukeren allerede har valgt." },
];

function FunnelSlide() {
  const now = [
    ["Videreutdanning", "Helseledelse"],
    ["Videreutdanning", "Masternivå"],
    ["Masterstudier", "i kombinasjon med jobb"],
  ];
  return (
    <TextAndVisual
      text={[
        "Tenk på en sykepleier som jobber fra 9–4 og vil ta et masterkurs i ledelse ved siden av jobb. I dag finnes minst tre veier, og de gir ulike svar.",
        "I forslaget er det én vei. Hvert valg fjerner alternativer: først studieform, så nivå, og så filtre for det som gjenstår. Brukeren trenger ikke vite hvordan BI har delt opp tilbudene for å komme frem.",
      ]}
    >
      <Caption>I dag: tre veier</Caption>
      <div style={{ display: "grid", gap: 4 }}>
        {now.map(([first, second]) => (
          <div key={`${first}-${second}`} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, padding: "4px 8px", background: "var(--bi-primary-0)", border: "1px solid var(--bi-primary-10)", borderRadius: 5, fontSize: "0.8125rem", color: "var(--bi-primary-80)" }}>
            {first} <ArrowRight size={16} color="var(--bi-primary-60)" /> {second}
          </div>
        ))}
      </div>
      <Caption>Foreslått: én vei</Caption>
      <div style={{ display: "grid", gap: 4 }}>
        {[
          ["1", "Studieform", "Deltid"],
          ["2", "Nivå", "Kurs på masternivå"],
          ["3", "Filter: fagområde", "Helse, skole og barnehage"],
        ].map(([step, label, value]) => (
          <div key={step} style={{ display: "grid", gridTemplateColumns: "22px minmax(0, 0.8fr) minmax(0, 1.2fr)", alignItems: "center", gap: 8, padding: "4px 8px", background: "var(--bi-primary-5)", border: "1px solid var(--bi-primary-20)", borderRadius: 5, fontSize: "0.8125rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 20, height: 20, borderRadius: "50%", background: accent, color: "#fff", fontWeight: 700, fontSize: "0.6875rem" }}>{step}</span>
            <span style={{ color: muted }}>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <ul style={{ listStyle: "none", margin: 0, padding: "12px 0 0", borderTop: line, display: "grid", gap: 10 }}>
        {choiceRules.map(({ title, text }) => (
          <li key={title} style={{ display: "grid", gridTemplateColumns: "20px minmax(0, 1fr)", gap: 8, alignItems: "start" }}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style={{ marginTop: 1 }}>
              <circle cx="10" cy="10" r="10" fill="var(--bi-color-success-surface)" />
              <path d="M5.5 10.2l3 3 6-6.4" fill="none" stroke="var(--bi-color-success-text-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ display: "grid", gap: 2 }}>
              <strong style={{ fontSize: "0.875rem", color: "var(--bi-color-success-text-accent)" }}>{title}</strong>
              <span style={{ fontSize: "0.8125rem", color: ink }}>{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </TextAndVisual>
  );
}

function JourneySlide() {
  const questions = [
    { q: "Hvor er jeg?", now: "Lenke til oversikten øverst", next: "Brødsmule med studieform, nivå og program" },
    { q: "Er dette heltid, deltid eller nett?", now: "Må utledes av siden", next: "Står i brødsmulen og i merkelappen" },
    { q: "Hva er rundt dette?", now: "Tre kort under «Relaterte studier»", next: "Alle studier i samme underkategori" },
    { q: "Hva er neste steg?", now: "Ingen", next: "Studieveien: bachelor, master, Ph.D." },
    { q: "Hva skiller dette fra lignende?", now: "Ingen", next: "Sammenligning, f.eks. Major in Finance mot Master in Finance" },
  ];
  return (
    <TextThenWide
      text={[
        "De fleste kommer ikke inn via forsiden. De søker, og lander på en programside. Da må siden svare på det en forside ellers svarer på: hvor er jeg, hva slags tilbud er dette, hva finnes rundt, og hva er neste steg.",
        "I dag svarer programsiden på ingen av dem utover en lenke øverst og tre relaterte kort. Brødsmule, studievei og relaterte studier fra samme fagområde gjør at den som lander på feil studium finner riktig, i stedet for å gå tilbake til søket.",
      ]}
    >
      <div style={{ display: "grid", gap: 0, border: line, borderRadius: "var(--bi-radius-large)", overflow: "hidden", background: "var(--bi-basic-white)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1.2fr) minmax(0, 1.5fr)", gap: 12, padding: "6px 12px", background: "var(--bi-primary-0)", fontSize: "0.75rem", fontWeight: 700, color: muted }}>
          <span>Brukerens spørsmål</span>
          <span>Programside i dag</span>
          <span>Programside i forslaget</span>
        </div>
        {questions.map(({ q, now, next }) => (
          <div key={q} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1.2fr) minmax(0, 1.5fr)", gap: 12, padding: "8px 12px", borderTop: line, fontSize: "0.875rem", alignItems: "start" }}>
            <strong>{q}</strong>
            <span style={{ color: now === "Ingen" ? "var(--bi-primary-80)" : muted }}>{now}</span>
            <span>{next}</span>
          </div>
        ))}
      </div>
    </TextThenWide>
  );
}

function SeoSlide() {
  const queries = [
    ["/bachelorstudier/finans/", "bachelor finans"],
    ["/masterstudier/finance/", "master finans"],
    ["/phd/finans/", "phd finans"],
    ["/bachelorstudier/markedsforing-…/markedsforing-pa-nett/", "markedsføring på nett"],
  ];
  return (
    <TextAndVisual
      text={[
        "Når fire sider heter «Finans», konkurrerer de om de samme søkene. Med nivå i H1 og tittel får hver side sin egen søkeintensjon. Det samme gjelder studieform: «bachelor på nett» er en annen søkeintensjon enn «bachelor», og får derfor en egen produktside.",
        "«Videreutdanning» er fortsatt ordet folk søker på, så H1 og tittel på Deltid beholder det («Videreutdanning på deltid»), selv om menyvalget heter Deltid. Brødsmuler og BreadcrumbList viser hierarkiet til søkemotorer, og duplikater slås sammen, så lenkekraften samles på én adresse.",
      ]}
    >
      <Caption>H1 «Finans» på fire sider</Caption>
      <div style={{ padding: "4px 8px", background: "var(--bi-primary-0)", border: "1px solid var(--bi-primary-10)", borderRadius: 5, fontSize: "0.8125rem", color: "var(--bi-primary-80)" }}>Alle fire svarer på «finans»</div>
      <div style={{ display: "flex", justifyContent: "center", transform: "rotate(90deg)", height: 14 }}>
        <ArrowRight />
      </div>
      <Caption>Med nivå og studieform i H1 og tittel</Caption>
      <div style={{ display: "grid", gap: 4 }}>
        {queries.map(([path, query]) => (
          <div key={path} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 8, alignItems: "center", padding: "3px 8px", background: "var(--bi-basic-white)", border: line, borderRadius: 5, fontSize: "0.75rem" }}>
            <span style={{ color: muted, overflowWrap: "anywhere" }}>{path}</span>
            <strong style={{ color: accent }}>«{query}»</strong>
          </div>
        ))}
      </div>
    </TextAndVisual>
  );
}

function HubSpokeSlide() {
  const spokes = ["Heltid", "Deltid", "Nettstudier", "Artikler", "Kurs for bedrifter", "Søknad og opptak"];
  return (
    <TextAndVisual
      text={[
        "En fagområdeside samler lenkekraft og fanger de bredere søkene. «Studere finans» og «økonomi og regnskap» har i dag ingen side i hierarkiet, bare en kampanjeside utenfor det.",
        "Fagområdesiden lenker ned til alle studieformer, og hver programside lenker opp igjen. Det er en vanlig måte å bygge faglig tyngde på: en bred side som programsidene støtter seg på, og som støtter dem tilbake.",
      ]}
    >
      <Caption>Fagområdeside og programsider lenker begge veier</Caption>
      <Panel style={{ display: "grid", gap: 8, padding: 10 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "6px 8px", borderRadius: "var(--bi-radius-medium)", background: accent, color: "#fff", fontSize: "0.8125rem", fontWeight: 700 }}>
          <AreaIcon area={areaNames.finans} height="0.9em" />
          {areaNames.finans}
        </div>
        <div style={{ textAlign: "center", color: muted, fontSize: "0.875rem", lineHeight: 1 }}>↕</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 4 }}>
          {spokes.map((spoke) => (
            <div key={spoke} style={{ padding: "4px 6px", textAlign: "center", borderRadius: 5, border: `1px solid ${accent}`, background: "var(--bi-primary-5)", fontSize: "0.75rem" }}>
              {spoke}
            </div>
          ))}
        </div>
      </Panel>
    </TextAndVisual>
  );
}

function MaintenanceSlide() {
  const rows = [
    { label: "Mapper for kurs", before: 9, after: 2 },
    { label: "Prinsipper i Videreutdanning", before: 5, after: 1 },
    { label: "Prinsipper i menyen", before: 6, after: 2 },
    { label: "Steder for et masterkurs", before: 4, after: 1 },
  ];
  return (
    <TextAndVisual
      text={[
        "I dag velger en redaktør mellom ni mapper under /kurs/ og fem prinsipper i Videreutdanning, og de velger ikke likt. Resultatet er tall bak adressen, store bokstaver, to sider om samme tema og merkelapper som varierer.",
        "Med en fast rekkefølge (studieform, nivå, så filtre) og én merkelapp-regel havner samme side på samme sted uansett hvem som oppretter den. Beslutningstreet i «Hvordan ser dette ut?» viser rekkefølgen.",
      ]}
    >
      <Caption>Antall valg en redaktør må velge mellom</Caption>
      <div style={{ display: "grid", gap: 8 }}>
        {rows.map(({ label, before, after }) => (
          <div key={label} style={{ display: "grid", gap: 2 }}>
            <span style={{ fontSize: "0.8125rem", fontWeight: 700 }}>{label}</span>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 40px", alignItems: "center", gap: 6 }}>
              <div style={{ display: "grid", gap: 2 }}>
                <div style={{ height: 8, borderRadius: 3, background: "var(--bi-primary-20)", width: `${(before / 9) * 100}%` }} />
                <div style={{ height: 8, borderRadius: 3, background: accent, width: `${(after / 9) * 100}%`, minWidth: 6 }} />
              </div>
              <span style={{ fontSize: "0.75rem", color: muted }}>
                {before} → {after}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, fontSize: "0.6875rem", color: muted }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--bi-primary-20)" }} />I dag
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: accent }} />
          Foreslått
        </span>
      </div>
    </TextAndVisual>
  );
}

function ConnectionSlide() {
  const uses = [
    { label: "Fagområdesider", text: "Ni sider med underkategorier, på tvers av studieform" },
    { label: "Filtre", text: "Fagområde på alle lister og i søket" },
    { label: "Programdata", text: "Som tema (about) i schema" },
    { label: "Fagområdequiz", text: "Samme ni områder" },
  ];
  return (
    <TextAndVisual
      text={[
        "Informasjonsarkitekturen er bygget på fagområdeforslaget. Det gir allerede alle studier og kurs ett hovedfagområde og en underkategori, og de samme ni fagområdene brukes på fagområdesidene, i filtre og som tema i programdata.",
        "Dermed er det én inndeling for fag overalt, ved siden av treet for studieform og nivå. Regelen «ett hovedfagområde» blir regelen «ett hjem»: hovedfagområdet avgjør hvor tilbudet listes først, og ekstra fagområder gir lenker.",
      ]}
    >
      <Panel style={{ display: "grid", gap: 6, padding: 10 }}>
        <div>
          <Tag color={accent} solid>
            Fagområdeforslaget
          </Tag>
        </div>
        <div style={{ fontSize: "0.8125rem", color: ink }}>Ni fagområder og underkategorier, ett hovedfagområde per studie og kurs</div>
      </Panel>
      <div style={{ display: "flex", justifyContent: "center", transform: "rotate(90deg)", height: 14 }}>
        <ArrowRight />
      </div>
      <div style={{ display: "grid", gap: 4 }}>
        {uses.map(({ label, text }) => (
          <div key={label} style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.4fr)", gap: 8, padding: "4px 8px", background: "var(--bi-basic-white)", border: line, borderRadius: 5, fontSize: "0.8125rem" }}>
            <strong>{label}</strong>
            <span style={{ color: muted }}>{text}</span>
          </div>
        ))}
      </div>
    </TextAndVisual>
  );
}

function KeepLevelUrlsSlide() {
  const options = ["Beholde adressen", "Ny adresse med 301", "Begge sider ute"];
  const criteria: { criterion: string; verdicts: Verdict[] }[] = [
    { criterion: "Beholder rangering og klikk fra første dag", verdicts: ["yes", "partly", "no"] },
    { criterion: "Bare én side per nivå", verdicts: ["yes", "yes", "no"] },
    { criterion: "Ingen omdirigeringer å vedlikeholde", verdicts: ["yes", "no", "yes"] },
    { criterion: "Samme regel som for programsidene", verdicts: ["yes", "no", "no"] },
    { criterion: "Adressen viser studieformen", verdicts: ["no", "yes", "partly"] },
  ];
  const cell = { padding: "7px 10px", borderTop: line, textAlign: "left", verticalAlign: "middle", fontSize: "0.8125rem" } as const;
  return (
    <TextAndVisual
      text={[
        "/masterstudier/ og /bachelorstudier/ er blant de sterkeste inngangene til Studier og kurs, med 6 093 og 3 638 klikk fra søk siste 12 måneder. Google kjenner dem, og mange sider lenker til dem.",
        "Lages en ny nivåside ved siden av, får samme søk to sider med nesten samme innhold. Google må velge én, kan bytte mellom dem, og lenkene deles på to. Begge rangerer da svakere enn én side ville gjort.",
        "Ved å beholde adressene er det bare én side per nivå, uten omdirigeringer og uten en periode der rangeringen må bygges opp igjen. Det er samme regel som for programsidene: adressen beholdes, og brødsmulen viser plassen i treet. Hvis programsidene en gang flyttes, kan nivåsidene flyttes samtidig med 301.",
      ]}
    >
      <Caption>Tre måter å lage nivåsider under Heltid på</Caption>
      <div style={{ border: line, borderRadius: "var(--bi-radius-large)", overflow: "hidden", background: "var(--bi-color-primary-surface-subtle)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed", color: "var(--bi-color-primary-text)" }}>
          <caption data-ppt-hide style={{ captionSide: "bottom", padding: "6px 10px", borderTop: line, textAlign: "left", fontSize: "0.75rem", color: muted }}>
            Klikk fra Dentsus presentasjon (Google Search Console, siste 12 måneder).
          </caption>
          <colgroup>
            <col style={{ width: "40%" }} />
            <col style={{ width: "20%" }} />
            <col style={{ width: "20%" }} />
            <col style={{ width: "20%" }} />
          </colgroup>
          <thead style={{ background: "var(--bi-color-primary-background)" }}>
            <tr>
              <th scope="col" style={{ ...cell, borderTop: "none" }}>
                <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Kriterium</span>
              </th>
              {options.map((option, index) => (
                <th key={option} scope="col" style={{ ...cell, borderTop: "none", fontWeight: 700, background: index === 0 ? "var(--bi-color-primary-surface)" : undefined, color: index === 0 ? "var(--bi-color-primary-text-accent)" : undefined }}>
                  {option}
                  {index === 0 && <div style={{ fontSize: "0.6875rem", fontWeight: 700 }}>Valgt</div>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {criteria.map(({ criterion, verdicts }) => (
              <tr key={criterion}>
                <th scope="row" style={{ ...cell, fontWeight: 400 }}>
                  {criterion}
                </th>
                {verdicts.map((verdict, index) => (
                  <td key={options[index]} style={{ ...cell, background: index === 0 ? "var(--bi-color-primary-surface)" : undefined }}>
                    <VerdictMark verdict={verdict} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TextAndVisual>
  );
}

function FurtherEducationSlide() {
  const offers: { offer: string; requires: Verdict; place: string }[] = [
    { offer: "Kurs på masternivå", requires: "yes", place: "Deltid og Videreutdanning" },
    { offer: "Mastergrader på deltid", requires: "yes", place: "Deltid og Videreutdanning" },
    { offer: "Kurs for bedrifter", requires: "partly", place: "Deltid" },
    { offer: "Kurs på bachelornivå", requires: "no", place: "Deltid" },
    { offer: "Bachelorgrader på deltid", requires: "no", place: "Deltid" },
  ];
  const cell = { padding: "7px 10px", borderTop: line, textAlign: "left", verticalAlign: "middle", fontSize: "0.8125rem" } as const;
  return (
    <TextAndVisual
      text={[
        "Videreutdanning bygger videre på en utdanning man har fra før. Kurs på bachelornivå og bachelorgrader på deltid krever ingen høyere utdanning, så de er ikke videreutdanning, selv om de i dag står under /videreutdanning/.",
        "Når alt som tas ved siden av jobb kalles videreutdanning, kan den som ikke har studert før tro at tilbudene ikke er for dem. Den som har en mastergrad, må lete gjennom kurs de ikke kan bruke.",
        "Derfor deles det i to. Deltid samler alt som tas ved siden av jobb, med og uten utdanning fra før. Samlesiden Videreutdanning viser bare kurs på masternivå og mastergrader på deltid, og lenker til Deltid for resten.",
        "Søket bevares fordi /studier-og-kurs/videreutdanning/ beholder adressen. Siden har allerede rangeringen på «videreutdanning» (1 000 i søkevolum), og lenkene som peker dit, fortsetter å virke uten omdirigering. Når siden bare viser videreutdanning, passer innholdet bedre til det folk søker etter.",
        "Strukturen blir tydeligere fordi hvert tilbud har ett hjem i treet, under Deltid. Videreutdanning er en snarvei som lenker til programsidene, ikke en egen gren som eier dem. Deltid og Videreutdanning svarer på ulike søk, «deltid» og «videreutdanning», så de konkurrerer ikke med hverandre.",
      ]}
    >
      <Caption>Hva er videreutdanning?</Caption>
      <div style={{ border: line, borderRadius: "var(--bi-radius-large)", overflow: "hidden", background: "var(--bi-color-primary-surface-subtle)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed", color: "var(--bi-color-primary-text)" }}>
          <caption style={{ captionSide: "bottom", padding: "6px 10px", borderTop: line, textAlign: "left", fontSize: "0.75rem", color: muted }}>
            Kurs for bedrifter varierer: noen krever utdanning fra før, andre ikke. De ligger under Deltid, og de som krever det, kan også vises på Videreutdanning.
          </caption>
          <colgroup>
            <col style={{ width: "36%" }} />
            <col style={{ width: "28%" }} />
            <col style={{ width: "36%" }} />
          </colgroup>
          <thead style={{ background: "var(--bi-color-primary-background)" }}>
            <tr>
              <th scope="col" style={{ ...cell, borderTop: "none", fontWeight: 700 }}>Tilbud</th>
              <th scope="col" style={{ ...cell, borderTop: "none", fontWeight: 700 }}>Krever høyere utdanning fra før</th>
              <th scope="col" style={{ ...cell, borderTop: "none", fontWeight: 700 }}>Hvor det ligger</th>
            </tr>
          </thead>
          <tbody>
            {offers.map(({ offer, requires, place }) => (
              <tr key={offer}>
                <th scope="row" style={{ ...cell, fontWeight: 400 }}>{offer}</th>
                <td style={cell}><VerdictMark verdict={requires} /></td>
                <td style={{ ...cell, fontWeight: requires === "yes" ? 700 : 400 }}>{place}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 8, marginTop: 10 }}>
        {furtherEducationGains.map(({ heading, items }) => (
          <Panel key={heading} style={{ display: "grid", gap: 6, alignContent: "start" }}>
            <Caption>{heading}</Caption>
            {items.map((item) => (
              <div key={item} style={{ display: "flex", gap: 6, alignItems: "flex-start", fontSize: "0.8125rem", color: "var(--bi-color-primary-text)" }}>
                <CheckmarkSmallIcon aria-hidden="true" style={{ flex: "none" }} />
                <span>{item}</span>
              </div>
            ))}
          </Panel>
        ))}
      </div>
    </TextAndVisual>
  );
}

const furtherEducationGains = [
  { heading: "Søket bevares", items: ["Samme adresse, ingen 301", "Rangeringen på «videreutdanning» beholdes", "Innholdet passer bedre til søket"] },
  { heading: "Tydeligere struktur", items: ["Ett hjem per tilbud, under Deltid", "Videreutdanning lenker, men eier ikke", "Deltid og Videreutdanning svarer på ulike søk"] },
];





/** Om adressene til Heltid › Bachelor og Heltid › Master bør følge brødsmulestien, med fordeler og ulemper og når et bytte koster minst. */
const urlOptions: { title: string; example: string; chosen?: boolean; pros: string[]; cons: string[] }[] = [
  {
    title: "Beholde adressene",
    example: "/studier-og-kurs/bachelorstudier/finans/",
    chosen: true,
    pros: [
      "Rangering og klikk beholdes. Bachelorstudier og Masterstudier har 83 008 og 27 461 klikk fra søk i året, i snitt rundt 6 900 og 2 300 i måneden",
      "Ingen periode der treffene svinger mens Google henter nye adresser",
      "Ingen omdirigeringer, og ingen lenker fra andre nettsteder, annonser eller trykksaker som må oppdateres",
      "Kortere adresser, med «bachelorstudier» og «masterstudier» som er ordene folk søker på. Dentsu beholder også /bachelorstudier/: «Studier (fagnivå)» er en kolonne i diagrammet deres, ikke en mappe i adressen",
    ],
    cons: [
      "To regler: Deltid og Nettstudier følger brødsmulestien, Heltid er unntaket",
      "Flyttes sidene senere, er jobben den samme, men flere lenker peker da til de gamle adressene",
    ],
  },
  {
    title: "Adressen følger brødsmulestien",
    example: "/studier-og-kurs/heltid/bachelorstudier/finans/",
    pros: [
      "Én regel for alle sider: adressen viser plassen i treet, og redaktørene ser av brødsmulestien hvor en ny side skal ligge",
      "Studieformen står i adressen, også der Google viser adressen i stedet for brødsmulestien",
      "Heltid, Deltid og Nettstudier får hver sin mappe, som kan følges for seg i Search Console og Analytics",
      "Bachelor ligger like mange klikk fra forsiden som i dag. Antall mapper i adressen teller ikke i seg selv, det gjør hvor mange klikk siden ligger fra forsiden og hvor mange lenker som peker til den. Rangeringen skal derfor finne tilbake til samme nivå",
    ],
    cons: [
      "2 nivåsider og 44 programsider på heltid får 301. Omdirigeringene må ligge der for godt",
      "Treffene svinger mens Google henter de nye adressene, også for de sterkeste inngangene. Google oppgir at det for et middels stort nettsted kan ta noen uker før de fleste sidene er flyttet",
      "Varig tap hvis omdirigeringer mangler eller går i kjede, eller interne lenker og sitemap ikke oppdateres. Endres titler og innhold samtidig, er det vanskelig å se hva som gir et fall",
      "Hvor mye som tapes i overgangen, kan ikke beregnes uten klikk per måned",
      "Lengre adresser, med ett nivå mer enn i dag og i Dentsus forslag",
    ],
  },
];

/** Søknadsfristene på bi.no, og når et bytte koster minst. */
const yearMarks = [
  { month: 2, label: "1. mars", text: "Prioritert frist master" },
  { month: 3.5, label: "15. april", text: "Prioritert frist bachelor" },
  { month: 7, label: "August", text: "Studiestart" },
];
const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

function OptionList({ items, good }: { items: string[]; good: boolean }) {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      {items.map((item) => (
        <div key={item} style={{ display: "grid", gridTemplateColumns: "22px minmax(0, 1fr)", alignItems: "start", gap: 8, fontSize: "0.8125rem", color: ink }}>
          <VerdictMark verdict={good ? "yes" : "no"} />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function BreadcrumbUrlSlide() {
  return (
    <TextThenWide
      text={[
        "Brødsmulestien sier Studier og kurs › Heltid › Bachelor, men adressen er /bachelorstudier/. Det samme gjelder Master. Gradene på deltid, som Executive MBA og Master of Management, flyttes uansett til /deltid/grader-og-spesialiseringer/. Spørsmålet gjelder bare heltid: skal adressene der også følge brødsmulestien, slik Deltid og Nettstudier gjør?",
        "Søkemotorene leser brødsmulestien fra BreadcrumbList, så plassen i treet når fram selv om adressen ikke viser den. Det at adressen og brødsmulestien er like, er derfor mest en fordel for brukerne og redaktørene. For søk betyr det lite, så lenge adressen ikke endres.",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 12 }}>
        {urlOptions.map(({ title, example, chosen, pros, cons }) => (
          <Panel key={title} style={{ display: "grid", gap: 10, alignContent: "start", background: chosen ? "var(--bi-color-primary-surface)" : "var(--bi-color-primary-surface-subtle)", borderColor: chosen ? "var(--bi-color-primary-stroke-subtle)" : undefined }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <strong style={{ fontSize: "0.9375rem", color: chosen ? "var(--bi-color-primary-text-accent)" : ink }}>{title}</strong>
              {chosen && <Tag color={accent} solid>Anbefalt nå</Tag>}
            </div>
            <code style={{ fontSize: "0.75rem", color: muted, overflowWrap: "anywhere" }}>{example}</code>
            <Caption>Fordeler</Caption>
            <OptionList items={pros} good />
            <Caption>Ulemper</Caption>
            <OptionList items={cons} good={false} />
          </Panel>
        ))}
      </div>
      <Panel style={{ display: "grid", gap: 10 }}>
        <strong style={{ fontSize: "0.9375rem", color: ink }}>Når koster et bytte minst?</strong>
        <div style={{ position: "relative", height: 64 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 22, display: "grid", gridTemplateColumns: "repeat(12, 1fr)", border: line, borderRadius: "var(--bi-radius-medium)", overflow: "hidden" }}>
            {months.map((month, index) => (
              <span key={index} style={{ padding: "2px 0", textAlign: "center", fontSize: "0.6875rem", color: muted, background: index >= 8 && index <= 10 ? "var(--bi-color-success-surface)" : index <= 3 ? "var(--bi-color-warning-surface)" : undefined, borderLeft: index ? line : undefined }}>
                {month}
              </span>
            ))}
          </div>
          {yearMarks.map(({ month, label, text }) => (
            <div key={label} style={{ position: "absolute", left: `${(month / 12) * 100}%`, top: 0, height: 48, borderLeft: `2px solid ${accent}` }}>
              <span style={{ position: "absolute", top: 0, left: 4, whiteSpace: "nowrap", fontSize: "0.6875rem", fontWeight: 700, color: accent }}>{label}</span>
              <span style={{ position: "absolute", top: 46, left: 4, whiteSpace: "nowrap", fontSize: "0.6875rem", color: muted }}>{text}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gap: 4, fontSize: "0.8125rem", color: ink }}>
          <span>Fram mot fristene 1. mars og 15. april velger søkerne studium, så da koster et fall i rangeringen mest (gult). Etter fristene behandles søknader fortløpende så lenge det er plass, så våren og sommeren er heller ikke rolig.</span>
          <span>Etter studiestart i august er årets opptak ferdig, og det er lengst til neste frist. September til november (grønt) gir også tid til at rangeringen setter seg før neste søknadsperiode. Vi har ikke klikk per måned, så vinduet bør bekreftes i Search Console før dato settes.</span>
          <span>Flyttes adressene, bør det skje i samme vindu som kursene flyttes, så nettstedet bare går gjennom én omlegging.</span>
        </div>
      </Panel>
    </TextThenWide>
  );
}

const seoNavRows = [
  {
    element: "Tittel",
    search: "Vises som overskrift i søkeresultatet. Bærer ordene folk søker på, med nivå og studieform.",
    nav: "Navnet på fanen i nettleseren.",
    example: "Master og bachelor på deltid – grader og spesialiseringer | BI",
  },
  {
    element: "H1",
    search: "Sterkt signal om hva siden handler om. Nivå og studieform skiller den fra like sider.",
    nav: "Bekrefter at brukeren kom riktig. Samme navn som menyvalget og brødsmulen.",
    example: "Grader og spesialiseringer på deltid",
  },
  {
    element: "Mellomoverskrifter",
    search: "Dekker flere søk på én side, så det ikke trengs egne sider som konkurrerer.",
    nav: "Deler lange lister i grupper brukeren kan skanne.",
    example: "Mastergrader på deltid · Bachelor på deltid",
  },
  {
    element: "Adresse",
    search: "Svakt signal. Det viktigste er at den står stille, fordi en ny adresse må bygge opp rangeringen igjen.",
    nav: "Viser hvor siden ligger, og kan leses og deles.",
    example: "/studier-og-kurs/deltid/grader-og-spesialiseringer/",
  },
  {
    element: "Brødsmule",
    search: "BreadcrumbList viser hierarkiet og kan vises i søkeresultatet i stedet for adressen.",
    nav: "Viser hvor brukeren er, og gir veien ett nivå opp.",
    example: "Studier og kurs › Deltid › Grader og spesialiseringer",
  },
  {
    element: "Menyvalg",
    search: "Interne lenker med tydelig lenketekst samler lenkekraft på én side.",
    nav: "Kort navn som skiller valgene fra hverandre.",
    example: "Grader og spesialiseringer",
  },
];

function SeoNavigationSlide() {
  const cell = { padding: "8px 10px", borderTop: line, fontSize: "0.8125rem", color: ink } as const;
  const head = { padding: "6px 10px", fontSize: "0.75rem", fontWeight: 700, color: muted } as const;
  return (
    <TextThenWide
      text={[
        "Menyvalg, brødsmule og H1 bruker samme navn, så brukeren kjenner igjen hvor hen er. Tittelen og H1 legger til det folk søker på, som nivå og studieform, uten at menyen blir lang.",
        "Hver søkeintensjon får én side. Det som ligner, samles med mellomoverskrifter i stedet for egne sider som konkurrerer. Adressen følger strukturen, men endres bare når gevinsten er større enn tapet av rangering.",
      ]}
    >
      <div data-ppt-static style={{ display: "grid", gridTemplateColumns: "150px minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.1fr)", background: "var(--bi-basic-white)", border: line, borderRadius: "var(--bi-radius-medium)", overflow: "hidden" }}>
        <span style={head}>Element</span>
        <span style={head}>For søk</span>
        <span style={head}>For navigasjon</span>
        <span style={head}>Eksempel: Grader og spesialiseringer</span>
        {seoNavRows.map(({ element, search, nav, example }) => (
          <div key={element} style={{ display: "contents" }}>
            <strong style={{ ...cell, color: accent }}>{element}</strong>
            <span style={cell}>{search}</span>
            <span style={cell}>{nav}</span>
            <span style={{ ...cell, color: muted, overflowWrap: "anywhere" }}>{example}</span>
          </div>
        ))}
      </div>
    </TextThenWide>
  );
}

const whySlides: Record<number, () => React.ReactElement> = {
  1: StudyFormMattersSlide,
  2: FunnelSlide,
  3: JourneySlide,
  4: SeoSlide,
  5: HubSpokeSlide,
  6: MaintenanceSlide,
  7: ConnectionSlide,
  8: KeepLevelUrlsSlide,
  9: FurtherEducationSlide,
  10: BreadcrumbUrlSlide,
  11: SeoNavigationSlide,
};

export function IaWhy({ only }: { only: number }) {
  const Slide = whySlides[only];
  return <Slide />;
}
