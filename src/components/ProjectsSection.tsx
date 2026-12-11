import { useEffect, useRef, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

function PixelShutterImage({ src, alt }: { src: string; alt: string }) {
  const [revealed, setRevealed] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative aspect-[16/9] w-full overflow-hidden bg-[#0c0b0a]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
      />
      {/* 24-column pixel shutter wipe */}
      {revealed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-24"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="pixel-shutter-col h-full w-full bg-[var(--surface-base)]"
              style={{ animationDelay: `${(i % 8) * 35 + Math.floor(i / 8) * 25}ms` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onOpenLightbox,
}: {
  project: ProjectItem;
  index: number;
  onOpenLightbox: (src: string, title: string) => void;
}) {
  const [viewMode, setViewMode] = useState<'site' | 'admin'>(
    project.siteSnip ? 'site' : 'admin'
  );

  const activeSrc =
    viewMode === 'admin' && project.adminSnip
      ? project.adminSnip
      : project.siteSnip || project.adminSnip || '';

  return (
    <article className="group flex flex-col border border-[var(--border-subtle)] bg-[var(--surface-default)] transition-colors duration-150 hover:border-[var(--border-strong)]">
      {/* Top Bar: Index + Live/Admin Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface-base)] px-4 py-2.5">
        <span className="font-mono-ui text-xs tracking-[0.18em] text-[var(--text-muted)] uppercase">
          {String(index + 1).padStart(2, '0')} // {project.category}
        </span>

        {project.siteSnip && project.adminSnip ? (
          <div className="flex border border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setViewMode('site')}
              className={`font-mono-ui cursor-pointer px-2.5 py-1 text-[11px] font-bold tracking-[0.1em] uppercase transition-colors ${
                viewMode === 'site'
                  ? 'bg-[var(--accent)] text-white'
                  : 'bg-[var(--surface-default)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              Live Site
            </button>
            <button
              type="button"
              onClick={() => setViewMode('admin')}
              className={`font-mono-ui cursor-pointer border-l border-[var(--border-subtle)] px-2.5 py-1 text-[11px] font-bold tracking-[0.1em] uppercase transition-colors ${
                viewMode === 'admin'
                  ? 'bg-[var(--accent)] text-white'
                  : 'bg-[var(--surface-default)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              Admin Page
            </button>
          </div>
        ) : (
          <span className="font-mono-ui border border-[var(--border-subtle)] bg-[var(--surface-default)] px-2 py-0.5 text-[11px] tracking-[0.1em] text-[var(--accent)] uppercase">
            {project.adminSnip ? 'Admin System' : 'Web Platform'}
          </span>
        )}
      </div>

      {/* 16:9 Media Frame */}
      {activeSrc ? (
        <button
          type="button"
          onClick={() =>
            onOpenLightbox(
              activeSrc,
              `${project.title} — ${viewMode === 'admin' ? 'Admin Panel' : 'Live Website'}`
            )
          }
          className="relative block w-full cursor-zoom-in text-left focus:outline-none"
          aria-label={`Inspect ${project.title} screenshot`}
        >
          <PixelShutterImage src={activeSrc} alt={`${project.title} ${viewMode} screenshot`} />
          <span className="font-mono-ui pointer-events-none absolute right-3 bottom-3 border border-[var(--border-subtle)] bg-[var(--surface-scrim)] px-2 py-1 text-[10px] tracking-[0.14em] text-[var(--text-primary)] uppercase opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
            FULL PAGE SNIP ↗
          </span>
        </button>
      ) : (
        <div className="flex aspect-[16/9] w-full flex-col items-center justify-center border-b border-[var(--border-subtle)] bg-[#11100e] p-6 text-center">
          <span className="font-mono-ui text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
            AUTOMATED PIPELINE
          </span>
          <p className="mt-2 max-w-sm text-sm text-[var(--text-muted)]">
            {project.headline}
          </p>
        </div>
      )}

      {/* Caption Box */}
      <div className="flex flex-1 flex-col justify-between border-t border-[var(--border-subtle)] p-5 md:p-7">
        <div>
          <h3 className="text-xl leading-snug font-semibold tracking-tight text-[var(--text-primary)] md:text-2xl">
            {project.headline}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] md:text-[15px]">
            {project.summary}
          </p>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono-ui border border-[var(--border-subtle)] bg-[var(--surface-base)] px-2 py-0.5 text-[11px] tracking-[0.06em] text-[var(--text-secondary)]"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
            <span className="font-mono-ui text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {project.role}
            </span>
            <div className="flex items-center gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-ui border border-[var(--accent)] bg-[var(--accent-tint)] px-2 py-0.5 text-xs font-bold tracking-[0.08em] text-[var(--accent)] uppercase transition-colors hover:bg-[var(--accent)] hover:text-white"
                >
                  LIVE SITE ↗
                </a>
              ) : (
                <span className="font-mono-ui text-xs font-bold tracking-[0.1em] text-[var(--accent)] uppercase">
                  {project.title}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<'ALL' | 'ADMIN' | 'FRONTEND'>('ALL');
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  // Lock background page scroll (both <html> and <body>) & support Escape key while lightbox is open
  useEffect(() => {
    if (!lightbox) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox]);

  const filtered = PROJECTS.filter((p) => {
    if (filter === 'ALL') return true;
    if (filter === 'ADMIN') return Boolean(p.adminSnip);
    return !p.adminSnip;
  });

  return (
    <section id="work" className="mx-auto max-w-[90rem] border-t border-[var(--border-subtle)] px-5 py-16 md:px-10 md:py-24">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono-ui mb-2 text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
            SELECTED WORK &amp; ADMIN SYSTEMS
          </p>
          <h2 className="font-display text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Projects Built Here
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['ALL', 'ADMIN', 'FRONTEND'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`font-mono-ui cursor-pointer border px-3 py-1.5 text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                filter === tab
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {tab === 'ALL' ? `All (${PROJECTS.length})` : tab === 'ADMIN' ? 'With Admin Pages' : 'Frontend / Static'}
            </button>
          ))}
        </div>
      </div>

      {/* Editorial 2-column grid with uneven featured lead */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {filtered.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            onOpenLightbox={(src, title) => setLightbox({ src, title })}
          />
        ))}
      </div>

      {/* Snip Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col border border-[var(--border-strong)] bg-[var(--surface-base)]"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
              <span className="font-mono-ui text-xs font-bold tracking-[0.14em] text-[var(--text-primary)] uppercase">
                {lightbox.title}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="font-mono-ui cursor-pointer border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-bold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                CLOSE [ESC]
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#0c0b0a]">
              <img src={lightbox.src} alt={lightbox.title} className="block h-auto w-full" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
