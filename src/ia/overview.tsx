import { AreaIcon } from "../areaIcons";
import structureImage from "../assets/struktur.jpg";
import { areaNames, areaSlug, changeOrder, pages, type Change, type Group } from "./data";
import { sectionCounts } from "./today";
import { ArrowRight, Breadcrumb, Caption, Code, ImageWithText, Panel, Tag, TextThenWide, accent, ink, line, muted } from "./ui";

export const changeStyle: Record<Change, { background: string; text: string; bar: string }> = {
  "Samme sted": { background: "var(--bi-neutral-10)", text: "var(--bi-neutral-70)", bar: "#9fb0c2" },
  Rettes: { background: "var(--bi-primary-5)", text: "var(--bi-primary-80)", bar: "#9ec0f1" },
  Flyttes: { background: "var(--bi-primary-10)", text: "var(--bi-primary-80)", bar: "#6196f4" },
  "Slås sammen": { background: "#e4e9ef", text: "#334a60", bar: "#6b7a8a" },
  "Blir filter": { background: "var(--bi-primary-20)", text: "var(--bi-primary-90)", bar: "#475e75" },
  "Ny side": { background: "#0b4db4", text: "#ffffff", bar: "#0b4db4" },
};

/** Hovedendringen for en rad: den som flytter, slår sammen eller lager noe nytt går foran en ren retting. */
export const primaryChange = (changes: Change[]): Change => changes.find((change) => change !== "Samme sted" && change !== "Rettes") ?? (changes.includes("Rettes") ? "Rettes" : "Samme sted");

function TreeLine({ depth = 0, label, note, tag, color, strong }: { depth?: number; label: string; note?: string; tag?: string; color?: string; strong?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", flexWrap: "wrap", gap: 6, paddingLeft: depth * 16, fontSize: "0.8125rem", lineHeight: 1.5 }}>
      {depth > 0 && <span style={{ color: "#9fb0c2" }}>└</span>}
      <span style={{ fontWeight: strong ? 700 : 400 }}>{label}</span>
      {note && <span style={{ color: muted, fontSize: "0.75rem" }}>{note}</span>}
      {tag && <Tag color={color}>{tag}</Tag>}
    </div>
  );
}

function TreeDiagramSlide() {
  return (
    <ImageWithText
      src={structureImage}
      ratio={2400 / 1323}
      pageWidth={1100}
      stacked
      alt="Strukturforslaget: Studier og kurs deler seg i Heltid, Deltid og Nettstudier, med Temasider ved siden av"
      text={[
        "Hele strukturen på ett blikk. Første valg er studieform: heltid, deltid eller nettstudier. Under hver ligger nivåene, og under nivåene ligger programmene.",
        "Temasider ligger ved siden av treet og lenker direkte til programsidene: videreutdanning, språk, campuser, studere markedsføring og økonomi, og de ni fagområdene med underkategorier.",
        "Artikkelsidene «Studere heltid, deltid og nettstudier på BI» forklarer hva hver studieform betyr.",
      ]}
    />
  );
}

