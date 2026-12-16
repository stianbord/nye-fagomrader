import { Fragment, useContext } from "react";
import { PresentationContext } from "../result";
import choiceFrontpage from "../assets/valg-forside.jpg";
import choiceMaster from "../assets/valg-master.jpg";
import { courseFolders, financePages, labelMess, severalPaths, sourceNote, videreutdanningAxes } from "./today";
import { Caption, Code, Panel, Paragraphs, TextAndVisual, TextThenWide, Tag, accent, line, mono, muted, softAccent } from "./ui";

const sourceLine = <div style={{ fontSize: "0.75rem", color: muted }}>{sourceNote}</div>;

const warn = { padding: "4px 8px", border: "1.5px dashed #9fb0c2", background: "var(--bi-neutral-10)", color: "#475e75", borderRadius: 5, fontSize: "0.8125rem" } as const;

/** Bilder fra presentasjonen: etter at man har valgt Masterstudier på forsiden, må man velge på nytt. */
function RepeatedChoiceSlide() {
  /** I PPT-visningen ligger bildene ved siden av hverandre, slik at hele sliden får plass på én side. */
  const inPresentation = useContext(PresentationContext);
  const shot = { display: "block", width: "100%", height: "auto" } as const;
  const frame = { position: "relative", overflow: "hidden", borderRadius: 8, border: line, background: "#fff" } as const;
  const master = accent;
  const further = "#6196f4";
  /** Ramme med en merkelapp i samme farge, så man ser hvilke deler av bildene som hører sammen. */
  const mark = (color: string, label: string, box: { left: string; top: string; width: string; height: string }, labelAtEnd = false) => (
    <span aria-hidden="true" style={{ position: "absolute", ...box, boxSizing: "border-box", border: `3px solid ${color}`, borderRadius: 6, background: `${color}14` }}>
      <span style={{ position: "absolute", ...(labelAtEnd ? { right: 8, bottom: -1, transform: "translateY(50%)" } : { left: 8, top: -1, transform: "translateY(-50%)" }), padding: "1px 8px", borderRadius: 999, background: color, color: "#fff", fontSize: inPresentation ? "0.625rem" : "0.75rem", fontWeight: 700, lineHeight: 1.5 }}>{label}</span>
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
      <div style={frame}>
        <img src={choiceMaster} alt="Siden Masterstudier med to lister: Masterstudier på heltid og Masterstudier i kombinasjon med jobb" style={shot} />
        {mark(master, "Masterstudier", { left: "0.6%", top: "5%", width: "48.9%", height: "90%" }, true)}
        {mark(further, "Videreutdanning", { left: "50.4%", top: "5%", width: "49%", height: "90%" }, true)}
      </div>
    </div>
  );
  const text = (
    <Paragraphs
      items={[
        "Et valg skal bety noe. Når man har valgt, skal man ikke få de samme valgene presentert på nytt. På bi.no skjer det likevel.",
        "På forsiden velger brukeren mellom Masterstudier og Videreutdanning. Da kommer et nytt valg på siden: «Masterstudier på heltid» eller «Masterstudier i kombinasjon med jobb». Videreutdanning på forsiden og masterstudier i kombinasjon med jobb er det samme tilbudet, så brukeren får presentert det samme valget en gang til.",
      ]}
    />
  );
  const source = <div style={{ fontSize: "0.75rem", color: muted }}>Skjermbilder fra presentasjonen «Kategorisering av studier og kurs på BI».</div>;
  if (inPresentation) {
    return (
      <div style={{ display: "grid", gap: 16 }}>
        <div style={{ display: "grid", gap: 8 }}>{text}</div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 36px minmax(0, 1fr)", alignItems: "center", gap: 10 }}>
          {shot1}
          <svg aria-hidden="true" width="36" height="28" viewBox="0 0 36 28" style={{ color: "#475e75", marginTop: 24 }}>
            <line x1="0" y1="14" x2="30" y2="14" stroke="currentColor" strokeWidth="2" />
            <polyline points="22,5 32,14 22,23" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          {shot2}
        </div>
        {source}
      </div>
    );
  }
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 980 }}>
      <div style={{ display: "grid", gap: 10, maxWidth: 820 }}>{text}</div>
      {shot1}
      <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", color: "#475e75" }}>
        <svg width="28" height="36" viewBox="0 0 28 36">
          <line x1="14" y1="0" x2="14" y2="30" stroke="currentColor" strokeWidth="2" />
          <polyline points="5,22 14,32 23,22" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      {shot2}
      {source}
    </div>
  );
}

