import { ExternalLink } from "lucide-react";
import skillverse from "../assets/skillverse.jpg";
import yumyard from "../assets/yumyard.jpg";
import { GitHubIcon } from "../components/BrandIcons";
import { CaseVisual } from "../components/CaseVisual";
import { Section } from "../components/Section";
import { personalProjects } from "../data/content";
import { trackPointer } from "../lib/trackPointer";

const screenshots = { yumyard, skillverse };
const link = "inline-flex min-h-11 items-center gap-2 font-semibold transition-colors hover:text-accent";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Personal projects"
      lede="Built outside my job, on my own, at hackathons or with classmates. The code is public."
      band
    >
      <div className="grid gap-6 md:grid-cols-2">
        {personalProjects.map(({ title, description, media, technologies, source, live }) => (
          <article
            key={title}
            onPointerMove={trackPointer}
            className="card reveal-card group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <div className="aspect-[440/254] overflow-hidden border-b border-line bg-bg">
              {media === "yumyard" || media === "skillverse" ? (
                <img
                  src={screenshots[media]}
                  alt={`${title} home page`}
                  width={1200}
                  height={542}
                  loading="lazy"
                  className="size-full object-cover object-left-top transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="hero-backdrop grid size-full place-items-center">
                  <CaseVisual name={media} />
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <h3 className="text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-muted">{description}</p>
              <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                {technologies.map((name) => (
                  <li key={name} className="rounded-md bg-band px-3 py-1 text-base font-medium text-accent">
                    {name}
                  </li>
                ))}
              </ul>
              {/* Above the card's pointer glow so the links stay crisp */}
              <div className="relative z-10 mt-auto flex flex-wrap gap-x-7 pt-5">
                <a href={source} target="_blank" rel="noopener noreferrer" className={link}>
                  <GitHubIcon />
                  Source code<span className="sr-only"> for {title}</span>
                </a>
                {live && (
                  <a href={live} target="_blank" rel="noopener noreferrer" className={link}>
                    <ExternalLink aria-hidden="true" className="size-5" />
                    Live site<span className="sr-only"> for {title}</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
