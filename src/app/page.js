import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/listings">Listings</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <section className={styles.hero}>
        <h1>Find Your Dream Home</h1>
        <p>Discover the perfect property with our expert real estate services.</p>
        <Link href="/listings" className={styles.ctaButton}>View Listings</Link>
      </section>

      <section className={styles.featured}>
        <h2>Featured Properties</h2>
        <div className={styles.properties}>
          <div className={styles.property}>
            <img
              className={styles.propertyImage}
              src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1000&q=80"
              alt="Modern apartment interior"
            />
            <h3>Modern Apartment</h3>
            <p>$500,000 · 2 beds · 2 baths</p>
          </div>
          <div className={styles.property}>
            <img
              className={styles.propertyImage}
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
              alt="Cozy house exterior"
            />
            <h3>Cozy House</h3>
            <p>$750,000 · 3 beds · 2 baths</p>
          </div>
          <div className={styles.property}>
            <img
              className={styles.propertyImage}
              src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80"
              alt="Luxury villa exterior"
            />
            <h3>Luxury Villa</h3>
            <p>$1,200,000 · 5 beds · 4 baths</p>
          </div>
        </div>
      </section>
    </main>
  );
}