/** Kortene på forsiden er ulike typer grupperinger som står i samme liste, og to studienivåer mangler. */
function IncompleteListsSlide() {
  const cards = [
    { name: "Bachelorstudier", kind: "Studienivå", level: true },
    { name: "Masterstudier", kind: "Studienivå", level: true },
    { name: "Videreutdanning – kombiner jobb og studier", kind: "Studieform: deltid", level: false },
    { name: "Nettstudier", kind: "Studieform: nett", level: false },
    { name: "Ph.D.", kind: "Studienivå som mangler", level: true, missing: true },
    { name: "Årsstudium", kind: "Studienivå som mangler", level: true, missing: true },
  ];
  return (
    <TextThenWide
      text={[
        "Forsiden presenterer fire kort som om de var like alternativer. Bachelor og master er studienivåer, men Videreutdanning og Nettstudier er ikke det. De sier noe om hvordan man studerer, ikke hvor langt i utdanningen man er.",
        "Samtidig mangler to studienivåer som ikke har noe kort: Ph.D. og årsstudium. Brukeren må velge mellom ting som ikke hører til samme gruppe, og de som leter etter Ph.D. eller årsstudium finner ingenting å velge. Det er årsaken til at noen konkluderer med at «BI tilbyr ikke Ph.D.».",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: 10 }}>
        {cards.map(({ name, kind, level, missing }) => (
          <div key={name} style={{ display: "grid", gap: 6, alignContent: "start" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 84,
                padding: "8px 10px",
                boxSizing: "border-box",
                textAlign: "center",
                fontWeight: 700,
                fontSize: "0.9375rem",
                lineHeight: 1.25,
                borderRadius: 8,
                ...(missing
                  ? { border: "1.5px dashed #6b7a8a", background: "var(--bi-basic-white)", color: muted }
                  : level
                    ? { border: `1.5px solid ${accent}`, background: "var(--bi-primary-5)", color: "var(--bi-color-neutral-text)" }
                    : { border: "1.5px solid #9fb0c2", background: "var(--bi-neutral-10)", color: "var(--bi-color-neutral-text)" }),
              }}
            >
              {name}
            </div>
            <div style={{ textAlign: "center" }}>
              <Tag color={missing ? "#6b7a8a" : level ? accent : "#475e75"} solid={!missing}>
                {kind}
              </Tag>
            </div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: "0.75rem", color: muted }}>Forsiden på bi.no, slik den er vist i presentasjonen «Kategorisering av studier og kurs på BI».</div>
    </TextThenWide>
  );
}

/** Siden sier ikke selv om den gjelder heltid, deltid eller nett. */
function StudyFormSlide() {
  const rows = [
    { path: "/bachelorstudier/", says: "Bryter: «Heltid | Deltid og Nettstudier»" },
    { path: "/masterstudier/", says: "To lister: «Masterstudier på heltid» og «… i kombinasjon med jobb»" },
    { path: "/videreutdanning/", says: "Bryter: «Kurs | Studier og grader på deltid», og nivåer som inkluderer «Nettstudier»" },
    { path: "/videreutdanning/masterniva/", says: "«På jakt etter mastergrader på heltid? Dette finner du her.»" },
    { path: "/nettstudier/", says: "«Du kan studere på heltid eller deltid, avhengig av hvilket studium eller kurs du velger»" },
  ];
  return (
    <TextThenWide
      text={[
        "Fem sider snakker om studieform på fem ulike måter, og ingen av dem sier tydelig hvor brukeren er. Presentasjonen viser hvordan det oppleves: «Er vi ikke på deltid, må vi vel være på heltid?» Svaret på «Er dette heltid?» blir på ulike sider «Nei», «Litt» og «Heltid og deltid».",
        "Studieform er likevel noe av det som betyr mest for den som søker. Den avgjør hvordan man søker, om man kan få lån og stipend fra Lånekassen, hvor mye tid man må sette av og når man starter. Allerede i dag har Søknad og opptak egne sider for heltid og deltid.",
      ]}
    >
      <div style={{ display: "grid", border: line, borderRadius: 8, overflow: "hidden", background: "var(--bi-basic-white)" }}>
        {rows.map(({ path, says }, index) => (
          <div key={path} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2fr)", gap: 12, padding: "8px 12px", borderTop: index ? line : undefined, alignItems: "start", fontSize: "0.875rem" }}>
            <Code>{path}</Code>
            <span>{says}</span>
          </div>
        ))}
      </div>
      {sourceLine}
    </TextThenWide>
  );
}

