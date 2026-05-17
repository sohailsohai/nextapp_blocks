import Link from "next/link";
import styles from "../page.module.css";

const About = () => {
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
                <h1>About Us</h1>
                <p>Welcome to our real estate company! We specialize in helping you find the perfect home.</p>
                <p>Our team of experienced agents is dedicated to providing exceptional service.</p>
                <p>Learn more about our history and values.</p>
            </section>
        </main>
    )
}
export default About
