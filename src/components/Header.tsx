import { useState } from 'react';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: 'work', href: '#work', bg: 'bg-[#e86f2c] text-white' },
  { label: 'stack', href: '#stack', bg: 'bg-[#f4f1ea] text-[#0c0b0a]' },
  { label: 'about', href: '#about', bg: 'bg-[#a33e08] text-white' },
  { label: 'contact', href: '#contact', bg: 'bg-[#f6c4a4] text-[#0c0b0a]' },
];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--border-subtle)] backdrop-blur-md transition-colors duration-200"
      style={{ backgroundColor: 'var(--surface-scrim)' }}
    >
      <div className="mx-auto flex h-14 max-w-[90rem] items-center justify-between px-5 md:px-10">
        <a
          href="#"
          aria-label="Abdul Rawoof — Home"
          className="group flex items-center gap-3 focus:outline-none"
        >
          {/* Crisp pixel-art AR monogram */}
          <svg
            width="40"
            height="28"
            viewBox="0 0 20 14"
            shapeRendering="crispEdges"
            className="text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)]"
          >
            {/* A */}
            <rect x="1" y="2" width="6" height="2" fill="currentColor" />
            <rect x="0" y="4" width="2" height="8" fill="currentColor" />
            <rect x="6" y="4" width="2" height="8" fill="currentColor" />
            <rect x="2" y="7" width="4" height="2" fill="currentColor" />
            {/* R */}
            <rect x="10" y="2" width="6" height="2" fill="currentColor" />
            <rect x="10" y="4" width="2" height="8" fill="currentColor" />
            <rect x="16" y="4" width="2" height="3" fill="currentColor" />
            <rect x="12" y="7" width="4" height="2" fill="currentColor" />
            <rect x="15" y="9" width="2" height="1" fill="currentColor" />
            <rect x="16" y="10" width="2" height="2" fill="currentColor" />
            {/* Orange pixel dot */}
            <rect x="18" y="10" width="2" height="2" fill="var(--accent)" />
          </svg>
          <span className="font-mono-ui hidden text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase sm:inline">
            RAWOOF.DEV
          </span>
        </a>

        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
                <rect x="6" y="6" width="4" height="4" fill="currentColor" />
                <rect x="7" y="2" width="2" height="2" fill="currentColor" />
                <rect x="7" y="12" width="2" height="2" fill="currentColor" />
                <rect x="2" y="7" width="2" height="2" fill="currentColor" />
                <rect x="12" y="7" width="2" height="2" fill="currentColor" />
                <rect x="3" y="3" width="2" height="2" fill="currentColor" />
                <rect x="11" y="3" width="2" height="2" fill="currentColor" />
                <rect x="3" y="11" width="2" height="2" fill="currentColor" />
                <rect x="11" y="11" width="2" height="2" fill="currentColor" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
                <rect x="6" y="2" width="4" height="2" fill="currentColor" />
                <rect x="4" y="4" width="2" height="2" fill="currentColor" />
                <rect x="2" y="6" width="2" height="4" fill="currentColor" />
                <rect x="4" y="10" width="2" height="2" fill="currentColor" />
                <rect x="6" y="12" width="6" height="2" fill="currentColor" />
                <rect x="12" y="10" width="2" height="2" fill="currentColor" />
                <rect x="8" y="4" width="2" height="6" fill="currentColor" />
                <rect x="10" y="8" width="2" height="2" fill="currentColor" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors duration-150 ${
              menuOpen
                ? 'border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--accent)]'
                : 'border-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            {menuOpen ? (
              <svg width="14" height="14" viewBox="0 0 14 14" shapeRendering="crispEdges">
                <rect x="2" y="2" width="2" height="2" fill="currentColor" />
                <rect x="4" y="4" width="2" height="2" fill="currentColor" />
                <rect x="6" y="6" width="2" height="2" fill="currentColor" />
                <rect x="8" y="8" width="2" height="2" fill="currentColor" />
                <rect x="10" y="10" width="2" height="2" fill="currentColor" />
                <rect x="10" y="2" width="2" height="2" fill="currentColor" />
                <rect x="8" y="4" width="2" height="2" fill="currentColor" />
                <rect x="4" y="8" width="2" height="2" fill="currentColor" />
                <rect x="2" y="10" width="2" height="2" fill="currentColor" />
              </svg>
            ) : (
              <svg width="16" height="14" viewBox="0 0 16 14" shapeRendering="crispEdges">
                <rect x="1" y="2" width="14" height="2" fill="currentColor" />
                <rect x="1" y="6" width="14" height="2" fill="currentColor" />
                <rect x="1" y="10" width="14" height="2" fill="currentColor" />
              </svg>
            )}
          </button>

          {menuOpen && (
            <nav
              aria-label="Primary"
              className="absolute top-12 right-0 flex w-44 flex-col gap-1.5 border border-[var(--border-subtle)] bg-[var(--surface-base)] p-2"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-mono-ui block px-3 py-1.5 text-right text-[13px] font-bold tracking-[0.12em] uppercase transition-transform duration-150 hover:-translate-x-1 ${item.bg}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
