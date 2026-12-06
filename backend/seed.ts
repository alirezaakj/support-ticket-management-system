import dotenv from "dotenv";
import mongoose from "mongoose";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { Ticket } from "./models/ticket.js";

dotenv.config();
const tickets: { id: number }[] = JSON.parse(await readFile(resolve("data/tickets.json"), "utf8"));

if (!process.env.MONGODB_URI) {
  console.error("ابتدا backend/.env را از روی .env.example بسازید و MONGODB_URI را تنظیم کنید.");
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const operations = tickets.map(ticket => ({
    updateOne: { filter: { id: ticket.id }, update: { $setOnInsert: ticket }, upsert: true },
  }));
  const result = await Ticket.bulkWrite(operations);
  console.log(`دادهٔ اولیه آماده شد؛ ${result.upsertedCount} درخواست جدید اضافه شد.`);
} catch (error) {
  console.error("آماده‌سازی داده‌های اولیه ناموفق بود:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
