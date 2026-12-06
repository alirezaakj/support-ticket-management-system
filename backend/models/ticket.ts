import mongoose from "mongoose";
import type { InferSchemaType } from "mongoose";

const messageSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  senderUserId: { type: String, required: true },
  senderName: { type: String, required: true },
  senderRole: { type: String, enum: ["employee", "support", "manager"], required: true },
  text: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now },
}, { _id: false, versionKey: false });

const ticketSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true },
  requesterName: { type: String, required: true, trim: true },
  createdByUserId: { type: String, required: true, trim: true },
  assignedToUserId: { type: String, default: null },
  status: {
    type: String,
    enum: ["open", "in-progress", "waiting-for-user", "closed"],
    default: "open",
  },
  priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  messages: { type: [messageSchema], default: [] },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
}, { versionKey: false });

ticketSchema.index({ status: 1, priority: 1 });

export const Ticket = mongoose.model("Ticket", ticketSchema);
export type TicketData = InferSchemaType<typeof ticketSchema>;
