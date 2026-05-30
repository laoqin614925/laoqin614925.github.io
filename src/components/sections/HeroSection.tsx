const HERO_LINES = [
  ["L", "i", "g", "h", "t", "."],
  ["C", "o", "d", "e", "."],
  ["S", "t", "o", "r", "y", "."],
] as const;

const STAGGER_MS = 300;

const HeroSection = () => {
  let delayIndex = 0;

  return (
    <section className="snap-section hero-section" id="hero">
      <div className="stage-light" aria-hidden="true" />
      <div className="section-inner">
        <h1 className="display-xl">
          {HERO_LINES.map((line, lineIdx) => (
            <span key={lineIdx}>
              {line.map((char, charIdx) => {
                delayIndex += 1;
                return (
                  <span
                    key={`${lineIdx}-${charIdx}`}
                    className="hero-char"
                    style={{
                      animationDelay: `${delayIndex * (STAGGER_MS / 1000)}s`,
                    }}
                  >
                    {char}
                  </span>
                );
              })}
              {lineIdx < HERO_LINES.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <p className="label-sm text-gold hero-subtitle">
          Filmmaker × AI Creator
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
