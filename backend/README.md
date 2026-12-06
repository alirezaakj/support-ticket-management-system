# بک‌اند درخواست‌های پشتیبانی

یک REST API کوچک با TypeScript، Express و MongoDB برای پروژهٔ Angular. این API از همان ۱۵ درخواست اولیه و وضعیت‌ها/اولویت‌های تعریف‌شده در برنامه استفاده می‌کند. سرویس فعلی Angular در زمان اجرا به API وصل می‌شود؛ اگر API در دسترس نباشد، رفتار محلی فعلی مبتنی بر `localStorage` حفظ می‌شود.

## اجرا

1. MongoDB Community را نصب و سرویس محلی آن را اجرا کنید.
2. در این پوشه `npm install` را اجرا کنید.
3. فایل `.env.example` را به `.env` کپی کنید.
4. داده‌های آغازین را وارد کنید: `npm run seed`
5. سرور را اجرا کنید: `npm run dev`

API به‌صورت محلی روی `http://127.0.0.1:3000` در دسترس است. نشانی MongoDB پیش‌فرض در `.env.example` به دیتابیس محلی `support_ticket_management` وصل می‌شود. برای نمایش ۱۵ درخواست اولیهٔ برنامه، اجرای `npm run seed` لازم است.

کدهای بک‌اند در `server.ts`، `seed.ts`، `models/ticket.ts` و `routes/tickets.ts` هستند. دستور `npm run dev` کد TypeScript را اجرا می‌کند و با تغییر فایل‌ها سرور را دوباره راه‌اندازی می‌کند. برای بررسی نوع‌ها و ساخت خروجی از `npm run build` و برای اجرای خروجی از `npm start` استفاده کنید. خروجی کامپایل در `backend/dist` تولید می‌شود و در گیت ثبت نمی‌شود.

## مسیرها

- `GET /api/health` — وضعیت سرور و اتصال MongoDB
- `GET /api/tickets` — فهرست درخواست‌ها؛ فیلترهای اختیاری `status`، `priority`، `createdByUserId` و `assignedToUserId`
- `GET /api/tickets/:id` — یک درخواست با شمارهٔ عددی
- `POST /api/tickets` — ساخت درخواست با `title`، `description`، `requesterName`، `createdByUserId` و اولویت اختیاری
- `PATCH /api/tickets/:id` — تغییر `status`، `priority` یا `assignedToUserId`
- `GET /api/tickets/:id/messages` و `POST /api/tickets/:id/messages` — خواندن و ثبت پیام‌های همان درخواست

داده‌های آغازین فقط سندهای غایب را اضافه می‌کند و اسناد موجود را بازنویسی نمی‌کند.

## اتصال به Angular

`TicketService` هنگام بالا آمدن برنامه، اگر API پاسخ بدهد، درخواست‌ها و پیام‌ها را از MongoDB همگام می‌کند و تغییرات جدید را به API می‌فرستد. متدهای فعلی سرویس، فیلترهای نقش‌ها و ورود کاربران همان رفتار قبلی را حفظ می‌کنند. حساب‌های ورود همچنان در `localStorage` هستند و API برای تمرین محلی است؛ احراز هویت سمت سرور ندارد.
