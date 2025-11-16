import "./globals.css";

export const metadata = {
  title: "Liberty Riddle Solver",
  description: "Cryptic deduction of the Washington code hinted by Liberty."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
