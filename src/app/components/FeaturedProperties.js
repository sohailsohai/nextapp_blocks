'use client';

import { useEffect, useState } from "react";
import styles from "../page.module.css";

const STORAGE_KEY = "featuredProperties";

const defaultProperties = [
  {
    id: 1,
    title: "Modern Apartment",
    price: "$500,000",
    beds: "2",
    baths: "2",
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1000&q=80",
    description: "A stylish downtown apartment with bright interiors and premium finishes.",
  },
  {
    id: 2,
    title: "Cozy House",
    price: "$750,000",
    beds: "3",
    baths: "2",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    description: "A family home with a lovely garden, perfect for growing families.",
  },
  {
    id: 3,
    title: "Luxury Villa",
    price: "$1,200,000",
    beds: "5",
    baths: "4",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80",
    description: "A premium hillside villa with stunning views and elegant living spaces.",
  },
];

export default function FeaturedProperties() {
  const [properties, setProperties] = useState(defaultProperties);
  const [form, setForm] = useState({
    title: "",
    price: "",
    beds: "",
    baths: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProperties(parsed);
        }
      } catch (error) {
        console.warn("Failed to load featured properties", error);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  }, [properties]);

  const handleChange = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      setForm((prev) => ({ ...prev, image: "" }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: reader.result?.toString() ?? "" }));
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.price.trim()) return;

    setProperties([
      {
        id: Date.now(),
        ...form,
      },
      ...properties,
    ]);

    setForm({ title: "", price: "", beds: "", baths: "", image: "", description: "" });
  };

  const handleRemove = (id) => {
    setProperties(properties.filter((property) => property.id !== id));
  };

  return (
    <section className={styles.featured}>
      <h2>Featured Properties</h2>

      <div className={styles.properties}>
        {properties.map((property) => (
          <div key={property.id} className={styles.property}>
            <img
              className={styles.propertyImage}
              src={property.image || "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80"}
              alt={property.title}
            />
            <div className={styles.propertyInfo}>
              <h3>{property.title}</h3>
              <p className={styles.propertyMeta}>{property.price} · {property.beds || "-"} beds · {property.baths || "-"} baths</p>
              <p className={styles.propertyDescription}>{property.description || "Feature your own property description here."}</p>
              <button className={`${styles.button} ${styles.removeButton}`} type="button" onClick={() => handleRemove(property.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <form className={styles.featuredForm} onSubmit={handleAdd}>
        <h3>Add your own featured property</h3>
        <div className={styles.formGrid}>
          <input
            className={styles.featuredInput}
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={handleChange("title")}
          />
          <input
            className={styles.featuredInput}
            type="text"
            placeholder="Price"
            value={form.price}
            onChange={handleChange("price")}
          />
          <input
            className={styles.featuredInput}
            type="text"
            placeholder="Beds"
            value={form.beds}
            onChange={handleChange("beds")}
          />
          <input
            className={styles.featuredInput}
            type="text"
            placeholder="Baths"
            value={form.baths}
            onChange={handleChange("baths")}
          />
          <div className={styles.fileUploadWrapper}>
            <label className={styles.fileLabel} htmlFor="propertyImage">
              Upload Image
            </label>
            <input
              className={`${styles.featuredInput} ${styles.fileInput}`}
              id="propertyImage"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
          {form.image && (
            <div className={styles.imagePreview}>
              <img src={form.image} alt="Property preview" />
            </div>
          )}
          <textarea
            className={styles.featuredInput}
            rows="4"
            placeholder="Description"
            value={form.description}
            onChange={handleChange("description")}
          />
        </div>
        <button className={styles.button} type="submit">Add Property</button>
      </form>
    </section>
  );
}
