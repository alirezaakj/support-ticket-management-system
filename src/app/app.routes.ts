import { Routes } from "@angular/router";
import { AuthGuard, EmployeeGuard, ManagerGuard } from "./features/auth/guards/role-guard";
import { AppLayout } from "./layout/app-layout/app-layout";
import { NotFoundPage } from "./features/not-found/not-found-page/not-found-page";

export const routes: Routes = [
  { path: "login", loadComponent: () => import("./features/auth/pages/login-page/login-page").then(page => page.LoginPage) },
  {
    path: "",
    component: AppLayout,
    canActivate: [AuthGuard],
    children: [
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
      { path: "dashboard", loadComponent: () => import("./features/dashboard/pages/dashboard-page/dashboard-page").then(page => page.DashboardPage) },
      { path: "tickets/new", loadComponent: () => import("./features/tickets/pages/ticket-create-page/ticket-create-page").then(page => page.TicketCreatePage), canActivate: [EmployeeGuard] },
      { path: "tickets/:id", loadComponent: () => import("./features/tickets/pages/ticket-detail-page/ticket-detail-page").then(page => page.TicketDetailPage) },
      { path: "tickets", loadComponent: () => import("./features/tickets/pages/tickets-page/tickets-page").then(page => page.TicketsPage) },
      { path: "users", loadComponent: () => import("./features/users/pages/users-page/users-page").then(page => page.UsersPage), canActivate: [ManagerGuard] },
      { path: "**", component: NotFoundPage },
    ],
  },
  { path: "**", redirectTo: "login" },
];
