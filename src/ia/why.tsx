import { AreaIcon } from "../areaIcons";
import { areaNames } from "./data";
import { ArrowRight, Caption, Panel, Tag, TextAndVisual, TextThenWide, accent, ink, line, muted } from "./ui";

function StudyFormSlide() {
  const rows = [
    { what: "Tid", heltid: "Som en vanlig arbeidsuke, ofte 35–40 timer", deltid: "Ofte 15–20 timer, ved siden av jobb" },
    { what: "Finansiering", heltid: "Lån og stipend fra Lånekassen", deltid: "Egen side: «Finansiering av deltidsutdanning»" },
    { what: "Søknad", heltid: "Egen side: «Hvordan søke studieplass heltid»", deltid: "Egen side: «Hvordan søke studieplass deltid»" },
    { what: "Oppstart", heltid: "Prioriterte søknadsfrister for bachelor og master", deltid: "Høst og vår, og man kan søke gjennom hele året" },
  ];
  return (
    <TextThenWide
      text={[
        "Studieform er det første som skiller tilbudene på de tingene som betyr mest for den som skal velge: hvor mye tid det krever, hvordan det finansieres, hvordan man søker og når man starter. BI skiller dem allerede i teksten og i støttesidene, bare ikke i strukturen.",
        "Det gjør studieform til et valg som teller. Den som har valgt deltid trenger ikke lenger vurdere heltid, og trenger heller ikke gå gjennom lister der de to er blandet.",
      ]}
    >
      <div style={{ border: line, borderRadius: 8, overflow: "hidden", background: "var(--bi-basic-white)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.7fr) minmax(0, 1.5fr) minmax(0, 1.5fr)", gap: 12, padding: "6px 12px", background: "var(--bi-neutral-10)", fontSize: "0.75rem", fontWeight: 700, color: muted }}>
          <span />
          <span>Heltid</span>
          <span>Deltid</span>
        </div>
        {rows.map(({ what, heltid, deltid }) => (
          <div key={what} style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.7fr) minmax(0, 1.5fr) minmax(0, 1.5fr)", gap: 12, padding: "8px 12px", borderTop: line, alignItems: "start", fontSize: "0.875rem" }}>
            <strong>{what}</strong>
            <span>{heltid}</span>
            <span>{deltid}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: "0.75rem", color: muted }}>Kilde: bi.no, sidene Nettstudier, Bachelorstudier, Videreutdanning og Hvordan søke studieplass.</div>
    </TextThenWide>
  );
}

function FunnelSlide() {
  const now = [
    ["Videreutdanning", "Helseledelse"],
    ["Videreutdanning", "Masternivå"],
    ["Masterstudier", "i kombinasjon med jobb"],
  ];
  return (
    <TextAndVisual
      text={[
        "Tenk på en leder i helsevesenet som vil ta et masterkurs ved siden av jobb, slik forslagene i presentasjonen beskriver brukerne («jobber som sykepleier fra 9–4»). I dag finnes minst tre veier, og de gir ulike svar.",
        "I forslaget er det én vei. Hvert valg fjerner alternativer: først studieform, så nivå, og så filtre for det som gjenstår. Brukeren trenger ikke vite hvordan BI har delt opp tilbudene for å komme frem.",
      ]}
    >
      <Caption>I dag: tre veier</Caption>
      <div style={{ display: "grid", gap: 4 }}>
        {now.map(([first, second]) => (
          <div key={`${first}-${second}`} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, padding: "4px 8px", background: "var(--bi-neutral-10)", border: "1px solid #c8d1db", borderRadius: 5, fontSize: "0.8125rem", color: "#475e75" }}>
            {first} <ArrowRight size={16} color="#6b7a8a" /> {second}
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
      <div style={{ display: "grid", gap: 0, border: line, borderRadius: 8, overflow: "hidden", background: "var(--bi-basic-white)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1.2fr) minmax(0, 1.5fr)", gap: 12, padding: "6px 12px", background: "var(--bi-neutral-10)", fontSize: "0.75rem", fontWeight: 700, color: muted }}>
          <span>Brukerens spørsmål</span>
          <span>Programside i dag</span>
          <span>Programside i forslaget</span>
        </div>
        {questions.map(({ q, now, next }) => (
          <div key={q} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1.2fr) minmax(0, 1.5fr)", gap: 12, padding: "8px 12px", borderTop: line, fontSize: "0.875rem", alignItems: "start" }}>
            <strong>{q}</strong>
            <span style={{ color: now === "Ingen" ? "#475e75" : muted }}>{now}</span>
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
      <div style={{ padding: "4px 8px", background: "var(--bi-neutral-10)", border: "1px solid #c8d1db", borderRadius: 5, fontSize: "0.8125rem", color: "#475e75" }}>Alle fire svarer på «finans»</div>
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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "6px 8px", borderRadius: 6, background: accent, color: "#fff", fontSize: "0.8125rem", fontWeight: 700 }}>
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
                <div style={{ height: 8, borderRadius: 3, background: "#9fb0c2", width: `${(before / 9) * 100}%` }} />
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
          <span style={{ width: 8, height: 8, borderRadius: 2, background: "#9fb0c2" }} />I dag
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

const whySlides: Record<number, () => React.ReactElement> = {
  1: StudyFormSlide,
  2: FunnelSlide,
  3: JourneySlide,
  4: SeoSlide,
  5: HubSpokeSlide,
  6: MaintenanceSlide,
  7: ConnectionSlide,
};

export function IaWhy({ only }: { only: number }) {
  const Slide = whySlides[only];
  return <Slide />;
}
