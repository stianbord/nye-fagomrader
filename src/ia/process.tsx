import type { ReactNode } from "react";
import { CheckmarkSmallIcon, CrossThickSmallIcon, SubtractSmallIcon, WarningIcon } from "@bi-digital/icons";
import alternativeImage from "../assets/alternativ-struktur.webp";
import currentImage from "../assets/struktur.jpg";
import { areaNames, areaSlug } from "./data";
import { Caption, Code, ImageWithText, Panel, TextAndVisual, TextThenWide, line, mono, muted } from "./ui";

/**
 * Dentsu forslag: vurdering av Dentsus strukturforslag («Hele strukturen på én side»),
 * sammenlignet med det nåværende forslaget (studieform først: Heltid, Deltid, Nettstudier).
 */

export type Verdict = "yes" | "partly" | "no";

/**
 * Designsystemet har bare en tykk variant av krysset (CrossThickSmallIcon). Haken og streken
 * får like tykke linjer med en strek rundt formen.
 */
const thick = { stroke: "currentColor", strokeWidth: 1, strokeLinejoin: "round" } as const;

const verdictStyle: Record<Verdict, { label: string; background: string; color: string; icon: ReactNode }> = {
  yes: { label: "Ja", background: "var(--bi-color-success-fill)", color: "var(--bi-color-success-on-fill)", icon: <CheckmarkSmallIcon aria-hidden="true" {...thick} /> },
  partly: { label: "Delvis", background: "var(--bi-color-warning-fill)", color: "var(--bi-color-warning-on-fill)", icon: <SubtractSmallIcon aria-hidden="true" {...thick} /> },
  no: { label: "Nei", background: "var(--bi-color-alert-fill)", color: "var(--bi-color-alert-on-fill)", icon: <CrossThickSmallIcon aria-hidden="true" /> },
};

const verdictOrder: Record<Verdict, number> = { yes: 0, partly: 1, no: 2 };

const srOnly = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;

export function VerdictMark({ verdict }: { verdict: Verdict }) {
  const { label, background, color, icon } = verdictStyle[verdict];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none", width: 22, height: 22, borderRadius: "50%", background, color, fontSize: 16 }}>
      {icon}
      <span style={srOnly}>{label}</span>
    </span>
  );
}

/** Kolonneoverskrifter for de to forslagene, brukt i tabellene under. */
const proposals = { current: "Nåværende forslag", alternative: "Dentsu forslag" };

const tableFrame = { border: line, borderRadius: "var(--bi-radius-large)", overflow: "hidden", background: "var(--bi-color-primary-surface-subtle)" } as const;
const headCell = { padding: "8px 12px", textAlign: "left", fontSize: "0.8125rem", fontWeight: 700, color: "var(--bi-color-primary-text)" } as const;
const bodyCell = { padding: "8px 12px", borderTop: line, verticalAlign: "top", textAlign: "left", fontSize: "0.875rem", color: "var(--bi-color-primary-text)" } as const;

function AlternativeSlide() {
  return (
    <ImageWithText
      src={alternativeImage}
      ratio={2000 / 1021}
      pageWidth={1100}
      stacked
      alt="Dentsus forslag: bi.no/studier-og-kurs/ deler seg i Studier (fagnivå), Kurs, Innganger (samlesider) og Temasider"
      text={[
        "Dentsus forslag deler Studier og kurs i fire grener: Studier etter nivå, Kurs med nivå som filter, Innganger som samlesider for nettstudier, videreutdanning og årsstudium, og Temasider.",
        "Prinsippet er at hvert tilbud har bare én adresse, og at samlesidene lenker til tilbudene. Det er det samme prinsippet som i det nåværende forslaget. Forskjellen er hva som får egne innganger: studieform, campus, engelsk og fagområder har ingen plass i treet.",
      ]}
    />
  );
}

function EntriesSlide() {
  const rows = [
    { kind: "Studieform", current: { count: 3, pages: "Heltid, Deltid, Nettstudier" }, alternative: { count: 1, pages: "Bare /nettstudier/, som samleside" } },
    { kind: "Nivå", current: { count: 11, pages: "Fire under Heltid, fire under Deltid og tre under Nettstudier" }, alternative: { count: 6, pages: "Bachelor, master, ph.d., årsstudium, kurs og bachelor på nett" } },
    { kind: "Videreutdanning", current: { count: 1, pages: "Samleside" }, alternative: { count: 1, pages: "Samleside" } },
    { kind: "Campus", current: { count: 1, pages: "Samleside: Oslo, Bergen, Trondheim, Stavanger" }, alternative: { count: 0, pages: "Ingen" } },
    { kind: "Engelsk", current: { count: 1, pages: "Samleside: Studere på engelsk" }, alternative: { count: 0, pages: "Ingen" } },
    { kind: "Fagområder", current: { count: 10, pages: "Samleside og ni fagområdesider med underkategorier" }, alternative: { count: 0, pages: "Ingen" } },
    { kind: "Temasider", current: { count: 0, pages: "Ingen. Innholdet går inn i fagområdesidene." }, alternative: { count: 2, pages: "Studere markedsføring, Studere økonomi" } },
  ];
  const total = (key: "current" | "alternative") => rows.reduce((sum, row) => sum + row[key].count, 0);
  const countCell = (count: number, pages: string, highlight: boolean) => (
    <td style={{ ...bodyCell, background: highlight ? "var(--bi-color-alert-surface)" : undefined }}>
      <div style={{ display: "grid", gridTemplateColumns: "28px minmax(0, 1fr)", alignItems: "baseline", gap: 8 }}>
        <strong style={{ fontSize: "1rem" }}>{count}</strong>
        <span style={{ fontSize: "0.8125rem", color: muted }}>{pages}</span>
      </div>
    </td>
  );
  return (
    <TextThenWide
      text={[
        `Det nåværende forslaget har ${total("current")} sider som kan være en inngang fra søk eller meny, i tillegg til programsidene. Alternativet har ${total("alternative")}. Hver inngang er en side som kan rangere på det folk søker etter, og en vei inn for den som ikke vet nøyaktig hva tilbudet heter.`,
        "Forskjellen ligger nesten bare i det Dentsus forslag mangler: studieform, campus, engelsk og fagområder.",
      ]}
    >
      {/* Tabell og fotnote holdes samlet, så PPT-visningen ikke deler dem på to sider. */}
      <div style={{ display: "grid", gap: 8 }}>
        <div style={tableFrame}>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
            <colgroup>
              <col style={{ width: "22%" }} />
              <col style={{ width: "39%" }} />
              <col style={{ width: "39%" }} />
            </colgroup>
            <thead style={{ background: "var(--bi-color-primary-background)" }}>
              <tr>
                <th scope="col" style={headCell}>
                  Inngang
                </th>
                <th scope="col" style={headCell}>
                  {proposals.current}
                </th>
                <th scope="col" style={headCell}>
                  {proposals.alternative}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ kind, current, alternative }) => (
                <tr key={kind}>
                  <th scope="row" style={{ ...bodyCell, fontWeight: 700 }}>
                    {kind}
                  </th>
                  {countCell(current.count, current.pages, false)}
                  {countCell(alternative.count, alternative.pages, alternative.count < current.count)}
                </tr>
              ))}
              <tr style={{ background: "var(--bi-color-primary-background)" }}>
                <th scope="row" style={{ ...bodyCell, fontWeight: 700 }}>
                  Sum
                </th>
                <td style={{ ...bodyCell, fontWeight: 700, fontSize: "1rem" }}>{total("current")}</td>
                <td style={{ ...bodyCell, fontWeight: 700, fontSize: "1rem" }}>{total("alternative")}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>Telt fra de to strukturbildene. Programsidene er ikke med, siden de er like i begge forslagene.</div>
      </div>
    </TextThenWide>
  );
}

