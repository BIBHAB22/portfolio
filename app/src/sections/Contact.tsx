import { ArrowUpRight, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { profile } from "../data/content";

type RowProps = { icon: ReactNode; label: string; value: string; href: string };

function Row({ icon, label, value, href }: RowProps) {
  const content = (
    <>
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-bold">{label}</span>
        <span className="block break-words">{value}</span>
      </span>
    </>
  );
  return (
    <a
      href={href}
      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex items-center gap-4 py-4 focus-visible:outline-on-accent"
    >
      {content}
      <ArrowUpRight
        aria-hidden="true"
        className="size-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

export function Contact() {
  const { email, linkedin, github } = profile;
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="reveal-grow grid gap-x-16 gap-y-8 rounded-3xl bg-accent p-7 text-on-accent sm:p-14 md:grid-cols-2">
        <div>
          <h2 id="contact-title" className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Get in touch
          </h2>
          <p className="mt-5 max-w-lg text-lg font-medium">
            I’m interested in backend, full stack, Python and AI application roles. If you’re hiring, or want to discuss
            something I’ve worked on, send me an email or a message on LinkedIn.
          </p>
        </div>
        <div className="divide-y divide-on-accent/25 self-center">
          <Row
            icon={<Mail aria-hidden="true" className="size-7" />}
            label="Email"
            value={email}
            href={`mailto:${email}`}
          />
          <Row icon={<LinkedInIcon className="size-7" />} label="LinkedIn" value="Send me a message" href={linkedin} />
          <Row icon={<GitHubIcon className="size-7" />} label="GitHub" value="BIBHAB22" href={github} />
        </div>
      </div>
    </section>
  );
}
