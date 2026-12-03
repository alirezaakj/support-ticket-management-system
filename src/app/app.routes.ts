import { Routes } from "@angular/router";
import { DashboardPage } from "./features/dashboard/pages/dashboard-page";
import { AppLayout } from "./layout/app-layout";
import { TicketsPage } from "./features/tickets/pages/tickets-page";
import { NotFoundPage } from "./features/not-found/not-found-page";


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