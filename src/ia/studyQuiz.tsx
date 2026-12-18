import { useState } from "react";
import { Button, Switch } from "@bi-digital/react";
import { CheckThickIcon, ChevronLeftIcon, ChevronRightIcon, CrossThickIcon } from "@bi-digital/icons";
import { GradeScreen, POINTS_PER_ROUND, ROUNDS, fmtPoints, optionStyle, roundButtonStyle, shuffleIndexes } from "../result";
import { programs, type ProgramEntry } from "./programs";
import { Code } from "./ui";

type Form = NonNullable<ProgramEntry["form"]>;

/** Kategoriene under hver studieform i forslaget, i samme rekkefølge og med samme navn som i menyen. */
const structure: { form: Form; categories: { level: string; label: string }[] }[] = [
  {
    form: "Heltid",
    categories: [
      { level: "Årsstudium", label: "Årsstudium" },
      { level: "Bachelor", label: "Bachelor" },
      { level: "Master", label: "Master" },
      { level: "Ph.D.", label: "Ph.D." },
    ],
  },
  {
    form: "Deltid",
    categories: [
      { level: "Grader", label: "Grader og spesialiseringer" },
      { level: "Kurs på bachelornivå", label: "Kurs på bachelornivå" },
      { level: "Kurs på masternivå", label: "Kurs på masternivå" },
      { level: "Kurs for bedrifter", label: "Kurs for bedrifter" },
    ],
  },
  {
    form: "Nettstudier",
    categories: [
      { level: "Årsstudium", label: "Årsstudium på nett" },
      { level: "Bachelor", label: "Bachelor og spesialiseringer på nett" },
      { level: "Kurs på bachelornivå", label: "Kurs på bachelornivå på nett" },
    ],
  },
];

const categoryLabel = (form?: string, level?: string) => structure.find((entry) => entry.form === form)?.categories.find((category) => category.level === level)?.label ?? level ?? "";

/** Riktig studieform gir 1 poeng og riktig kategori 1,5 poeng. Feil studieform avslutter spørsmålet. */
const FORM_POINTS = 1;
const CATEGORY_POINTS = POINTS_PER_ROUND - FORM_POINTS;

/** Ett spørsmål per studienavn. Finnes et studium flere steder (for eksempel både på deltid og på nett), er alle stedene riktige. */
const questions = (() => {
  const placed = programs.filter((entry) => entry.form && entry.level && entry.next && entry.kind !== "missing");
  const byTitle = new Map<string, ProgramEntry[]>();
  placed.forEach((entry) => byTitle.set(entry.title, [...(byTitle.get(entry.title) ?? []), entry]));
  return [...byTitle.entries()].map(([title, entries]) => ({ title, entries }));
})();

type Pick = { form?: Form; level?: string };

