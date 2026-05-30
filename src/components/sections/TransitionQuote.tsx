type TransitionQuoteProps = {
  quote: string;
};

const TransitionQuote = ({ quote }: TransitionQuoteProps) => (
  <section className="snap-section transition-section">
    <blockquote className="transition-quote">{quote}</blockquote>
  </section>
);

export default TransitionQuote;
