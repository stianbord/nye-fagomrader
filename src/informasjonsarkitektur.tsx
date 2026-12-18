import { useState } from "react";
import { Button, Dialog, DialogCloseButton, DialogContent, DialogHeader } from "@bi-digital/react";
import { Carousel, Feedback, GradePreview, InsightPresentation, SummaryToc, summaryBox, summaryPartHeading, type TocItem } from "./result";
import { IaAction } from "./ia/actions";
import { IaChallenge } from "./ia/challenges";
import { IaOverview } from "./ia/overview";
import { IaProcess } from "./ia/process";
import { IaWhy } from "./ia/why";
import { ProgramList, programToc } from "./ia/programList";
import { StudyQuiz } from "./ia/studyQuiz";

const iaToc: TocItem[] = [
  { id: "ia-studiequiz", label: "Studiequiz" },
  { id: "ia-tilbakemelding", label: "Tilbakemelding" },
  { id: "ia-utfordringer", label: "Utfordringer", section: "Innsikt" },
  { id: "ia-hva-gjores", label: "Hva bør gjøres?" },
  { id: "ia-hvorfor", label: "Hvorfor bør dette gjøres?" },
  { id: "ia-oversikt", label: "Hvordan ser dette ut?" },
  { id: "ia-dentsu", label: "Dentsu forslag" },
  ...programToc,
];

const iaDeckOrder = ["ia-utfordringer", "ia-hva-gjores", "ia-hvorfor", "ia-oversikt", "ia-dentsu"];

