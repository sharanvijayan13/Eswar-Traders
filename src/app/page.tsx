import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import WhyChooseUs from "@/components/WhyChooseUs";
import Image from "next/image";
import styles from "./page.module.css";

const categories = [
  {
    title: "Commercial Plywood",
    description:
      "Versatile MR-grade plywood for furniture, partitions, and general interior applications.",
    image: "/images/commercial-plywood.png",
  },
  {
    title: "Waterproof Plywood",
    description:
      "High-grade BWR and marine plywood for long-lasting moisture resistance. Perfect for kitchens and bathrooms.",
    image: "/images/waterproof-plywood.png",
  },
  {
    title: "Flush Door",
    description:
      "Smooth surface flush doors perfect for modern interiors. Available in various finishes and sizes.",
    image: "/images/flush.jpg",
  },
  {
    title: "Membrane Door",
    description:
      "Elegant membrane-finish doors with decorative panels, available in a wide range of designs.",
    image: "/images/membrane.jpg",
  },
  {
    title: "UV Door",
    description:
      "High-gloss UV finish doors with superior durability and scratch resistance. Perfect for modern homes.",
    image: "/images/uv.jpg",
  },
  {
    title: "Bedding Door",
    description:
      "Specialized doors designed for bedroom applications with sound insulation and privacy features.",
    image: "/images/bedding.jpg",
  },
  {
    title: "WPC Door",
    description:
      "Wood-plastic composite doors combining natural aesthetics with weather-proof durability.",
    image: "/images/wpc-door.png",
  },
  {
    title: "PVC Door",
    description:
      "Durable, waterproof PVC doors ideal for bathrooms, kitchens, and commercial spaces.",
    image: "/images/pvc-door.png",
  },
  {
    title: "Hardware",
    description:
      "Complete range of door hardware including hinges, handles, locks, and accessories for all door types.",
    image: "/images/hardware.jpg",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Product Categories */}
      <section id="products" className={`${styles.section} ${styles.sectionCream}`}>
        <div className={styles.container}>
          <div className={styles.header}>
            <span className={styles.label}>Our Range</span>
            <h2 className={styles.title}>Product Categories</h2>
            <p className={styles.description}>
              Browse our wide range of premium plywood and doors for every need.
            </p>
          </div>
          <div className={styles.grid}>
            {categories.map((cat) => (
              <CategoryCard
                key={cat.title}
                title={cat.title}
                description={cat.description}
                image={cat.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className={`${styles.section} ${styles.sectionWhite}`}>
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
            <div className={styles.imageWrapper}>
              <Image
                src="/images/commercial-plywood.png"
                alt="Eswar Traders Shop"
                fill
                className={styles.image}
              />
              <div className={styles.imageGradient} />
            </div>

            <div className={styles.aboutContent}>
              <span className={styles.label}>About Us</span>
              <h2 className={styles.title}>About Eswar Traders</h2>
              <p className={styles.aboutText}>
                Eswar Traders is a trusted supplier of plywood, doors, and hardware serving
                contractors, builders, and interior designers with quality
                materials and competitive pricing.
              </p>
              <p className={styles.aboutTextSecondary}>
                Located in the heart of Chennai, we provide a comprehensive
                range of construction materials including all types of plywood (Commercial, Waterproof), 
                complete door solutions (Flush, Membrane, UV, Bedding, WPC, PVC doors), 
                WPC frames, and all necessary hardware. Our commitment to quality and 
                customer satisfaction has made us a preferred partner for projects of all scales.
              </p>

              <div className={styles.highlights}>
                {[
                  "ISI Certified Products",
                  "Expert Guidance",
                  "Competitive Pricing",
                  "Pan-Chennai Delivery",
                ].map((item) => (
                  <div key={item} className={styles.highlight}>
                    <div className={styles.checkIcon}>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                    <span className={styles.highlightText}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
    </>
  );
}
