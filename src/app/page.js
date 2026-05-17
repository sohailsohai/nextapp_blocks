import Link from "next/link";
import FeaturedProperties from "./components/FeaturedProperties";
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
            <li><Link href="/admin">Admin</Link></li>
          </ul>
        </nav>
      </header>

      <section className={styles.hero}>
        <h1>Find Your Dream Home</h1>
        <p>Discover the perfect property with our expert real estate services.</p>
        <Link href="/listings" className={styles.ctaButton}>View Listings</Link>
      </section>

      <FeaturedProperties />
    </main>
  );
}