export default function InformationArchitecturePage() {
  const [showGrades, setShowGrades] = useState(false);
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 24 }}>
      <SummaryToc items={iaToc} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <section>
          {/* Samme oppsett som fagområdequizen: overskrift og knapp til oversikten over karakterene på samme linje. */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, margin: "0 0 12px" }}>
            <h2 id="ia-studiequiz" style={{ scrollMarginTop: 16, margin: 0, fontFamily: "var(--bi-font-family-brand)", fontSize: "2rem", lineHeight: 1.2, color: "var(--bi-color-primary-text)" }}>Studiequiz</h2>
            <style>{`
              .bi-button.grade-toggle { --bic-button-size: 0; --bic-button-padding-block: 0.125rem; --bic-button-padding-inline: 0.75rem; }
            `}</style>
            <Button className="grade-toggle" size="medium" variant="text" aria-haspopup="dialog" onClick={() => setShowGrades(true)}>
              Vis oversikt over karakterer
            </Button>
          </div>
          <StudyQuiz />
          <Dialog open={showGrades} onClose={() => setShowGrades(false)} style={{ width: "min(1100px, 92vw)", maxWidth: "92vw", background: "var(--bi-basic-white)" }}>
            <DialogHeader>Oversikt over karakterer</DialogHeader>
            <DialogContent>
              <GradePreview topTitle="Struktur-guru" />
            </DialogContent>
            <DialogCloseButton aria-label="Lukk" onClick={() => setShowGrades(false)} />
          </Dialog>
        </section>

        <section style={{ margin: "48px 0 0" }}>
          <h2 id="ia-tilbakemelding" style={{ scrollMarginTop: 16, margin: "0 0 12px", fontFamily: "var(--bi-font-family-brand)", fontSize: "2rem", lineHeight: 1.2, color: "var(--bi-color-primary-text)" }}>Tilbakemelding</h2>
          <Feedback question="Noen studier eller kurs du tenker er plassert feil i strukturen, eller som har feil merkelapp eller navn?" />
        </section>

        <section style={{ margin: "48px 0 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, margin: "0 0 8px" }}>
            <h2 style={{ margin: 0, fontFamily: "var(--bi-font-family-brand)", fontSize: "2rem", lineHeight: 1.2, color: "var(--bi-color-primary-text)" }}>Innsikt</h2>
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
                { title: "Valg gjentas", content: <IaChallenge only={0} /> },
                { title: "Listene blander ulike grupperinger", content: <IaChallenge only={1} /> },
                { title: "Gjettelek for brukeren: heltid eller deltid?", content: <IaChallenge only={2} /> },
                { title: "Menyen blander prinsipper", content: <IaChallenge only={3} /> },
                { title: "Støtte ligger i feil seksjon", content: <IaChallenge only={4} /> },
                { title: "Menyen speiler ikke sidene", content: <IaChallenge only={5} /> },
                { title: "Strukturen gjemmer kurs og grader for søk", content: <IaChallenge only={6} /> },
                { title: "Like sider konkurrerer om samme søk", content: <IaChallenge only={13} /> },
                { title: "Merkelapp forvirring", content: <IaChallenge only={7} /> },
                { title: "Kurs med interne produktnavn", content: <IaChallenge only={8} /> },
                { title: "Ett studium har flere navn", content: <IaChallenge only={9} /> },
                { title: "Ingen brødsmule og ujevn programdata", content: <IaChallenge only={11} /> },
                { title: "Adresser og titler uten felles regler", content: <IaChallenge only={12} /> },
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
                { title: "Valg må bety noe", content: <IaAction only={11} /> },
                { title: "Nivåsidene beholder adressene sine", content: <IaAction only={12} /> },
                { title: "Tilbudstype og studiepoeng over navnet", content: <IaAction only={2} /> },
                { title: "Nettstudier får egne produktsider", content: <IaAction only={3} /> },
                { title: "Slik skiller nettsidene seg fra deltid", content: <IaAction only={16} /> },
                { title: "Det nettsidene også bør svare på", content: <IaAction only={17} /> },
                { title: "Deltid: kurs og grader etter nivå", content: <IaAction only={4} /> },
                { title: "Videreutdanning: hvert prinsipp får sitt sted", content: <IaAction only={13} /> },
                { title: "Temasider leder til programsidene", content: <IaAction only={5} /> },
                { title: "Det som ikke er en gren, blir filter", content: <IaAction only={6} /> },
                { title: "Ett navn per studium", content: <IaAction only={7} /> },
                { title: "Begreper og definisjoner", content: <IaAction only={14} /> },
                { title: "Spesialiseringer, majors og fordypninger", content: <IaAction only={15} /> },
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
                { title: "Hvorfor studieform må kommuniseres tydelig", content: <IaWhy only={1} /> },
                { title: "Hvert valg fjerner alternativer", content: <IaWhy only={2} /> },
                { title: "Brukerne lander på programsiden", content: <IaWhy only={3} /> },
                { title: "Ett hjem per side gir tydeligere søkesignaler", content: <IaWhy only={4} /> },
                { title: "Bedre kategorisering forhindrer at sider konkurrerer om samme søk", content: <IaChallenge only={14} /> },
                { title: "Kjente nivåsider beholder rangeringen", content: <IaWhy only={8} /> },
                { title: "Bør adressene følge brødsmulestien?", content: <IaWhy only={10} /> },
                { title: "Videreutdanning betyr videreutdanning", content: <IaWhy only={9} /> },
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
                { title: "URL-strukturen før og etter", content: <IaOverview only={10} /> },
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

          <div style={summaryBox}>
            <Carousel
              deck={{ id: "ia-dentsu", title: "Dentsu forslag" }}
              heading={
                <h3 id="ia-dentsu" style={{ ...summaryPartHeading, margin: 0 }}>
                  Dentsu forslag
                </h3>
              }
              slides={[
                { title: "Dentsu forslag: hele strukturen på én side", content: <IaProcess only={0} /> },
                { title: "Dentsus egen vurdering", content: <IaProcess only={13} /> },
                { title: "Færre innganger enn i det nåværende forslaget", content: <IaProcess only={2} /> },
                { title: "Søkeord som mister en egen side", content: <IaProcess only={3} /> },
                { title: "Nettstudier blir gjemt", content: <IaProcess only={4} /> },
                { title: "Heltid og deltid finnes ikke", content: <IaProcess only={5} /> },
                { title: "URL-strukturen i Dentsu forslag", content: <IaProcess only={6} /> },
                { title: "Nåværende forslag: studieform først", content: <IaProcess only={7} /> },
                { title: "Nåværende forslag: dette fungerer", content: <IaProcess only={8} /> },
                { title: "Nåværende forslag: dette bør vurderes", content: <IaProcess only={9} /> },
                { title: "Temasider og fagområdesider konkurrerer", content: <IaProcess only={14} /> },
                { title: "Egne sider for nettkurs: regler for søk", content: <IaProcess only={15} /> },
                { title: "URL-strukturen i nåværende forslag", content: <IaProcess only={10} /> },
                { title: "Adresser som forsvinner i Dentsu forslag", content: <IaProcess only={12} /> },
                { title: "Sammenligning av forslagene", content: <IaProcess only={11} /> },
              ]}
            />
          </div>
        </section>

        <section style={{ margin: "48px 0 0" }}>
          <ProgramList />
        </section>
      </div>
    </div>
  );
}
