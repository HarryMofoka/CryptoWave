import { motion } from "framer-motion";
import { OrbitNavButton } from "../OrbitSection/OrbitNavButton";
import { SIGNATURE_EASE } from "../common/motionConfig";
import { makeDappRowSvg } from "../../lib/localAssets";
import styles from "./DAppsCard.module.css";

const ROW_1_SVG = makeDappRowSvg("Uniswap V4", "#ff007a");
const ROW_2_SVG = makeDappRowSvg("Aave Liquidity", "#4d86f7", true);
const ROW_3_SVG = makeDappRowSvg("Lido Staking", "#00a3ff");

interface DAppsCardProps {
  onOpenDApps?: () => void;
}

export function DAppsCard({ onOpenDApps }: DAppsCardProps) {
  return (
    <motion.div
      className={styles.root}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: SIGNATURE_EASE, delay: 0.1 }}
      onClick={onOpenDApps}
      style={{ cursor: "pointer" }}
    >
      <OrbitNavButton direction="prev" className={styles.edgeNav} onClick={onOpenDApps} />

      <div className={styles.header}>
        <h3 className={styles.heading}>DApps</h3>
      </div>

      <p className={styles.lede}>Take control of your crypto assets fast and secure</p>

      <div className={styles.list}>
        <img src={ROW_3_SVG} alt="" className={styles.rowImg} />
        <img
          src={ROW_2_SVG}
          alt=""
          className={`${styles.rowImg} ${styles.rowImgFeatured}`}
        />
        <img src={ROW_1_SVG} alt="" className={styles.rowImg2} />
      </div>
    </motion.div>
  );
}