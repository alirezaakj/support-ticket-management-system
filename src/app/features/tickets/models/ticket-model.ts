//وضعیت تیکت ها
export type TicketStatus = "open" | "in-progress" | "closed";
//اولویت تیکت ها
export type TicketPriority = "low" | "medium" | "high";
//نوع تیکت ها
export type NewTicket = Omit<Ticket, "id" | "status" | "createdAt">;
//موقع ادیت تیکت فقط وضعیت و اولویت قابل تغییر باشن
export type TicketChanges = Pick<Ticket, "status" | "priority">;

export interface Ticket {
    id: number;
    title: string;
    description: string;
    requesterName: string;
    status: TicketStatus;
    priority: TicketPriority;
    createdAt: Date;
}