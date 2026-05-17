import Link from "next/link";
import styles from "../page.module.css";

export default function Listings() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/listings">Listings</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/admin">Admin</Link></li>
          </ul>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Property Listings</h1>
          <p>Explore our curated selection of homes with premium finishes, modern layouts, and beautiful locations.</p>
        </div>

        <div className={styles.properties}>
          <div className={styles.property}>
            <img
              className={styles.propertyImage}
              src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80"
              alt="Modern apartment interior"
            />
            <div className={styles.propertyInfo}>
              <span className={styles.propertyBadge}>Featured</span>
              <h3>Modern Apartment</h3>
              <p className={styles.propertyMeta}>Downtown · 2 beds · 2 baths</p>
              <p className={styles.propertyPrice}>$500,000</p>
              <p className={styles.propertyDescription}>A beautifully finished residence with open-plan living, high ceilings, and city views.</p>
              <Link href="/contact" className={styles.propertyButton}>Schedule a tour</Link>
            </div>
          </div>

          <div className={styles.property}>
            <img
              className={styles.propertyImage}
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
              alt="Cozy house exterior"
            />
            <div className={styles.propertyInfo}>
              <span className={styles.propertyBadge}>New</span>
              <h3>Cozy House</h3>
              <p className={styles.propertyMeta}>Suburb · 3 beds · 2 baths</p>
              <p className={styles.propertyPrice}>$750,000</p>
              <p className={styles.propertyDescription}>A warm family home with a private garden, spacious kitchen, and bright living area.</p>
              <Link href="/contact" className={styles.propertyButton}>Contact agent</Link>
            </div>
          </div>

          <div className={styles.property}>
            <img
              className={styles.propertyImage}
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80"
              alt="Luxury villa exterior"
            />
            <div className={styles.propertyInfo}>
              <span className={styles.propertyBadge}>Luxury</span>
              <h3>Luxury Villa</h3>
              <p className={styles.propertyMeta}>Hillside · 5 beds · 4 baths</p>
              <p className={styles.propertyPrice}>$1,200,000</p>
              <p className={styles.propertyDescription}>An elegant estate with premium amenities, panoramic views, and refined indoor-outdoor living.</p>
              <Link href="/contact" className={styles.propertyButton}>Book a viewing</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}