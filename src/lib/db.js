import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";

let dbPromise;

async function getDb() {
  if (!dbPromise) {
    const dbPath = path.join(process.cwd(), "data", "contact.db");
    dbPromise = open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    const db = await dbPromise;
    await db.exec(`
      CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        propertyType TEXT,
        message TEXT NOT NULL,
        createdAt TEXT NOT NULL
      );
    `);
  }
  return dbPromise;
}

export async function saveContact({ name, email, phone, propertyType, message }) {
  const db = await getDb();
  const result = await db.run(
    "INSERT INTO contacts (name, email, phone, propertyType, message, createdAt) VALUES (?, ?, ?, ?, ?, ?)",
    name,
    email,
    phone,
    propertyType,
    message,
    new Date().toISOString(),
  );
  return { id: result.lastID };
}

export async function getContacts() {
  const db = await getDb();
  return db.all("SELECT * FROM contacts ORDER BY createdAt DESC");
}

export async function updateContact({ id, name, email, phone, propertyType, message }) {
  const db = await getDb();
  const result = await db.run(
    "UPDATE contacts SET name = ?, email = ?, phone = ?, propertyType = ?, message = ? WHERE id = ?",
    name,
    email,
    phone,
    propertyType,
    message,
    id,
  );
  return { changes: result.changes };
}

export async function deleteContact(id) {
  const db = await getDb();
  const result = await db.run("DELETE FROM contacts WHERE id = ?", id);
  return { changes: result.changes };
}