/** Menyen «Studier og kurs» i dag, sortert etter hva hvert valg egentlig er. */
const menuNow = [
  { label: "Bachelorstudier", kind: "Nivå" },
  { label: "Masterstudier", kind: "Nivå" },
  { label: "Executive MBA", kind: "Enkeltprogram" },
  { label: "Videreutdanning", kind: "Nivå og form" },
  { label: "Kurs for bedrifter og virksomheter", kind: "Målgruppe" },
  { label: "Ph.d.", kind: "Nivå" },
  { label: "Nettstudier", kind: "Form" },
  { label: "Stipender og scholarships", kind: "Støtte" },
  { label: "Hvordan søke studieplass", kind: "Støtte" },
];
const kindColor: Record<string, string> = { Nivå: accent, "Nivå og form": "#6196f4", Enkeltprogram: "#475e75", Målgruppe: "#6196f4", Form: "#475e75", Støtte: "#6b7a8a" };

function MenuSlide() {
  return (
    <TextAndVisual
      text={[
        "Menyknappen «Studier og kurs» i toppen går til /studiesok/, et søk som ikke har noen H1 i HTML-en. Kategorien «Studier og kurs» inne i menyen går derimot til /studier-og-kurs/. Det er to forskjellige steder med samme navn.",
        "Menyen har ni valg, og de er sortert etter seks ulike prinsipper: nivå, nivå og form i ett, ett enkeltprogram, målgruppe, form og støtte. Et valg i menyen utelukker derfor ikke de andre, og Kurs er ikke et valg.",
      ]}
    >
      <Caption>Menyen «Studier og kurs» i dag</Caption>
      <div style={{ display: "grid", gap: 4 }}>
        {menuNow.map(({ label, kind }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "4px 8px", background: "var(--bi-basic-white)", border: line, borderRadius: 5, fontSize: "0.8125rem" }}>
            <span>{label}</span>
            <Tag color={kindColor[kind]}>{kind}</Tag>
          </div>
        ))}
        <div style={warn}>Kurs: 164 sider, ikke i menyen</div>
      </div>
      <div style={{ display: "grid", gap: 2, fontSize: "0.75rem", color: muted }}>
        <span>
          Menyknappen: <Code>/studiesok/</Code>
        </span>
        <span>
          Kategorien i menyen: <Code>/studier-og-kurs/</Code>
        </span>
      </div>
    </TextAndVisual>
  );
}

