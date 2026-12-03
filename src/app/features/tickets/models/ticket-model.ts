//وضعیت تیکت ها
export type TicketStatus = "open" | "in-progress" | "closed";
//اولویت تیکت ها
export type TicketPriority = "low" | "medium" | "high";
//نوع تیکت ها
export type NewTicket = Omit<Ticket, "id" | "status" | "createdAt">;

export interface Ticket {
    id: number;
    title: string;
    description: string;
    requesterName: string;
    status: TicketStatus;
    priority: TicketPriority;
    createdAt: Date;
}