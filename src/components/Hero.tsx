import { useEffect, useState } from 'react';
import { PixelDesk } from './PixelDesk';

const TARGET_NAME = 'Abdul Rawoof';
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%&*';
const CYCLING_WORDS = ['INTUITIVE', 'RELIABLE', 'RESPONSIVE', 'SCALABLE', 'CLEAN'];

export function Hero() {
  const [displayName, setDisplayName] = useState(TARGET_NAME);
  const [wordIndex, setWordIndex] = useState(0);

  // Scramble decode animation on mount
  useEffect(() => {
    let frame = 0;
    const totalFrames = 22;
    const interval = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / totalFrames) * TARGET_NAME.length);
      const next = TARGET_NAME.split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < revealed) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');
      setDisplayName(next);
      if (frame >= totalFrames) {
        setDisplayName(TARGET_NAME);
        window.clearInterval(interval);
      }
    }, 36);

    return () => window.clearInterval(interval);
  }, []);

  // Cycle stepped pixel badge word
  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % CYCLING_WORDS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto max-w-[90rem] px-5 pt-14 pb-16 md:px-10 md:pt-20 md:pb-24">
      <div className="grid grid-cols-1 items-center gap-y-12 lg:grid-cols-[minmax(0,62ch)_1fr] lg:gap-x-20 xl:gap-x-28">
        {/* Left Column: Editorial / Dot-matrix intro */}
        <div className="order-2 lg:order-1">
          <p className="font-mono-ui mb-3 text-xs tracking-[0.22em] text-[var(--text-muted)] uppercase">
            ANDHRA PRADESH, INDIA · FREELANCE & FULL-STACK
          </p>
          <h1 className="font-display text-5xl leading-[1.02] font-black tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem]">
            {displayName}
          </h1>
          <p className="mt-2 text-lg font-medium text-[var(--text-secondary)] sm:text-xl">
            Full-Stack Web Developer &amp; UI Engineer
          </p>

          <p className="mt-8 max-w-[46ch] text-xl leading-[1.6] text-[var(--text-secondary)]">
            Building production websites, booking systems, and custom admin panels that feel{' '}
            <span className="aero-word mx-0.5">{CYCLING_WORDS[wordIndex]}</span>
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="font-mono-ui inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors duration-150 hover:bg-[var(--accent-hover)]"
            >
              View Selected Work ↓
            </a>
            <a
              href="https://github.com/rauf-git"
              target="_blank"
              rel="noreferrer"
              className="font-mono-ui inline-flex items-center gap-2 border border-[var(--border-default)] bg-[var(--surface-default)] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Pixel Desk */}
        <div className="order-1 lg:order-2">
          <PixelDesk />
        </div>
      </div>
    </section>
  );
}