export function StudyQuiz() {
  const [order, setOrder] = useState(() => shuffleIndexes(questions.length));
  const [position, setPosition] = useState(0);
  const [picks, setPicks] = useState<Record<number, Pick>>({});
  const [finished, setFinished] = useState(false);
  /** Viser merkelappen og navnet slik de er i dag, eller slik de blir i forslaget. */
  const [showNew, setShowNew] = useState(false);

  const rounds = order.slice(0, ROUNDS);
  const questionIndex = rounds[position];
  const question = questions[questionIndex];
  const pick = picks[questionIndex] ?? {};

  const formRight = (index: number, form?: Form) => questions[index].entries.some((entry) => entry.form === form);
  const categoryRight = (index: number, form?: Form, level?: string) => questions[index].entries.some((entry) => entry.form === form && entry.level === level);
  const isAnswered = (index: number, value?: Pick) => Boolean(value?.form && (value.level || !formRight(index, value.form)));
  const pointsFor = (index: number, value?: Pick) => {
    if (!value || !isAnswered(index, value)) return 0;
    return (formRight(index, value.form) ? FORM_POINTS : 0) + (categoryRight(index, value.form, value.level) ? CATEGORY_POINTS : 0);
  };
  const roundPoints = rounds.map((index) => pointsFor(index, picks[index]));
  const score = roundPoints.reduce((sum, points) => sum + points, 0);
  const answeredCount = rounds.filter((index) => isAnswered(index, picks[index])).length;
  const done = isAnswered(questionIndex, pick);
  const lastRound = position === ROUNDS - 1;

  const restart = () => {
    setOrder(shuffleIndexes(questions.length));
    setPosition(0);
    setPicks({});
    setFinished(false);
  };
  const next = () => (lastRound ? setFinished(true) : setPosition(position + 1));

  if (finished) return <GradeScreen score={score} roundPoints={roundPoints} onRestart={restart} topTitle="Struktur-guru" />;

  const mark = (right: boolean) => (
    <span className="sq-pop" aria-label={right ? "Riktig" : "Feil"} style={{ display: "grid", placeItems: "center", width: 24, height: 24, marginLeft: "auto", borderRadius: "50%", background: right ? "var(--bi-primary-50)" : "var(--bi-alert-60)", color: "var(--bi-basic-white)", fontSize: 20 }}>
      {right ? <CheckThickIcon aria-hidden="true" /> : <CrossThickIcon aria-hidden="true" />}
    </span>
  );
  /** Samme fargelogikk som i fagområdequizen: valgt svar er blått eller rødt, og når spørsmålet er besvart, vises de riktige svarene. */
  const stateFor = (chosen: boolean, right: boolean, other: boolean) => (chosen ? (right ? "main" : "bad") : done ? (right ? "main" : "dim") : other ? "dim" : "idle");
  const places = question.entries;
  const shown = places[0];
  const label = showNew ? (shown.labelNext ?? shown.labelNow) : shown.labelNow;
  const name = showNew ? (shown.h1Next ?? shown.h1Now ?? shown.title) : (shown.h1Now ?? shown.title);

  return (
    <div style={{ display: "flex", flexDirection: "column", background: "var(--bi-color-primary-background)", borderRadius: "var(--bi-radius-xl)", padding: 28 }}>
      <style>{`
        @keyframes sq-pop { 0% { transform: scale(0); } 70% { transform: scale(1.2); } 100% { transform: scale(1); } }
        @keyframes sq-in { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: none; } }
        @keyframes sq-open { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
        .sq-pop { animation: sq-pop 260ms cubic-bezier(0.2, 0.9, 0.3, 1.3) both; }
        .sq-in { animation: sq-in 220ms ease-out both; }
        .sq-open { animation: sq-open 200ms ease-out both; }
        @media (prefers-reduced-motion: reduce) { .sq-pop, .sq-in, .sq-open { animation: none; } }
      `}</style>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "baseline", color: "var(--bi-primary-95)", fontSize: "1.5rem", fontWeight: 500 }}>
          <strong style={{ fontSize: "3.5rem", lineHeight: 1, fontWeight: 700, color: "var(--bi-primary-50)" }}>{fmtPoints(score)}</strong>
          <span>/{fmtPoints(answeredCount * POINTS_PER_ROUND)} poeng</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--bi-scale-3x)" }}>
          <span style={{ color: "var(--bi-color-primary-text-secondary)", fontSize: "1.25rem" }}>
            Spørsmål {position + 1} / {ROUNDS}
          </span>
          <Button icon size="large" variant="outlined" aria-label="Forrige spørsmål" disabled={position === 0} onClick={() => setPosition(position - 1)} style={roundButtonStyle(position === 0)}>
            <ChevronLeftIcon aria-hidden="true" />
          </Button>
          <Button icon size="large" variant="outlined" aria-label={lastRound ? "Se karakteren din" : "Neste spørsmål"} disabled={!done} onClick={next} style={roundButtonStyle(!done)}>
            <ChevronRightIcon aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={ROUNDS * POINTS_PER_ROUND}
        aria-valuenow={score}
        aria-label={`${fmtPoints(score)} poeng av ${fmtPoints(answeredCount * POINTS_PER_ROUND)} mulige så langt, maks ${fmtPoints(ROUNDS * POINTS_PER_ROUND)}`}
        style={{ position: "relative", height: 12, marginBottom: 20, borderRadius: "var(--bi-radius-medium)", background: "var(--bi-color-primary-stroke-subtle)", overflow: "hidden" }}
      >
        <div style={{ position: "absolute", inset: 0, width: `${((answeredCount * POINTS_PER_ROUND) / (ROUNDS * POINTS_PER_ROUND)) * 100}%`, borderRadius: "var(--bi-radius-medium)", background: "var(--bi-primary-10)", transition: "width 200ms ease" }} />
        <div style={{ position: "absolute", inset: 0, width: `${(score / (ROUNDS * POINTS_PER_ROUND)) * 100}%`, borderRadius: "var(--bi-radius-medium)", background: "var(--bi-primary-50)", transition: "width 200ms ease" }} />
      </div>

      <div key={position} className="sq-in">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 24px" }}>
          <div style={{ color: "var(--bi-color-primary-text-secondary)", fontSize: "1.125rem" }}>Hvor finner du</div>
          <Switch label="Vis ny merkelapp og nytt navn" checked={showNew} onChange={(event) => setShowNew(event.target.checked)} />
        </div>
        {/* Merkelappen over navnet, som på bi.no. */}
        <div style={{ display: "grid", gap: 2, margin: "6px 0 20px" }}>
          {label && (
            // Som på bi.no: tilbudstypen i blått og studiepoengene i mindre, grå skrift.
            <div style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--bi-primary-60)" }}>
              {label.split(" · ")[0]}
              {label.split(" · ")[1] && <span style={{ fontSize: "0.8125rem", fontWeight: 400, color: "var(--bi-color-primary-text-secondary)" }}> · {label.split(" · ")[1]}</span>}
            </div>
          )}
          <div style={{ fontWeight: 700, fontSize: "1.375rem" }}>{name}</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 32, alignItems: "start" }}>
          <div>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Velg studieform og kategori under Studier og kurs</div>
            <div style={{ display: "grid", gap: 4 }}>
              {structure.map(({ form, categories }) => {
                const chosen = pick.form === form;
                const right = formRight(questionIndex, form);
                const expanded = chosen && right;
                return (
                  <div key={form} style={{ display: "grid", gap: 6, margin: expanded ? "10px 0 16px" : undefined }}>
                    <button
                      type="button"
                      disabled={Boolean(pick.form)}
                      aria-expanded={chosen}
                      onClick={() => setPicks((current) => ({ ...current, [questionIndex]: { form } }))}
                      style={{ ...optionStyle(stateFor(chosen, right, Boolean(pick.form)), chosen), fontSize: "1rem" }}
                    >
                      {form}
                      {chosen && mark(right)}
                      <span style={{ marginLeft: chosen ? 12 : "auto", display: "flex", transform: expanded ? "rotate(90deg)" : undefined, transition: "transform 100ms ease" }}>
                        <ChevronRightIcon aria-hidden="true" />
                      </span>
                    </button>
                    {expanded && (
                      <div className="sq-open" style={{ display: "grid", gap: 4, marginLeft: 20 }}>
                        {categories.map(({ level, label }, index) => {
                          const categoryChosen = pick.level === level;
                          const categoryIsRight = categoryRight(questionIndex, form, level);
                          const treeLine = "2px solid var(--bi-color-primary-stroke)";
                          return (
                            <div key={level} style={{ position: "relative", paddingLeft: 20 }}>
                              {index < categories.length - 1 ? (
                                <>
                                  <span aria-hidden style={{ position: "absolute", left: 0, top: -4, bottom: 0, borderLeft: treeLine }} />
                                  <span aria-hidden style={{ position: "absolute", left: 0, top: "calc(50% - 1px)", width: 20, borderTop: treeLine }} />
                                </>
                              ) : (
                                <span aria-hidden style={{ position: "absolute", left: 0, top: -4, width: 20, height: "calc(50% + 4px)", borderLeft: treeLine, borderBottom: treeLine, borderBottomLeftRadius: 8, boxSizing: "border-box" }} />
                              )}
                              <button
                                type="button"
                                disabled={done}
                                onClick={() => setPicks((current) => ({ ...current, [questionIndex]: { form, level } }))}
                                style={{ ...optionStyle(stateFor(categoryChosen, categoryIsRight, false), categoryChosen), fontSize: "0.9375rem", width: "100%", boxSizing: "border-box" }}
                              >
                                {label}
                                {categoryChosen && mark(categoryIsRight)}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            {done ? (
              <div className="sq-open" style={{ display: "grid", gap: 16 }}>
                <Button size="large" variant="filled" style={{ width: "100%" }} onClick={next}>
                  {lastRound ? "Se karakteren din" : "Neste spørsmål"}
                </Button>
                <div style={{ fontWeight: 700, fontSize: "1.25rem", marginTop: 20 }}>Kontekst</div>
                <div style={{ display: "grid", gap: 20, padding: 20, background: "var(--bi-basic-white)", border: "1px solid var(--bi-color-primary-stroke-subtle)", borderRadius: "var(--bi-radius-large)" }}>
                  {places.map((place) => (
                    <div key={place.next} style={{ display: "grid", gap: 12 }}>
                      <div>
                        <div style={{ fontWeight: 700, color: "var(--bi-color-primary-text-secondary)", marginBottom: 4 }}>BI.no i dag</div>
                        {place.now ? <Code>{place.now}</Code> : <span>Har ikke en egen side</span>}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, color: "var(--bi-color-primary-text-accent)", marginBottom: 4 }}>Nytt forslag</div>
                        <div style={{ fontWeight: 600, marginBottom: 2 }}>
                          Studier og kurs › {place.form} › {categoryLabel(place.form, place.level)}
                        </div>
                        <Code>{place.next}</Code>
                      </div>
                      {place.reasons[0] && <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--bi-color-primary-text)" }}>{place.reasons[0]}</p>}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p style={{ margin: "30px 0 0", color: "var(--bi-color-primary-text-secondary)" }}>
                Riktig studieform gir {fmtPoints(FORM_POINTS)} poeng, og riktig kategori gir {fmtPoints(CATEGORY_POINTS)} poeng. Velger du feil studieform, går du videre uten å velge kategori.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