function SearchTermsSlide() {
  /** Søkevolumene er hentet fra Dentsus presentasjon. «–» betyr at Dentsu ikke har oppgitt tall. */
  const terms: { term: string; volume: string; current: Verdict; alternative: Verdict; note: string }[] = [
    { term: "bachelor, master, ph.d.", volume: "4 400", current: "yes", alternative: "yes", note: "Egne samlesider i begge. Volumet gjelder «bachelor»." },
    { term: "videreutdanning", volume: "1 000", current: "yes", alternative: "yes", note: "Samleside i begge" },
    { term: "kurs, deltidskurs, nettkurs", volume: "–", current: "yes", alternative: "partly", note: "Én samleside for alle kurs, uten egne sider for kurs på deltid og på nett" },
    { term: "årsstudium, årsstudium på nett", volume: "2 470", current: "yes", alternative: "partly", note: "Én samleside, uten egne sider for årsstudium på nett og på campus" },
    { term: "nettstudier, studere på nett", volume: "3 600", current: "yes", alternative: "partly", note: "Bare en samleside, uten egne produktsider. BI er nr. 12 i dag." },
    { term: "studere økonomi, studere hr, studere markedsføring", volume: "260 / 170 / 50", current: "yes", alternative: "partly", note: "Bare økonomi og markedsføring har temasider, ikke HR og de andre fagområdene" },
    { term: "deltidsstudier, deltid ved siden av jobb", volume: "390", current: "yes", alternative: "no", note: "Åpent spørsmål hos Dentsu. Rangerer i dag på plass 6." },
    { term: "heltid", volume: "–", current: "yes", alternative: "no", note: "Finnes ikke i treet" },
    { term: "studere i Oslo, Bergen, Trondheim, Stavanger", volume: "–", current: "yes", alternative: "no", note: "Ingen campusside" },
    { term: "studere på engelsk, English programmes", volume: "–", current: "yes", alternative: "no", note: "Ingen side for engelskspråklige tilbud" },
    { term: "kurs for bedrifter", volume: "–", current: "yes", alternative: "no", note: "Plasseringen er ikke avklart hos Dentsu" },
  ];
  return (
    <TextThenWide
      text={[
        "Folk søker sjelden på navnet til et program. De søker på det som betyr noe for dem: om de kan studere ved siden av jobb, på nett eller i byen de bor i, og hvilket fag de vil lære mer om.",
        "Dentsus forslag dekker de største generelle søkene: «bachelor» (4 400), «nettstudier» (3 600) og «årsstudium» (2 470). Men «deltidsstudier» (390) og «studere hr» (170) får ingen egen side, og for heltid, campus og engelsk har Dentsu ikke oppgitt tall. Da må programsidene alene ta disse søkene, og det er vanskelig for en enkelt programside å rangere på et bredt ord.",
      ]}
    >
      {/* Tabell og fotnote holdes samlet, så PPT-visningen ikke deler dem på to sider. */}
      <div style={tableFrame}>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
          <caption data-ppt-hide style={{ captionSide: "bottom", padding: "8px 12px", borderTop: line, textAlign: "left", fontSize: "0.75rem", color: muted }}>
            Søkevolum fra Dentsus presentasjon (Accuranker, 10.09.2026). «–» betyr at tallet ikke er oppgitt. Haken betyr at forslaget har en egen side som svarer på søket.
          </caption>
          <colgroup>
            <col style={{ width: "34%" }} />
            <col style={{ width: "12%" }} />
            <col style={{ width: "12%" }} />
            <col style={{ width: "12%" }} />
            <col style={{ width: "30%" }} />
          </colgroup>
          <thead style={{ background: "var(--bi-color-primary-background)" }}>
            <tr>
              <th scope="col" style={headCell}>
                Søkeord
              </th>
              <th scope="col" style={headCell}>
                Søkevolum
              </th>
              <th scope="col" style={headCell}>
                {proposals.current}
              </th>
              <th scope="col" style={headCell}>
                {proposals.alternative}
              </th>
              <th scope="col" style={headCell}>
                Kommentar
              </th>
            </tr>
          </thead>
          <tbody>
            {[...terms]
              .sort((a, b) => verdictOrder[a.alternative] - verdictOrder[b.alternative] || verdictOrder[a.current] - verdictOrder[b.current])
              .map(({ term, volume, current, alternative, note }) => (
                <tr key={term}>
                  <th scope="row" style={{ ...bodyCell, fontWeight: 400 }}>
                    «{term}»
                  </th>
                  <td style={{ ...bodyCell, fontWeight: 700, color: volume === "–" ? muted : undefined }}>{volume}</td>
                  <td style={bodyCell}>
                    <VerdictMark verdict={current} />
                  </td>
                  <td style={bodyCell}>
                    <VerdictMark verdict={alternative} />
                  </td>
                  <td style={{ ...bodyCell, fontSize: "0.8125rem", color: muted }}>{note}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </TextThenWide>
  );
}

/** En brødsmule som en rekke med skilletegn, for å vise hvor brukeren er. */
function Crumbs({ items, highlight }: { items: string[]; highlight?: number }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, fontSize: "0.8125rem" }}>
      {items.map((item, index) => (
        <span key={item} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          {index > 0 && <span style={{ color: muted }}>›</span>}
          <span
            style={{
              padding: "2px 8px",
              borderRadius: 5,
              border: `1px solid ${index === highlight ? "var(--bi-color-primary-stroke-accent)" : "var(--bi-color-primary-stroke-subtle)"}`,
              background: index === highlight ? "var(--bi-color-primary-surface)" : "var(--bi-color-primary-surface-subtle)",
              color: "var(--bi-color-primary-text)",
              fontWeight: index === highlight ? 700 : 400,
            }}
          >
            {item}
          </span>
        </span>
      ))}
    </div>
  );
}

