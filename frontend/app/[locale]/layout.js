import { notFound } from "next/navigation";
import "../globals.css";

export const metadata = {
  title: "Hard Hat Checker",
  description: "A starting-point guide to worksite protective equipment.",
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "fr") notFound();

  return (
    <html lang={locale === "fr" ? "fr-CA" : "en-CA"}>
      <body>{children}</body>
    </html>
  );
}
