// import { PrismaClient } from "@prisma/client";

// const globalForPrisma = globalThis as unknown as {
//   prisma?: PrismaClient;
// };

// export const db =
//   globalForPrisma.prisma ?? new PrismaClient();

// if (process.env.NODE_ENV !== "production") {
//   globalForPrisma.prisma = db;
// }


import clientPromise from "./mongodb";

export async function getDatabase() {
  const client = await clientPromise;

  return client.db("booknest");
}

export async function getCollection(name: string) {
  const db = await getDatabase();

  return db.collection(name);
}
