export type TicketStatus = "open" | "in-progress" | "waiting-for-user" | "closed";
export type TicketPriority = "low" | "medium" | "high";

export interface Ticket {
  id: number;
  title: string;
  description: string;
  requesterName: string;
  createdByUserId: string;
  assignedToUserId: string | null;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: Date;
  updatedAt: Date;
}

export type NewTicket = Pick<Ticket, "title" | "description" | "priority" | "requesterName" | "createdByUserId">;
export type TicketChanges = Partial<Pick<Ticket, "status" | "priority" | "assignedToUserId">>;

export interface TicketMessage {
  id: number;
  ticketId: number;
  senderUserId: string;
  senderName: string;
  senderRole: "employee" | "support" | "manager";
  text: string;
  createdAt: Date;
}
