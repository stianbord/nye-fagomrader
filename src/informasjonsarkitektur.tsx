import { Carousel, InsightPresentation, SummaryToc, summaryBox, summaryPartHeading, type TocItem } from "./result";
import { IaAction } from "./ia/actions";
import { IaChallenge } from "./ia/challenges";
import { IaOverview } from "./ia/overview";
import { IaWhy } from "./ia/why";

const iaToc: TocItem[] = [
  { id: "ia-utfordringer", label: "Utfordringer" },
  { id: "ia-prosess", label: "Prosess" },
  { id: "ia-hva-gjores", label: "Hva bør gjøres?" },
  { id: "ia-hvorfor", label: "Hvorfor bør dette gjøres?" },
  { id: "ia-oversikt", label: "Hvordan ser dette ut?" },
];

const iaDeckOrder = ["ia-utfordringer", "ia-hva-gjores", "ia-hvorfor", "ia-oversikt"];

export default function InformationArchitecturePage() {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 24 }}>
      <SummaryToc items={iaToc} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <section>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 16, margin: "0 0 8px" }}>
            <InsightPresentation order={iaDeckOrder} coverTitle="Forslag til ny informasjonsarkitektur" label="PPT-visning" />
          </div>

          <div style={summaryBox}>
            <Carousel
              deck={{ id: "ia-utfordringer", title: "Utfordringer" }}
              heading={
                <h3 id="ia-utfordringer" style={{ ...summaryPartHeading, margin: 0 }}>
                  Utfordringer
                </h3>
              }
              slides={[
                { title: "Valg må bety noe", content: <IaChallenge only={0} /> },
                { title: "Listene blander ulike grupperinger", content: <IaChallenge only={1} /> },
                { title: "Er dette heltid? Siden sier det ikke", content: <IaChallenge only={2} /> },
                { title: "Menyen blander prinsipper", content: <IaChallenge only={3} /> },
                { title: "Videreutdanning er ordnet etter fem prinsipper", content: <IaChallenge only={4} /> },
                { title: "Samme tilbud på flere veier", content: <IaChallenge only={5} /> },
                { title: "Samme type tilbud, ulike merkelapper", content: <IaChallenge only={6} /> },
                { title: "Kurs uten oversikt, med produktnavn", content: <IaChallenge only={7} /> },
                { title: "Ett studium har flere navn, og flere sider har samme navn", content: <IaChallenge only={8} /> },
                { title: "Finans finnes overalt, men ingen steder", content: <IaChallenge only={9} /> },
                { title: "Ingen brødsmule og ujevn programdata", content: <IaChallenge only={10} /> },
                { title: "Adresser og titler uten felles regler", content: <IaChallenge only={11} /> },
              ]}
            />
          </div>

          <div style={summaryBox}>
            {/* Uten deck-egenskapen er seksjonen ikke med i PPT-visningen. Legg den til og ta med «ia-prosess» i iaDeckOrder når slidene er på plass. */}
            <Carousel
              heading={
                <h3 id="ia-prosess" style={{ ...summaryPartHeading, margin: 0 }}>
                  Prosess
                </h3>
              }
              slides={[
                {
                  title: "Slides kommer",
                  content: <p style={{ margin: 0, color: "var(--bi-color-neutral-text-secondary)", fontSize: "0.9375rem" }}>Her kommer slidene om prosessen.</p>,
                },
              ]}
            />
          </div>

          <div style={summaryBox}>
            <Carousel
              deck={{ id: "ia-hva-gjores", title: "Hva bør gjøres?" }}
              heading={
                <h3 id="ia-hva-gjores" style={{ ...summaryPartHeading, margin: 0 }}>
                  Hva bør gjøres?
                </h3>
              }
              slides={[
                { title: "Studieform først, så nivå", content: <IaAction only={1} /> },
                { title: "Tilbudstype og studiepoeng over navnet", content: <IaAction only={2} /> },
                { title: "Nettstudier får egne produktsider", content: <IaAction only={3} /> },
                { title: "Deltid: kurs og grader etter nivå", content: <IaAction only={4} /> },
                { title: "Temasider leder til programsidene", content: <IaAction only={5} /> },
                { title: "Det som ikke er en gren, blir filter", content: <IaAction only={6} /> },
                { title: "Ett navn per studium", content: <IaAction only={7} /> },
                { title: "Brødsmule og studievei på programsidene", content: <IaAction only={8} /> },
                { title: "Forside og meny viser alle innganger", content: <IaAction only={9} /> },
                { title: "Rettinger som ikke endrer adresser", content: <IaAction only={10} /> },
              ]}
            />
          </div>

          <div style={summaryBox}>
            <Carousel
              deck={{ id: "ia-hvorfor", title: "Hvorfor bør dette gjøres?" }}
              heading={
                <h3 id="ia-hvorfor" style={{ ...summaryPartHeading, margin: 0 }}>
                  Hvorfor bør dette gjøres?
                </h3>
              }
              slides={[
                { title: "Studieform er det som avgjør mest", content: <IaWhy only={1} /> },
                { title: "Hvert valg fjerner alternativer", content: <IaWhy only={2} /> },
                { title: "Brukerne lander på programsiden", content: <IaWhy only={3} /> },
                { title: "Ett hjem per side gir tydeligere søkesignaler", content: <IaWhy only={4} /> },
                { title: "Fagområdesider samler lenkekraft", content: <IaWhy only={5} /> },
                { title: "Færre valg gir lik plassering", content: <IaWhy only={6} /> },
                { title: "Bygger på fagområdeforslaget", content: <IaWhy only={7} /> },
              ]}
            />
          </div>

          <div style={summaryBox}>
            <Carousel
              deck={{ id: "ia-oversikt", title: "Hvordan ser dette ut?" }}
              heading={
                <h3 id="ia-oversikt" style={{ ...summaryPartHeading, margin: 0 }}>
                  Hvordan ser dette ut?
                </h3>
              }
              slides={[
                { title: "Oversikt over strukturen", content: <IaOverview only={0} /> },
                { title: "Dagens og foreslått struktur", content: <IaOverview only={1} /> },
                { title: "Hvor havner programsidene?", content: <IaOverview only={2} /> },
                { title: "Eksempel: Finans", content: <IaOverview only={3} /> },
                { title: "Skisse: Oversikter for heltid og deltid", content: <IaOverview only={4} /> },
                { title: "Skisse: Programside", content: <IaOverview only={5} /> },
                { title: "Skisse: Fagområdeside", content: <IaOverview only={6} /> },
                { title: "Navneregler", content: <IaOverview only={7} /> },
                { title: "Hvor skal en ny side ligge?", content: <IaOverview only={8} /> },
                { title: "Veikart i tre faser", content: <IaOverview only={9} /> },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
