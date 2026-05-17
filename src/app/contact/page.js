'use client';

import { useState } from "react";
import Link from "next/link";
import styles from "../page.module.css";

const CONTACT_EMAIL = "sohailahmedtanweri@gmail.com";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields before sending.");
      return;
    }

    const subject = encodeURIComponent(`Website inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("Your email client should open now. If it doesn't, make sure you have an email app configured.");
  };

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
        <h1>Contact Us</h1>
        <p>Get in touch with our real estate experts and start your home search today.</p>
        <p className={styles.contactNote}>
          Enter your details below and your email app will open so you can send the message directly.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="name">Name</label>
            <input
              className={styles.input}
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="email">Email</label>
            <input
              className={styles.input}
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="message">Message</label>
            <textarea
              className={styles.textarea}
              id="message"
              rows="5"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tell us about your dream property"
            />
          </div>
          {error && <p className={styles.errorText}>{error}</p>}
          {status && <p className={styles.successText}>{status}</p>}
          <button className={styles.button} type="submit">Send Message</button>
        </form>
      </section>
    </main>
  );
}