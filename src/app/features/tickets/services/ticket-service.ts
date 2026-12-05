import { Injectable } from "@angular/core";
import { AppUser, UserRole } from "../../auth/services/user-role-service";
import { NewTicket, Ticket, TicketChanges, TicketMessage } from "../models/ticket-model";

const SEED_TICKETS: Ticket[] = [
  { id: 1, title: "درخواست ساخت حساب کاربری", description: "برای کارمند جدید واحد فروش حساب کاربری ایجاد شود.", requesterName: "سارا غلامی", createdByUserId: "employee-1", assignedToUserId: "support-1", status: "in-progress", priority: "medium", createdAt: new Date("2026-11-22"), updatedAt: new Date("2026-11-23") },
  { id: 2, title: "مشکل ورود به سامانه", description: "رمز عبور من پذیرفته نمی‌شود و امکان ورود ندارم.", requesterName: "علی محمدی", createdByUserId: "employee-2", assignedToUserId: null, status: "open", priority: "high", createdAt: new Date("2026-11-23"), updatedAt: new Date("2026-11-23") },
  { id: 3, title: "درخواست دورکاری", description: "برای انجام وظایفم از خارج شرکت به دسترسی امن نیاز دارم.", requesterName: "مینا کریمی", createdByUserId: "employee-3", assignedToUserId: "support-2", status: "waiting-for-user", priority: "medium", createdAt: new Date("2026-11-24"), updatedAt: new Date("2026-11-25") },
  { id: 4, title: "مسدود شدن حساب کاربری", description: "پس از چند بار وارد کردن رمز اشتباه، حسابم مسدود شده است.", requesterName: "سارا غلامی", createdByUserId: "employee-1", assignedToUserId: null, status: "open", priority: "high", createdAt: new Date("2026-11-25"), updatedAt: new Date("2026-11-25") },
  { id: 5, title: "افزایش فضای ذخیره‌سازی فایل", description: "فضای ذخیره‌سازی فایل‌های کاری برای تکمیل پروژه کافی نیست.", requesterName: "نگار حسینی", createdByUserId: "employee-4", assignedToUserId: "support-1", status: "closed", priority: "low", createdAt: new Date("2026-11-26"), updatedAt: new Date("2026-11-28") },
  { id: 6, title: "درخواست دسترسی به ابزار هوش مصنوعی", description: "برای بهبود کیفیت و سرعت کار به دسترسی سازمانی نیاز دارم.", requesterName: "امیر صادقی", createdByUserId: "employee-5", assignedToUserId: "support-2", status: "in-progress", priority: "medium", createdAt: new Date("2026-11-27"), updatedAt: new Date("2026-11-29") },
  { id: 7, title: "درخواست خرید لایسنس نرم‌افزار", description: "برای پروژهٔ جدید به لایسنس ابزار طراحی نیاز داریم.", requesterName: "علی محمدی", createdByUserId: "employee-2", assignedToUserId: null, status: "open", priority: "low", createdAt: new Date("2026-11-28"), updatedAt: new Date("2026-11-28") },
  { id: 8, title: "عدم دسترسی به سامانه مالی", description: "امکان مشاهده و ثبت فاکتورها برای حساب من وجود ندارد.", requesterName: "مینا کریمی", createdByUserId: "employee-3", assignedToUserId: "support-1", status: "in-progress", priority: "high", createdAt: new Date("2026-11-29"), updatedAt: new Date("2026-12-01") },
  { id: 9, title: "درخواست انتقال به بخش دیگر", description: "درخواست پیوستن به تیم توسعهٔ بک‌اند را دارم.", requesterName: "نگار حسینی", createdByUserId: "employee-4", assignedToUserId: "support-2", status: "closed", priority: "low", createdAt: new Date("2026-11-30"), updatedAt: new Date("2026-12-02") },
  { id: 10, title: "مفقود شدن لپ‌تاپ شرکت", description: "لپ‌تاپ در مسیر بازگشت از مأموریت کاری مفقود شده و اطلاعات کاری روی آن بوده است.", requesterName: "امیر صادقی", createdByUserId: "employee-5", assignedToUserId: null, status: "open", priority: "high", createdAt: new Date("2026-12-01"), updatedAt: new Date("2026-12-01") },
  { id: 11, title: "تغییر سطح دسترسی کاربر", description: "به دلیل تغییر سمت سازمانی به سطح دسترسی جدید نیاز دارم.", requesterName: "سارا غلامی", createdByUserId: "employee-1", assignedToUserId: "support-1", status: "closed", priority: "medium", createdAt: new Date("2026-12-02"), updatedAt: new Date("2026-12-04") },
  { id: 12, title: "درخواست آموزش نرم‌افزار", description: "برای کار با سامانهٔ مدیریت پروژه به راهنمایی نیاز دارم.", requesterName: "علی محمدی", createdByUserId: "employee-2", assignedToUserId: null, status: "open", priority: "low", createdAt: new Date("2026-12-03"), updatedAt: new Date("2026-12-03") },
  { id: 13, title: "اختلال در سامانهٔ ثبت سفارش", description: "سفارش‌های مشتریان در سامانه ذخیره نمی‌شوند.", requesterName: "مینا کریمی", createdByUserId: "employee-3", assignedToUserId: "support-2", status: "in-progress", priority: "high", createdAt: new Date("2026-12-04"), updatedAt: new Date("2026-12-05") },
  { id: 14, title: "درخواست ایجاد گروه کاری", description: "برای هماهنگی اعضای تیم بازاریابی به یک فضای گفت‌وگوی گروهی نیاز داریم.", requesterName: "نگار حسینی", createdByUserId: "employee-4", assignedToUserId: null, status: "open", priority: "medium", createdAt: new Date("2026-12-05"), updatedAt: new Date("2026-12-05") },
  { id: 15, title: "تجهیز اتاق جلسات", description: "اتاق جلسات به نمایشگر و تجهیزات تماس تصویری نیاز دارد.", requesterName: "امیر صادقی", createdByUserId: "employee-5", assignedToUserId: "support-1", status: "in-progress", priority: "low", createdAt: new Date("2026-12-06"), updatedAt: new Date("2026-12-06") },
];

