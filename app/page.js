const clueNumber = "271071004";

const rcwBreakdown = [
  { label: "Title", value: "27", detail: "Libraries, archives, and cultural heritage in the Revised Code of Washington." },
  { label: "Chapter", value: "107", detail: "Cultural access programming—a neat thematic nod to museum pieces and monuments." },
  { label: "Section", value: "1004", detail: "A fictitious slot—pointing us toward the idea of searching for the right statute." }
];

const steps = [
  {
    title: "Spot the monument",
    highlight: "Liberty",
    body: "In cryptic clues, proper nouns often disguise wordplay. “Liberty” almost shouts the Statue of Liberty, giving us the base letters STATUE."
  },
  {
    title: "Interpret “oversees”",
    highlight: "Oversees",
    body: "A common cryptic signal for inserting or sheltering letters. We keep STATUE in mind as the container."
  },
  {
    title: "Translate “Washington code”",
    highlight: "Washington code",
    body: "A legal code in Washington is a STATUTE. The definition half of the clue is simply “code.”"
  },
  {
    title: "Fuse the halves",
    highlight: "STATUE → STATUTE",
    body: "Dropping an extra T (a tiny crossbar of justice) into STATUE yields STATUTE, satisfying both definition and wordplay."
  }
];

const answer = {
  word: "STATUTE",
  summary: "A statute is a formal code or law—the exact thing Washington’s legal books are filled with—and it hides in plain sight inside the Statue of Liberty."
};

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <p className="clue-id">clue {clueNumber}</p>
        <h1>Liberty oversees a Washington code</h1>
        <p className="tagline">A cryptic-style deduction resolved for the agentic challenge.</p>
      </header>

      <section className="panel">
        <h2>Decoding the clue number</h2>
        <p>
          The numeric tag splits neatly into RCW-style chunks—Title 27, Chapter 107, Section 1004—
          nudging us toward Washington statutes.
        </p>
        <dl className="rcw-grid">
          {rcwBreakdown.map((item) => (
            <div key={item.label} className="rcw-card">
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
              <p>{item.detail}</p>
            </div>
          ))}
        </dl>
      </section>

      <section className="panel">
        <h2>Reasoning trail</h2>
        <div className="steps">
          {steps.map((step, index) => (
            <article key={step.title} className="step-card">
              <span className="step-index">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>
                  <strong>{step.highlight}:</strong> {step.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel answer">
        <h2>Answer</h2>
        <p className="answer-word">{answer.word}</p>
        <p className="answer-summary">{answer.summary}</p>
      </section>
    </main>
  );
}
