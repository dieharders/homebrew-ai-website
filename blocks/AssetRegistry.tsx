import type { CSSProperties } from "react";
import styles from "./AssetRegistry.module.css";
import Section, { type T_Background } from "@/components/Section";
import { lilita_one } from "fonts/fonts";
import { cx } from "../utils/common";
import RegistryMock from "@/components/mocks/RegistryMock";
import Button from "@/components/Button";
import { COSMIX_URL } from "@/data/apps";

const CATEGORIES = ["UI", "Sound", "3D", "Video", "Images"];
/** The registry mark's bands (public/icons/registry.svg), in order: rose, amber, emerald, sky. */
const BANDS = ["#f43f5e", "#fbbf24", "#34d399", "#60a5fa"];

/**
 * The asset registry: the shared library every app (and any third-party
 * agent) pulls building blocks from, live at cosmix.openbrew.ai.
 */
export default function AssetRegistry(p: {
  id?: string;
  background?: T_Background;
}) {
  return (
    <Section id={p.id} background={p.background ?? "alternate"} size="wide">
      <div className={styles.layout}>
        <div>
          {/* <div className={styles.accentLine} /> */}
          <div className={styles.identity}>
            {/* The registry's mark. Decorative: the name beside it says what it is. Loaded as an image,
                like the app marks, so its gradient ids can't clash with the page's. */}
            <img
              src="/icons/registry.svg"
              alt=""
              aria-hidden
              width={44}
              height={44}
              className={styles.icon}
              draggable={false}
            />
            <span className={styles.name}>Cosmix: Asset Hub</span>
          </div>
          <h2 className={cx(lilita_one.className, styles.title)}>
            The asset registry built for personal agents
          </h2>
          <p className={styles.lead}>
            One source for creative assets. Agents can pull what they need:
            search, license, download and modify production-ready assets from
            the registry. Save space, save time, save tokens.
          </p>

          <Button
            href={COSMIX_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Open Cosmix in a new tab"
            className={cx(styles.visit, "gap-2")}
          >
            Visit
            {/* Screen readers get the full name; the arrow marks an external link. */}
            <span className="sr-only"> Cosmix</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 11 11 5M6 5h5v5" />
            </svg>
          </Button>
        </div>

        {/* The registry window, with the asset categories in a line beneath it. */}
        <div className={styles.showcase}>
          <RegistryMock />

          <ul className={styles.categories}>
            {CATEGORIES.map((c, i) => (
              <li
                key={c}
                className={styles.category}
                style={
                  {
                    "--band": BANDS[i % BANDS.length],
                    "--delay": `${Math.min(i, 5) * 4}%`,
                  } as CSSProperties
                }
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
