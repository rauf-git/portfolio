import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function PixelFooter() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [copied, setCopied] = useState(false);

  // Subtle animated pixel-grid canvas behind footer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let tick = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      tick += 0.03;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const step = 18;
      const styles = getComputedStyle(document.documentElement);
      const dotColor = styles.getPropertyValue('--pixel-canvas-dot').trim() || 'rgba(255,255,255,0.08)';
      const accentColor = styles.getPropertyValue('--pixel-canvas-accent').trim() || 'rgba(232,111,44,0.32)';

      for (let x = 0; x < w; x += step) {
        for (let y = 0; y < h; y += step) {
          const wave = Math.sin(x * 0.02 + tick) * Math.cos(y * 0.02 - tick * 0.7);
          if (wave > 0.78) {
            ctx.fillStyle = accentColor;
            ctx.fillRect(x, y, 4, 4);
          } else if (wave > 0.15) {
            ctx.fillStyle = dotColor;
            ctx.fillRect(x, y, 3, 3);
          }
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="relative mt-20 overflow-hidden border-t border-[var(--border-subtle)] pt-16 pb-20">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative mx-auto max-w-[90rem] px-5 md:px-10">
        <div
          className="grid grid-cols-1 gap-10 border border-[var(--border-subtle)] p-6 backdrop-blur-md md:grid-cols-12 md:p-10 lg:p-12"
          style={{ backgroundColor: 'var(--surface-scrim)' }}
        >
          {/* Left 6 columns */}
          <div className="flex flex-col justify-between gap-8 md:col-span-6">
            <p className="max-w-[34ch] text-xl leading-[1.45] font-medium text-[var(--text-primary)] sm:text-2xl">
              I’m a web developer who cares about the small details — from clean interfaces to practical admin dashboards.
            </p>

            <div>
              {/* Signature Copy Email CTA with 4 detached L-bracket corner reticles */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group relative inline-flex cursor-pointer items-stretch border border-[var(--border-default)] transition-transform duration-150 active:scale-[0.98]"
              >
                {/* Corner Reticles */}
                <span className="pointer-events-none absolute -top-1.5 -left-1.5 h-2.5 w-2.5 border-t border-l border-[var(--accent)]" />
                <span className="pointer-events-none absolute -top-1.5 -right-1.5 h-2.5 w-2.5 border-t border-r border-[var(--accent)]" />
                <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 border-b border-l border-[var(--accent)]" />
                <span className="pointer-events-none absolute -right-1.5 -bottom-1.5 h-2.5 w-2.5 border-r border-b border-[var(--accent)]" />

                <span className="flex w-11 items-center justify-center bg-[var(--accent)] text-white transition-colors group-hover:bg-[var(--accent-hover)]">
                  <svg width="16" height="12" viewBox="0 0 16 12" shapeRendering="crispEdges">
                    <rect x="0" y="0" width="16" height="2" fill="currentColor" />
                    <rect x="0" y="10" width="16" height="2" fill="currentColor" />
                    <rect x="0" y="2" width="2" height="8" fill="currentColor" />
                    <rect x="14" y="2" width="2" height="8" fill="currentColor" />
                    <rect x="2" y="3" width="2" height="2" fill="currentColor" />
                    <rect x="12" y="3" width="2" height="2" fill="currentColor" />
                    <rect x="4" y="5" width="2" height="2" fill="currentColor" />
                    <rect x="10" y="5" width="2" height="2" fill="currentColor" />
                    <rect x="6" y="7" width="4" height="2" fill="currentColor" />
                  </svg>
                </span>
                <span
                  className="font-mono-ui flex items-center px-4 py-2.5 text-xs font-bold tracking-[0.12em] uppercase"
                  style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                >
                  {copied ? 'COPIED TO CLIPBOARD ✓' : PROFILE.email}
                </span>
              </button>
              <p className="font-mono-ui mt-3 text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                CLICK TO COPY EMAIL · {PROFILE.phone}
              </p>
            </div>
          </div>

          {/* Right 6 columns: Index + Elsewhere */}
          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:border-l md:border-[var(--border-subtle)] md:pl-10">
            <div>
              <h2 className="font-mono-ui mb-4 text-xs tracking-[0.22em] text-[var(--text-muted)] uppercase">
                INDEX
              </h2>
              <ul className="space-y-2.5 text-sm font-bold tracking-wide uppercase">
                <li>
                  <a href="#" className="text-[var(--text-secondary)] hover:text-[var(--accent)]">
                    HOME
                  </a>
                </li>
                <li>
                  <a href="#work" className="text-[var(--text-secondary)] hover:text-[var(--accent)]">
                    WORK
                  </a>
                </li>
                <li>
                  <a href="#stack" className="text-[var(--text-secondary)] hover:text-[var(--accent)]">
                    STACK
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-[var(--text-secondary)] hover:text-[var(--accent)]">
                    ABOUT
                  </a>
                </li>
              </ul>
            </div>

            <div className="border-l border-[var(--border-subtle)] pl-6">
              <h2 className="font-mono-ui mb-4 text-xs tracking-[0.22em] text-[var(--text-muted)] uppercase">
                ELSEWHERE
              </h2>
              <ul className="space-y-2.5 text-sm font-bold tracking-wide uppercase">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    GITHUB ↗
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    EMAIL ↗
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    PHONE ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[var(--text-muted)] sm:flex-row">
          <span className="font-mono-ui tracking-[0.14em] uppercase">
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span className="font-mono-ui tracking-[0.14em] uppercase">
            BUILT WITH REACT + TYPESCRIPT + TAILWIND · DEPLOYED ON GITHUB PAGES
          </span>
        </div>
      </div>
    </footer>
  );
}
