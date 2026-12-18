import type { CSSProperties, ReactNode } from "react";
import styles from "./AppSpotlights.module.css";
import Section from "@/components/Section";
import Button from "@/components/Button";
import ExternalArrow from "@/components/ExternalArrow";
import FeatureTabs from "./FeatureTabs";
import { lilita_one } from "fonts/fonts";
import { cx } from "../utils/common";
import {
  APPS,
  STATUS_LABEL,
  type T_AppId,
} from "@/data/apps";

/**
 * One full-width section per app, in `APPS` order, alternating media left and
 * right. Copy comes from data/apps.tsx; the visual for each app is passed in
 * from the page (a video, a placeholder, or an animated mock) keyed by app id.
 *
 * Each section's id is the app id, so `/#paperbuff` etc. land here — the
 * header links unreleased apps to exactly that.
 */
export default function AppSpotlights(p: {
  /** One visual per app; keyed by `T_AppId` so a missing app is a type error. */
  media: Record<T_AppId, ReactNode>;
}) {
  return (
    <>
      {APPS.map((app, i) => {
        const live = app.status === "live";
        const flipped = i % 2 === 1;

        return (
          <Section
            key={app.id}
            id={app.id}
            // The ground is overridden per app (AppSpotlights.module.css).
            className={cx(styles.ground, styles[`ground-${app.id}`])}
            size="wide"
          >
            <article
              className={cx(styles.spotlight, flipped && styles.flipped)}
              style={{ "--app-accent": app.accent } as CSSProperties}
            >
              <div className={styles.intro}>
                <div className={styles.identity}>
                  <span className={cx(styles.icon, app.iconBg)}>{app.icon}</span>
                  <span className={styles.name}>{app.name}</span>
                  {!live && (
                    <span className={cx(styles.status, styles[`status-${app.status}`])}>
                      {STATUS_LABEL[app.status]}
                    </span>
                  )}
                </div>

                <h2 className={cx(lilita_one.className, styles.headline)}>
                  {app.headline}
                </h2>
                <p className={styles.pitch}>{app.pitch}</p>
              </div>

              <div className={styles.details}>
                <div className={styles.footer}>
                  <Button
                    href={live ? app.href : "#notify"}
                    target={live ? "_blank" : undefined}
                    rel={live ? "noopener" : undefined}
                    type="custom"
                    className={cx(styles.cta, "gap-2")}
                  >
                    {live ? `Try ${app.name}` : "Get notified at launch"}
                    <ExternalArrow />
                  </Button>
                </div>
              </div>

              <div className={styles.media}>
                <div className={styles.mediaInner}>{p.media[app.id]}</div>
                {/* The app's features, as tabs under the visual. */}
                <FeatureTabs idBase={app.id} features={app.features} />
              </div>
            </article>
          </Section>
        );
      })}
    </>
  );
}
