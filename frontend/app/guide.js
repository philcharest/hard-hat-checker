"use client";

import { useState } from "react";
import styles from "./page.module.css";

const copy = {
  en: {
    nav: "Main navigation",
    checklist: "PPE checklist",
    eyebrow: "FIELD GUIDE / 001",
    title: "Start with the",
    titleEmphasis: "5-point PPE",
    titleEnd: "check.",
    intro: "A practical starting point for the protective gear tradespeople should check before heading onto a Canadian worksite.",
    explore: "Explore the checklist",
    illustration: "Checklist summary",
    essentials: "THE ESSENTIALS",
    summary: "Five categories. One safer start.",
    before: "BEFORE YOU CLOCK IN",
    heading: "The essential five.",
    subheading: "Start with the standard. Then match your gear to the task and the rules on your site.",
    country: "Country",
    organization: "Organization",
    ccqNote: "This is general guidance, not CCQ-specific requirements. Consult the CCQ and CNESST for current information.",
    taskSpecific: "Task-specific",
    guidanceTitle: "A starting point, not a substitute.",
    guidance: "This checklist summarizes the supplied brief and is general information—not confirmation of legal requirements or a product endorsement. PPE rules can vary by province or territory, hazard, and worksite. Confirm requirements with your employer, safety representative, and applicable regulator; verify current markings and product instructions before buying or using equipment.",
    sources: "Organizations to consult",
    products: "Product listings",
    productsNote: "Product listings are not available yet. Check with your employer and the relevant authorities before selecting equipment.",
    footer: "Built for the people who build things.",
    top: "BACK TO TOP ↑",
  },
  fr: {
    nav: "Navigation principale",
    checklist: "Liste des EPI",
    eyebrow: "GUIDE DE TERRAIN / 001",
    title: "Commencez par",
    titleEmphasis: "5 points EPI",
    titleEnd: "à vérifier.",
    intro: "Un point de départ pratique pour vérifier l'équipement de protection avant de se rendre sur un chantier canadien.",
    explore: "Voir la liste",
    illustration: "Résumé de la liste",
    essentials: "LES ESSENTIELS",
    summary: "Cinq catégories pour mieux se préparer.",
    before: "AVANT DE COMMENCER",
    heading: "Les cinq essentiels.",
    subheading: "Commencez par la norme, puis adaptez votre équipement à la tâche et aux règles du chantier.",
    country: "Pays",
    organization: "Organisme",
    ccqNote: "Il s'agit de conseils généraux, et non d'exigences propres à la CCQ. Consultez la CCQ et la CNESST pour obtenir des renseignements à jour.",
    taskSpecific: "Selon la tâche",
    guidanceTitle: "Un point de départ, pas une solution complète.",
    guidance: "Cette liste résume le document fourni et présente des renseignements généraux : elle ne confirme pas les exigences légales et ne constitue pas une recommandation de produit. Les règles relatives aux EPI peuvent varier selon la province ou le territoire, les dangers et le chantier. Confirmez les exigences auprès de votre employeur, de votre représentant en santé et sécurité et de l'autorité compétente; vérifiez les marquages et les instructions du produit avant de l'acheter ou de l'utiliser.",
    sources: "Organismes à consulter",
    products: "Produits",
    productsNote: "Les produits ne sont pas encore disponibles. Consultez votre employeur et les autorités compétentes avant de choisir de l'équipement.",
    footer: "Pour les personnes qui construisent.",
    top: "RETOUR EN HAUT ↑",
  },
};

export default function Guide({ locale, guide }) {
  const [organization, setOrganization] = useState("general");
  const t = copy[locale];

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href={`/${locale}`} aria-label="Hard Hat Checker">
          <span className={styles.brandMark} aria-hidden="true">H</span>
          <span><strong>HARD HAT</strong><span className={styles.brandSub}>CHECKER</span></span>
        </a>
        <nav className={styles.nav} aria-label={t.nav}>
          <a href="#checklist">{t.checklist}</a>
          <a href={locale === "en" ? "/fr" : "/en"} lang={locale === "en" ? "fr" : "en"}>
            {locale === "en" ? "Français" : "English"}
          </a>
        </nav>
      </header>

      <section className={styles.hero} aria-labelledby="page-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span className={styles.eyebrowLine} />{t.eyebrow}</p>
          <h1 id="page-title">{t.title}<br /><span>{t.titleEmphasis}</span> {t.titleEnd}</h1>
          <p className={styles.heroDescription}>{t.intro}</p>
          <a className={styles.primaryLink} href="#checklist">{t.explore}<span aria-hidden="true">↓</span></a>
        </div>
        <aside className={styles.heroAside} aria-label={t.illustration}>
          <div className={styles.heroIllustration} aria-hidden="true">
            <span className={styles.sun} />
            <span className={styles.helmet}><span className={styles.helmetTop} /><span className={styles.helmetBrim} /></span>
            <span className={styles.illustrationNumber}>01—05</span>
          </div>
          <p className={styles.asideCaption}><span>{t.essentials}</span>{t.summary}</p>
        </aside>
      </section>

      <section className={styles.checklist} id="checklist" aria-labelledby="checklist-title">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>{t.before}</p><h2 id="checklist-title">{t.heading}</h2></div>
          <p>{t.subheading}</p>
        </div>
        <div className={styles.filters}>
          <label>{t.country}
            <select defaultValue={guide.country.id}>
              <option value={guide.country.id}>{guide.country[locale]}</option>
            </select>
          </label>
          <label>{t.organization}
            <select value={organization} onChange={(event) => setOrganization(event.target.value)}>
              {guide.organizations.map((item) => <option key={item.id} value={item.id}>{item[locale]}</option>)}
            </select>
          </label>
        </div>
        {organization === "ccq" && <p className={styles.filterNote}>{t.ccqNote}</p>}
        <div className={styles.cardGrid}>
          {guide.equipment.map((item) => (
            <article className={styles.card} key={item.id}>
              <div className={styles.cardTop}><span className={styles.cardNumber}>{item.number}</span><span className={styles.cardIcon} aria-hidden="true">{item.icon}</span></div>
              <p className={styles.cardCategory}>{item[locale].category}</p>
              <h3>{item[locale].title}</h3>
              <span className={styles.standard}>{item.standard || t.taskSpecific}</span>
              <p className={styles.cardDescription}>{item[locale].description}</p>
              <div className={styles.cardCheck}><span aria-hidden="true">↳</span><p>{item[locale].check}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.guidance} id="guidance" aria-labelledby="guidance-title">
        <span className={styles.guidanceIcon} aria-hidden="true">i</span>
        <div>
          <h2 id="guidance-title">{t.guidanceTitle}</h2>
          <p>{t.guidance}</p>
          <h3 className={styles.sourcesTitle}>{t.sources}</h3>
          <ul className={styles.sources}>
            {guide.sources.map((source) => <li key={source.url}><a href={source.url}>{source.name}</a></li>)}
          </ul>
        </div>
      </section>

      <section className={styles.productNotice} aria-labelledby="products-title">
        <h2 id="products-title">{t.products}</h2>
        <p>{t.productsNote}</p>
      </section>

      <footer className={styles.footer}>
        <a className={styles.footerBrand} href={`/${locale}`}>HARD HAT CHECKER</a>
        <span>{t.footer}</span>
        <a href="#page-title">{t.top}</a>
      </footer>
    </main>
  );
}
