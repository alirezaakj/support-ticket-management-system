import { Routes } from "@angular/router";
import { DashboardPage } from "./features/dashboard/pages/dashboard-page/dashboard-page";
import { AppLayout } from "./layout/app-layout/app-layout";
import { TicketsPage } from "./features/tickets/pages/tickets-page/tickets-page";
import { NotFoundPage } from "./features/not-found/not-found-page/not-found-page";
import { TicketDetailPage } from "./features/tickets/pages/ticket-detail-page/ticket-detail-page";
import { TicketCreatePage } from "./features/tickets/pages/ticket-create-page/ticket-create-page";
import {EmployeeGuard,ManagerGuard,} from "./features/auth/guards/role-guard";

export const routes: Routes = [
  {
    path: "",
    component: AppLayout,
    children: [
      {
        path: "",
        redirectTo: "dashboard",
        pathMatch: "full",
      },
      {
        path: "dashboard",
        component: DashboardPage,
        canActivate: [ManagerGuard],
      },
      {
        path: "tickets/new",
        component: TicketCreatePage,
        canActivate: [EmployeeGuard],
      },
      {
        path: "tickets/:id",
        component: TicketDetailPage,
      },
      {
        path: "tickets",
        component: TicketsPage,
      },
      {
        path: "**",
        component: NotFoundPage,
      },
    ],
  },
];
