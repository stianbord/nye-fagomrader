import { Fragment, useMemo, useState, type ReactNode } from "react";
import { Search } from "@bi-digital/react";
import { FilterSelect, ReasonBox, cell as baseCell, headCell, type TocItem } from "../result";
import { programs, type ProgramEntry } from "./programs";
import { line, mono, muted } from "./ui";

/** Rekkefølgen på gruppene, slik de står i strukturen. */
const groups: { form: ProgramEntry["form"] | "Avklares"; levels: string[] }[] = [
  { form: "Heltid", levels: ["Årsstudium", "Bachelor", "Master", "Ph.D."] },
  { form: "Deltid", levels: ["Grader", "Kurs på bachelornivå", "Kurs på masternivå", "Kurs for bedrifter"] },
  { form: "Nettstudier", levels: ["Årsstudium", "Bachelor", "Kurs på bachelornivå"] },
  { form: "Avklares", levels: [""] },
];

/** Nivånavnene slik de står i strukturbildet. Dataene bruker de korte navnene. */
const levelNames: Record<string, Record<string, string>> = {
  Deltid: { Grader: "Grader og spesialiseringer" },
  Nettstudier: { Årsstudium: "Årsstudium på nett", Bachelor: "Bachelor og spesialiseringer på nett", "Kurs på bachelornivå": "Nettkurs på bachelornivå" },
};
const levelName = (form: string | undefined, level: string) => levelNames[form ?? ""]?.[level] ?? level;

const groupHeading = (form: string | undefined, level: string) => (form === "Avklares" ? "Må avklares" : `${form} › ${levelName(form, level)}`);
const groupAnchor = (heading: string) => `ia-studier-${heading.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9æøå]+/g, "-").replace(/^-|-$/g, "")}`;

/** Innholdsfortegnelsen for forslaget: én lenke per gruppe som har sider. */
// Studieformen er overskrift i innholdsfortegnelsen, så lenkene viser bare nivået. Sidene som må avklares, står under Øvrige.
export const programToc: TocItem[] = groups.flatMap(({ form, levels }) =>
  levels
    .filter((level) => programs.some((entry) => (entry.form ?? "Avklares") === form && (form === "Avklares" || entry.level === level)))
    .map((level, index) => ({
      id: groupAnchor(groupHeading(form, level)),
      label: form === "Avklares" ? "Må avklares" : levelName(form, level),
      section: index === 0 ? (form === "Avklares" ? "Øvrige" : form) : undefined,
    })),
);

/** Adressen uten bi.no/studier-og-kurs foran. Engelske sider, som ligger utenfor, vises med bi.no. */
const address = (path: string) => (path.startsWith("/studier-og-kurs/") ? path.slice("/studier-og-kurs".length) : `bi.no${path}`);



/** Feltene som sammenlignes, i samme rekkefølge som i kolonnene Nåværende og Forslag. */
const fieldNames = ["Merkelapp", "Navn", "Brødsmulesti", "Adresse", "H1", "Sidetittel"] as const;
type FieldName = (typeof fieldNames)[number];

/** Hva forslaget gjør med siden: én status per felt, farget når feltet endres og grå når det er uendret. */
type Status = "Må avklares" | "Lagt til" | "Ny side" | "Nytt navn" | `Ny ${Lower}` | `${FieldName} uendret`;
type Lower = "brødsmulesti" | "adresse" | "H1" | "sidetittel" | "merkelapp";
const lower = (field: FieldName) => (field === "H1" ? "H1" : field.toLowerCase()) as Lower;
const changedStatus = (field: FieldName): Status => (field === "Navn" ? "Nytt navn" : `Ny ${lower(field)}`);

const statusOrder: Status[] = ["Må avklares", "Lagt til", "Ny side", ...fieldNames.map(changedStatus), ...fieldNames.map((field) => `${field} uendret` as Status)];