function StructureSlide() {
  const before = sectionCounts.filter(({ count }) => count > 3);
  const added = { tag: "ny", color: accent };
  return (
    <TextThenWide
      text={[
        "Til venstre ligger strukturen i dag, med antall sider per gren. Til høyre den foreslåtte. Studieform kommer først, og nivåene ligger under hver form. Kurs får en plass under Deltid, kampanjesidene går inn i fagområdene, og Fagområder blir en egen vei inn ved siden av.",
        "Antall sider endres lite. Det som endres er hvor de bor, og hvordan man kommer til dem.",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 12 }}>
        <Panel style={{ display: "grid", gap: 2, alignContent: "start" }}>
          <Caption>I dag: 424 sider under /studier-og-kurs/</Caption>
          <TreeLine label="Studier og kurs" strong />
          {before.map(({ path, count, flag }) => (
            <TreeLine key={path} depth={1} label={path} note={`${count}`} tag={flag ? "mangler hjem" : undefined} color="#6b7a8a" />
          ))}
        </Panel>
        <Panel style={{ display: "grid", gap: 2, border: `1.5px solid ${accent}`, alignContent: "start" }}>
          <Caption>Foreslått</Caption>
          <TreeLine label="Studier og kurs" strong />
          <TreeLine depth={1} label="Heltid" tag={added.tag} color={added.color} strong />
          <TreeLine depth={2} label="Årsenhet" tag={added.tag} color={added.color} />
          <TreeLine depth={2} label="Bachelor" note="/bachelorstudier/" />
          <TreeLine depth={2} label="Master" note="/masterstudier/, uten deltidsgradene" />
          <TreeLine depth={2} label="Ph.D." note="/phd/" />
          <TreeLine depth={2} label="Studere heltid på BI" tag={added.tag} color={added.color} />
          <TreeLine depth={1} label="Deltid" note="/videreutdanning/" strong />
          <TreeLine depth={2} label="Kurs på bachelornivå" note="94 kurs" />
          <TreeLine depth={2} label="Kurs på masternivå" note="66 kurs" />
          <TreeLine depth={2} label="Grader" note="+ Bygg din egen grad" />
          <TreeLine depth={2} label="Kurs for bedrifter" note="26 + 21 bransjeprogram + 4" />
          <TreeLine depth={2} label="Studere deltid på BI" note="9" />
          <TreeLine depth={1} label="Nettstudier" note="/nettstudier/ · egne produktsider" strong />
          <TreeLine depth={1} label="Fagområder" note="9 nye + 4 flyttet · på tvers" tag="stiplet vei inn" color="#6b7a8a" strong />
          <TreeLine depth={1} label="Søknad og opptak, Stipender og andre støttesider" note="40" />
        </Panel>
      </div>
    </TextThenWide>
  );
}

function ProgramPagesSlide() {
  const formGroups: Group[] = ["Heltid", "Deltid", "Nettstudier"];
  const stats = formGroups.map((group) => {
    const rows = pages.filter((page) => page.group === group);
    const counts = Object.fromEntries(changeOrder.map((change) => [change, rows.filter((row) => primaryChange(row.changes) === change).length])) as Record<Change, number>;
    return { group, total: rows.length, counts };
  });
  const total = stats.reduce((sum, { total: count }) => sum + count, 0);
  const staying = stats.reduce((sum, { counts }) => sum + counts["Samme sted"] + counts.Rettes, 0);
  const moving = stats.reduce((sum, { counts }) => sum + counts.Flyttes + counts["Slås sammen"] + counts["Blir filter"], 0);
  const created = stats.reduce((sum, { counts }) => sum + counts["Ny side"], 0);
  return (
    <TextThenWide
      text={[
        `Av ${total} sider og grupper av sider i de tre studieformene blir ${staying} liggende der de er, de fleste med rettet H1, tittel og brødsmule. ${moving} får ny plass i treet, slås sammen eller blir filter, og ${created} er nye (oversikter, informasjonssider og produktsider). Tabellen under viser hver enkelt.`,
        "Heltid er nesten uendret. Det store arbeidet ligger i Deltid, der kurs og grader får plass i treet, og i Nettstudier, der hver grad får en egen produktside. De fleste adressene beholdes, mens brødsmulen viser den nye plassen.",
      ]}
    >
      <div style={{ display: "grid", gap: 10, padding: 14, background: "var(--bi-basic-white)", border: line, borderRadius: 8 }}>
        {stats.map(({ group, total: count, counts }) => (
          <div key={group} style={{ display: "grid", gridTemplateColumns: "100px minmax(0, 1fr) 40px", alignItems: "center", gap: 10 }}>
            <strong style={{ fontSize: "0.875rem" }}>{group}</strong>
            <div style={{ display: "flex", height: 18, borderRadius: 4, overflow: "hidden" }}>
              {changeOrder.map((change) =>
                counts[change] ? <div key={change} title={`${change}: ${counts[change]}`} style={{ flex: counts[change], background: changeStyle[change].bar }} /> : null,
              )}
            </div>
            <span style={{ fontSize: "0.8125rem", color: muted, textAlign: "right" }}>{count}</span>
          </div>
        ))}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", fontSize: "0.75rem", color: muted }}>
          {changeOrder.map((change) => (
            <span key={change} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: changeStyle[change].bar }} />
              {change}
            </span>
          ))}
        </div>
      </div>
    </TextThenWide>
  );
}

