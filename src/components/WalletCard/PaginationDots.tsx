import styles from "./PaginationDots.module.css";

interface PaginationDotsProps {
  count?: number;
  activeIndex?: number;
  onSelect?: (index: number) => void;
}

export function PaginationDots({
  count = 4,
  activeIndex = 0,
  onSelect,
}: PaginationDotsProps) {
  return (
    <div className={styles.root} role="tablist" aria-label="Wallet slides">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === activeIndex}
          aria-label={`Wallet view ${i + 1}`}
          className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ""}`}
          onClick={() => onSelect?.(i)}
          style={{ border: "none", padding: 0, cursor: "pointer" }}
        />
      ))}
    </div>
  );
}
