import { Component, Input } from '@angular/core';
import { DistrictNavigation } from 'app/main/interfaces/district-navigation';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-sidebar-navigation',
    templateUrl: './sidebar-navigation.component.html',
    styleUrls: ['./sidebar-navigation.component.scss'],
    standalone: true,
    imports: [RouterLink, MatIcon]
})
export class SidebarNavigationComponent {

  @Input('districts')
  districts: DistrictNavigation;
  @Input('routeCodes')
  routeCodes: string[];

  buildRoute(...routes: string[]): string[] {
    return ['/apps', 'tableros', 'divisiones', ...routes];
  }
}