const changedStyle: Record<FieldName, { background: string; text: string }> = {
  Navn: { background: "var(--bi-success-5)", text: "var(--bi-success-80)" },
  Brødsmulesti: { background: "var(--bi-success-5)", text: "var(--bi-success-80)" },
  Adresse: { background: "var(--bi-primary-5)", text: "var(--bi-primary-80)" },
  H1: { background: "var(--bi-success-5)", text: "var(--bi-success-80)" },
  Sidetittel: { background: "var(--bi-success-5)", text: "var(--bi-success-80)" },
  Merkelapp: { background: "var(--bi-success-5)", text: "var(--bi-success-80)" },
};
const grey = { background: "var(--bi-primary-0)", text: "var(--bi-primary-70)" };
const styleOf = (status: Status) => {
  if (status === "Må avklares") return { background: "var(--bi-alert-5)", text: "var(--bi-alert-80)" };
  if (status === "Lagt til") return { background: "var(--bi-warning-5)", text: "var(--bi-warning-80)" };
  if (status === "Ny side") return { background: "var(--bi-info-5)", text: "var(--bi-info-80)" };
  if (status.endsWith(" uendret")) return grey;
  return changedStyle[fieldNames.find((field) => status === changedStatus(field)) ?? "H1"];
};
const titleOf = (status: Status) => {
  if (status === "Må avklares") return "Finnes ikke på bi.no, eller er erstattet av en annen side";
  if (status === "Lagt til") return "Står ikke i fagområdetabellen, men finnes på bi.no";
  if (status === "Ny side") return "Siden finnes ikke i dag og må lages";
  if (status === "Nytt navn") return "Navnet på kortet i listene endres";
  if (status === "Ny adresse") return "Adressen endres, med 301 fra den gamle";
  if (status === "Ny brødsmulesti") return "Siden får en ny plass i strukturen, og brødsmulestien viser den";
  return status.endsWith(" uendret") ? "Forslaget endrer ikke dette" : "Endres i forslaget";
};

/** Verdiene i de to kolonnene. Forslaget er tomt når verdien ikke endres. */
const fieldsOf = (entry: ProgramEntry): { label: FieldName; now?: string; next?: string; code?: boolean; newText?: string }[] => {
  const next = entry.next;
  const urlChanged = !!next && next !== entry.now;
  const crumbNow = placementToday(entry.now);
  const crumbNext = placementNext(entry);
  const nameNow = entry.h1Now?.replace(/^Nettstudier – /, "");
  const nameNext = cardName(entry);
  return [
    { label: "Merkelapp", now: entry.labelNow, next: entry.labelNext },
    { label: "Navn", now: nameNow, next: nameNow?.toLowerCase() === nameNext.toLowerCase() ? undefined : nameNext },
    { label: "Brødsmulesti", now: crumbNow, next: crumbNext !== crumbNow ? crumbNext : undefined },
    { label: "Adresse", now: entry.now, next: urlChanged ? next : undefined, code: true, newText: urlChanged && entry.now ? "301" : undefined },
    { label: "H1", now: entry.h1Now, next: entry.h1Next },
    { label: "Sidetittel", now: entry.titleNow, next: entry.titleNext },
  ];
};

const statusesOf = (entry: ProgramEntry): Status[] => {
  if (entry.kind === "missing" || entry.kind === "replaced") return ["Må avklares"];
  const list: Status[] = entry.added ? ["Lagt til"] : [];
  if (entry.kind === "online") return [...list, "Ny side"];
  return [...list, ...fieldsOf(entry).map(({ label, next }) => (next ? changedStatus(label) : (`${label} uendret` as Status)))];
};

function StatusBadge({ status }: { status: Status }) {
  const { background, text } = styleOf(status);
  return (
    <span
      title={titleOf(status)}
      style={{
        display: "block",
        width: "fit-content",
        whiteSpace: "nowrap",
        padding: "2px 6px",
        lineHeight: 1.3,
        borderRadius: 4,
        fontSize: "0.8125rem",
        border: `1px solid color-mix(in srgb, ${text} 45%, var(--bi-basic-white))`,
        background,
        color: text,
      }}
    >
      {status}
    </span>
  );
}

const changed = {
  color: "var(--bi-primary-60)",
  fontWeight: 700,
} as const;

/** Mappenavnene i dagens adresser, slik de leses i en brødsmule. */
const folderNames: Record<string, string> = {
  "studier-og-kurs": "Studier og kurs",
  bachelorstudier: "Bachelorstudier",
  masterstudier: "Masterstudier",
  phd: "Ph.D.",
  kurs: "Kurs",
  hoyskolekurs: "Høyskolekurs",
  spesialkurs: "Spesialkurs",
  fordypning: "Fordypning",
  bachelorprogram: "Bachelorprogram",
  masterprogram: "Masterprogram",
  "masterprogram-sikkerhet": "Masterprogram sikkerhet",
  "masterprogram-skatt": "Masterprogram skatt",
  "masterprogram-skole": "Masterprogram skole",
  customised: "Customised",
  videreutdanning: "Videreutdanning",
  "kompetanseheving-bransjeprogram": "Kompetanseheving bransjeprogram",
  "kurs-for-bedrifter-og-virksomheter": "Kurs for bedrifter og virksomheter",
  "programmes-and-individual-courses": "Programmes and individual courses",
  courses: "Courses",
  "bachelor-courses": "Bachelor courses",
  "master-programmes": "Master programmes",
  "okonomi-og-administrasjon": "Økonomi og administrasjon",
  "markedsforing-kommunikasjon-og-teknologi": "Markedsføring, kommunikasjon og teknologi",
  "nettbasert-gjennomforing": "Økonomi og administrasjon på nett",
  "markedsforing-pa-nett": "Markedsføring på nett",
};

