
import "dotenv/config";
import { MongoClient } from "mongodb";
import argon2 from "argon2";
import { createInterface } from "node:readline/promises";

const uri = process.env.DATABASE_URL;

if (!uri) {
  throw new Error("DATABASE_URL is missing from .env");
}

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const email = (
  await rl.question("Admin email: ")
).trim().toLowerCase();

const password = await rl.question("Admin password: ");

rl.close();

if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw new Error("Enter a valid email address.");
}

if (password.length < 12) {
  throw new Error("Password must contain at least 12 characters.");
}

const client = new MongoClient(uri);

try {
  await client.connect();

  const db = client.db("booknest");
  const admins = db.collection("admins");

  await admins.createIndex(
    { email: 1 },
    { unique: true }
  );

  const existingAdmin = await admins.findOne({ email });

  if (existingAdmin) {
    throw new Error("An admin with this email already exists.");
  }

  const passwordHash = await argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });

  await admins.insertOne({
    email,
    passwordHash,
    role: "admin",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  console.log("\nAdmin account created successfully.");
  console.log("Email:", email);
  console.log("Role: admin");
} catch (error) {
  console.error("\nAdmin setup failed:", error.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
