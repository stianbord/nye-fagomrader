import { createContext, useContext, useEffect, useRef, useState } from "react";

/**
 * Strukturbildet fra «Hvordan ser dette ut?», bygd opp gjennom slidene i «Hva bør gjøres?».
 * Hvert trinn er en kopi av strukturbildet der det som ikke er bygd ennå, er dekket med bakgrunnsfargen.
 * På hver slide tones forrige trinn over i trinnet til sliden.
 */
const stepImages = import.meta.glob<string>("../assets/struktur-trinn/trinn-*.jpg", { eager: true, import: "default" });
const imageFor = (step: number) => stepImages[`../assets/struktur-trinn/trinn-${step}.jpg`];

export const BUILD_STEPS = 10;

/** Hvilket trinn sliden viser, og hvilket den tones fra. Uten from vises trinnet uten overgang. */
export const BuildContext = createContext<{ step: number; from?: number }>({ step: BUILD_STEPS });

const altText: Record<number, string> = {
  1: "Studier og kurs med de tre studieformene Heltid, Deltid og Nettstudier",
  2: "Nivåene under hver studieform",
  3: "Et eksempel på et program under hvert nivå på heltid",
  4: "Posisjon i URL-strukturen: mørke bokser ligger på nivå 1, lyse på nivå 2",
  5: "Tilbudstype og studiepoeng i hver boks",
  6: "Eksempler på produktsider under Nettstudier",
  7: "Eksempler på programmer under Deltid",
  8: "Temasider og samlesider, med Videreutdanning",
  9: "Campuser, Studere på engelsk og Fagområder",
  10: "Fagområdene med underkategorier",
};

const fadeCss = `
@keyframes structure-fade { from { opacity: 0; } to { opacity: 1; } }
.structure-fade { opacity: 0; }
.structure-fade[data-play="true"] { animation: structure-fade 1.6s ease-in-out 0.8s both; }
@media (prefers-reduced-motion: reduce) { .structure-fade, .structure-fade[data-play="true"] { animation: none; opacity: 1; } }
`;

/** Strukturbildet på trinnet i BuildContext. Overgangen spilles hver gang bildet kommer til syne. */
export function StructureBuild() {
  const { step, from } = useContext(BuildContext);
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || from === undefined) return;
    const observer = new IntersectionObserver(([entry]) => setPlay(entry.isIntersecting), { threshold: 0.6 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [from]);
  const complete = step >= BUILD_STEPS;
  const parts = Array.from({ length: step }, (_, index) => altText[index + 1]).join(". ");
  const alt = `Strukturen for Studier og kurs, ${complete ? "hele strukturen" : `trinn ${step} av ${BUILD_STEPS}`}. ${parts}.`;
  const image = { display: "block", width: "100%", height: "auto" } as const;
  return (
    <figure style={{ margin: 0, display: "grid", gap: 6 }}>
      <style>{fadeCss}</style>
      <div ref={ref} style={{ position: "relative", borderRadius: 8, overflow: "hidden" }}>
        {from === undefined ? (
          <img src={imageFor(step)} alt={alt} style={image} />
        ) : (
          <>
            <img src={imageFor(from)} alt="" aria-hidden="true" style={image} />
            <img src={imageFor(step)} alt={alt} className="structure-fade" data-play={play} style={{ ...image, position: "absolute", inset: 0 }} />
          </>
        )}
      </div>
      <figcaption style={{ fontSize: "0.75rem", color: "var(--bi-color-neutral-text-secondary)" }}>{complete && from === undefined ? "Hele strukturen." : `Strukturen bygges opp, trinn ${step} av ${BUILD_STEPS}.`}</figcaption>
    </figure>
  );
}