/** Plasseringen i dag lest ut av adressen, siden sidene ikke har brødsmule. */
const placementToday = (path?: string) => {
  if (!path) return undefined;
  const folders = path.split("/").filter(Boolean).slice(0, -1).filter((folder) => folder !== "en");
  return folders.map((folder) => folderNames[folder] ?? folder.replace(/-/g, " ").replace(/^./, (letter) => letter.toUpperCase())).join(" › ");
};

const placementNext = (entry: ProgramEntry) => (entry.form ? ["Studier og kurs", entry.form, entry.level && levelName(entry.form, entry.level), entry.parent].filter(Boolean).join(" › ") : undefined);

const fieldLabel = { fontSize: "0.6875rem", fontWeight: 700, color: muted, textTransform: "uppercase", letterSpacing: "0.02em" } as const;
const emptyValue = { fontSize: "0.75rem", color: muted } as const;

type Field = { label: string; now?: string; next?: string; code?: boolean; newText?: string };

/** Dagens og foreslått verdi side om side, felt for felt, så linjene står på samme høyde i de to kolonnene. */
function Comparison({ fields, isNew }: { fields: Field[]; isNew: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", columnGap: 24, rowGap: 10 }}>
      {fields.map(({ label, now, next, code, newText }) => {
        const text = code ? { ...mono, fontSize: "0.75rem" } : { fontSize: "0.8125rem" };
        const show = (value?: string) => (code && value ? address(value) : value);
        return (
          <Fragment key={label}>
            <div style={{ display: "grid", gap: 1, alignContent: "start" }}>
              <span style={fieldLabel}>{label}</span>
              {now ? <span style={{ ...text, color: "var(--bi-color-primary-text)" }}>{show(now)}</span> : <span style={emptyValue}>{isNew ? (label === "Brødsmulesti" ? "Finnes ikke i dag" : "–") : "Mangler"}</span>}
            </div>
            <div style={{ display: "grid", gap: 1, alignContent: "start" }}>
              <span style={fieldLabel}>{label}</span>
              {next ? (
                <span style={{ ...text, ...changed }}>
                  {show(next)}
                  {newText && <span style={{ marginLeft: 6, fontSize: "0.6875rem", fontWeight: 400, color: muted }}>{newText}</span>}
                </span>
              ) : (
                <span style={emptyValue}>{now ? "Uendret" : "–"}</span>
              )}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}

/** Merkelappen slik den står på kortene på bi.no: tilbudstypen i blått og studiepoengene i tynn grå skrift. */
function CardLabel({ label }: { label?: string }) {
  if (!label) return null;
  const [kind, credits] = label.split(" · ");
  return (
    <span style={{ fontSize: "0.8125rem" }}>
      <span style={{ color: "var(--bi-primary-60)", fontWeight: 700 }}>{kind}</span>
      {credits && <span style={{ color: muted, fontWeight: 400 }}> · {credits}</span>}
    </span>
  );
}

/** Navn der nivået er en del av selve navnet, og ikke bare står foran det. */
const keepLevel = new Set(["Bachelor in Management"]);

/** Navnet på kortet, uten nivået som merkelappen allerede viser. H1 beholder hele navnet. */
const cardName = (entry: ProgramEntry) => {
  const h1 = entry.h1Next ?? entry.h1Now ?? entry.title;
  const name = h1.replace(/^Nettstudier – /, "");
  // Delene av en grad heter «Grad – retning», så man ser hvilken grad de hører til
  if (entry.parent) return name;
  if (keepLevel.has(name)) return name;
  const stripped = name.replace(/^(Bachelor|Master|Årsstudium|Ph\.D\.) (i|in) /, "");
  if (stripped === name) return name;
  // Dagens navn har ofte riktig skrivemåte for egennavn, som «Digital Business»
  const today = entry.h1Now?.replace(/^Nettstudier – /, "");
  if (today && today.toLowerCase() === stripped.toLowerCase()) return today;
  return stripped.charAt(0).toUpperCase() + stripped.slice(1);
};

/** Spesialiseringer og majors står rett under graden de hører til. */
const stripLevel = (name: string) => (keepLevel.has(name) ? name : name.replace(/^(Bachelor|Master|Årsstudium|Ph\.D\.) (i|in) /i, ""));
const sortKey = (entry: ProgramEntry) => (entry.parent ? `${stripLevel(entry.parent)}\u0001${cardName(entry)}` : cardName(entry)).toLowerCase();

function Row({ entry }: { entry: ProgramEntry }) {
  const cell = { ...baseCell, overflowWrap: "anywhere" } as const;
  return (
    <tr style={{ borderBottom: line }}>
      <th scope="row" style={{ ...cell, fontWeight: 400 }}>
        <div style={{ display: "grid", gap: 3 }}>
          <CardLabel label={entry.labelNext ?? entry.labelNow} />
          <strong style={{ fontSize: "0.9375rem" }}>{cardName(entry)}</strong>
        </div>
      </th>
      <td colSpan={2} style={cell}>
        <Comparison isNew={!entry.now} fields={fieldsOf(entry)} />
      </td>
      <td style={cell}>
        <div style={{ display: "grid", gap: 4, justifyItems: "start" }}>
          {statusesOf(entry).map((status) => (
            <StatusBadge key={status} status={status} />
          ))}
        </div>
      </td>
      <td style={{ ...cell, fontSize: "0.8125rem", position: "relative" }}>
        <ReasonBox>
          {entry.reasons.map((reason) => (
            <p key={reason} style={{ margin: 0 }}>
              {reason}
            </p>
          ))}
          {!!entry.notes?.length && (
            <div style={{ display: "grid", gap: 2, paddingTop: 8, borderTop: "1px solid var(--bi-color-primary-stroke-subtle)" }}>
              <strong>Merknader</strong>
              <ul style={{ margin: 0, paddingLeft: 16, display: "grid", gap: 4 }}>
                {entry.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </ReasonBox>
      </td>
    </tr>
  );
}

function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div style={{ display: "grid", gap: 2, padding: "10px 14px", borderRadius: "var(--bi-radius-large)", background: "var(--bi-basic-white)", border: line }}>
      <strong style={{ fontSize: "1.5rem", lineHeight: 1.1, color: "var(--bi-color-primary-text-accent)" }}>{value}</strong>
      <span style={{ fontSize: "0.8125rem", color: "var(--bi-color-primary-text)" }}>{label}</span>
    </div>
  );
}

const normalize = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

/** Forslaget per studie og kurs: plassering, adresse, H1, tittel og merkelapp, med filtre. */
export function ProgramList() {
  const [query, setQuery] = useState("");
  const [form, setForm] = useState("");
  const [status, setStatus] = useState("");

  const pages = programs.filter((entry) => entry.kind === "page");
  const stats = {
    rows: programs.filter((entry) => entry.kind !== "online" && !entry.added).length,
    h1: programs.filter((entry) => entry.h1Next).length,
    url: pages.filter((entry) => entry.next && entry.next !== entry.now).length,
    online: programs.filter((entry) => entry.kind === "online").length,
    added: programs.filter((entry) => entry.added).length,
    unclear: programs.filter((entry) => entry.kind === "missing" || entry.kind === "replaced").length,
  };

  const visible = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    return programs.filter((entry) => {
      const group = entry.form ?? "Avklares";
      if (form && group !== form) return false;
      if (status && !statusesOf(entry).includes(status as Status)) return false;
      if (!words.length) return true;
      const haystack = normalize([entry.title, entry.h1Now, entry.h1Next, entry.now, entry.next].filter(Boolean).join(" "));
      return words.every((word) => haystack.includes(word));
    });
  }, [query, form, status]);

  return (
    <div>
      <h1 style={{ margin: "0 0 4px", fontFamily: "var(--bi-font-family-brand)", color: "var(--bi-color-primary-text)" }}>Forslag</h1>
      <div style={{ display: "grid", gap: 10, margin: "0 0 24px" }}>
        <p style={{ margin: 0 }}>
          {stats.rows} studier og kurs fra fagområdetabellen, koblet til sidene på bi.no. Hver rad viser hvor siden havner i strukturen, adressen, H1, sidetittelen og merkelappen i dag og i forslaget, og hvorfor. {stats.added} sider står ikke i fagområdetabellen, men er lagt til fordi de finnes på bi.no: bachelorgrader og årsstudier på nett, og spesialiseringer i gradene. Spesialiseringer og majors står rett under graden de hører til.
        </p>
        <p style={{ margin: 0 }}>
          Studieformen og nivået bestemmer plasseringen, og adressen følger den. Kursene flyttes inn under Deltid og Nettstudier, med 301 fra de gamle adressene. Gradene på deltid flyttes til /deltid/grader-og-spesialiseringer/. Gradene på heltid beholder adressene under /bachelorstudier/ og /masterstudier/, som er sterke innganger fra søk.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10, margin: "0 0 24px" }}>
        <Stat value={stats.h1} label="sider får ny H1" />
        <Stat value={stats.url} label="adresser endres" />
        <Stat value={stats.online} label="nye produktsider for nettstudier" />
        <Stat value={stats.unclear} label="rader må avklares" />
      </div>

      <div style={{ margin: "0 0 16px" }}>
        <Search fullwidth placeholder="Søk etter studie, kurs eller adresse" aria-label="Søk etter studie, kurs eller adresse" value={query} onChange={(event) => setQuery(event.target.value)} onReset={() => setQuery("")} />
        <p style={{ margin: "8px 0 0", color: "var(--bi-color-primary-text-secondary)" }}>
          Viser {visible.length} av {programs.length} sider. Adressene står uten bi.no/studier-og-kurs foran.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", alignItems: "end", gap: 16, margin: "0 0 16px" }}>
        <FilterSelect label="Studieform" value={form} onChange={setForm} options={[{ value: "", label: "Alle" }, ...groups.map(({ form: value }) => ({ value: value ?? "", label: value === "Avklares" ? "Må avklares" : (value ?? "") }))]} />
        <FilterSelect label="Status" value={status} onChange={setStatus} options={[{ value: "", label: "Alle" }, ...statusOrder.map((value) => ({ value, label: value }))]} />
      </div>

      <style>{`.bi-button.reason-toggle { --bic-button-size: 0; --bic-button-padding-block: 0.125rem; --bic-button-padding-inline: 0.25rem; } .reason-toggle[aria-expanded="true"]:not(:focus-visible) { box-shadow: none; }
        .reason-spacer { transition: height 0.35s ease; }
        @media (prefers-reduced-motion: reduce) { .reason-spacer, .reason-spacer * { transition: none !important; } }`}</style>
      <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed", color: "var(--bi-color-primary-text)" }}>
        <colgroup>
          <col style={{ width: "17%" }} />
          <col style={{ width: "21%" }} />
          <col style={{ width: "21%" }} />
          <col style={{ width: 136 }} />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th scope="col" style={headCell}>Studie/kurs</th>
            <th scope="col" style={headCell}>Nåværende</th>
            <th scope="col" style={headCell}>Forslag</th>
            <th scope="col" style={headCell}>Status</th>
            <th scope="col" style={headCell}>Begrunnelse</th>
          </tr>
        </thead>
        {groups.map(({ form: group, levels }) =>
          levels.map((level) => {
            const list = visible.filter((entry) => (entry.form ?? "Avklares") === group && (group === "Avklares" || entry.level === level)).sort((a, b) => sortKey(a).localeCompare(sortKey(b), "nb"));
            if (!list.length) return null;
            const heading = groupHeading(group, level);
            return (
              <tbody key={heading}>
                <tr>
                  <td colSpan={5} style={{ padding: "28px 12px 12px" }}>
                    <h2 id={groupAnchor(heading)} style={{ scrollMarginTop: 56, margin: 0, fontFamily: "var(--bi-font-family-brand)", fontSize: "1.5rem", color: "var(--bi-color-primary-text)" }}>
                      {heading} <span style={{ fontFamily: "var(--bi-font-family-base, inherit)", fontWeight: 400, color: muted, fontSize: "1rem" }}>({list.length})</span>
                    </h2>
                  </td>
                </tr>
                {list.map((entry) => (
                  <Row key={`${entry.kind}|${entry.now ?? entry.next ?? entry.title}|${entry.tableLevel}`} entry={entry} />
                ))}
              </tbody>
            );
          }),
        )}
      </table>
      <p style={{ margin: "16px 0 0", fontSize: "0.75rem", color: muted }}>Kilde: fagområdetabellen, og H1, sidetittel, merkelapp og programdata hentet fra sidene på bi.no, desember 2026.</p>
    </div>
  );
}
