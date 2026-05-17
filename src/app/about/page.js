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
            <li><Link href="/admin">Admin</Link></li>
          </ul>
        </nav>
      </header>

      <section className={styles.aboutHero}>
        <div className={styles.aboutIntro}>
          <span className={styles.tagline}>Your trusted real estate partner</span>
          <h1>We make every property search smarter, easier, and more personal.</h1>
          <p>
            From first-time buyers to experienced investors, our team delivers local expertise, honest guidance, and exceptional service.
            We help clients feel confident during every step of the journey, from search and viewings to negotiation and closing.
          </p>
          <div className={styles.aboutStats}>
            <div>
              <strong>10+</strong>
              <span>Years trusted experience</span>
            </div>
            <div>
              <strong>250+</strong>
              <span>Homes bought & sold</span>
            </div>
            <div>
              <strong>98%</strong>
              <span>Client satisfaction rate</span>
            </div>
          </div>
        </div>

        <div className={styles.aboutCard}>
          <div className={styles.aboutImage} />
          <div className={styles.aboutTeam}>
            <h2>Meet your dedicated team</h2>
            <p>
              Our agents combine local market insight with a personal touch to match you with homes that fit your lifestyle, budget, and goals.
              We listen carefully, answer every question, and keep you informed until closing.
            </p>
            <button className={styles.button} type="button">Book a consultation</button>
          </div>
        </div>
      </section>

      <section className={styles.missionSection}>
        <div className={styles.missionItem}>
          <h3>Our mission</h3>
          <p>Make every real estate decision clear, confident, and rewarding.</p>
        </div>
        <div className={styles.missionItem}>
          <h3>Our values</h3>
          <p>Integrity, transparency, attention, and service built around your needs.</p>
        </div>
        <div className={styles.missionItem}>
          <h3>Our promise</h3>
          <p>Fast responses, smart recommendations, and support through every transaction.</p>
        </div>
      </section>
    </main>
  );
};

export default About;
