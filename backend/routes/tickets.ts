import { Router } from "express";
import type { FilterQuery } from "mongoose";
import { Ticket } from "../models/ticket.js";
import type { TicketData } from "../models/ticket.js";

const router = Router();
const allowedStatuses = new Set(["open", "in-progress", "waiting-for-user", "closed"]);
const allowedPriorities = new Set(["low", "medium", "high"]);

router.get("/", async (req, res) => {
  const filters: FilterQuery<TicketData> = {};
  if (typeof req.query.status === "string" && allowedStatuses.has(req.query.status)) filters.status = req.query.status;
  if (typeof req.query.priority === "string" && allowedPriorities.has(req.query.priority)) filters.priority = req.query.priority;
  if (typeof req.query.createdByUserId === "string") filters.createdByUserId = req.query.createdByUserId;
  if (typeof req.query.assignedToUserId === "string") filters.assignedToUserId = req.query.assignedToUserId;

  const tickets = await Ticket.find(filters).sort({ createdAt: -1 }).lean();
  res.json(tickets);
});

router.get("/:id/messages", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "شمارهٔ درخواست معتبر نیست." });
  const ticket = await Ticket.findOne({ id }).select({ messages: 1 }).lean();
  if (!ticket) return res.status(404).json({ message: "درخواست پیدا نشد." });
  res.json(ticket.messages ?? []);
});

router.post("/:id/messages", async (req, res) => {
  const id = Number(req.params.id);
  const { senderUserId, senderName, senderRole, text } = req.body ?? {};
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "شمارهٔ درخواست معتبر نیست." });
  if (![senderUserId, senderName, text].every(value => typeof value === "string" && value.trim()) || !["employee", "support", "manager"].includes(senderRole)) {
    return res.status(400).json({ message: "اطلاعات پیام معتبر نیست." });
  }

  const ticket = await Ticket.findOne({ id });
  if (!ticket) return res.status(404).json({ message: "درخواست پیدا نشد." });
  if (senderRole === "employee" && (ticket.createdByUserId !== senderUserId || ticket.status !== "waiting-for-user")) {
    return res.status(403).json({ message: "در این وضعیت امکان ارسال پیام ندارید." });
  }
  if (senderRole === "support" && ticket.assignedToUserId !== senderUserId) {
    return res.status(403).json({ message: "ابتدا باید درخواست به شما تخصیص یافته باشد." });
  }

  const message = {
    id: Number.isInteger(req.body.id) && req.body.id > 0 ? req.body.id : Math.max(0, ...ticket.messages.map(item => item.id)) + 1,
    senderUserId,
    senderName,
    senderRole,
    text: text.trim(),
    createdAt: req.body.createdAt ? new Date(req.body.createdAt) : new Date(),
  };
  ticket.messages.push(message);
  ticket.status = senderRole === "support" ? "waiting-for-user" : "in-progress";
  ticket.updatedAt = new Date();
  await ticket.save();
  res.status(201).json(message);
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "شمارهٔ درخواست معتبر نیست." });

  const ticket = await Ticket.findOne({ id }).lean();
  if (!ticket) return res.status(404).json({ message: "درخواست پیدا نشد." });
  res.json(ticket);
});

router.post("/", async (req, res) => {
  const { id, title, description, requesterName, createdByUserId, priority } = req.body ?? {};
  if (![title, description, requesterName, createdByUserId].every(value => typeof value === "string" && value.trim())) {
    return res.status(400).json({ message: "عنوان، شرح، نام درخواست‌دهنده و شناسهٔ ثبت‌کننده لازم است." });
  }
  if (priority !== undefined && !allowedPriorities.has(priority)) {
    return res.status(400).json({ message: "اولویت درخواست معتبر نیست." });
  }

  const latest = id === undefined ? await Ticket.findOne().sort({ id: -1 }).select({ id: 1 }).lean() : null;
  const nextId = id ?? (latest?.id ?? 0) + 1;
  if (!Number.isInteger(nextId) || nextId < 1) return res.status(400).json({ message: "شمارهٔ درخواست معتبر نیست." });
  if (await Ticket.exists({ id: nextId })) return res.status(409).json({ message: "این شمارهٔ درخواست قبلاً ثبت شده است." });
  const now = new Date();
  const ticket = await Ticket.create({
    id: nextId,
    title,
    description,
    requesterName,
    createdByUserId,
    assignedToUserId: null,
    priority: priority ?? "medium",
    status: "open",
    createdAt: now,
    updatedAt: now,
  });
  res.status(201).json(ticket);
});

router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "شمارهٔ درخواست معتبر نیست." });

  const changes: Record<string, unknown> = {};
  for (const key of ["status", "priority", "assignedToUserId"]) {
    if (Object.hasOwn(req.body ?? {}, key)) changes[key] = req.body[key];
  }
  if (!Object.keys(changes).length || Object.keys(req.body ?? {}).some(key => !Object.hasOwn(changes, key))) {
    return res.status(400).json({ message: "فقط وضعیت، اولویت و کارشناس قابل تغییر هستند." });
  }
  if (changes.status !== undefined && (typeof changes.status !== "string" || !allowedStatuses.has(changes.status))) {
    return res.status(400).json({ message: "وضعیت درخواست معتبر نیست." });
  }
  if (changes.priority !== undefined && (typeof changes.priority !== "string" || !allowedPriorities.has(changes.priority))) {
    return res.status(400).json({ message: "اولویت درخواست معتبر نیست." });
  }
  if (changes.assignedToUserId !== undefined && changes.assignedToUserId !== null && typeof changes.assignedToUserId !== "string") {
    return res.status(400).json({ message: "شناسهٔ کارشناس معتبر نیست." });
  }

  const ticket = await Ticket.findOneAndUpdate(
    { id },
    { $set: { ...changes, updatedAt: new Date() } },
    { new: true, runValidators: true },
  );
  if (!ticket) return res.status(404).json({ message: "درخواست پیدا نشد." });
  res.json(ticket);
});

export default router;
