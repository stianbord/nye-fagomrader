import { useContext, type CSSProperties, type ReactNode } from "react";
import { PresentationContext, StepVisual } from "../result";

export const muted = "var(--bi-color-neutral-text-secondary)";
export const ink = "var(--bi-color-neutral-text)";
export const accent = "#0b4db4";
export const softAccent = "#9ec0f1";
export const line = "1px solid var(--bi-color-neutral-stroke-subtle)";

export const mono: CSSProperties = { overflowWrap: "anywhere" };

/** Tekstavsnitt i samme stil som resten av innsikten. Fargen og størrelsen er de samme som i PPT-stilene forventer. */
export function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((text) => (
        <p key={text} style={{ margin: 0, color: muted, fontSize: "0.9375rem", whiteSpace: "pre-line" }}>
          {text}
        </p>
      ))}
    </>
  );
}

/** Tekst til venstre og en smal illustrasjon til høyre, som trinnene i fagområdedelen. */
export function TextAndVisual({ text, children }: { text: string[]; children: ReactNode }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "12px 32px", padding: "4px 0" }}>
      <div style={{ flex: "1 1 340px", maxWidth: 520, display: "grid", gap: 10 }}>
        <Paragraphs items={text} />
      </div>
      <StepVisual>{children}</StepVisual>
    </div>
  );
}

/** Tekst over en bred illustrasjon. */
export function TextThenWide({ text, children }: { text: string[]; children: ReactNode }) {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 980 }}>
      <div style={{ display: "grid", gap: 10, maxWidth: 820 }}>
        <Paragraphs items={text} />
      </div>
      {children}
    </div>
  );
}

export function Caption({ children }: { children: ReactNode }) {
  return <div style={{ fontSize: "0.8125rem", lineHeight: 1.3, fontWeight: 700, color: muted }}>{children}</div>;
}

export function Tag({ color = "#6b7a8a", solid = false, children }: { color?: string; solid?: boolean; children: ReactNode }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "1px 7px",
        borderRadius: 999,
        border: `1px solid ${color}`,
        background: solid ? color : "var(--bi-basic-white)",
        color: solid ? "#fff" : color,
        fontSize: "0.6875rem",
        fontWeight: 700,
        lineHeight: 1.5,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

export function Code({ children, color }: { children: ReactNode; color?: string }) {
  return <span style={{ ...mono, fontSize: "0.75rem", color: color ?? ink }}>{children}</span>;
}

export function Panel({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ padding: 12, boxSizing: "border-box", background: "var(--bi-basic-white)", border: line, borderRadius: 8, ...style }}>{children}</div>;
}

export function ArrowRight({ color = "#475e75", size = 28 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height="14" viewBox="0 0 44 14" aria-hidden="true" style={{ display: "block", flex: "none" }}>
      <line x1="0" y1="7" x2="40" y2="7" stroke={color} strokeWidth="1.5" />
      <polyline points="34,1.5 41,7 34,12.5" fill="none" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

/** En brødsmule: «Studier og kurs › Master › Master in Finance». */
export function Breadcrumb({ items, size = "0.75rem" }: { items: string[]; size?: string }) {
  return (
    <nav aria-label="Brødsmule" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2px 6px", fontSize: size, color: muted }}>
      {items.map((item, index) => (
        <span key={`${item}-${index}`} style={{ display: "inline-flex", alignItems: "center", gap: 6, color: index === items.length - 1 ? ink : accent, fontWeight: index === items.length - 1 ? 700 : 400 }}>
          {index > 0 && (
            <span aria-hidden="true" style={{ color: muted, fontWeight: 400 }}>
              ›
            </span>
          )}
          {item}
        </span>
      ))}
    </nav>
  );
}

/** Tekst ved siden av et bilde. I PPT-visningen får bildet en fast høyde, så hele sliden holder seg på én side. */
export function ImageWithText({ text, src, alt, ratio, pageWidth, stacked = false }: { text: string[]; src: string; alt: string; ratio: number; pageWidth: number; stacked?: boolean }) {
  const inPresentation = useContext(PresentationContext);
  const pptHeight = 520;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "16px 32px" }}>
      <div style={{ flex: stacked && !inPresentation ? "1 1 100%" : "1 1 300px", maxWidth: stacked && !inPresentation ? 820 : 440, display: "grid", gap: 10 }}>
        <Paragraphs items={text} />
      </div>
      <div style={{ flex: inPresentation ? "none" : stacked ? "1 1 100%" : "1 1 360px", width: inPresentation ? pptHeight * ratio : undefined, maxWidth: inPresentation ? undefined : pageWidth, borderRadius: 8, overflow: "hidden", border: line, lineHeight: 0 }}>
        <img src={src} alt={alt} style={{ display: "block", width: "100%", height: "auto" }} />
      </div>
    </div>
  );
}