const SEED_MESSAGES: TicketMessage[] = [
  { id: 1, ticketId: 3, senderUserId: "support-2", senderName: "آوا شریعتی", senderRole: "support", text: "برای بررسی درخواست دورکاری، لطفاً نام سامانه‌ای را که باید از راه دور به آن دسترسی داشته باشید ارسال کنید.", createdAt: new Date("2026-11-25T09:30:00") },
  { id: 2, ticketId: 1, senderUserId: "support-1", senderName: "تارا مهران", senderRole: "support", text: "درخواست دریافت شد. حساب کاربری در حال ساخت است.", createdAt: new Date("2026-11-23T11:15:00") },
];

@Injectable({ providedIn: "root" })
export class TicketService {
  private readonly ticketsStorageKey = "support-desk-tickets";
  private readonly messagesStorageKey = "support-desk-messages";

  private tickets = this.readTickets();
  private messages = this.readMessages();

  getAllTick(): Ticket[] {
    return [...this.tickets].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  getVisibleTickets(role: UserRole, userId: string): Ticket[] {
    if (role === "manager") {
      return this.getAllTick();
    }
    if (role === "support") {
      return this.getAllTick().filter(ticket => ticket.assignedToUserId === userId || (ticket.assignedToUserId === null && ticket.status === "open"));
    }
    return this.getAllTick().filter(ticket => ticket.createdByUserId === userId);
  }

  getById(id: number): Ticket | undefined {
    return this.tickets.find(ticket => ticket.id === id);
  }

  createTicket(input: NewTicket): Ticket {
    const now = new Date();
    const ticket: Ticket = {
      ...input,
      id: Math.max(0, ...this.tickets.map(item => item.id)) + 1,
      assignedToUserId: null,
      status: "open",
      createdAt: now,
      updatedAt: now,
    };
    this.tickets = [ticket, ...this.tickets];
    this.persistTickets();
    return ticket;
  }

  updateTicket(id: number, changes: TicketChanges): Ticket | undefined {
    const ticket = this.getById(id);
    if (!ticket) {
      return undefined;
    }
    Object.assign(ticket, changes, { updatedAt: new Date() });
    this.persistTickets();
    return ticket;
  }

  claimTicket(id: number, supportUserId: string): boolean {
    const ticket = this.getById(id);
    if (!ticket || ticket.status !== "open" || ticket.assignedToUserId !== null) {
      return false;
    }
    this.updateTicket(id, { assignedToUserId: supportUserId, status: "in-progress" });
    return true;
  }

  assignTicket(id: number, supportUserId: string): Ticket | undefined {
    return this.updateTicket(id, { assignedToUserId: supportUserId, status: "in-progress" });
  }

  unassignTicketsForUser(userId: string): void {
    this.tickets.forEach(ticket => {
      if (ticket.assignedToUserId === userId && ticket.status !== "closed") {
        ticket.assignedToUserId = null;
        ticket.status = "open";
        ticket.updatedAt = new Date();
      }
    });
    this.persistTickets();
  }

  getMessages(ticketId: number): TicketMessage[] {
    return this.messages
      .filter(message => message.ticketId === ticketId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  addMessage(ticketId: number, sender: AppUser, text: string): TicketMessage | undefined {
    const ticket = this.getById(ticketId);
    if (!ticket || !text.trim()) {
      return undefined;
    }
    if (sender.role === "employee" && (ticket.createdByUserId !== sender.id || ticket.status !== "waiting-for-user")) {
      return undefined;
    }
    if (sender.role === "support" && ticket.assignedToUserId !== sender.id) {
      return undefined;
    }

    const message: TicketMessage = {
      id: Math.max(0, ...this.messages.map(item => item.id)) + 1,
      ticketId,
      senderUserId: sender.id,
      senderName: sender.fullName,
      senderRole: sender.role,
      text: text.trim(),
      createdAt: new Date(),
    };
    this.messages = [...this.messages, message];
    this.updateTicket(ticketId, { status: sender.role === "support" ? "waiting-for-user" : "in-progress" });
    this.persistMessages();
    return message;
  }

  getStats(tickets = this.tickets): { total: number; open: number; inProgress: number; waiting: number; closed: number; unassigned: number } {
    return {
      total: tickets.length,
      open: tickets.filter(ticket => ticket.status === "open").length,
      inProgress: tickets.filter(ticket => ticket.status === "in-progress").length,
      waiting: tickets.filter(ticket => ticket.status === "waiting-for-user").length,
      closed: tickets.filter(ticket => ticket.status === "closed").length,
      unassigned: tickets.filter(ticket => ticket.status === "open" && ticket.assignedToUserId === null).length,
    };
  }

  private readTickets(): Ticket[] {
    if (typeof localStorage === "undefined") {
      return [...SEED_TICKETS];
    }
    const stored = localStorage.getItem(this.ticketsStorageKey);
    if (!stored) {
      localStorage.setItem(this.ticketsStorageKey, JSON.stringify(SEED_TICKETS));
      return [...SEED_TICKETS];
    }
    try {
      return (JSON.parse(stored) as Ticket[]).map(ticket => ({ ...ticket, createdAt: new Date(String(ticket.createdAt)), updatedAt: new Date(String(ticket.updatedAt)) }));
    } catch {
      localStorage.setItem(this.ticketsStorageKey, JSON.stringify(SEED_TICKETS));
      return [...SEED_TICKETS];
    }
  }

  private readMessages(): TicketMessage[] {
    if (typeof localStorage === "undefined") {
      return [];
    }
    try {
      const stored = localStorage.getItem(this.messagesStorageKey);
      if (!stored) {
        localStorage.setItem(this.messagesStorageKey, JSON.stringify(SEED_MESSAGES));
        return SEED_MESSAGES.map(message => ({ ...message }));
      }
      return (JSON.parse(stored) as TicketMessage[])
        .map(message => ({ ...message, createdAt: new Date(String(message.createdAt)) }));
    } catch {
      return [];
    }
  }

  private persistTickets(): void {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(this.ticketsStorageKey, JSON.stringify(this.tickets));
    }
  }

  private persistMessages(): void {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(this.messagesStorageKey, JSON.stringify(this.messages));
    }
  }
}
