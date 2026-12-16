/** The name, with each letter flying in from the right in sequence. */
export function AnimatedName({ name }: { name: string }) {
  let index = 0;
  return (
    <h1 className="text-[2.75rem] leading-none font-extrabold tracking-tight sm:text-7xl">
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">
        {name.split(" ").map((word) => (
          <span key={word} className="mr-[0.25em] inline-block whitespace-nowrap last:mr-0">
            {[...word].map((letter, i) => (
              <span key={i} className="letter inline-block" style={{ animationDelay: `${index++ * 45}ms` }}>
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
