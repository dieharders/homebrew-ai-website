'use client';

import type { AnimationEvent } from 'react';
import styles from './PartyEmoji.module.css';
import { cx } from '../utils/common';

interface PartyEmojiProps {
  emoji: string;
  className?: string;
}

/**
 * An emoji that wiggles every few seconds and pops a small burst of confetti
 * from where it sits. The wiggle is a CSS animation; each time a cycle starts
 * we fire the burst, so the two stay in step. Under reduced motion the
 * animation doesn't run, so no confetti fires either.
 */
export default function PartyEmoji({ emoji, className }: PartyEmojiProps) {
  const burst = async (e: AnimationEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Off-screen (scrolled past the hero): skip the burst.
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;

    const { default: confetti } = await import('@hiseb/confetti');
    confetti({
      // Viewport pixels: the library draws on a fixed full-screen canvas.
      position: {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      },
      count: 16,
      size: 0.6,
      velocity: 110,
      fade: true,
    });
  };

  return (
    <span
      className={cx(styles.emoji, className)}
      aria-hidden="true"
      onAnimationStart={burst}
      onAnimationIteration={burst}
    >
      {emoji}
    </span>
  );
}
