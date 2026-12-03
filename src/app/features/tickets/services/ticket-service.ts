import { Injectable } from "@angular/core";
import { Ticket , NewTicket, TicketChanges } from "../models/ticket-model"; // Service with DI

@Injectable({
providedIn: "root",

})
export class TicketService{
private tickets: Ticket[] = [
  {
    id: 1,
    title: "درخواست ساخت حساب کاربری",
    description: "برای کارمند جدید واحد فروش حساب کاربری ایجاد شود",
    requesterName: "سارا غلامی",
    status: "open",
    priority: "medium",
    createdAt: new Date("2026-11-22")
  },
  {
    id: 2,
    title: "مشکل ورود به سامانه",
    description: "رمز عبور من پذیرفته نمیشود",
    requesterName: "علی محمدی",
    status: "open",
    priority: "high",
    createdAt: new Date("2026-11-23")
  },
  {
    id: 3,
    title: "درخواست دورکاری",
    description: "نیاز به دسترسی از راه دور به سیستم شرکت دارم",
    requesterName: "مینا کریمی",
    status: "open",
    priority: "medium",
    createdAt: new Date("2026-11-24")
  },
  {
    id: 4,
    title: "مسدود شدن حساب کاربری",
    description: "پس از چند بار زدن رمز اشتباه حسابم مسدود شده است",
    requesterName: "آرمان موسوی ",
    status: "open",
    priority: "high",
    createdAt: new Date("2026-11-25")
  },
  {
    id: 5,
    title: "درخواست افزایش فضای ذخیره‌سازی فایل",
    description: "فضای ذخیره‌سازی فایل‌های کاری کافی نیست",
    requesterName: "نگار حسینی",
    status: "closed",
    priority: "low",
    createdAt: new Date("2026-11-26")
  },
  {
    id: 6,
    title: "درخواست خرید اکانت هوش مصنوعی",
    description: "برای سرعت بخشیدن و بهبود کیفیت کار به اکانت کلاد نیاز دارم",
    requesterName: "امیر صادقی",
    status: "in-progress",
    priority: "medium",
    createdAt: new Date("2026-11-27")
  },
  {
    id: 7,
    title: "درخواست خرید لایسنس نرم‌افزار",
    description: "برای پروژه جدید به لایسنس نرم‌افزار طراحی نیاز دارم",
    requesterName: "تارا محبی",
    status: "open",
    priority: "low",
    createdAt: new Date("2026-11-28")
  },
  {
    id: 8,
    title: "عدم دسترسی به سامانه مالی",
    description: "امکان مشاهده و ثبت فاکتورها وجود ندارد",
    requesterName: "امین نیک نژاد",
    status: "in-progress",
    priority: "high",
    createdAt: new Date("2026-11-29")
  },
  {
    id: 9,
    title: "درخواست انتقال به بخش دیگر",
    description: "درخواست اضافه شدن به تیم بک اند را دارم",
    requesterName: "غزاله براتی",
    status: "closed",
    priority: "low",
    createdAt: new Date("2026-11-30")
  },
  {
    id: 10,
    title: "مفقود شدن لپ تاپ شرکت",
    description: "لپ تاپ در مسیر بازگشت از ماموریت کاری مفقود شده و دارای اطلاعات مهم بوده است",
    requesterName: "محمد صفاپور",
    status: "open",
    priority: "high",
    createdAt: new Date("2026-11-01")
  },
  {
    id: 11,
    title: "تغییر سطح دسترسی کاربر",
    description: "به دلیل تغییر سمت سازمانی به دسترسی جدید نیاز دارم",
    requesterName: "نازنین مرادی",
    status: "closed",
    priority: "medium",
    createdAt: new Date("2026-12-02")
  },
  {
    id: 12,
    title: "درخواست آموزش نرم‌افزار",
    description: "برای کار با سامانه مدیریت پروژه به آموزش نیاز دارم",
    requesterName: "سامان صالحی",
    status: "open",
    priority: "low",
    createdAt: new Date("2026-12-03")
  },
  {
    id: 13,
    title: "اختلال در سامانه ثبت سفارش",
    description: "سفارش‌های مشتریان در سیستم ذخیره نمی‌شوند",
    requesterName: "لیلا عباسی",
    status: "in-progress",
    priority: "high",
    createdAt: new Date("2026-12-04")
  },
  {
    id: 14,
    title: "درخواست ایجاد گروه بله",
    description: "برای هماهنگی بین اعضای تیم بازاریابی به یک گروه بله نیاز داریم",
    requesterName: "بهنام عسگری",
    status: "closed",
    priority: "medium",
    createdAt: new Date("2026-12-05")
  },
  {
    id: 15,
    title: "درخواست تجهیز اتاق جلسات",
    description: "اتاق جلسات به نمایشگر و تجهیزات تماس تصویری نیاز دارد",
    requesterName: "شادی قاسمی",
    status: "in-progress",
    priority: "low",
    createdAt: new Date("2026-12-06")
  }
];

    getAllTick(): Ticket[] {  // دریافت همه ی تیکت های سیو شده
        return [...this.tickets];
    }
    
    getById(id: number): Ticket | undefined {
    return this.tickets.find(ticket => ticket.id === id);
  }

  createTicket(input: NewTicket): Ticket {
    const ticketJadid: Ticket = {
      ...input,
      id: Math.max(0, ...this.tickets.map(ticket => ticket.id)) + 1,
     status: "open",
     createdAt: new Date(),
  };

    this.tickets.push(ticketJadid);
    return ticketJadid;

  }

  updateTicket(id: number, changes: TicketChanges): Ticket | undefined {
  const ticket = this.tickets.find(item => item.id === id);

  if (!ticket) {
    return undefined;
  }

  ticket.status = changes.status;
  ticket.priority = changes.priority;

  return ticket;
}
}
