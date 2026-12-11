import { useState } from 'react';

const SCREENS = [
  { name: 'CODE', label: 'Change screen' },
  { name: 'ADMIN', label: 'Change screen' },
  { name: 'TERM', label: 'Change screen' },
] as const;

export function PixelDesk() {
  const [lampOn, setLampOn] = useState(true);
  const [screenIndex, setScreenIndex] = useState(0);
  const [sips, setSips] = useState(0);

  const steamVisible = sips % 3 !== 2;
  const coffeeHeight = sips % 3 === 0 ? 4 : sips % 3 === 1 ? 2 : 0;

  return (
    <div className="flex flex-col items-center lg:items-end">
      <div className="relative w-full max-w-[440px] border border-[var(--border-subtle)] bg-[var(--surface-default)] p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
          <span className="font-mono-ui text-[11px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
            WORKSTATION.SVG
          </span>
          <span className="font-mono-ui text-[11px] tracking-[0.12em] text-[var(--accent)] uppercase">
            {SCREENS[screenIndex].name} · {lampOn ? 'LAMP ON' : 'LAMP OFF'}
          </span>
        </div>

        <svg
          viewBox="0 0 120 76"
          className="h-auto w-full select-none"
          shapeRendering="crispEdges"
          role="img"
          aria-label="Interactive pixel-art developer desk with clickable monitor, coffee mug, and lamp"
        >
          {/* Ambient lamp glow */}
          {lampOn && (
            <polygon
              points="18,22 34,22 44,58 6,58"
              fill="var(--accent)"
              opacity="0.11"
            />
          )}

          {/* Desk surface */}
          <rect x="4" y="58" width="112" height="3" fill="var(--border-strong)" />
          <rect x="10" y="61" width="4" height="12" fill="var(--border-default)" />
          <rect x="106" y="61" width="4" height="12" fill="var(--border-default)" />

          {/* Clickable Desk Lamp */}
          <g
            onClick={() => setLampOn((v) => !v)}
            className="cursor-pointer"
          >
            <title>{lampOn ? 'Turn off the lamp' : 'Turn on the lamp'}</title>
            <rect x="12" y="54" width="12" height="4" fill="var(--text-muted)" />
            <rect x="16" y="34" width="3" height="20" fill="var(--text-secondary)" />
            <rect x="16" y="24" width="3" height="10" fill="var(--text-secondary)" />
            <rect x="19" y="20" width="10" height="3" fill="var(--text-secondary)" />
            <rect x="24" y="18" width="10" height="5" fill={lampOn ? 'var(--accent)' : 'var(--text-muted)'} />
            <rect x="26" y="23" width="6" height="2" fill={lampOn ? '#ffd8b8' : 'var(--border-subtle)'} />
          </g>

          {/* Clickable Monitor */}
          <g
            onClick={() => setScreenIndex((i) => (i + 1) % SCREENS.length)}
            className="cursor-pointer"
          >
            <title>Change the screen</title>
            {/* Stand */}
            <rect x="55" y="50" width="10" height="6" fill="var(--text-muted)" />
            <rect x="49" y="56" width="22" height="2" fill="var(--text-secondary)" />
            {/* Bezel */}
            <rect x="34" y="14" width="52" height="36" fill="var(--border-strong)" />
            <rect x="36" y="16" width="48" height="32" fill="#0c0b0a" />

            {/* Screen 0: Code Editor */}
            {screenIndex === 0 && (
              <g>
                <rect x="38" y="18" width="10" height="28" fill="#181715" />
                <rect x="40" y="20" width="6" height="2" fill="var(--accent)" />
                <rect x="40" y="24" width="5" height="1" fill="#6b665f" />
                <rect x="40" y="27" width="6" height="1" fill="#6b665f" />
                <rect x="40" y="30" width="4" height="1" fill="#6b665f" />
                <rect x="50" y="20" width="18" height="2" fill="#e86f2c" />
                <rect x="52" y="24" width="24" height="2" fill="#cfccc6" />
                <rect x="52" y="28" width="16" height="2" fill="#847f78" />
                <rect x="54" y="32" width="22" height="2" fill="#cfccc6" />
                <rect x="54" y="36" width="12" height="2" fill="#e86f2c" />
                <rect x="50" y="40" width="20" height="2" fill="#847f78" />
              </g>
            )}

            {/* Screen 1: Admin Dashboard */}
            {screenIndex === 1 && (
              <g>
                <rect x="38" y="18" width="44" height="4" fill="#1f1d1a" />
                <rect x="40" y="19" width="8" height="2" fill="var(--accent)" />
                <rect x="38" y="24" width="13" height="10" fill="#1f1d1a" />
                <rect x="53" y="24" width="14" height="10" fill="#1f1d1a" />
                <rect x="69" y="24" width="13" height="10" fill="#1f1d1a" />
                <rect x="40" y="26" width="6" height="2" fill="#ffffff" />
                <rect x="55" y="26" width="8" height="2" fill="var(--accent)" />
                <rect x="71" y="26" width="6" height="2" fill="#ffffff" />
                <rect x="38" y="36" width="44" height="10" fill="#181715" />
                <rect x="41" y="40" width="4" height="4" fill="var(--accent)" />
                <rect x="47" y="38" width="4" height="6" fill="#cfccc6" />
                <rect x="53" y="39" width="4" height="5" fill="var(--accent)" />
                <rect x="59" y="37" width="4" height="7" fill="#cfccc6" />
                <rect x="65" y="41" width="4" height="3" fill="#847f78" />
                <rect x="71" y="38" width="4" height="6" fill="var(--accent)" />
              </g>
            )}

            {/* Screen 2: Terminal */}
            {screenIndex === 2 && (
              <g>
                <rect x="38" y="20" width="4" height="2" fill="var(--accent)" />
                <rect x="44" y="20" width="22" height="2" fill="#ffffff" />
                <rect x="38" y="24" width="32" height="2" fill="#847f78" />
                <rect x="38" y="28" width="26" height="2" fill="#847f78" />
                <rect x="38" y="32" width="14" height="2" fill="#52c41a" />
                <rect x="38" y="38" width="4" height="2" fill="var(--accent)" />
                <rect x="44" y="38" width="3" height="3" fill="#ffffff" />
              </g>
            )}
          </g>

          {/* Keyboard */}
          <rect x="44" y="56" width="32" height="2" fill="var(--text-secondary)" />

          {/* Clickable Coffee Mug */}
          <g
            onClick={() => setSips((s) => s + 1)}
            className="cursor-pointer"
          >
            <title>Take a sip</title>
            {steamVisible && (
              <g opacity="0.65">
                <rect x="93" y="40" width="2" height="3" fill="var(--text-muted)" />
                <rect x="97" y="38" width="2" height="4" fill="var(--text-muted)" />
              </g>
            )}
            <rect x="91" y="46" width="10" height="12" fill="var(--text-primary)" />
            <rect x="101" y="49" width="3" height="6" fill="var(--text-secondary)" />
            {coffeeHeight > 0 && (
              <rect
                x="92"
                y={47 + (4 - coffeeHeight)}
                width="8"
                height={coffeeHeight}
                fill="var(--accent)"
              />
            )}
          </g>

          {/* Small Pixel Plant */}
          <rect x="108" y="48" width="6" height="10" fill="var(--border-strong)" />
          <rect x="106" y="42" width="4" height="6" fill="#4f7a53" />
          <rect x="110" y="39" width="4" height="9" fill="#639668" />
          <rect x="113" y="43" width="3" height="5" fill="#4f7a53" />
        </svg>

        {/* Interactive Hotspot Buttons */}
        <div className="mt-3 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-3">
          <button
            type="button"
            onClick={() => setSips((s) => s + 1)}
            className="font-mono-ui cursor-pointer border border-[var(--border-subtle)] bg-[var(--surface-base)] px-2.5 py-1 text-[11px] tracking-[0.08em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Take a sip
          </button>
          <button
            type="button"
            onClick={() => setScreenIndex((i) => (i + 1) % SCREENS.length)}
            className="font-mono-ui cursor-pointer border border-[var(--border-subtle)] bg-[var(--surface-base)] px-2.5 py-1 text-[11px] tracking-[0.08em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Change screen
          </button>
          <button
            type="button"
            onClick={() => setLampOn((v) => !v)}
            className="font-mono-ui cursor-pointer border border-[var(--border-subtle)] bg-[var(--surface-base)] px-2.5 py-1 text-[11px] tracking-[0.08em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {lampOn ? 'Turn off lamp' : 'Turn on lamp'}
          </button>
        </div>
      </div>
    </div>
  );
}
