import Guide from "../guide";
import guide from "../../data/guide.json";

export default async function Page({ params }) {
  const { locale } = await params;
  return <Guide locale={locale} guide={guide} />;
}
