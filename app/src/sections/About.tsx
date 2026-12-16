import portrait from "../assets/profile.jpg";
import { Section } from "../components/Section";
import { about, profile } from "../data/content";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_20rem] sm:gap-10 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-16">
        <div className="max-w-2xl space-y-5 text-lg">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="order-first w-full max-w-sm self-start overflow-hidden rounded-2xl shadow-[0_24px_70px_-20px_var(--glow)] sm:order-none sm:max-w-none">
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            width={1000}
            height={920}
            loading="lazy"
            className="w-full"
          />
        </div>
      </div>
    </Section>
  );
}