function OnlineHiddenSlide() {
  return (
    <TextAndVisual
      text={[
        "Nettstudier er en egen studieform med egne behov: undervisning på kveldstid, ingen fast campus og ofte en annen livssituasjon. I Dentsus forslag får de likevel ingen egen gren.",
        "Dentsu samler tre nettinnganger til én samleside, og det er et godt grep. I dag deler /nettstudier/ (5 206 klikk), /bachelorstudier/deltid-og-nettstudier/ (749) og /videreutdanning/nettstudier/ (700) på trafikken, og BI er nr. 12 på «nettstudier» (3 600 i søkevolum).",
        "Men selve tilbudene blir undersider av studiet på campus, og bare der det finnes et eget løp. Brødsmulen sier «Bachelorstudier», så brukeren ser ikke at de er på nett. Dentsu gir selv nettløpene middels sikkerhet, og nett-undersidene lav til middels.",
        "I det nåværende forslaget er Nettstudier ett av tre førstevalg, og hvert studium på nett får en egen produktside, også kursene.",
      ]}
    >
      <div style={{ display: "grid", gap: 14 }}>
        <div style={{ display: "grid", gap: 6 }}>
          <Caption>{proposals.alternative}</Caption>
          <Crumbs items={["Studier og kurs", "Bachelorstudier", "Markedsføringsledelse", "Nettbasert"]} highlight={3} />
        </div>
        <div style={{ display: "grid", gap: 6 }}>
          <Caption>{proposals.current}</Caption>
          <Crumbs items={["Studier og kurs", "Nettstudier", "Bachelor", "Markedsføringsledelse"]} highlight={1} />
        </div>
        <Panel style={{ display: "grid", gap: 8, background: "var(--bi-color-warning-surface)", borderColor: "var(--bi-color-warning-stroke-subtle)" }}>
          {[
            "Ingen egen gren og ingen produktsider for nett",
            "Nettversjonen er en underside av campusversjonen",
            "Nettkurs har ingen avklart plass. Dentsu mener en egen side blir lik kurssamlesiden, men det endrer seg når nettkursene får egne produktsider",
          ].map((item) => (
            <div key={item} style={{ display: "grid", gridTemplateColumns: "18px minmax(0, 1fr)", alignItems: "start", gap: 8, fontSize: "0.8125rem", color: "var(--bi-color-primary-text)" }}>
              <span style={{ display: "inline-flex", color: "var(--bi-color-warning-text-accent)", fontSize: 18, lineHeight: 1 }}>
                <WarningIcon aria-hidden="true" />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </Panel>
      </div>
    </TextAndVisual>
  );
}

function StudyFormMissingSlide() {
  /** Eksempler på mastergrader på heltid (Master in Finance) og deltid (Master of Management, Executive MBA). */
  const masterPages = ["Master in Finance", "Master of Management", "Executive MBA"];
  return (
    <TextAndVisual
      text={[
        "Dentsus forslag har ingen plass for heltid og deltid. Mastergrader på heltid og på deltid havner enten sammen under /masterstudier/, eller så må deltidsgradene finnes via Videreutdanning. Det samme gjelder bachelor.",
        "Da står brukeren igjen med den samme gjetteleken som i dag: Er dette heltid eller deltid? Svaret må hentes fra hver enkelt programside. Videreutdanning blir den eneste inngangen for deltid, selv om videreutdanning ikke er en studieform.",
        "Dentsu peker selv på deltid som et åpent spørsmål. «Deltidsstudier» (390 i søkevolum) rangerer i dag på plass 6, og deltid er ikke det samme som nett. Forslaget deres om at deltid kan stå i oversikten på landingssiden, gir ingen egen side som kan ta det søket.",
      ]}
    >
      <div style={{ display: "grid", gap: 6 }}>
        <Caption>/masterstudier/ i Dentsus forslag</Caption>
        <div style={{ display: "grid", gap: 6, padding: 10, border: line, borderRadius: "var(--bi-radius-large)", background: "var(--bi-color-primary-surface-subtle)" }}>
          {masterPages.map((name) => (
            <div key={name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "6px 10px", borderRadius: 5, background: "var(--bi-color-primary-background)", fontSize: "0.875rem", color: "var(--bi-color-primary-text)" }}>
              <span>{name}</span>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: muted }}>Heltid eller deltid?</span>
            </div>
          ))}
        </div>
        <span style={{ fontSize: "0.8125rem", color: muted }}>Studieformen står ikke i listen. Brukeren må åpne hver side for å finne ut.</span>
      </div>
    </TextAndVisual>
  );
}

