'use client';

import { useState } from "react";
import Link from "next/link";
import styles from "../page.module.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneCountry, setPhoneCountry] = useState("+92");
  const [phone, setPhone] = useState("");
  const [propertyType, setPropertyType] = useState("Any");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9 ()+\-]{7,20}$/;

  const validateForm = () => {
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      return "Please fill in all fields before sending.";
    }

    if (!emailRegex.test(email)) {
      return "Please enter a valid email address.";
    }

    if (!phoneRegex.test(phone)) {
      return "Please enter a valid phone number using digits, spaces, +, -, or parentheses.";
    }

    if (message.trim().length < 10) {
      return "Message should be at least 10 characters.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("Sending...");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setStatus("");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, propertyType, message }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Unable to save your message.");
        setStatus("");
        return;
      }

      setStatus("Your message was saved successfully.");
      setError("");
      setName("");
      setEmail("");
      setPhone("");
      setPropertyType("Any");
      setMessage("");
    } catch (err) {
      setError("Failed to save your message. Please try again.");
      setStatus("");
    }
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
            <li><Link href="/admin">Admin</Link></li>
          </ul>
        </nav>
      </header>

      <section className={styles.hero}>
        <h1>Contact Us</h1>
        <p>Get in touch with our real estate experts and start your home search today.</p>
        <p className={styles.contactNote}>
          Enter your details below and we will save your request so it can be managed from the admin dashboard.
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
              required
              pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="phoneCountry">Phone</label>
            <div className={styles.phoneRow}>
              <select
                className={styles.flagSelect}
                id="phoneCountry"
                value={phoneCountry}
                onChange={(event) => setPhoneCountry(event.target.value)}
              >
                <option value="+92">🇵🇰 +92</option>
                <option value="+1">🇺🇸 +1</option>
                <option value="+44">🇬🇧 +44</option>
                <option value="+61">🇦🇺 +61</option>
                <option value="+91">🇮🇳 +91</option>
              </select>
              <input
                className={`${styles.input} ${styles.phoneInput}`}
                id="phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="300 1234567"
                required
                pattern="[0-9 ()+\-]{7,20}"
              />
            </div>
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="propertyType">Property type</label>
            <select
              className={styles.input}
              id="propertyType"
              value={propertyType}
              onChange={(event) => setPropertyType(event.target.value)}
            >
              <option value="Any">Any</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Villa">Villa</option>
              <option value="Land">Land</option>
            </select>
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

        <section className={styles.buyerSection}>
          <h2>Buyer Details</h2>
          <div className={styles.buyerDetails}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Name</span>
              <p>{name || "Not provided yet"}</p>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Email</span>
              <p>{email || "Not provided yet"}</p>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Phone</span>
              <p>{phone ? `${phoneCountry} ${phone}` : "Not provided yet"}</p>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Property type</span>
              <p>{propertyType || "Any"}</p>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Message</span>
              <p>{message || "Tell us what type of home you want."}</p>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}