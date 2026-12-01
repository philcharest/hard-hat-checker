import styles from "./page.module.css";

const equipment = [
  {
    number: "01",
    category: "Footwear",
    standard: "CSA Z195",
    title: "Protective boots",
    description:
      "Choose Grade 1 footwear with a steel or composite toe and puncture-resistant sole.",
    check: "Look for the green triangle patch. An Ω marking is relevant for electrical hazards.",
    icon: "↗",
  },
  {
    number: "02",
    category: "Head protection",
    standard: "CSA Z94.1",
    title: "Hard hat",
    description:
      "Class E is the electrical class noted in this guide. Select the class and type for your actual hazards.",
    check:
      "The submitted brief recommends Type II with a chin strap; confirm this against site rules and your hazard assessment.",
    icon: "⌂",
  },
  {
    number: "03",
    category: "Eye protection",
    standard: "CSA Z94.3",
    title: "Safety glasses",
    description:
      "Wear safety glasses with side shields for protection from flying particles.",
    check:
      "For grinding, cutting, or chemical handling, the brief calls for a face shield over safety glasses—not instead of them.",
    icon: "◉",
  },
  {
    number: "04",
    category: "High visibility",
    standard: "CSA Z96",
    title: "High-vis apparel",
    description:
      "Choose a Class 2 or Class 3 vest or shirt for the visibility conditions on your site.",
    check:
      "Check that the garment has retroreflective stripes, including the distinctive X pattern on the back described in the brief.",
    icon: "✳",
  },
  {
    number: "05",
    category: "Hand protection",
    standard: "Task-specific",
    title: "Work gloves",
    description:
      "Match glove material and protection to the task, such as cut-resistant gloves for handling sharp materials.",
    check:
      "The brief gives ANSI Level 4 cut resistance as an example. Check the product's exact rating and the hazards it covers.",
    icon: "✳",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="#" aria-label="Hard Hat Checker home">
          <span className={styles.brandMark} aria-hidden="true">
            H
          </span>
          <span>
            <strong>HARD HAT</strong>
            <span className={styles.brandSub}>CHECKER</span>
          </span>
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#checklist">PPE checklist</a>
          <a className={styles.region} href="#guidance">
            <span className={styles.regionDot} />
            CANADA · GENERAL
          </a>
        </nav>
      </header>

      <section className={styles.hero} aria-labelledby="page-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            FIELD GUIDE / 001
          </p>
          <h1 id="page-title">
            Start with the
            <br />
            <span>5-point PPE</span> check.
          </h1>
          <p className={styles.heroDescription}>
            A practical starting point for the protective gear tradespeople
            should check before heading onto a Canadian worksite.
          </p>
          <a className={styles.primaryLink} href="#checklist">
            Explore the checklist <span aria-hidden="true">↓</span>
          </a>
        </div>
        <aside className={styles.heroAside} aria-label="Checklist summary">
          <div className={styles.heroIllustration} aria-hidden="true">
            <span className={styles.sun} />
            <span className={styles.helmet}>
              <span className={styles.helmetTop} />
              <span className={styles.helmetBrim} />
            </span>
            <span className={styles.helmetLabel}>SITE READY</span>
            <span className={styles.illustrationNumber}>01—05</span>
          </div>
          <p className={styles.asideCaption}>
            <span>THE ESSENTIALS</span>
            Five categories. One safer start.
          </p>
        </aside>
      </section>

      <section
        className={styles.checklist}
        id="checklist"
        aria-labelledby="checklist-title"
      >
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>BEFORE YOU CLOCK IN</p>
            <h2 id="checklist-title">The essential five.</h2>
          </div>
          <p>
            Start with the standard. Then match your gear to the task and the
            rules on your site.
          </p>
        </div>

        <div className={styles.cardGrid}>
          {equipment.map((item) => (
            <article className={styles.card} key={item.number}>
              <div className={styles.cardTop}>
                <span className={styles.cardNumber}>{item.number}</span>
                <span className={styles.cardIcon} aria-hidden="true">
                  {item.icon}
                </span>
              </div>
              <p className={styles.cardCategory}>{item.category}</p>
              <h3>{item.title}</h3>
              <span className={styles.standard}>{item.standard}</span>
              <p className={styles.cardDescription}>{item.description}</p>
              <div className={styles.cardCheck}>
                <span aria-hidden="true">↳</span>
                <p>{item.check}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.guidance}
        id="guidance"
        aria-labelledby="guidance-title"
      >
        <span className={styles.guidanceIcon} aria-hidden="true">
          i
        </span>
        <div>
          <h2 id="guidance-title">A starting point, not a substitute.</h2>
          <p>
            This checklist summarizes the supplied brief and is general
            information—not confirmation of legal requirements or a product
            endorsement. PPE rules can vary by province or territory, hazard,
            and worksite. Confirm requirements with your employer, safety
            representative, and applicable regulator; verify current markings
            and product instructions before buying or using equipment.
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <a className={styles.footerBrand} href="#">
          HARD HAT CHECKER
        </a>
        <span>Built for the people who build things.</span>
        <a href="#page-title">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
