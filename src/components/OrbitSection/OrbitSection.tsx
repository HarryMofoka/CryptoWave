import { useState } from "react";
import { IconRow } from "./IconRow";
import { OrbitNavButton } from "./OrbitNavButton";
import { OrbitRings } from "./OrbitRings";
import { bottomRows, topRows } from "./protocolIcons";
import { WordReveal } from "../common/motion";
import styles from "./OrbitSection.module.css";

const ORBIT_VIEWS = [
  {
    title: "All-in-One Crypto Platform For Every Need",
    top: topRows,
    bottom: bottomRows,
  },
  {
    title: "Multi-Chain Liquidity Across 20+ Protocols",
    top: [topRows[1], topRows[0]],
    bottom: [bottomRows[1], bottomRows[0]],
  },
];

export function OrbitSection() {
  const [viewIndex, setViewIndex] = useState(0);
  const current = ORBIT_VIEWS[viewIndex];

  const handlePrev = () => {
    setViewIndex((prev) => (prev - 1 + ORBIT_VIEWS.length) % ORBIT_VIEWS.length);
  };

  const handleNext = () => {
    setViewIndex((prev) => (prev + 1) % ORBIT_VIEWS.length);
  };

  return (
    <section className={styles.section} id="create-wallet">
      <OrbitRings />

      <div className={styles.inner}>
        <div className={styles.rows}>
          {current.top.map((icons, i) => (
            <IconRow key={`top-${viewIndex}-${i}`} icons={icons} startIndex={i * 6} />
          ))}
        </div>

        <div className={styles.headingRow}>
          <OrbitNavButton direction="prev" className={styles.navLeft} onClick={handlePrev} />
          <h2 className={styles.heading}>
            <WordReveal
              key={viewIndex}
              text={current.title}
              whileInView
              delay={0.08}
              wordDelay={0.045}
            />
          </h2>
          <OrbitNavButton direction="next" className={styles.navRight} onClick={handleNext} />
        </div>

        <div className={styles.rows}>
          {current.bottom.map((icons, i) => (
            <IconRow key={`bottom-${viewIndex}-${i}`} icons={icons} startIndex={(i + 2) * 6} />
          ))}
        </div>
      </div>
    </section>
  );
}
