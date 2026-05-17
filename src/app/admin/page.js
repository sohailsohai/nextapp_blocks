'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../page.module.css";

export default function Admin() {
  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await fetch("/api/contact");
      const data = await response.json();
      if (response.ok && data.contacts) {
        setContacts(data.contacts);
      } else {
        setError(data.error || "Unable to load contact records.");
      }
    } catch (err) {
      setError("Unable to load contact records.");
    }
  };

  const handleDelete = async (id) => {
    setError("");
    setStatus("Deleting...");
    try {
      const response = await fetch("/api/contact", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Unable to delete record.");
        setStatus("");
        return;
      }
      setContacts(contacts.filter((contact) => contact.id !== id));
      setStatus("Record deleted.");
    } catch (err) {
      setError("Unable to delete record.");
      setStatus("");
    }
  };

  const startEdit = (contact) => {
    setEditingId(contact.id);
    setEditValues({
      name: contact.name,
      email: contact.email,
      phone: contact.phone || "",
      propertyType: contact.propertyType || "Any",
      message: contact.message,
    });
    setStatus("");
    setError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({});
  };

  const handlePrint = () => {
    window.print();
  };

  const handlePrintRecord = (contact) => {
    const printWindow = window.open("", "PrintRecord", "width=800,height=600");
    if (!printWindow) return;

    const html = `
      <html>
        <head>
          <title>Print Contact Record</title>
          <style>
            body { font-family: system-ui, sans-serif; padding: 24px; color: #111827; }
            h1 { font-size: 28px; margin-bottom: 16px; }
            .field { margin-bottom: 16px; }
            .label { font-weight: 700; color: #475569; display: block; margin-bottom: 4px; }
            .value { font-size: 16px; color: #0f172a; white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <h1>Contact Record</h1>
          <div class="field"><span class="label">Name</span><div class="value">${contact.name}</div></div>
          <div class="field"><span class="label">Email</span><div class="value">${contact.email}</div></div>
          <div class="field"><span class="label">Phone</span><div class="value">${contact.phone || "-"}</div></div>
          <div class="field"><span class="label">Property Type</span><div class="value">${contact.propertyType || "Any"}</div></div>
          <div class="field"><span class="label">Message</span><div class="value">${contact.message}</div></div>
          <div class="field"><span class="label">Created</span><div class="value">${new Date(contact.createdAt).toLocaleString()}</div></div>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  const totalContacts = contacts.length;
  const latestContact = contacts[0] || null;

  const handleUpdate = async () => {
    setError("");
    setStatus("Saving...");

    if (!editValues.name.trim() || !editValues.email.trim() || !editValues.message.trim()) {
      setError("Name, email, and message are required.");
      setStatus("");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingId, ...editValues }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Unable to update record.");
        setStatus("");
        return;
      }
      setContacts(
        contacts.map((contact) =>
          contact.id === editingId ? { ...contact, ...editValues } : contact,
        ),
      );
      setStatus("Record updated.");
      setEditingId(null);
      setEditValues({});
    } catch (err) {
      setError("Unable to update record.");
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
        <div className={styles.tableHeader}>
          <h2>Saved Contact Records</h2>
          <button className={`${styles.tableButton} ${styles.print}`} type="button" onClick={handlePrint}>Print</button>
        </div>

        {error && <p className={styles.errorText}>{error}</p>}
        {status && <p className={styles.successText}>{status}</p>}

        <section className={styles.dashboardCards}>
          <div className={styles.dashboardCard}>
            <span className={styles.dashboardLabel}>Total Contacts</span>
            <span className={styles.dashboardValue}>{totalContacts}</span>
          </div>
          <div className={styles.dashboardCard}>
            <span className={styles.dashboardLabel}>Latest Contact</span>
            {latestContact ? (
              <div className={styles.dashboardSummary}>
                <p><strong>{latestContact.name}</strong></p>
                <p>{latestContact.email}</p>
                <p>{latestContact.propertyType || "Any"}</p>
                <p>{new Date(latestContact.createdAt).toLocaleString()}</p>
              </div>
            ) : (
              <p className={styles.dashboardSummary}>No contacts yet.</p>
            )}
          </div>
        </section>

        <section className={styles.adminTableSection}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Property</th>
                <th>Message</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.length === 0 ? (
                <tr>
                  <td colSpan="7" className={styles.tableCell}>
                    No contact records found.
                  </td>
                </tr>
              ) : (
                contacts.map((contact) => (
                  <tr key={contact.id}>
                    <td className={styles.tableCell}>
                      {editingId === contact.id ? (
                        <input
                          className={styles.editInput}
                          value={editValues.name}
                          onChange={(event) => setEditValues({ ...editValues, name: event.target.value })}
                        />
                      ) : (
                        contact.name
                      )}
                    </td>
                    <td className={styles.tableCell}>
                      {editingId === contact.id ? (
                        <input
                          className={styles.editInput}
                          value={editValues.email}
                          onChange={(event) => setEditValues({ ...editValues, email: event.target.value })}
                        />
                      ) : (
                        contact.email
                      )}
                    </td>
                    <td className={styles.tableCell}>
                      {editingId === contact.id ? (
                        <input
                          className={styles.editInput}
                          value={editValues.phone}
                          onChange={(event) => setEditValues({ ...editValues, phone: event.target.value })}
                        />
                      ) : (
                        contact.phone || "-"
                      )}
                    </td>
                    <td className={styles.tableCell}>
                      {editingId === contact.id ? (
                        <input
                          className={styles.editInput}
                          value={editValues.propertyType}
                          onChange={(event) => setEditValues({ ...editValues, propertyType: event.target.value })}
                        />
                      ) : (
                        contact.propertyType || "Any"
                      )}
                    </td>
                    <td className={styles.tableCell}>
                      {editingId === contact.id ? (
                        <input
                          className={styles.editInput}
                          value={editValues.message}
                          onChange={(event) => setEditValues({ ...editValues, message: event.target.value })}
                        />
                      ) : (
                        contact.message
                      )}
                    </td>
                    <td className={styles.tableCell}>{new Date(contact.createdAt).toLocaleString()}</td>
                    <td className={styles.tableActions}>
                      {editingId === contact.id ? (
                        <>
                          <button className={`${styles.tableButton} ${styles.save}`} type="button" onClick={handleUpdate}>Save</button>
                          <button className={`${styles.tableButton} ${styles.cancel}`} type="button" onClick={cancelEdit}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <button className={`${styles.tableButton} ${styles.edit}`} type="button" onClick={() => startEdit(contact)}>Edit</button>
                          <button className={`${styles.tableButton} ${styles.print}`} type="button" onClick={() => handlePrintRecord(contact)}>Print</button>
                          <button className={`${styles.tableButton} ${styles.delete}`} type="button" onClick={() => handleDelete(contact.id)}>Delete</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          <p className={styles.tableNotice}>
            Use Edit to update a record, or Delete to remove it from the database.
          </p>
        </section>
      </section>
    </main>
  );
}