function FinanceExampleSlide() {
  const groups = [
    { level: "Heltid", items: ["Bachelor i finans", "Bachelor in Business Administration (BBA)", "Siviløkonom (bachelor + master)", "Master in Finance", "Master in Quantitative Finance", "Master i bærekraft og finans", "Major in Finance (Master in Business)", "Ph.D. i finans, regnskap og samfunnsøkonomi"] },
    { level: "Deltid", items: ["Finans og økonomi (fagside)", "Kurs på bachelornivå: Finansiell analyse og verdsettelse, Finansiell styring m.fl.", "Kurs på masternivå: Finansiell strategi"] },
    { level: "Nettstudier", items: ["Nettstudier – Økonomi og administrasjon", "Årsenhet i bedriftsøkonomi"] },
    { level: "Artikler og bedrift", items: ["Hvorfor studere økonomi ved BI?", "Kurs for bedrifter: Finans", "Bransjeprogram for finansnæringen"] },
  ];
  return (
    <TextThenWide
      text={[
        "Finans er et godt eksempel. I dag er det tolv sider i sju grener. I forslaget er det én fagområdeside, Finans, økonomi og regnskap, som samler alt på tvers av studieform, og programsidene blir værende der de er i treet.",
        "Fagområdesiden erstatter /studere-finans/ og /studere-okonomi/. Hver programside får brødsmule og studievei, så den som kommer inn på Bachelor i finans ser veien videre til Master in Finance og Ph.D. i finans.",
      ]}
    >
      <Panel style={{ display: "grid", gap: 10, padding: 14 }}>
        <div style={{ display: "grid", gap: 2 }}>
          <Breadcrumb items={["Studier og kurs", "Fagområder", areaNames.finans]} />
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--bi-font-family-brand)", fontSize: "1.25rem", fontWeight: 700, color: accent }}>
            <AreaIcon area={areaNames.finans} height="0.9em" />
            {areaNames.finans}
          </div>
          <Code color={muted}>/studier-og-kurs/fagomrader/{areaSlug(areaNames.finans)}/</Code>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
          {groups.map(({ level, items }) => (
            <div key={level} style={{ display: "grid", gap: 3, alignContent: "start" }}>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: accent, borderBottom: `2px solid ${accent}`, paddingBottom: 2 }}>{level}</div>
              {items.map((item) => (
                <div key={item} style={{ padding: "2px 6px", border: line, borderRadius: 4, background: "var(--bi-neutral-10)", fontSize: "0.8125rem" }}>
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, fontSize: "0.8125rem" }}>
          <strong>Studieveien:</strong>
          {["Bachelor i finans", "Master in Finance", "Ph.D. i finans"].map((step, index) => (
            <span key={step} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              {index > 0 && <ArrowRight size={22} />}
              {step}
            </span>
          ))}
        </div>
      </Panel>
    </TextThenWide>
  );
}

const bachelorGroups: { area: string; items: string[] }[] = [
  { area: areaNames.ki, items: ["Data Science for Business", "Digital Business"] },
  { area: areaNames.finans, items: ["Business Administration (BBA)", "Finans", "Siviløkonom", "Økonomi og administrasjon"] },
  { area: areaNames.juss, items: ["Eiendomsmegling, jus og økonomi", "Forretningsjus og økonomi", "Rettsvitenskap"] },
  { area: areaNames.marked, items: ["Markedsføring, kommunikasjon og teknologi", "International Management"] },
];

const masterCourses: { header: string; items: string[] }[] = [
  { header: "To semester · 30 stp.", items: ["Analytics and AI for Strategic Management", "Arbeidsrett og arbeidsliv", "Consulting", "Endringsledelse", "Finansiell strategi"] },
  { header: "Ett semester · 15 stp.", items: ["Arbeidsglede og livskvalitet", "Det verdiskapende styret", "Generativ AI for Business", "Global økonomi", "Ytringsklima og ledelse"] },
];

function SearchBar({ placeholder }: { placeholder: string }) {
  return <div style={{ padding: "5px 8px", border: line, borderRadius: 5, background: "var(--bi-basic-white)", fontSize: "0.75rem", color: muted }}>🔍 {placeholder}</div>;
}

function ListSketchSlide() {
  return (
    <TextThenWide
      text={[
        "Slik kan oversiktene se ut, tegnet etter skissene i presentasjonen. Alle har søk og filtre øverst, og brødsmulen sier hvilken studieform og hvilket nivå man er i. Bachelor under Heltid er gruppert etter fagområde, med en knapp for å sammenligne studier.",
        "Deltid › Kurs på masternivå grupperer kursene etter oppstart og omfang, og har «Bygg din egen grad» som verktøy. Samme oppsett brukes for Kurs på bachelornivå, så de to sidene skiller seg bare på innholdet.",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 12 }}>
        <Panel style={{ display: "grid", gap: 8, padding: 12, alignContent: "start" }}>
          <Breadcrumb items={["Studier og kurs", "Heltid", "Bachelor"]} />
          <strong style={{ fontFamily: "var(--bi-font-family-brand)", fontSize: "1.0625rem" }}>Utforsk bachelorstudier på BI</strong>
          <SearchBar placeholder="Skriv hva du kan ønske å studere" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <strong style={{ fontSize: "0.8125rem" }}>Studier</strong>
            <Tag color={accent}>Sammenlign studier</Tag>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px 10px" }}>
            {bachelorGroups.map(({ area, items }) => (
              <div key={area} style={{ display: "grid", gap: 3, alignContent: "start" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: "0.6875rem", fontWeight: 700, color: accent }}>
                  <AreaIcon area={area} height="0.9em" />
                  {area}
                </div>
                {items.map((item) => (
                  <div key={item} style={{ padding: "2px 6px", border: line, borderRadius: 4, fontSize: "0.6875rem", background: "var(--bi-neutral-10)" }}>
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Panel>
        <Panel style={{ display: "grid", gap: 8, padding: 12, alignContent: "start" }}>
          <Breadcrumb items={["Studier og kurs", "Deltid", "Kurs på masternivå"]} />
          <strong style={{ fontFamily: "var(--bi-font-family-brand)", fontSize: "1.0625rem" }}>Utforsk videreutdanning på masternivå</strong>
          <SearchBar placeholder="Skriv om dine ønsker og din erfaring, så hjelper vi deg" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <strong style={{ fontSize: "0.8125rem" }}>Kurs · Høst 2026</strong>
            <Tag color={accent} solid>
              Bygg din egen grad
            </Tag>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 }}>
            {masterCourses.map(({ header, items }) => (
              <div key={header} style={{ display: "grid", gap: 3, alignContent: "start" }}>
                <div style={{ fontSize: "0.6875rem", fontWeight: 700, color: accent }}>{header}</div>
                {items.map((item) => (
                  <div key={item} style={{ padding: "2px 6px", border: line, borderRadius: 4, fontSize: "0.6875rem", background: "var(--bi-neutral-10)" }}>
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </TextThenWide>
  );
}

function ProgramSketchSlide() {
  const sections = ["Hva lærer du?", "Hvorfor velge dette studiet?", "Karrieremuligheter", "Studieplan", "Muligheter i studietiden", "Studieavgift", "Opptakskrav"];
  return (
    <TextThenWide
      text={[
        "Slik kan toppen og sidestrukturen på programsiden se ut. Innholdet er det samme som i dag, men siden vet hvor den bor: brødsmule med studieform og nivå øverst, merkelapp med tilbudstype og studiepoeng, fagområdet som lenker, studieveien i faget og andre studier fra samme underkategori nederst.",
      ]}
    >
      <Panel style={{ display: "grid", gap: 12, padding: 16 }}>
        <Breadcrumb items={["Studier og kurs", "Heltid", "Master", "Master in Finance"]} size="0.8125rem" />
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.6fr) minmax(0, 1fr)", gap: 20 }}>
          <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
            <div style={{ fontSize: "0.75rem", color: accent, fontWeight: 700 }}>
              Master <span style={{ color: muted, fontWeight: 400 }}>· 120 studiepoeng · Heltid</span>
            </div>
            <strong style={{ fontSize: "1.75rem", lineHeight: 1.1, fontFamily: "var(--bi-font-family-brand)" }}>Master in Finance</strong>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              <Tag color={accent}>{areaNames.finans}</Tag>
              <Tag color="#6196f4">Finans og investering</Tag>
            </div>
            <div style={{ height: 56, borderRadius: 6, background: "var(--bi-neutral-10)", display: "flex", alignItems: "center", paddingLeft: 10, fontSize: "0.8125rem", color: muted }}>Ingress</div>
            <div style={{ display: "grid", gap: 4, padding: 10, borderRadius: 6, border: `1.5px solid ${accent}`, background: "var(--bi-primary-5)" }}>
              <strong style={{ fontSize: "0.8125rem" }}>Studieveien i finans</strong>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, fontSize: "0.8125rem" }}>
                <span>Bachelor i finans</span>
                <ArrowRight size={20} />
                <strong>Master in Finance</strong>
                <ArrowRight size={20} />
                <span>Ph.D. i finans</span>
              </div>
            </div>
            <div style={{ display: "grid", gap: 4, padding: 10, borderRadius: 6, border: line }}>
              <strong style={{ fontSize: "0.8125rem" }}>Major eller eget program?</strong>
              <span style={{ fontSize: "0.8125rem", color: muted }}>Major in Finance i Master in Business og Master in Finance har ulik bredde. Sammenlign dem her.</span>
            </div>
          </div>
          <div style={{ display: "grid", gap: 6, alignContent: "start", padding: 10, borderRadius: 6, background: "var(--bi-neutral-10)" }}>
            <strong style={{ fontSize: "0.8125rem" }}>På denne siden</strong>
            {sections.map((section) => (
              <span key={section} style={{ fontSize: "0.8125rem", color: accent }}>
                {section}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gap: 6 }}>
          <strong style={{ fontSize: "0.875rem" }}>Andre studier i Finans og investering</strong>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
            {["Master in Quantitative Finance", "Master i bærekraft og finans", "Major in Finance (Master in Business)"].map((item) => (
              <div key={item} style={{ padding: "8px 10px", borderRadius: 6, border: line, fontSize: "0.8125rem" }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </TextThenWide>
  );
}

function AreaSketchSlide() {
  const subs: { name: string; items: { title: string; level: string }[] }[] = [
    { name: "Finans og investering", items: [{ title: "Master in Finance", level: "Heltid · Master" }, { title: "Bachelor i finans", level: "Heltid · Bachelor" }, { title: "Finansiell analyse og verdsettelse", level: "Deltid · Kurs" }] },
    { name: "Regnskap og revisjon", items: [{ title: "Master i regnskap og revisjon", level: "Heltid · Master" }, { title: "Bli statsautorisert regnskapsfører (ARF)", level: "Deltid · Grad" }, { title: "Finansregnskap og regnskapsanalyse", level: "Deltid · Kurs" }] },
    { name: "Bærekraftig finans", items: [{ title: "Master i bærekraft og finans", level: "Heltid · Master" }, { title: "Bærekraftig finans", level: "Deltid · Kurs" }] },
  ];
  const levelColor = (level: string) => (level.startsWith("Heltid") ? accent : level.startsWith("Deltid") ? "#475e75" : "#6196f4");
  return (
    <TextThenWide
      text={[
        "Slik kan fagområdesiden se ut. Studier og kurs fra alle studieformer er gruppert etter underkategori, med filtre for studieform, nivå, sted, oppstart og bransje. Ekstra fagområder vises også, med merking av at det er det.",
        "Dette er samme oppsett som skissen av fagområdesiden for Finans, økonomi og regnskap i fagområdedelen, nå med plass i strukturen som den stiplede veien inn.",
      ]}
    >
      <Panel style={{ display: "grid", gap: 12, padding: 16 }}>
        <Breadcrumb items={["Studier og kurs", "Fagområder", areaNames.finans]} size="0.8125rem" />
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "var(--bi-font-family-brand)", fontSize: "1.75rem", lineHeight: 1.1, fontWeight: 700 }}>
          <AreaIcon area={areaNames.finans} height="0.9em" />
          {areaNames.finans}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: muted }}>Filter</span>
          {["Studieform", "Nivå", "Sted", "Oppstart", "Bransje"].map((filter) => (
            <span key={filter} style={{ padding: "2px 10px", borderRadius: 999, border: line, fontSize: "0.8125rem", background: "var(--bi-basic-white)" }}>
              {filter} ▾
            </span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 20 }}>
          <div style={{ display: "grid", gap: 12 }}>
            {subs.map(({ name, items }) => (
              <div key={name} style={{ display: "grid", gap: 4 }}>
                <strong style={{ fontSize: "0.9375rem", color: accent }}>{name}</strong>
                {items.map(({ title, level }) => (
                  <div key={title} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "5px 10px", borderRadius: 5, border: line, fontSize: "0.8125rem" }}>
                    <span>{title}</span>
                    <Tag color={levelColor(level)}>{level}</Tag>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gap: 10, alignContent: "start" }}>
            <div style={{ display: "grid", gap: 4, padding: 10, borderRadius: 6, background: "var(--bi-neutral-10)" }}>
              <strong style={{ fontSize: "0.8125rem" }}>Artikler</strong>
              <span style={{ fontSize: "0.8125rem", color: accent }}>Hvorfor studere økonomi ved BI?</span>
              <span style={{ fontSize: "0.8125rem", color: accent }}>Seks gode grunner til å ta videreutdanning i økonomi</span>
            </div>
            <div style={{ display: "grid", gap: 4, padding: 10, borderRadius: 6, background: "var(--bi-neutral-10)" }}>
              <strong style={{ fontSize: "0.8125rem" }}>For bedrifter</strong>
              <span style={{ fontSize: "0.8125rem", color: accent }}>Kurs for bedrifter: Finans</span>
            </div>
            <div style={{ display: "grid", gap: 4, padding: 10, borderRadius: 6, background: "var(--bi-neutral-10)" }}>
              <strong style={{ fontSize: "0.8125rem" }}>Eksperter og nettverk</strong>
              <span style={{ fontSize: "0.8125rem", color: accent }}>Institutt for finans</span>
            </div>
          </div>
        </div>
      </Panel>
    </TextThenWide>
  );
}

function NamingSlide() {
  const rules = [
    { element: "Navn", rule: "Det offisielle navnet, likt i oversikt, brødsmule, H1 og tittel", example: "«Finance», «Finans», «Master i finans» → «Master in Finance»" },
    { element: "Merkelapp", rule: "Tilbudstype og studiepoeng over navnet, etter samme regel for alle. «Nettstudier –» foran for nett", example: "«Master · 120 stp.», «Nettstudier – Bachelor · 180 stp.»" },
    { element: "H1", rule: "Nivå og fag, eller det offisielle engelske navnet", example: "«Finans» → «Bachelor i finans»" },
    { element: "Tittel", rule: "«{H1} | BI», kort nok til å vises, aldri «| BI | BI». Engelske navn kan få en norsk søkefrase", example: "«Master in Finance – master i finans | BI»" },
    { element: "URL", rule: "Små bokstaver, ingen tall bak, ingen parametere. Eksisterende adresser beholdes", example: "/phd/Strategi-… → /phd/strategi-…" },
    { element: "Brødsmule", rule: "Samme navn som H1: studieform, nivå og program, maks fire nivåer under Studier og kurs", example: "Studier og kurs › Deltid › Grader › Master of Management › Skatte- og avgiftsrett" },
    { element: "Lenketekst", rule: "Navnet på siden det lenkes til, uten «les mer»", example: "«Finance» → «Master in Finance»" },
  ];
  return (
    <TextThenWide
      text={[
        "Sju regler gjør at samme tilbud heter og ser likt ut overalt, og at en ny side kan navngis uten å diskutere det på nytt. Reglene bygger på det som allerede er best på bi.no: Bachelor in Management har nivå og ett navn overalt.",
      ]}
    >
      <div style={{ display: "grid", gap: 0, border: line, borderRadius: 8, overflow: "hidden", background: "var(--bi-basic-white)" }}>
        {rules.map(({ element, rule, example }, index) => (
          <div key={element} style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.6fr) minmax(0, 2fr) minmax(0, 1.8fr)", gap: 12, padding: "8px 12px", alignItems: "start", borderTop: index ? line : undefined, fontSize: "0.875rem" }}>
            <strong>{element}</strong>
            <span>{rule}</span>
            <span style={{ color: muted, fontSize: "0.8125rem" }}>{example}</span>
          </div>
        ))}
      </div>
    </TextThenWide>
  );
}

function DecisionSlide() {
  const steps = [
    { q: "Er det noe man kan søke på?", a: "Nei: støtteinnhold (Søknad og opptak, Stipender, «Studere heltid / deltid / nettstudier på BI»). Ja: gå videre." },
    { q: "Hvilken studieform?", a: "Heltid, deltid eller nettstudier (100 % digitalt). Én, aldri to. Finnes tilbudet i to former, får det en side per form, slik Markedsføringsledelse har." },
    { q: "Hvilket nivå?", a: "Heltid: årsenhet, bachelor, master, Ph.D. Deltid: kurs på bachelornivå, kurs på masternivå, grader, kurs for bedrifter. Nettstudier: årsenhet, kurs på bachelornivå, bachelor." },
    { q: "Er det en spesialisering av et program?", a: "Ja: legg den under programmet, maks ett nivå ned (Major, spesialisering). Nei: rett under nivået." },
    { q: "Hvilket hovedfagområde?", a: "Ett. Ekstra fagområder gir lenker og vises på de fagområdesidene, men flytter ikke siden." },
    { q: "Sted, oppstart, språk eller bransje?", a: "Settes som felt på siden og blir filter. Det blir aldri en mappe." },
    { q: "Finnes det en side med samme søkeintensjon?", a: "Ja: utvid den, eller slå sammen med 301. Nei: opprett siden, og navngi den etter navnereglene." },
  ];
  return (
    <TextThenWide
      text={[
        "Sju spørsmål, i fast rekkefølge, avgjør hvor en ny side skal ligge. De samme spørsmålene brukes når eksisterende sider ryddes, og de er grunnen til at tabellen under kan gjøres uten skjønn i hvert enkelt tilfelle.",
      ]}
    >
      <div style={{ display: "grid", gap: 8 }}>
        {steps.map(({ q, a }, index) => (
          <div key={q} style={{ display: "grid", gridTemplateColumns: "32px minmax(0, 1fr)", gap: 12, alignItems: "start" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, borderRadius: "50%", background: "var(--bi-primary-10)", color: accent, fontWeight: 700 }}>{index + 1}</span>
            <div style={{ display: "grid", gap: 2 }}>
              <strong style={{ fontSize: "0.9375rem" }}>{q}</strong>
              <span style={{ fontSize: "0.875rem", color: muted }}>{a}</span>
            </div>
          </div>
        ))}
      </div>
    </TextThenWide>
  );
}

function RoadmapSlide() {
  const phases = [
    {
      title: "Fase 1: Rettinger uten nye adresser",
      urls: "Ingen URL-endringer",
      color: "#6196f4",
      items: ["Brødsmuler og BreadcrumbList på alle sider", "H1, titler og merkelapper etter navnereglene", "Canonical, hreflang og programdata", "Menyknappen til oversiktssiden, H1 på Studiesøk", "Rydde parametere i interne lenker"],
    },
    {
      title: "Fase 2: Studieform og oversikter",
      urls: "Nye sider, få flyttinger",
      color: "#0b4db4",
      items: ["Heltid, Deltid og Nettstudier som første valg", "Nivåsider med filtre, og bryterne fjernes", "Mastergradene på deltid flyttes til Grader", "Produktsider for nettstudier", "Ni fagområdesider og ny meny"],
    },
    {
      title: "Fase 3: Rydd adressene",
      urls: "301 for omtrent 35 adresser",
      color: "#475e75",
      items: ["Kampanjesidene inn i fagområdene (8)", "Tall bak adressen og store bokstaver (22)", "Én ARF-side, og /videreutdanning/nettstudier/ til /nettstudier/", "Valgfritt: /kurs/ til /videreutdanning/ (164)", "Følge opp redirectkjeder og sitemap"],
    },
  ];
  return (
    <TextThenWide
      text={[
        "Arbeidet kan deles i tre faser, der den første ikke krever noen nye adresser. Det er rettinger som gir effekt raskt, og som ikke kan gå galt med omdirigeringer. Strukturen i fase 2 vises i brødsmulen og navigasjonen uten at programsidene må få nye adresser, så den kan innføres uten risiko for søketrafikken.",
        "Effekten kan følges med klikk fra organisk søk per fagområde og studieform, andelen besøk som starter på en programside og går videre, brødsmuler i søkeresultatene og antall omdirigeringer og duplikater i Search Console.",
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
        {phases.map(({ title, urls, color, items }) => (
          <Panel key={title} style={{ display: "grid", gap: 8, borderTop: `4px solid ${color}`, alignContent: "start" }}>
            <strong style={{ fontSize: "0.9375rem" }}>{title}</strong>
            <div>
              <Tag color={color}>{urls}</Tag>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 3, fontSize: "0.8125rem", color: ink }}>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </TextThenWide>
  );
}

const overviewSlides: Record<number, () => React.ReactElement> = {
  0: TreeDiagramSlide,
  1: StructureSlide,
  2: ProgramPagesSlide,
  3: FinanceExampleSlide,
  4: ListSketchSlide,
  5: ProgramSketchSlide,
  6: AreaSketchSlide,
  7: NamingSlide,
  8: DecisionSlide,
  9: RoadmapSlide,
};

export function IaOverview({ only }: { only: number }) {
  const Slide = overviewSlides[only];
  return <Slide />;
}