function ComparisonSlide() {
  const criteria: { criterion: string; current: Verdict; alternative: Verdict }[] = [
    { criterion: "Ett hjem per tilbud, uten duplikater", current: "yes", alternative: "yes" },
    { criterion: "Korte og stabile adresser", current: "yes", alternative: "yes" },
    { criterion: "Kurs samlet, med nivå som filter", current: "partly", alternative: "yes" },
    { criterion: "Studieform som tydelig førstevalg", current: "yes", alternative: "no" },
    { criterion: "Nettstudier synlige, med egne produktsider", current: "yes", alternative: "no" },
    { criterion: "Inngang for campus", current: "yes", alternative: "no" },
    { criterion: "Inngang for studier på engelsk", current: "yes", alternative: "no" },
    { criterion: "Inngang for alle fagområdene", current: "yes", alternative: "no" },
    { criterion: "Plass for kurs for bedrifter", current: "yes", alternative: "no" },
    { criterion: "Adresse og brødsmule følger samme tre", current: "partly", alternative: "yes" },
    { criterion: "Egne landingssider for brede søk", current: "yes", alternative: "partly" },
  ];
  return (
    <TextThenWide
      text={[
        "Begge forslagene rydder opp i duplikater og adresser. Dentsus forslag er enklere å tegne, men det enkle kommer av at studieform, campus, engelsk og fagområder er tatt ut. Det er de inngangene brukerne trenger mest for å finne riktig tilbud.",
        "Dentsus forslag har likevel én idé som er verdt å ta med: kursene kan samles med nivå som filter. Det kan brukes under Deltid og Nettstudier i det nåværende forslaget, uten å fjerne studieformen.",
      ]}
    >
      {/* Tabell og fotnote holdes samlet, så PPT-visningen ikke deler dem på to sider. */}
      <div style={{ display: "grid", gap: 8 }}>
        <div style={tableFrame}>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
            {/* Forklaringen ligger i tabellen, så PPT-visningen holder dem på samme side. */}
            <caption style={{ captionSide: "bottom", padding: "8px 12px", borderTop: line }}>
              <span style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: "0.75rem", color: muted }}>
                {(["yes", "partly", "no"] as const).map((verdict) => (
                  <span key={verdict} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <VerdictMark verdict={verdict} />
                    {verdictStyle[verdict].label}
                  </span>
                ))}
              </span>
            </caption>
            <colgroup>
              <col style={{ width: "56%" }} />
              <col style={{ width: "22%" }} />
              <col style={{ width: "22%" }} />
            </colgroup>
            <thead style={{ background: "var(--bi-color-primary-background)" }}>
              <tr>
                <th scope="col" style={headCell}>
                  Kriterium
                </th>
                <th scope="col" style={headCell}>
                  {proposals.current}
                </th>
                <th scope="col" style={headCell}>
                  {proposals.alternative}
                </th>
              </tr>
            </thead>
            <tbody>
              {criteria.map(({ criterion, current, alternative }) => (
                <tr key={criterion}>
                  <th scope="row" style={{ ...bodyCell, fontWeight: 400 }}>
                    {criterion}
                  </th>
                  <td style={bodyCell}>
                    <VerdictMark verdict={current} />
                  </td>
                  <td style={bodyCell}>
                    <VerdictMark verdict={alternative} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </TextThenWide>
  );
}

type UrlRow = { url: string; verdict: Verdict; ux: string; seo: string };

/** Tabell over adresser med vurdering for brukeropplevelse og søk. */
function UrlTable({ rows, note }: { rows: UrlRow[]; note: string }) {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={tableFrame}>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
          <caption data-ppt-hide style={{ captionSide: "bottom", padding: "8px 12px", borderTop: line, textAlign: "left", fontSize: "0.75rem", color: muted }}>{note}</caption>
          <colgroup>
            <col style={{ width: "30%" }} />
            <col style={{ width: "8%" }} />
            <col style={{ width: "31%" }} />
            <col style={{ width: "31%" }} />
          </colgroup>
          <thead style={{ background: "var(--bi-color-primary-background)" }}>
            <tr>
              <th scope="col" style={headCell}>
                Adresse
              </th>
              <th scope="col" style={headCell}>
                <span style={srOnly}>Vurdering</span>
              </th>
              <th scope="col" style={headCell}>
                UX/UI
              </th>
              <th scope="col" style={headCell}>
                Søk (SEO)
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ url, verdict, ux, seo }) => (
              <tr key={url}>
                <th scope="row" style={{ ...bodyCell, fontWeight: 400 }}>
                  <Code>{url}</Code>
                </th>
                <td style={bodyCell}>
                  <VerdictMark verdict={verdict} />
                </td>
                <td style={{ ...bodyCell, fontSize: "0.8125rem" }}>{ux}</td>
                <td style={{ ...bodyCell, fontSize: "0.8125rem" }}>{seo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AlternativeUrlSlide() {
  const rows: UrlRow[] = [
    { url: "/bachelorstudier/", verdict: "yes", ux: "Kjent ord, og samme navn som i dag.", seo: "Kort adresse som matcher søket «bachelor», og eksisterende lenker beholdes." },
    { url: "/bachelorstudier/markedsforingsledelse/", verdict: "yes", ux: "Leselig, og sier hva studiet er.", seo: "Ett hjem per studium samler lenkekraften på én adresse." },
    { url: "…/markedsforingsledelse/nettbasert/", verdict: "partly", ux: "Nettversjonen blir en underside, og brødsmulen sier «Bachelorstudier», ikke nett.", seo: "Likt innhold som foreldresiden gir risiko for duplikater. Siden må ha eget innhold eller canonical til foreldresiden, og da rangerer den ikke selv." },
    { url: "/bachelorstudier/arsstudium-i-markedsokonomi/", verdict: "partly", ux: "Et årsstudium er ikke en bachelor, men ligger under Bachelorstudier, mens samlesiden ligger på /arsstudium/.", seo: "Tilbudet har ett sted i adressen og et annet i menyen, så intern lenking og brødsmule spriker." },
    { url: "/kurs/merkevareledelse/", verdict: "partly", ux: "Bachelor- og masterkurs havner i samme liste, selv om opptakskravene er helt ulike og kursene bygges til hver sin grad.", seo: "Korte adresser. Ingen søker på nivå («kurs på masternivå» har 0 i søkevolum), så nivå i adressen trengs ikke for søk." },
    { url: "/nettstudier/bachelorstudier/", verdict: "partly", ux: "Samme navn som /bachelorstudier/ i en annen gren.", seo: "Tittel og H1 må si «på nett», ellers konkurrerer de to sidene om de samme søkene." },
    { url: "/nettstudier/kurs/", verdict: "no", ux: "Åpent spørsmål. Dentsu mener siden blir lik kurssamlesiden, fordi 71 av 83 kurs på bachelornivå går på nett.", seo: "Ingen side for «nettkurs». Med egne produktsider for nett blir innholdet ulikt, og da trengs en egen samleside." },
    { url: "/deltid/, /heltid/, campus, engelsk, fagområder", verdict: "no", ux: "Brukeren kan ikke starte med det som betyr mest for dem.", seo: "Ingen landingsside for brede søk som «deltid», «studere i Bergen» eller «studere finans»." },
  ];
  return (
    <TextThenWide
      text={[
        "Adressene i Dentsus forslag er korte, leselige og stabile, og de fleste eksisterende adresser kan beholdes. Det er bra både for søk og for dem som har lenket til sidene fra før.",
        "Svakheten er at adressen styrer hele strukturen: det som ikke har en egen mappe, finnes ikke. Gruppen Innganger blander også tre ulike ting, studieform (nett), formål (videreutdanning) og nivå (årsstudium), så det er vanskelig å forstå hvorfor akkurat disse tre er innganger.",
      ]}
    >
      <UrlTable rows={rows} note="Adressene er hentet fra bildet av Dentsus forslag. Vurderingen gjelder struktur og navn, ikke målte søkevolumer." />
    </TextThenWide>
  );
}

function CurrentProposalSlide() {
  return (
    <ImageWithText
      src={currentImage}
      ratio={2000 / 986}
      pageWidth={1100}
      stacked
      alt="Nåværende forslag: Studier og kurs deler seg i Heltid, Deltid og Nettstudier, med temasider og samlesider ved siden av"
      text={[
        "Det nåværende forslaget starter med studieform: Heltid, Deltid og Nettstudier. Under hver studieform kommer nivåene, og oversiktssiden for hver studieform forklarer hva den innebærer.",
        "Ved siden av treet ligger temasider og samlesider: Videreutdanning, Campuser, Studere på engelsk og Fagområder. De lenker til programsidene der de bor, i stedet for å kopiere dem.",
      ]}
    />
  );
}

/** Et kort med hake eller advarsel, tittel, tekst og eventuelt en anbefaling. */
function FeedbackCard({ kind, title, text, advice }: { kind: "good" | "consider"; title: string; text: string; advice?: string }) {
  const good = kind === "good";
  return (
    <Panel style={{ display: "grid", gridTemplateColumns: "22px minmax(0, 1fr)", alignItems: "start", gap: 10, background: "var(--bi-color-primary-surface-subtle)" }}>
      {good ? (
        <VerdictMark verdict="yes" />
      ) : (
        <span style={{ display: "inline-flex", color: "var(--bi-color-warning-text-accent)", fontSize: 22, lineHeight: 1 }}>
          <WarningIcon aria-hidden="true" />
        </span>
      )}
      <div style={{ display: "grid", gap: 4 }}>
        <strong style={{ fontSize: "0.9375rem", color: "var(--bi-color-primary-text)" }}>{title}</strong>
        <span style={{ fontSize: "0.8125rem", color: muted }}>{text}</span>
        {advice && <span style={{ fontSize: "0.8125rem", color: "var(--bi-color-primary-text)" }}>Forslag: {advice}</span>}
      </div>
    </Panel>
  );
}

function FeedbackGroups({ kind, groups }: { kind: "good" | "consider"; groups: { heading: string; items: { title: string; text: string; advice?: string }[] }[] }) {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {groups.map(({ heading, items }) => (
        <div key={heading} style={{ display: "grid", gap: 8 }}>
          <Caption>{heading}</Caption>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            {items.map((item) => (
              <FeedbackCard key={item.title} kind={kind} {...item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function CurrentWorksSlide() {
  return (
    <TextThenWide
      text={[
        "Forslaget tar utgangspunkt i det første valget brukeren gjør: hvordan de kan studere. Det gir en struktur som er lett å forklare, og som gir mange gode innganger fra søk.",
      ]}
    >
      <FeedbackGroups
        kind="good"
        groups={[
          {
            heading: "UX/UI",
            items: [
              { title: "Det største valget kommer først", text: "Heltid, deltid eller nett avgjør tid, økonomi og opptak. Når det valget er tatt, ser brukeren bare tilbud som passer." },
              { title: "Tre tydelige valg", text: "Studieformene utelukker hverandre, så brukeren slipper å lure på hvilken kolonne et tilbud hører til i." },
              { title: "Gradvis mer detaljer", text: "Studieform, så nivå, så program. Hvert steg har få valg, og studiepoeng står ved hvert nivå." },
              { title: "Navnene sier studieformen", text: "Grader og spesialiseringer på deltid, Årsstudium på nett, Nettkurs på bachelornivå og Bachelor og spesialiseringer på nett. Samme nivå i ulike kolonner har ulike navn, så brukeren ser hvor de er, og sidene konkurrerer ikke om samme navn." },
              { title: "Kurs etter nivå", text: "Kurs på bachelor- og masternivå har ulike opptakskrav, fra generell studiekompetanse til bachelorgrad og flere års arbeidserfaring. Egne sider gir plass til å forklare kravene og til «Bygg din egen grad»." },
              { title: "Videreutdanning betyr videreutdanning", text: "Samlesiden viser bare kurs på masternivå og mastergrader på deltid, som krever utdanning fra før. Kurs og grader på bachelornivå ligger under Deltid, så den som ikke har utdanning fra før, ikke tror tilbudet er for andre." },
              { title: "Samlesider for andre behov", text: "Campus, engelsk, fag og videreutdanning gir andre veier inn, uten å lage kopier av programsidene." },
              { title: "Oversiktssiden forklarer formen", text: "Heltid, Deltid og Nettstudier svarer på spørsmålene om studieformen før brukeren velger nivå." },
            ],
          },
          {
            heading: "Søk (SEO)",
            items: [
              { title: "Landingssider for brede søk", text: "Heltid, deltid, nettstudier, campus, engelsk og hvert fagområde får en side som kan rangere på ordet." },
              { title: "Nav og eiker", text: "Oversiktene lenker ned til programmene, og programmene lenker tilbake. Det gir sterk intern lenking og tydelig tematikk." },
              { title: "Kjente nivåsider beholdes", text: "/bachelorstudier/, /masterstudier/ og /phd/ blir nivåsidene under Heltid med samme adresse. De beholder 3 638 og 6 093 klikk, og det blir bare én side per nivå." },
              { title: "Grunn struktur", text: "Alle oversikter ligger ett eller to nivåer under /studier-og-kurs/, så søkemotorene når dem raskt." },
              { title: "Ett hjem per program", text: "Samlesidene lenker i stedet for å kopiere, så hvert program har én canonical adresse." },
            ],
          },
        ]}
      />
    </TextThenWide>
  );
}

function CurrentConsiderSlide() {
  return (
    <TextThenWide
      text={[
        "Strukturen holder, men noen detaljer bør avklares før den bygges. De fleste handler om navn og adresser, og kan løses uten å endre treet.",
      ]}
    >
      <FeedbackGroups
        kind="consider"
        groups={[
          {
            heading: "UX/UI",
            items: [
              { title: "Eksemplene i bildet", text: "Master in Management står som eksempel under Nettkurs på bachelornivå, og eksempelet under Årsstudium på nett heter fortsatt Årsenhet i Markedsøkonomi.", advice: "Bytt til et kurs på bachelornivå og «Årsstudium i markedsøkonomi», som under Heltid." },
              { title: "Kurs for bedrifter er en målgruppe", text: "De andre boksene under Deltid er nivåer, mens denne sier hvem tilbudet er for.", advice: "Vurder en samleside for bedrifter ved siden av treet." },
              { title: "Mange valg på første nivå", text: "Tre studieformer og seks samlesider konkurrerer om oppmerksomheten.", advice: "Vis studieformene som hovedvalg, med en kort forklaring, og samlesidene som snarveier under." },
            ],
          },
          {
            heading: "Søk (SEO)",
            items: [
              { title: "Adresse og brødsmule spriker", text: "Programmene på heltid beholder /bachelorstudier/ og /masterstudier/, mens brødsmulen sier Heltid › Bachelor eller Heltid › Master.", advice: "Behold adressene nå, merk opp brødsmulen som BreadcrumbList, og lag en plan for om adressene skal følge treet senere." },
              { title: "Deltid og Videreutdanning må deles tydelig", text: "Både Deltid og samlesiden Videreutdanning kan svare på «videreutdanning» (1 000 i søkevolum). I dag rangerer siden under /videreutdanning/ på plass 30 for «prosjektledelse», mens kurset ligger på plass 3.", advice: "La /videreutdanning/ rangere på ordet og bare vise kurs på masternivå og mastergrader på deltid. Deltid bruker ordet «deltid» i tittel og H1, og de to lenker til hverandre." },
              { title: "Adresser for samlesidene", text: "Bildet viser ikke adressene til samlesidene.", advice: "Korte, norske adresser som matcher søket, for eksempel /studere-pa-engelsk/ og /fagomrader/finans/." },
              { title: "Egne sider for nettkurs", text: "71 kurs får egne produktsider på nett ved siden av kursene på campus. Det er riktig når innholdet er ulikt, men to nesten like sider konkurrerer om samme søk.", advice: "«på nett» i tittel og H1, eget innhold om undervisning, oppstart og pris, lenker mellom de to versjonene, og kursdata som sier om kurset går på nett eller på campus." },
            ],
          },
        ]}
      />
    </TextThenWide>
  );
}

function CurrentUrlSlide() {
  const rows: UrlRow[] = [
    { url: "/studier-og-kurs/heltid/, /deltid/, /nettstudier/", verdict: "yes", ux: "Tre tydelige startpunkter som sier hvordan man studerer.", seo: "Egne sider for «heltid», «deltid» og «nettstudier», ett nivå under /studier-og-kurs/." },
    { url: "/studier-og-kurs/bachelorstudier/, /masterstudier/, /phd/", verdict: "yes", ux: "Kjente adresser. Brødsmulen viser Heltid › Bachelor, Master eller Ph.D.", seo: "Beholder rangering og klikk uten omdirigering, og det blir bare én side per nivå." },
    { url: "/bachelorstudier/markedsforingsledelse/", verdict: "partly", ux: "Kjent adresse, men den sier ikke studieform.", seo: "Beholder lenkekraft og slipper omdirigeringer, men adressen følger ikke treet. Brødsmule og intern lenking må vise plassen." },
    { url: "/masterstudier/master-of-management/utdanningsledelse/", verdict: "partly", ux: "Brødsmulen sier Deltid › Grader og spesialiseringer, mens adressen sier masterstudier.", seo: "Fungerer så lenge canonical og BreadcrumbList er konsekvente." },
    { url: "/studier-og-kurs/arsstudium/", verdict: "yes", ux: "Samme ord i bildet, menyen og adressen, på første nivå som de andre nivåsidene under Heltid.", seo: "«Årsstudium» har 2 470 i søkevolum, mot 70 for «årsenhet». Samme adresse som samlesiden i Dentsus forslag." },
    { url: "/fagomrader/finans/", verdict: "yes", ux: "Kort, og sier hva siden handler om.", seo: "Landingsside for «studere finans» og lignende søk, med lenker til alle nivåer i faget." },
    { url: "/studier-og-kurs/deltid/kurs-pa-masterniva/, /grader/, /kurs-pa-bachelorniva/", verdict: "yes", ux: "Alle nivåene under Deltid ligger samme sted, som i bildet.", seo: "Flyttes fra /videreutdanning/ med 301. «Kurs på masternivå» har ikke søkevolum, så flyttingen koster lite." },
    { url: "/studier-og-kurs/videreutdanning/", verdict: "yes", ux: "Rommer bare det som er videreutdanning, og lenker til Deltid.", seo: "Beholder adressen og rangeringen på «videreutdanning» (1 000 i søkevolum)." },
    { url: "Campuser, Studere på engelsk", verdict: "partly", ux: "Gode snarveier inn.", seo: "Adressene er ikke bestemt. Korte, norske adresser som matcher søkeordet bør avklares før lansering." },
  ];
  return (
    <TextThenWide
      text={[
        "Det nåværende forslaget gir flere sider som kan rangere på brede søk, og oversiktene ligger grunt under /studier-og-kurs/. Det er en god utgangsposisjon for søk.",
        "Det viktigste å avklare er forholdet mellom adresse og plass i treet. Programmene på heltid beholder adressene sine, og det er riktig på kort sikt. Da må brødsmule, canonical og intern lenking gjøre jobben med å vise hvor siden hører hjemme.",
      ]}
    >
      <UrlTable rows={rows} note="Adressene er hentet fra bildet av forslaget og fra kartleggingen av dagens sider. Vurderingen gjelder struktur og navn, ikke målte søkevolumer." />
    </TextThenWide>
  );
}

type UrlMatch = { current: string; pages?: number; dentsu?: string; verdict: Verdict };

/**
 * Adressene i det nåværende forslaget, avledet av bildet (posisjon 1 og 2 under /studier-og-kurs/),
 * og hva som svarer til dem i Dentsus forslag.
 */
const urlGroups: { group: string; rows: UrlMatch[] }[] = [
  {
    group: "Heltid",
    rows: [
      { current: "/heltid/", verdict: "no" },
      { current: "/arsstudium/ (Heltid › Årsstudium)", dentsu: "/arsstudium/", verdict: "yes" },
      { current: "/bachelorstudier/ (Heltid › Bachelor)", dentsu: "/bachelorstudier/", verdict: "yes" },
      { current: "/masterstudier/ (Heltid › Master)", dentsu: "/masterstudier/", verdict: "yes" },
      { current: "/phd/ (Heltid › Ph.D.)", dentsu: "/phd/", verdict: "yes" },
    ],
  },
  {
    group: "Deltid",
    rows: [
      { current: "/deltid/", verdict: "no" },
      { current: "/deltid/grader-og-spesialiseringer/", verdict: "no" },
      { current: "/deltid/kurs-pa-bachelorniva/", dentsu: "/kurs/ (filter)", verdict: "partly" },
      { current: "/deltid/kurs-pa-masterniva/", dentsu: "/kurs/ (filter)", verdict: "partly" },
      { current: "/deltid/kurs-for-bedrifter/", verdict: "no" },
    ],
  },
  {
    group: "Nettstudier",
    rows: [
      { current: "/nettstudier/", dentsu: "/nettstudier/", verdict: "yes" },
      { current: "/nettstudier/arsstudium/", dentsu: "/arsstudium/", verdict: "partly" },
      { current: "/nettstudier/kurs-pa-bachelorniva/", dentsu: "/nettstudier/kurs/ (åpent)", verdict: "partly" },
      { current: "/nettstudier/bachelorstudier/", dentsu: "/nettstudier/bachelorstudier/", verdict: "yes" },
      { current: "/nettstudier/nettstudier-pa-bi/", verdict: "no" },
    ],
  },
  {
    group: "Temasider og samlesider",
    rows: [
      { current: "/videreutdanning/", dentsu: "/videreutdanning/", verdict: "yes" },
      { current: "/campuser/ + fire byer", pages: 5, verdict: "no" },
      { current: "/studere-markedsforing/", dentsu: "/studere-markedsforing/", verdict: "yes" },
      { current: "/studere-okonomi/", dentsu: "/studere-okonomi/", verdict: "yes" },
      { current: "/studere-pa-engelsk/", verdict: "no" },
      { current: "/fagomrader/ + ni fagområder", pages: 10, verdict: "no" },
    ],
  },
];

const urlVerdictLabel: Record<Verdict, string> = { yes: "finnes i Dentsu forslag", partly: "slås sammen, uten studieform", no: "mistes" };

function UrlListSlide() {
  const all = urlGroups.flatMap(({ rows }) => rows);
  const count = (verdict: Verdict) => all.filter((row) => row.verdict === verdict).reduce((sum, row) => sum + (row.pages ?? 1), 0);
  const cell = { padding: "4px 10px", borderTop: line, textAlign: "left", verticalAlign: "middle", fontSize: "0.75rem" } as const;
  const lostUrl = { color: "var(--bi-color-alert-text-accent)", textDecoration: "line-through" } as const;
  return (
    <TextThenWide
      text={[
        `Listen viser adressene i det nåværende forslaget, og hva som svarer til dem i Dentsus forslag. ${count("no")} adresser forsvinner helt, og ${count("partly")} slås sammen med sider der studieformen ikke lenger står i adressen. Bare ${count("yes")} finnes på samme måte i begge.`,
        "Det er adressene for studieform, campus, engelsk og fagområder som forsvinner. Det er også de adressene som svarer på brede søk som «deltid», «studere i Bergen» og «studere finans».",
      ]}
    >
      <div style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 18px", fontSize: "0.8125rem", color: "var(--bi-color-primary-text)" }}>
          {(["yes", "partly", "no"] as const).map((verdict) => (
            <span key={verdict} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <VerdictMark verdict={verdict} />
              <strong>{count(verdict)}</strong> {urlVerdictLabel[verdict]}
            </span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: 12, alignItems: "start" }}>
          {[urlGroups.slice(0, 2), urlGroups.slice(2)].map((groups) => (
            <div key={groups[0].group} style={tableFrame}>
              <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed", color: "var(--bi-color-primary-text)" }}>
                <colgroup>
                  <col style={{ width: "50%" }} />
                  <col style={{ width: "40%" }} />
                  <col style={{ width: "10%" }} />
                </colgroup>
                <thead style={{ background: "var(--bi-color-primary-background)" }}>
                  <tr>
                    <th scope="col" style={{ ...cell, borderTop: "none", fontWeight: 700 }}>
                      {proposals.current}
                    </th>
                    <th scope="col" style={{ ...cell, borderTop: "none", fontWeight: 700 }}>
                      {proposals.alternative}
                    </th>
                    <th scope="col" style={{ ...cell, borderTop: "none" }}>
                      <span style={srOnly}>Status</span>
                    </th>
                  </tr>
                </thead>
                {groups.map(({ group, rows }) => (
                  <tbody key={group}>
                    <tr>
                      <th colSpan={3} scope="colgroup" style={{ ...cell, background: "var(--bi-color-primary-surface)", color: "var(--bi-color-primary-text-accent)", fontWeight: 700 }}>
                        {group}
                      </th>
                    </tr>
                    {rows.map(({ current, dentsu, verdict }) => (
                      <tr key={current} style={{ background: verdict === "no" ? "var(--bi-color-alert-surface)" : undefined }}>
                        <th scope="row" style={{ ...cell, fontWeight: 400 }}>
                          <span style={{ ...mono, ...(verdict === "no" ? lostUrl : {}) }}>{current}</span>
                        </th>
                        <td style={cell}>{dentsu ? <span style={mono}>{dentsu}</span> : <span style={{ color: muted }}>Ingen</span>}</td>
                        <td style={cell}>
                          <VerdictMark verdict={verdict} />
                          <span style={srOnly}>{urlVerdictLabel[verdict]}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          ))}
        </div>
        <div data-ppt-hide style={{ fontSize: "0.75rem", color: muted }}>
          Alle adressene ligger under /studier-og-kurs/. Adressene i det nåværende forslaget er avledet av bildet (posisjon 1 og 2), og navnene kan endres. Programsidene er ikke med. Tabellen under Forslag viser hvor hver av dem havner.
        </div>
      </div>
    </TextThenWide>
  );
}

/** Sikkerhet som tre prikker, slik Dentsu viser den: 1 = fylt, 0.5 = halv, 0 = tom. */
function ConfidenceDots({ dots, label }: { dots: number[]; label: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <span aria-hidden="true" style={{ display: "inline-flex", gap: 3 }}>
        {dots.map((dot, index) => (
          <span
            key={index}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              boxSizing: "border-box",
              border: "1.5px solid var(--bi-color-primary-fill)",
              background: dot === 1 ? "var(--bi-color-primary-fill)" : dot === 0.5 ? "linear-gradient(90deg, var(--bi-color-primary-fill) 50%, transparent 50%)" : "transparent",
            }}
          />
        ))}
      </span>
      {label}
    </span>
  );
}

function DentsuAssessmentSlide() {
  const high = [1, 1, 1];
  const mediumHigh = [1, 1, 0.5];
  const rows: { part: string; url: string; dots: number[]; label: string; depends: string; weak?: boolean }[] = [
    { part: "Fagnivå som hovedgren", url: "/bachelorstudier/ · /masterstudier/ · /phd/", dots: high, label: "Høy", depends: "Ingenting vesentlig" },
    { part: "Én side per studium", url: "/{fagnivå}/{studie}/", dots: high, label: "Høy", depends: "Ingenting vesentlig" },
    { part: "Kurs i eget tre", url: "/kurs/{kurs}/", dots: high, label: "Høy", depends: "Plassering av bedriftstilpassede kurs" },
    { part: "Videreutdanning som samleside", url: "/videreutdanning/", dots: mediumHigh, label: "Middels–høy", depends: "Hvor bransjeprogrammene skal ligge" },
    { part: "Årsstudier og samleside", url: "/bachelorstudier/arsstudium-i-{tema}/ og /arsstudium/", dots: mediumHigh, label: "Middels–høy", depends: "At BI kan bruke «årsstudium» som navn" },
    { part: "Temasider", url: "/studere-{fag}/", dots: mediumHigh, label: "Middels–høy", depends: "Hvilke fag som får egen temaside" },
    { part: "Nettløp under studiet", url: "/{fagnivå}/{studie}/nettbasert/", dots: [1, 1, 0], label: "Middels", depends: "Eget løp og egne søk per studium", weak: true },
    { part: "Nett-undersider", url: "/nettstudier/bachelorstudier/ og /kurs/", dots: [1, 0.5, 0], label: "Lav–middels", depends: "Hvor mange tilbud som går på nett", weak: true },
    { part: "Deltid", url: "Ingen side", dots: [0, 0, 0], label: "Åpent spørsmål", depends: "Hvor deltidssøkene skal lande", weak: true },
  ];
  const principles = [
    { title: "Én URL per tilbud", text: "Én tydelig eier per søk og færre sider som konkurrerer." },
    { title: "Fagnivå er hovedgrenen", text: "/masterstudier/ og /bachelorstudier/ har 6 093 og 3 638 klikk siste 12 måneder." },
    { title: "Varianter under studiet", text: "Et nettløp er en del av studiet det hører til, ikke et eget tre." },
    { title: "Innganger er samlesider", text: "Nettstudier, videreutdanning, kurs og årsstudium lenker til tilbudene uten å eie dem." },
  ];
  return (
    <TextThenWide
      text={[
        "Dentsu bygger forslaget på fire prinsipper og på data fra søk og klikk. De vurderer også selv hvor sikre de er på hver del av strukturen.",
        "De er sikrest på fagnivå, én side per studium og kurs i eget tre. De er minst sikre på nettløpene og nett-undersidene, og deltid står som et åpent spørsmål. Det er akkurat der det nåværende forslaget har egne grener.",
      ]}
    >
      <div style={{ display: "grid", gap: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
          {principles.map(({ title, text }, index) => (
            <Panel key={title} style={{ display: "grid", gap: 4, alignContent: "start", background: "var(--bi-color-primary-surface-subtle)" }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: muted }}>0{index + 1}</span>
              <strong style={{ fontSize: "0.875rem", color: "var(--bi-color-primary-text)" }}>{title}</strong>
              <span style={{ fontSize: "0.8125rem", color: muted }}>{text}</span>
            </Panel>
          ))}
        </div>
        <div style={tableFrame}>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
            <caption data-ppt-hide style={{ captionSide: "bottom", padding: "8px 12px", borderTop: line, textAlign: "left", fontSize: "0.75rem", color: muted }}>
              Kilde: Dentsus presentasjon «URL-struktur for studier og kurs», desember 2026. Deltid er lagt til fra Dentsus egen merknad om at det er et åpent spørsmål.
            </caption>
            <colgroup>
              <col style={{ width: "24%" }} />
              <col style={{ width: "32%" }} />
              <col style={{ width: "18%" }} />
              <col style={{ width: "26%" }} />
            </colgroup>
            <thead style={{ background: "var(--bi-color-primary-background)" }}>
              <tr>
                <th scope="col" style={headCell}>
                  Del av strukturen
                </th>
                <th scope="col" style={headCell}>
                  Forslag
                </th>
                <th scope="col" style={headCell}>
                  Sikkerhet
                </th>
                <th scope="col" style={headCell}>
                  Avhenger av
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ part, url, dots, label, depends, weak }) => (
                <tr key={part} style={{ background: weak ? "var(--bi-color-warning-surface)" : undefined }}>
                  <th scope="row" style={{ ...bodyCell, fontWeight: 700 }}>
                    {part}
                  </th>
                  <td style={{ ...bodyCell, fontSize: "0.8125rem" }}>
                    <span style={mono}>{url}</span>
                  </td>
                  <td style={{ ...bodyCell, fontSize: "0.8125rem" }}>
                    <ConfidenceDots dots={dots} label={label} />
                  </td>
                  <td style={{ ...bodyCell, fontSize: "0.8125rem", color: muted }}>{depends}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </TextThenWide>
  );
}

function ThemeCompetitionSlide() {
  const marketing = `/fagomrader/${areaSlug(areaNames.marked)}/`;
  const finance = `/fagomrader/${areaSlug(areaNames.finans)}/`;
  const searches = [
    { term: "studere økonomi", volume: "260", pages: ["/studere-okonomi/", finance], today: "Bachelorsiden rangerer på plass 17" },
    { term: "studere markedsføring", volume: "50", pages: ["/studere-markedsforing/", marketing], today: "Ingen tydelig eier" },
    { term: "studere hr", volume: "170", pages: [`/fagomrader/${areaSlug(areaNames.hr)}/`], today: "Ikke oppgitt. Har ingen temaside, bare fagområdesiden." },
  ];
  const advice = [
    "Én side eier hvert «studere {fag}»-søk.",
    "Fagområdesiden er eieren, med «Studere {fag} ved BI» i tittel og H1.",
    "Innholdet fra temasidene, som artikler og karriere, flyttes inn på fagområdesiden, og temaside-adressen peker dit med 301.",
    "En egen temaside beholdes bare for søk som går på tvers av flere fagområder.",
  ];
  return (
    <TextThenWide
      text={[
        "Bildet viser både temasidene Studere markedsføring og Studere økonomi og samlesiden Fagområder, der markedsføring og økonomi også har hver sin fagområdeside. Da får samme søk to sider som svarer på det samme, og de konkurrerer med hverandre.",
        "Kartleggingen av sidene sier allerede at temasidene skal slås sammen med fagområdesidene. Bildet bør vise det samme, så det er tydelig at fagområdesiden er den ene siden for hvert fag.",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 14, alignItems: "start" }}>
        <div style={tableFrame}>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
            <caption data-ppt-hide style={{ captionSide: "bottom", padding: "8px 12px", borderTop: line, textAlign: "left", fontSize: "0.75rem", color: muted }}>
              Søkevolum og plassering i dag fra Dentsus presentasjon (Accuranker, 10.09.2026).
            </caption>
            <colgroup>
              <col style={{ width: "34%" }} />
              <col style={{ width: "40%" }} />
              <col style={{ width: "26%" }} />
            </colgroup>
            <thead style={{ background: "var(--bi-color-primary-background)" }}>
              <tr>
                <th scope="col" style={headCell}>
                  Søk
                </th>
                <th scope="col" style={headCell}>
                  Sider i nåværende forslag
                </th>
                <th scope="col" style={headCell}>
                  I dag
                </th>
              </tr>
            </thead>
            <tbody>
              {searches.map(({ term, volume, pages, today }) => (
                <tr key={term}>
                  <th scope="row" style={{ ...bodyCell, fontWeight: 400 }}>
                    «{term}»
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: muted }}>{volume} i søkevolum</div>
                  </th>
                  <td style={{ ...bodyCell, background: pages.length > 1 ? "var(--bi-color-warning-surface)" : undefined }}>
                    <div style={{ display: "grid", gap: 4 }}>
                      {pages.map((page) => (
                        <span key={page} style={{ ...mono, fontSize: "0.75rem" }}>
                          {page}
                        </span>
                      ))}
                      {pages.length > 1 && <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--bi-color-warning-text-accent)" }}>To sider, samme søk</span>}
                    </div>
                  </td>
                  <td style={{ ...bodyCell, fontSize: "0.8125rem", color: muted }}>{today}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Panel style={{ display: "grid", gap: 10, background: "var(--bi-color-primary-surface)", borderColor: "var(--bi-color-primary-stroke-subtle)" }}>
          <strong style={{ fontSize: "0.9375rem", color: "var(--bi-color-primary-text-accent)" }}>Forslag</strong>
          {advice.map((item) => (
            <div key={item} style={{ display: "grid", gridTemplateColumns: "22px minmax(0, 1fr)", gap: 8, alignItems: "start", fontSize: "0.8125rem", color: "var(--bi-color-primary-text)" }}>
              <VerdictMark verdict="yes" />
              <span>{item}</span>
            </div>
          ))}
        </Panel>
      </div>
    </TextThenWide>
  );
}

function OnlineCoursePagesSlide() {
  const rules = [
    { title: "Egen side bare når innholdet er ulikt", text: "Skiller bare datoen, holder det med én side der man velger nett eller campus. Da er det ingenting for to sider å konkurrere om." },
    { title: "«på nett» i tittel og adresse, «Nettstudier» i merkelappen og studieformen", text: "Brukeren ser forskjellen i søkeresultatet og på kortet og siden, og søk med «nett» eller «nettbasert» lander på riktig side. H1 er navnet, så det ikke gjentar merkelappen." },
    { title: "Det som skiller, står øverst", text: "Undervisning, oppstart, pris, eksamen og arbeidsmengde. Fagbeskrivelse og læringsmål kan være like, men skal ikke være hele siden." },
    { title: "Hver side peker på seg selv som canonical", text: "Peker nettsiden på campussiden, tar Google den ut av søket. Begge sidene skal være egne originaler." },
    { title: "Lenk mellom versjonene", text: "«Finnes også på campus» og «Finnes også på nett» høyt på siden. Det hjelper brukeren som har landet feil, og viser Google at sidene hører sammen." },
    { title: "Kursdata som sier hvordan kurset går", text: "Kursdata (Course og CourseInstance) med courseMode «online» eller «onsite» skiller sidene for søkemotoren." },
    { title: "Én samleside for nettkurs", text: "Samlesiden under Nettstudier lenker til alle nettkursene, og alle ligger i sitemap. Da finner både brukere og søkemotorer dem." },
    { title: "Følg med i Search Console", text: "Bytter de to sidene plass på samme søk, konkurrerer de. Da må forskjellen bli tydeligere, eller sidene slås sammen." },
  ];
  const example: { element: string; campus: string; online: string }[] = [
    { element: "Tittel", campus: "Prosjektledelse – kurs på bachelornivå | BI", online: "Prosjektledelse – nettkurs på bachelornivå | BI" },
    { element: "Merkelapp", campus: "Kurs på bachelornivå · 30 stp", online: "Nettstudier – Kurs på bachelornivå · 15 stp" },
    { element: "Studieform-chip", campus: "Deltid", online: "Nettstudier" },
    { element: "H1", campus: "Prosjektledelse", online: "Prosjektledelse" },
    { element: "Adresse", campus: "…/kurs/prosjektledelse/", online: "…/nettstudier/…/prosjektledelse/" },
    { element: "Øverst på siden", campus: "Samlinger på campus, oppstart og sted", online: "Webinarer på kveldstid med opptak, oppstart og pris" },
    { element: "Canonical", campus: "Seg selv", online: "Seg selv" },
    { element: "Kursdata", campus: "courseMode: onsite", online: "courseMode: online" },
    { element: "Lenke", campus: "Finnes også på nett", online: "Finnes også på campus" },
  ];
  return (
    <TextThenWide
      text={[
        "Nettkursene får egne produktsider, slik at forskjellen mellom å ta et kurs på nett og på campus blir tydelig. For søk er det en god idé, fordi Google allerede skiller mellom søk på et studienavn og søk på samme navn med «nettbasert».",
        "Risikoen er at to nesten like sider konkurrerer om de samme søkene, slik at ingen av dem rangerer godt. Reglene under sørger for at sidene er så ulike at de svarer på hvert sitt søk.",
      ]}
    >
      <div style={{ display: "grid", gap: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 10 }}>
          {rules.map(({ title, text }, index) => (
            <Panel key={title} style={{ display: "grid", gridTemplateColumns: "24px minmax(0, 1fr)", gap: 10, alignItems: "start", background: "var(--bi-color-primary-surface-subtle)" }}>
              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 24, height: 24, borderRadius: "50%", background: "var(--bi-color-primary-fill)", color: "var(--bi-color-primary-on-fill)", fontSize: "0.75rem", fontWeight: 700 }}>{index + 1}</span>
              <div style={{ display: "grid", gap: 4 }}>
                <strong style={{ fontSize: "0.875rem", color: "var(--bi-color-primary-text)" }}>{title}</strong>
                <span style={{ fontSize: "0.8125rem", color: muted }}>{text}</span>
              </div>
            </Panel>
          ))}
        </div>
        <div style={tableFrame}>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
            <caption data-ppt-hide style={{ captionSide: "bottom", padding: "8px 12px", borderTop: line, textAlign: "left", fontSize: "0.75rem", color: muted }}>
              Eksempelet er laget for å vise reglene. Endelige navn og adresser bestemmes sammen med resten av strukturen.
            </caption>
            <colgroup>
              <col style={{ width: "22%" }} />
              <col style={{ width: "39%" }} />
              <col style={{ width: "39%" }} />
            </colgroup>
            <thead style={{ background: "var(--bi-color-primary-background)" }}>
              <tr>
                <th scope="col" style={headCell}>
                  Eksempel
                </th>
                <th scope="col" style={headCell}>
                  Kurset på campus
                </th>
                <th scope="col" style={headCell}>
                  Kurset på nett
                </th>
              </tr>
            </thead>
            <tbody>
              {example.map(({ element, campus, online }) => (
                <tr key={element}>
                  <th scope="row" style={{ ...bodyCell, fontWeight: 700 }}>
                    {element}
                  </th>
                  <td style={{ ...bodyCell, fontSize: "0.8125rem" }}>{campus}</td>
                  <td style={{ ...bodyCell, fontSize: "0.8125rem", background: "var(--bi-color-primary-surface)" }}>{online}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </TextThenWide>
  );
}

const processSlides: Record<number, () => React.ReactElement> = {
  0: AlternativeSlide,
  2: EntriesSlide,
  3: SearchTermsSlide,
  4: OnlineHiddenSlide,
  5: StudyFormMissingSlide,
  6: AlternativeUrlSlide,
  7: CurrentProposalSlide,
  8: CurrentWorksSlide,
  9: CurrentConsiderSlide,
  10: CurrentUrlSlide,
  11: ComparisonSlide,
  12: UrlListSlide,
  13: DentsuAssessmentSlide,
  14: ThemeCompetitionSlide,
  15: OnlineCoursePagesSlide,
};

export function IaProcess({ only }: { only: number }) {
  const Slide = processSlides[only];
  return <Slide />;
}
