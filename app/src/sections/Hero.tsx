import { ArrowDown, Download } from "lucide-react";
import { Fragment } from "react";
import { ApiConsole } from "../components/ApiConsole";
import { SocialLinks } from "../components/SocialLinks";
import { TechIcon } from "../components/TechIcon";
import { coreStack, profile } from "../data/content";
import { trackPointer } from "../lib/trackPointer";

const button =
  "inline-flex min-h-13 items-center justify-center gap-2 rounded-lg px-6 font-semibold transition";

export function Hero() {
  return (
    <section
      id="top"
      onPointerMove={trackPointer}
      className="relative isolate flex overflow-hidden scroll-mt-16 flex-col border-b border-line lg:min-h-[calc(100svh-4rem)]"
    >
      <div aria-hidden="true" className="hero-light hero-light-warm absolute -z-10" />
      <div aria-hidden="true" className="hero-light hero-light-cool absolute -z-10" />
      <div aria-hidden="true" className="hero-dots absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-spot absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_27rem] lg:py-12">
        <div>
          <h1 className="text-[2.75rem] leading-none font-extrabold tracking-tight sm:text-7xl">
            {profile.name.split(" ").map((word, i) => (
              <Fragment key={word}>
                {i > 0 && " "}
                <span className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em] align-top">
                  <span className="word-up inline-block" style={{ animationDelay: `${i * 120}ms` }}>
                    {word}
                  </span>
                </span>
              </Fragment>
            ))}
          </h1>
          <p style={{ animationDelay: "250ms" }} className="rise mt-6 text-lg font-semibold text-accent sm:text-xl">{profile.title}</p>
          <p style={{ animationDelay: "350ms" }} className="rise mt-4 max-w-xl text-xl leading-snug font-medium sm:text-2xl">{profile.tagline}</p>
          <p style={{ animationDelay: "450ms" }} className="rise mt-4 max-w-xl text-muted">{profile.intro}</p>
          <div style={{ animationDelay: "550ms" }} className="rise mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className={`${button} bg-accent text-on-accent shadow-[0_10px_40px_-8px_var(--glow)] hover:brightness-110`}
            >
              View engineering work
              <ArrowDown aria-hidden="true" className="size-5" />
            </a>
            <a
              href={profile.resume}
              download
              className={`${button} border border-line bg-surface hover:border-accent`}
            >
              <Download aria-hidden="true" className="size-5" />
              Download resume
            </a>
          </div>
          <div style={{ animationDelay: "650ms" }} className="rise mt-5">
            <SocialLinks />
          </div>
        </div>
        <div className="rise" style={{ animationDelay: "400ms" }}>
          <ApiConsole />
        </div>
      </div>

      <ul
        aria-label="Core technologies"
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-8 gap-y-4 px-5 pb-10 font-medium sm:px-8 lg:justify-between"
      >
        {coreStack.map((name, i) => (
          <li key={name} style={{ animationDelay: `${700 + i * 70}ms` }} className="rise flex items-center gap-2.5">
            <TechIcon name={name} className="size-6" />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
