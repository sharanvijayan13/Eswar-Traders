import Link from "next/link";
import styles from "./Footer.module.css";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#products", label: "Products" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const productLinks = [
  "Commercial Plywood",
  "Waterproof Plywood", 
  "Flush Door",
  "Membrane Door",
  "UV Door",
  "Bedding Door",
  "WPC Door",
  "PVC Door",
  "Hardware",
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}>
                <span>E</span>
              </div>
              <div className={styles.logoText}>
                <span className={styles.logoTitle}>Eswar Traders</span>
                <span className={styles.logoSubtitle}>Plywood &amp; Doors</span>
              </div>
            </div>
            <p className={styles.brandDescription}>
              Your trusted partner for premium quality plywood and doors.
              Serving Chennai with the best construction materials since
              decades.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.column}>
            <h3>Quick Links</h3>
            <ul className={styles.links}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className={styles.column}>
            <h3>Products</h3>
            <ul className={styles.links}>
              {productLinks.map((product) => (
                <li key={product}>
                  <span>{product}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.column}>
            <h3>Contact</h3>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <svg
                  className={styles.contactIcon}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <a href="tel:+919345738604">+91 93457 38604</a>
              </div>
              <div className={styles.contactItem}>
                <svg
                  className={styles.contactIcon}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  No.3, 1st Street, Devikarumari Amman Nagar, Mettukuppam,
                  Nerkundram, Chennai - 600107
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottom}>
        <div className={styles.bottomContainer}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Eswar Traders. All rights
            reserved.
          </p>
          <p className={styles.tagline}>
            Premium Plywood &amp; Doors Supplier - Chennai
          </p>
        </div>
      </div>
    </footer>
  );
}
