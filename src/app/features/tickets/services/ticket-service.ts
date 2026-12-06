import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable, catchError, of } from "rxjs";
import { AppUser, UserRole } from "../../auth/services/user-role-service";
import { NewTicket, Ticket, TicketChanges, TicketMessage } from "../models/ticket-model";

const SEED_TICKETS: Ticket[] = [
  { id: 1, title: "درخواست ساخت حساب کاربری", description: "برای کارمند جدید واحد فروش حساب کاربری ایجاد شود.", requesterName: "سارا غلامی", createdByUserId: "employee-1", assignedToUserId: "support-1", status: "in-progress", priority: "medium", createdAt: new Date("2026-11-22"), updatedAt: new Date("2026-11-23") },
  { id: 2, title: "مشکل ورود به سامانه", description: "رمز عبور من پذیرفته نمی‌شود و امکان ورود ندارم.", requesterName: "علی محمدی", createdByUserId: "employee-2", assignedToUserId: null, status: "open", priority: "high", createdAt: new Date("2026-11-23"), updatedAt: new Date("2026-11-23") },
  { id: 3, title: "درخواست دورکاری", description: "برای انجام وظایفم از خارج شرکت به دسترسی امن نیاز دارم.", requesterName: "مینا کریمی", createdByUserId: "employee-3", assignedToUserId: "support-2", status: "waiting-for-user", priority: "medium", createdAt: new Date("2026-11-24"), updatedAt: new Date("2026-11-25") },
  { id: 4, title: "مسدود شدن حساب کاربری", description: "پس از چند بار وارد کردن رمز اشتباه، حسابم مسدود شده است.", requesterName: "آرمان موسوی", createdByUserId: "employee-6", assignedToUserId: null, status: "open", priority: "high", createdAt: new Date("2026-11-25"), updatedAt: new Date("2026-11-25") },
  { id: 5, title: "افزایش فضای ذخیره‌سازی فایل", description: "فضای ذخیره‌سازی فایل‌های کاری برای تکمیل پروژه کافی نیست.", requesterName: "نگار حسینی", createdByUserId: "employee-4", assignedToUserId: "support-1", status: "closed", priority: "low", createdAt: new Date("2026-11-26"), updatedAt: new Date("2026-11-28") },
  { id: 6, title: "درخواست دسترسی به ابزار هوش مصنوعی", description: "برای بهبود کیفیت و سرعت کار به دسترسی سازمانی نیاز دارم.", requesterName: "امیر صادقی", createdByUserId: "employee-5", assignedToUserId: "support-2", status: "in-progress", priority: "medium", createdAt: new Date("2026-11-27"), updatedAt: new Date("2026-11-29") },
  { id: 7, title: "درخواست خرید لایسنس نرم‌افزار", description: "برای پروژهٔ جدید به لایسنس ابزار طراحی نیاز داریم.", requesterName: "تارا محبی", createdByUserId: "support-1", assignedToUserId: null, status: "open", priority: "low", createdAt: new Date("2026-11-28"), updatedAt: new Date("2026-11-28") },
  { id: 8, title: "عدم دسترسی به سامانه مالی", description: "امکان مشاهده و ثبت فاکتورها برای حساب من وجود ندارد.", requesterName: "امین نیک‌نژاد", createdByUserId: "employee-7", assignedToUserId: "support-1", status: "in-progress", priority: "high", createdAt: new Date("2026-11-29"), updatedAt: new Date("2026-12-01") },
  { id: 9, title: "درخواست انتقال به بخش دیگر", description: "درخواست پیوستن به تیم توسعهٔ بک‌اند را دارم.", requesterName: "غزاله براتی", createdByUserId: "employee-8", assignedToUserId: "support-2", status: "closed", priority: "low", createdAt: new Date("2026-11-30"), updatedAt: new Date("2026-12-02") },
  { id: 10, title: "مفقود شدن لپ‌تاپ شرکت", description: "لپ‌تاپ در مسیر بازگشت از مأموریت کاری مفقود شده و اطلاعات کاری روی آن بوده است.", requesterName: "محمد صفاپور", createdByUserId: "employee-9", assignedToUserId: null, status: "open", priority: "high", createdAt: new Date("2026-12-01"), updatedAt: new Date("2026-12-01") },
  { id: 11, title: "تغییر سطح دسترسی کاربر", description: "به دلیل تغییر سمت سازمانی به سطح دسترسی جدید نیاز دارم.", requesterName: "نازنین مرادی", createdByUserId: "employee-10", assignedToUserId: "support-1", status: "closed", priority: "medium", createdAt: new Date("2026-12-02"), updatedAt: new Date("2026-12-04") },
  { id: 12, title: "درخواست آموزش نرم‌افزار", description: "برای کار با سامانهٔ مدیریت پروژه به راهنمایی نیاز دارم.", requesterName: "سامان صالحی", createdByUserId: "manager-1", assignedToUserId: null, status: "open", priority: "low", createdAt: new Date("2026-12-03"), updatedAt: new Date("2026-12-03") },
  { id: 13, title: "اختلال در سامانهٔ ثبت سفارش", description: "سفارش‌های مشتریان در سامانه ذخیره نمی‌شوند.", requesterName: "لیلا عباسی", createdByUserId: "employee-11", assignedToUserId: "support-2", status: "in-progress", priority: "high", createdAt: new Date("2026-12-04"), updatedAt: new Date("2026-12-05") },
  { id: 14, title: "درخواست ایجاد گروه کاری", description: "برای هماهنگی اعضای تیم بازاریابی به یک فضای گفت‌وگوی گروهی نیاز داریم.", requesterName: "بهنام عسگری", createdByUserId: "support-2", assignedToUserId: null, status: "open", priority: "medium", createdAt: new Date("2026-12-05"), updatedAt: new Date("2026-12-05") },
  { id: 15, title: "تجهیز اتاق جلسات", description: "اتاق جلسات به نمایشگر و تجهیزات تماس تصویری نیاز دارد.", requesterName: "شادی قاسمی", createdByUserId: "employee-12", assignedToUserId: "support-1", status: "in-progress", priority: "low", createdAt: new Date("2026-12-06"), updatedAt: new Date("2026-12-06") },
];

