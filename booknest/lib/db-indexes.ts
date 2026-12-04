import { getDatabase } from "./db";

export async function initializeDatabaseIndexes() {
  const db = await getDatabase();

  await Promise.all([
    db.collection("books").createIndex({ title: 1 }),
    db.collection("books").createIndex({ author: 1 }),
    db.collection("books").createIndex({ category: 1 }),
    db.collection("books").createIndex({ isPublished: 1 }),
    db.collection("books").createIndex({ createdAt: -1 }),

    db.collection("users").createIndex(
      { email: 1 },
      { unique: true }
    ),

    db.collection("readingProgress").createIndex(
      { userId: 1, bookId: 1 },
      { unique: true }
    ),

    db.collection("sessions").createIndex(
      { expiresAt: 1 },
      { expireAfterSeconds: 0 }
    ),
  ]);

  return { success: true };
}