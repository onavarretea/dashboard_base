import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { MainDashboardComponent } from "./dashboards/main-dashboard/main-dashboard.component";
import { HttpClientModule } from '@angular/common/http';

import { SecurityGuard } from "../guards/security.guard";

const routes = [
  {
    path: "dashboards/main",
    loadChildren: () =>
      import("./dashboards/main-dashboard/main-dashboard.component").then(
        (m) => m.MainDashboardComponent
      ),
    canActivate: [SecurityGuard],
  },
  {
    path: "security/accounts",
    loadChildren: () =>
      import("./contacts/contacts.module").then((m) => m.ContactsModule),
    canActivate: [SecurityGuard],
  },
  {
    path: "security/my-profile",
    loadChildren: () =>
      import("./my-profile/my-profile.component").then(
        (m) => m.MyProfileFormDialogComponent
      ),
    canActivate: [SecurityGuard],
  },
  {
    path: "security/features",
    loadChildren: () =>
      import("./security/features/features.module").then(
        (m) => m.FeaturesModule
      ),
    canActivate: [SecurityGuard],
  },
  {
    path: "security/groups",
    loadChildren: () =>
      import("./security/groups/groups.module").then((m) => m.GroupsModule),
    canActivate: [SecurityGuard],
  },
  {
    path: "tableros",
    loadChildren: () =>
      import("./tableros/tableros.module").then((m) => m.TablerosModule),
    // canActivate : [SecurityGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes), MainDashboardComponent, HttpClientModule],
})
export class AppsModule {}
