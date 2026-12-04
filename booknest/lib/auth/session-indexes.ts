import { getCollection } from "@/lib/db";

export async function ensureSessionIndexes() {
  const sessions = await getCollection("sessions");

  await sessions.createIndex(
    { tokenHash: 1 },
    { unique: true }
  );

  await sessions.createIndex(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
  );

  await sessions.createIndex({ adminId: 1 });
}