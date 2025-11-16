# Liberty Riddle Solver

Next.js single-page experience that decodes the cryptic clue “Liberty oversees a Washington code — clue 271071004” and walks through the reasoning that leads to the answer.

## 🚀 Quick start

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

## 🧠 What it does

- Breaks the clue number into an RCW-style structure to hint at Washington statutes.
- Explains each deduction step, linking “Liberty” to the Statue of Liberty and the legal definition of “code.”
- Presents the final solution (“STATUTE”) with a concise justification.

## 🗂️ Project structure

```
app/
  layout.js      # Global layout importing shared styles
  page.js        # Main riddle explanation page
  globals.css    # Minimal styling for the presentation
package.json      # Next.js scripts and dependencies
next.config.mjs   # Base Next.js configuration
```

## 🧪 Scripts

- `npm run dev` – start the development server
- `npm run build` – create a production build
- `npm start` – run the production server
- `npm run lint` – lint with Next.js defaults

## 📄 License

MIT
