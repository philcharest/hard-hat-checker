import "./globals.css";

export const metadata = {
  title: "Hard Hat Checker | 5-Point PPE Guide",
  description:
    "A practical starting-point checklist for personal protective equipment on Canadian worksites.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
