"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import styles from "./FeatureTabs.module.css";
import { cx } from "@/utils/common";
import type { T_AppFeature } from "@/data/apps";

/**
 * An app's features as a row of pill tabs over one card that shows the
 * selected feature, the first one open by default.
 *
 * Every panel is always rendered (the inactive ones are only
 * `visibility: hidden`), so crawlers get all of the text. The panels also share
 * one grid cell, so the card is always as tall as the longest feature and
 * switching tabs never moves the page.
 *
 * Follows the WAI-ARIA tabs pattern: arrow keys, Home and End move between
 * tabs and select as they go.
 */
export default function FeatureTabs(p: {
  /** Prefix for element ids; must be unique on the page (the app id). */
  idBase: string;
  features: T_AppFeature[];
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = p.features.length;

  function select(i: number) {
    const next = (i + count) % count;
    setActive(next);
    tabs.current[next]?.focus();
  }

  function onKeyDown(e: KeyboardEvent) {
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: count - 1,
    };
    if (e.key in moves) {
      e.preventDefault();
      select(moves[e.key]);
    }
  }

  const tabId = (i: number) => `${p.idBase}-feature-tab-${i}`;
  const panelId = (i: number) => `${p.idBase}-feature-${i}`;

  return (
    <div className={styles.root}>
      <div
        role="tablist"
        aria-label="Features"
        className={styles.tabs}
        onKeyDown={onKeyDown}
      >
        {p.features.map((f, i) => (
          <button
            key={f.label}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={tabId(i)}
            aria-selected={i === active}
            aria-controls={panelId(i)}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(i)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={styles.card}>
        {p.features.map((f, i) => (
          <div
            key={f.label}
            role="tabpanel"
            id={panelId(i)}
            aria-labelledby={tabId(i)}
            className={cx(styles.panel, i === active && styles.active)}
          >
            <h3 className={styles.title}>{f.title}</h3>
            <p className={styles.text}>{f.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
