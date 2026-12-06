import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";
import ticketRoutes from "./routes/tickets.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 3000);
const mongoUri = process.env.MONGODB_URI;
const allowedOrigins = (process.env.CLIENT_ORIGIN ?? "http://localhost:4200,http://127.0.0.1:4400")
  .split(",")
  .map(origin => origin.trim())
  .filter(Boolean);

if (!mongoUri) {
  console.error("MONGODB_URI در فایل .env تنظیم نشده است.");
  process.exit(1);
}

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "100kb" }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" }));
app.use("/api/tickets", ticketRoutes);
const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "خطایی در سرور رخ داد." });
};
app.use(errorHandler);

try {
  await mongoose.connect(mongoUri);
  app.listen(port, "127.0.0.1", () => console.log(`Ticket API is running at http://127.0.0.1:${port}`));
} catch (error) {
  console.error("اتصال به MongoDB ناموفق بود. مطمئن شوید MongoDB در حال اجراست و MONGODB_URI درست است.");
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
