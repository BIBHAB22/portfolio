import portrait from "../assets/profile.jpg";
import { Section } from "../components/Section";
import { about, profile } from "../data/content";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_15rem] sm:gap-12 lg:gap-20">
        <div className="max-w-2xl space-y-5 text-lg">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {/* The photo has a white backdrop; multiply blends it into the panel */}
        <div className="isolate order-first w-40 self-start overflow-hidden rounded-2xl bg-[#e6ecef] shadow-[0_24px_70px_-20px_var(--glow)] sm:order-none sm:w-full">
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            width={413}
            height={531}
            loading="lazy"
            className="w-full mix-blend-multiply"
          />
        </div>
      </div>
    </Section>
  );
}