const SEED_MESSAGES: TicketMessage[] = [
  { id: 1, ticketId: 3, senderUserId: "support-2", senderName: "بهنام عسگری", senderRole: "support", text: "برای بررسی درخواست دورکاری، لطفاً نام سامانه‌ای را که باید از راه دور به آن دسترسی داشته باشید ارسال کنید.", createdAt: new Date("2026-11-25T09:30:00") },
  { id: 2, ticketId: 1, senderUserId: "support-1", senderName: "تارا محبی", senderRole: "support", text: "درخواست دریافت شد. حساب کاربری در حال ساخت است.", createdAt: new Date("2026-11-23T11:15:00") },
];

interface ApiMessage extends Omit<TicketMessage, "createdAt"> {
  createdAt: Date | string;
}

interface ApiTicket extends Omit<Ticket, "createdAt" | "updatedAt"> {
  createdAt: Date | string;
  updatedAt: Date | string;
  messages?: ApiMessage[];
  _id?: string;
}

@Injectable({ providedIn: "root" })
export class TicketService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = "http://127.0.0.1:3000/api/tickets";
  private readonly ticketsStorageKey = "support-desk-tickets";
  private readonly messagesStorageKey = "support-desk-messages";
  private localRevision = 0;

  private tickets = this.readTickets();
  private messages = this.readMessages();

  constructor() {
    this.syncFromApi();
  }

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
    this.sendApi(this.http.post<ApiTicket>(this.apiUrl, ticket));
    return ticket;
  }

  updateTicket(id: number, changes: TicketChanges): Ticket | undefined {
    const ticket = this.getById(id);
    if (!ticket) {
      return undefined;
    }
    Object.assign(ticket, changes, { updatedAt: new Date() });
    this.persistTickets();
    this.sendApi(this.http.patch<ApiTicket>(`${this.apiUrl}/${id}`, changes));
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
    const changed: Ticket[] = [];
    this.tickets.forEach(ticket => {
      if (ticket.assignedToUserId === userId && ticket.status !== "closed") {
        ticket.assignedToUserId = null;
        ticket.status = "open";
        ticket.updatedAt = new Date();
        changed.push(ticket);
      }
    });
    this.persistTickets();
    changed.forEach(ticket => this.sendApi(this.http.patch<ApiTicket>(`${this.apiUrl}/${ticket.id}`, { assignedToUserId: null, status: "open" })));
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
    this.sendApi(this.http.post<ApiMessage>(`${this.apiUrl}/${ticketId}/messages`, message));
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
      const savedTickets = JSON.parse(stored) as Ticket[];
      const seedById = new Map(SEED_TICKETS.map(ticket => [ticket.id, ticket]));
      const tickets = savedTickets.map(ticket => {
        const seed = seedById.get(ticket.id);
        return {
          ...ticket,
          ...(seed ? { requesterName: seed.requesterName, createdByUserId: seed.createdByUserId } : {}),
          createdAt: new Date(String(ticket.createdAt)),
          updatedAt: new Date(String(ticket.updatedAt)),
        };
      });
      localStorage.setItem(this.ticketsStorageKey, JSON.stringify(tickets));
      return tickets;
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
      const savedMessages = JSON.parse(stored) as TicketMessage[];
      const seedById = new Map(SEED_MESSAGES.map(message => [message.id, message]));
      const messages = savedMessages.map(message => ({
        ...message,
        ...(seedById.has(message.id) ? { senderName: seedById.get(message.id)!.senderName } : {}),
        createdAt: new Date(String(message.createdAt)),
      }));
      localStorage.setItem(this.messagesStorageKey, JSON.stringify(messages));
      return messages;
    } catch {
      return [];
    }
  }

  private persistTickets(): void {
    this.localRevision++;
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(this.ticketsStorageKey, JSON.stringify(this.tickets));
    }
  }

  private persistMessages(): void {
    this.localRevision++;
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(this.messagesStorageKey, JSON.stringify(this.messages));
    }
  }

  private syncFromApi(): void {
    const revisionAtRequest = this.localRevision;
    this.http.get<ApiTicket[]>(this.apiUrl).pipe(catchError(() => of(null))).subscribe(remoteTickets => {
      if (!remoteTickets?.length || this.localRevision !== revisionAtRequest) {
        return;
      }

      this.tickets = remoteTickets.map(({ messages: _messages, _id: _mongoId, ...ticket }) => ({
        ...ticket,
        createdAt: new Date(String(ticket.createdAt)),
        updatedAt: new Date(String(ticket.updatedAt)),
      }));
      const remoteMessages = remoteTickets.flatMap(ticket => (ticket.messages ?? []).map(message => ({
        ...message,
        ticketId: ticket.id,
        createdAt: new Date(String(message.createdAt)),
      })));
      if (remoteMessages.length) {
        this.messages = remoteMessages;
      }
      this.writeLocalState();
    });
  }

  private sendApi<T>(request: Observable<T>): void {
    request.pipe(catchError(() => of(null))).subscribe();
  }

  private writeLocalState(): void {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(this.ticketsStorageKey, JSON.stringify(this.tickets));
      localStorage.setItem(this.messagesStorageKey, JSON.stringify(this.messages));
    }
  }
}
