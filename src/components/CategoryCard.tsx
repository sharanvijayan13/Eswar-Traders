import Image from "next/image";
import styles from "./CategoryCard.module.css";

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
}

export default function CategoryCard({
  title,
  description,
  image,
}: CategoryCardProps) {
  return (
    <div className={styles.card}>
      {/* Image */}
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={title}
          fill
          className={styles.image}
        />
        <div className={styles.gradient} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <button className={styles.link}>
          View Products
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
