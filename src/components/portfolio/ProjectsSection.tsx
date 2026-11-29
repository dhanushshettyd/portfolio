import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle, GithubLogo, Trophy } from "@phosphor-icons/react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

/*
 * Every `max-sm:` class below applies ONLY below 640px (real phones).
 * Tablets, laptops and desktops keep the original layout untouched.
 */

// Live project links. Matched by project title, so no data file edit is needed.
// A liveUrl set in src/data/portfolio.ts still takes priority over these.
const LIVE_LINKS: { match: string; url: string }[] = [
  { match: "solarsync", url: "https://projectsolarsync.netlify.app/" },
  { match: "swasth", url: "https://swasthelder.netlify.app/" },
];

function getLiveUrl(project: ProjectItem): string | undefined {
  if (project.liveUrl) return project.liveUrl;
  const title = project.title.toLowerCase();
  return LIVE_LINKS.find((link) => title.includes(link.match))?.url;
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const liveUrl = getLiveUrl(project);
  return (
    <article
      data-project-card
      className="glass-panel group flex w-[84vw] shrink-0 snap-center flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-silver/65 hover:shadow-[0_24px_60px_-24px_oklch(0_0_0_/_95%),0_0_32px_-12px_oklch(0.87_0_0_/_24%)] max-sm:w-[76vw] max-sm:rounded-2xl sm:w-auto sm:shrink"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-background max-sm:aspect-[16/9]">
        <img
          src={project.imageUrl}
          alt={`${project.title} project showcase`}
          loading="lazy"
          className="h-full w-full object-cover object-top contrast-105 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-background/10" />

        <div className="absolute bottom-4 left-4 flex items-center gap-2 max-sm:bottom-2 max-sm:left-2 max-sm:gap-1.5">
          <span className="rounded-full border border-silver/35 bg-background/85 px-3 py-1 text-xs font-medium tracking-[0.18em] text-silver backdrop-blur-md max-sm:px-2 max-sm:py-0.5 max-sm:text-[10px]">
            {project.number}
          </span>
          {project.achievement && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-silver/50 bg-foreground px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-foreground max-sm:gap-1 max-sm:px-2 max-sm:py-0.5 max-sm:text-[8px] max-sm:tracking-[0.1em]">
              <Trophy size={12} weight="fill" />
              Merit Winner
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7 max-sm:p-4 sm:p-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground max-sm:text-[9px] max-sm:tracking-[0.14em]">
          {project.category}
        </p>

        <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-foreground max-sm:mt-1.5 max-sm:text-xl sm:text-3xl">
          {project.title}
        </h3>

        {project.achievement && (
          <p className="mt-2 text-xs font-medium tracking-[0.12em] text-silver max-sm:mt-1 max-sm:text-[10px] max-sm:tracking-[0.08em]">
            {project.achievement}
          </p>
        )}

        <p className="mt-4 text-sm leading-relaxed font-light text-text-secondary max-sm:mt-2 max-sm:line-clamp-3 max-sm:text-xs max-sm:leading-snug">
          {project.description}
        </p>

        {/* Phones show the first 3 features only; everything shows from sm up */}
        <ul className="mt-5 grid gap-2 border-t border-border/70 pt-5 max-sm:mt-3 max-sm:gap-1.5 max-sm:pt-3 sm:grid-cols-2">
          {project.features.map((feat, i) => (
            <li
              key={feat}
              className={`flex items-start gap-2 text-xs font-light text-silver max-sm:gap-1.5 max-sm:text-[11px] ${
                i >= 3 ? "max-sm:hidden" : ""
              }`}
            >
              <CheckCircle size={14} weight="light" className="mt-0.5 shrink-0 text-muted-foreground" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2 max-sm:mt-3 max-sm:gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-surface-secondary px-3 py-1 text-[11px] font-normal text-text-secondary max-sm:px-2 max-sm:py-0.5 max-sm:text-[10px]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 pt-2 max-sm:mt-4 max-sm:gap-2 max-sm:pt-0">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium text-primary-foreground transition-all hover:scale-[1.03] hover:bg-silver max-sm:gap-1.5 max-sm:px-3.5 max-sm:py-2 max-sm:text-[11px]"
            >
              Live Project
              <ArrowUpRight size={15} weight="light" />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/80 px-5 py-2.5 text-xs font-medium text-foreground transition-all hover:scale-[1.03] hover:border-silver/70 max-sm:gap-1.5 max-sm:px-3.5 max-sm:py-2 max-sm:text-[11px]"
          >
            <GithubLogo size={15} weight="light" />
            GitHub Repository
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-project-card]",
        { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 76%", once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-x-clip bg-surface-secondary py-24 max-sm:py-16 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-muted-foreground">
            03 / Selected Work
          </p>
          <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-foreground max-sm:text-3xl sm:text-5xl">
            Things I&apos;ve Built.
          </h2>
          <p className="mt-4 text-base font-light text-text-secondary max-sm:text-sm">
            Turning ideas into practical solutions through technology.
          </p>
        </div>

        <div className="mt-14 flex w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-4 max-sm:mt-8 max-sm:gap-3 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}