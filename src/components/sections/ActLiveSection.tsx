const MANIFESTO = [
  "Precision in ambiguity.",
  "Logic serving emotion.",
  "The code is the camera.",
];

const TRAITS = ["Obsessive", "Methodical", "Iterative", "Cinematic"];

const SOCIAL_LINKS = [
  { label: "Bilibili", href: "#" },
  { label: "WeChat", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "GitHub", href: "#" },
];

const ActLiveSection = () => (
  <section className="snap-section act-live" id="act-3">
    <div className="section-inner">
      <div className="live-grid">
        <div>
          <h2 className="headline-ch" style={{ marginBottom: "2rem" }}>
            底色
          </h2>
          <div className="manifesto">
            {MANIFESTO.map((line, i) => (
              <p key={line}>{i === 0 ? line : line}</p>
            ))}
          </div>
        </div>

        <div className="personality-grid">
          {TRAITS.map((trait) => (
            <div key={trait} className="personality-chip">
              <span className="label-sm text-dim">{trait}</span>
            </div>
          ))}
        </div>
      </div>

      <footer className="site-footer" id="contact">
        <div>
          <p className="label-sm text-dim" style={{ marginBottom: "1rem" }}>
            Contact
          </p>
          <a className="contact-email" href="mailto:hello@noir.ai">
            HELLO@NOIR.AI
          </a>
          <p className="text-dim" style={{ fontStyle: "italic", fontSize: "0.875rem" }}>
            100% chance I read it.
          </p>
          <div className="social-links">
            {SOCIAL_LINKS.map(({ label, href }) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <p className="label-sm text-dim" style={{ maxWidth: "280px" }}>
            © 2026 NOIR_AI. ALL RIGHTS RESERVED. ARCHIVED IN THE VOID.
          </p>
          <p className="text-muted" style={{ fontSize: "0.75rem", marginTop: "1rem" }}>
            Designed in the dark. Built for the light.
          </p>
        </div>
      </footer>
    </div>
  </section>
);

export default ActLiveSection;