function VidereutdanningSlide() {
  return (
    <TextAndVisual
      text={[
        "Videreutdanning har 29 sider på nivå to, og de er ordnet etter fem ulike prinsipper. Den som leter etter et fag, må velge mellom «Finans og økonomi», «Masternivå», «Nettstudier» og «Oslo» i samme liste, og alle fire kan inneholde samme kurs.",
        "Fagsidene (ti stykker) er likevel et godt utgangspunkt. De ligner allerede på fagområdene i forslaget.",
      ]}
    >
      <Caption>Nivå to i Videreutdanning, 29 sider</Caption>
      <div style={{ display: "grid", gap: 8 }}>
        {videreutdanningAxes.map(({ axis, color, pages }) => (
          <div key={axis} style={{ display: "grid", gap: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Tag color={color} solid>
                {axis}
              </Tag>
              <span style={{ fontSize: "0.75rem", color: muted }}>{pages.length}</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              {pages.map((page) => (
                <span key={page} style={{ ...mono, padding: "0 5px", border: `1px solid ${color}`, borderRadius: 4, fontSize: "0.6875rem", lineHeight: 1.5 }}>
                  {page}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </TextAndVisual>
  );
}

/** Det første valget fjerner ikke alternativer: samme tilbud kan nås fra flere veier. */
function SeveralPathsSlide() {
  return (
    <TextAndVisual
      text={[
        "Et første valg bør fjerne alternativer, men det gjør det ikke her. Master of Management kan nås fra Master, fra Videreutdanning og fra menyen, og brukeren vet ikke hvilket valg som hadde noe å si. Kurs på masternivå har dessuten «Master of Management» som overordnet side.",
        "Presentasjonen kaller det «beslutninger skal telle»: når man har valgt, skal man ikke også måtte vurdere de andre veiene. Det gjelder også søk: samme tilbud på flere adresser gir duplikater og splittet lenkekraft.",
      ]}
    >
      <Caption>Executive MBA og Master of Management: flere veier inn</Caption>
      <div style={{ display: "grid", gap: 4 }}>
        {severalPaths.map(({ path, what }) => (
          <div key={path} style={{ display: "grid", gap: 1, padding: "4px 8px", background: "var(--bi-basic-white)", border: line, borderRadius: 5 }}>
            <Code>{path}</Code>
            <span style={{ fontSize: "0.75rem", color: muted }}>{what}</span>
          </div>
        ))}
      </div>
    </TextAndVisual>
  );
}

/** Samme type tilbud har ulike merkelapper, og noen mangler. */
function LabelsSlide() {
  return (
    <TextThenWide
      text={[
        "Merkelappen over programnavnet er det som skal skille tilbudene, men den følger ingen felles regel. Noen studier har ingen kategori, kurs står som studier, og en bachelorgrad ligger blant mastergradene. Prosjektledelse (30 stp.) finnes med tre ulike merkelapper.",
        "Presentasjonen tegner det som en struktur: «Executive» skiller ikke mellom bachelor- og masterkurs, og majors og «Bachelor + Master» har ingen kategori. Når merkelappene ikke er til å stole på, kan heller ikke lister og filtre være det.",
      ]}
    >
      <div style={{ border: line, borderRadius: 8, overflow: "hidden", background: "var(--bi-basic-white)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1.2fr) minmax(0, 0.8fr) minmax(0, 1.6fr)", gap: 12, padding: "6px 12px", background: "var(--bi-neutral-10)", fontSize: "0.75rem", fontWeight: 700, color: muted }}>
          <span>Tilbud</span>
          <span>Merkelapp i dag</span>
          <span>Listet under</span>
          <span>Problem</span>
        </div>
        {labelMess.map(({ name, label, where, issue }) => (
          <div key={name} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1.2fr) minmax(0, 0.8fr) minmax(0, 1.6fr)", gap: 12, padding: "7px 12px", borderTop: line, alignItems: "start", fontSize: "0.875rem" }}>
            <strong>{name}</strong>
            <span style={{ color: label.startsWith("Ingen") ? "#475e75" : undefined }}>{label}</span>
            <span style={{ color: muted }}>{where}</span>
            <span>{issue}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: "0.75rem", color: muted }}>Kilde: presentasjonen «Kategorisering av studier og kurs på BI», strukturen slik den var på bi.no.</div>
    </TextThenWide>
  );
}

function CoursesSlide() {
  const max = courseFolders[0].count;
  return (
    <TextAndVisual
      text={[
        "Under /kurs/ ligger 164 sider, 39 % av alt under Studier og kurs. Adressen /studier-og-kurs/kurs/ gir 404, så det finnes ingen oversikt, og kurs er ikke et valg i menyen.",
        "Mappene følger interne produktnavn og sier ikke noe om nivå. Spesialkurs og høyskolekurs inneholder begge kurs på bachelornivå. Nivået står i tittelen på 133 av 164 sider, men med over ti ulike formuleringer, fra «Kurs på bachelornivå» til «bachelorkurs på deltid» og «Part-time Master’s Course».",
      ]}
    >
      <Caption>Sider per mappe under /kurs/</Caption>
      <div style={{ display: "grid", gap: 5 }}>
        {courseFolders.map(({ folder, count }) => (
          <div key={folder} style={{ display: "grid", gridTemplateColumns: "minmax(0, 150px) minmax(0, 1fr) 24px", alignItems: "center", gap: 8 }}>
            <Code>{folder}</Code>
            <div style={{ height: 12, borderRadius: 3, background: accent, width: `${(count / max) * 100}%`, minWidth: 4 }} />
            <span style={{ fontSize: "0.75rem", color: muted, textAlign: "right" }}>{count}</span>
          </div>
        ))}
      </div>
      <div style={warn}>
        <Code color="#475e75">/studier-og-kurs/kurs/</Code> gir 404
      </div>
    </TextAndVisual>
  );
}

function NamesSlide() {
  const sameH1 = [
    { h1: "Finans", pages: ["/bachelorstudier/finans/", "/bachelorstudier/business-administration/finans/", "/masterstudier/finance/", "/phd/finans/"] },
    { h1: "Rettsvitenskap", pages: ["/bachelorstudier/rettsvitenskap/", "/masterstudier/master-i-rettsvitenskap/"] },
    { h1: "Data Science for Business", pages: ["/bachelorstudier/data-science-for-business/", "/masterstudier/data-science-for-business/"] },
  ];
  return (
    <TextThenWide
      text={[
        "Samme side har ulike navn avhengig av hvor man ser. Master in Finance heter «Finance» i Master-oversikten, «Finans» som H1 og «Master i finans | BI» som tittel. Brukeren møter tre navn på ett studium.",
        "Motsatt har ulike sider samme navn. «Finans» er H1 på fire sider, og Rettsvitenskap, Forretningsjus og økonomi og Data Science for Business har samme H1 på bachelor og master. Søkemotoren ser fire sider som alle heter «Finans», og tittelen «Finans | BI» er identisk på to av dem.",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 12 }}>
        <Panel style={{ display: "grid", gap: 6, alignContent: "start" }}>
          <Caption>Ett studium, tre navn: /masterstudier/finance/</Caption>
          {[
            ["Lenke i Master-oversikten", "Finance"],
            ["H1 på siden", "Finans"],
            ["Tittel i søkeresultatet", "Master i finans | BI"],
          ].map(([where, name]) => (
            <div key={where} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 8, fontSize: "0.875rem" }}>
              <span style={{ color: muted }}>{where}</span>
              <strong>{name}</strong>
            </div>
          ))}
        </Panel>
        <Panel style={{ display: "grid", gap: 8, alignContent: "start" }}>
          <Caption>Flere sider, samme H1</Caption>
          {sameH1.map(({ h1, pages }) => (
            <div key={h1} style={{ display: "grid", gap: 2 }}>
              <strong style={{ fontSize: "0.875rem" }}>
                «{h1}» <span style={{ fontWeight: 400, color: muted }}>på {pages.length} sider</span>
              </strong>
              {pages.map((page) => (
                <Code key={page} color={muted}>
                  {page}
                </Code>
              ))}
            </div>
          ))}
        </Panel>
      </div>
      {sourceLine}
    </TextThenWide>
  );
}

const branchColor: Record<string, string> = {
  "studere-finans": "#475e75",
  bachelorstudier: accent,
  masterstudier: "#6196f4",
  phd: "#9ec0f1",
  videreutdanning: "#6b7a8a",
  kurs: "#6b7a8a",
  "kurs-for-bedrifter": "#9fb0c2",
};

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
            <Code>{path}</Code>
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
    <TextAndVisual
      text={[
        "Ingen av de 176 sidene vi sjekket har brødsmule, verken synlig eller som BreadcrumbList-markering. Det eneste som viser hvor man er, er en tilbakelenke øverst, for eksempel «Master | Finn ditt masterstudium».",
        "86 av sidene har programdata (EducationalOccupationalProgram), men ingen av de 27 videreutdanningssidene har det, og heller ikke Master in Business, som er porten til sju majors. De dypeste sidene ligger fem nivåer ned.",
      ]}
    >
      <Caption>Toppen av /masterstudier/finance/ i dag</Caption>
      <Panel style={{ display: "grid", gap: 8, padding: 10 }}>
        <div style={{ fontSize: "0.75rem", color: accent }}>← Master | Finn ditt masterstudium</div>
        <div style={{ display: "grid", gap: 2 }}>
          <span style={{ fontSize: "0.75rem", color: muted }}>Master 120 stp</span>
          <strong style={{ fontSize: "1.25rem", fontFamily: "var(--bi-font-family-brand)" }}>Finans</strong>
        </div>
        <div style={{ ...warn, fontSize: "0.75rem", padding: "3px 8px" }}>Ingen brødsmule, ingen BreadcrumbList</div>
      </Panel>
      <Caption>Dypeste adresse, 5 nivåer ned</Caption>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 4 }}>
        {["studier-og-kurs", "videreutdanning", "kompetanseheving-bransjeprogram", "ai-i-finansnaringen", "etikk-og-regulering-i-ai"].map((segment, index) => (
          <Fragment key={segment}>
            {index > 0 && <span style={{ color: muted }}>/</span>}
            <span style={{ ...mono, padding: "0 5px", border: `1px solid ${softAccent}`, borderRadius: 4, fontSize: "0.6875rem", lineHeight: 1.6 }}>{segment}</span>
          </Fragment>
        ))}
      </div>
    </TextAndVisual>
  );
}

function UrlRulesSlide() {
  const issues = [
    { issue: "Språk", example: "/masterstudier/finance/ og /bachelorstudier/finans/", count: "Begge språk, uten regel" },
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
        "Adresser og titler følger ingen felles regler. Språk, store bokstaver og tall bak adressen varierer fra side til side, og det lager duplikater som deler lenkekraft og forvirrer søkemotorer.",
        "Sidene med tall bak adressen har søstersider med samme tittel og H1 i stikkprøvene, og begge er canonical for seg selv. En canonical til en engelsk side kan føre til at den norske siden ikke vises i norske søkeresultater.",
      ]}
    >
      <div style={{ display: "grid", gap: 0, border: line, borderRadius: 8, overflow: "hidden", background: "var(--bi-basic-white)" }}>
        {issues.map(({ issue, example, count }, index) => (
          <div key={issue} style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 2fr) minmax(0, 1.2fr)", gap: 12, padding: "8px 12px", alignItems: "start", borderTop: index ? line : undefined, fontSize: "0.875rem" }}>
            <strong>{issue}</strong>
            <Code>{example}</Code>
            <span style={{ color: muted, fontSize: "0.8125rem" }}>{count}</span>
          </div>
        ))}
      </div>
      {sourceLine}
    </TextThenWide>
  );
}

const challengeSlides: Record<number, () => React.ReactElement> = {
  0: RepeatedChoiceSlide,
  1: IncompleteListsSlide,
  2: StudyFormSlide,
  3: MenuSlide,
  4: VidereutdanningSlide,
  5: SeveralPathsSlide,
  6: LabelsSlide,
  7: CoursesSlide,
  8: NamesSlide,
  9: FinanceSlide,
  10: BreadcrumbSlide,
  11: UrlRulesSlide,
};

export function IaChallenge({ only }: { only: number }) {
  const Slide = challengeSlides[only];
  return <Slide />;
}
