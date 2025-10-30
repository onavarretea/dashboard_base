import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { TreeNode } from 'app/main/classes/treeNode';
import { DistrictNavigation } from 'app/main/interfaces/district-navigation';
import { DistritosService } from 'app/main/services/distritos.service';
import { filter } from 'rxjs/operators';
import { SidebarNavigationComponent } from '../../../components/sidebar-navigation/sidebar-navigation.component';

@Component({
    selector: 'app-distritos',
    templateUrl: './distritos.component.html',
    styleUrls: ['./distritos.component.scss'],
    standalone: true,
    imports: [SidebarNavigationComponent, RouterOutlet]
})
export class DistritosComponent implements OnInit {
  districts: DistrictNavigation = new TreeNode({});
  defaultRoute: string[] = [];
  routeCodes: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private distritosService: DistritosService
  ) {}

  ngOnInit() {
    this.routeCodes = [];
    const isChuquicamata = this.route.snapshot.url.some((url) => url.path === 'chuquicamata');
    const isHidrometalurgia = this.route.snapshot.url.some((url) => url.path === 'hidrometalurgia');
    const isPlantaSewell = this.route.snapshot.url.some((url) => url.path === 'planta-sewell');
    if (isChuquicamata) this.defaultRoute.push('chuquicamata');
    if (isHidrometalurgia) this.defaultRoute.push('hidrometalurgia');
    if (isPlantaSewell) this.defaultRoute.push('planta-sewell');
    this.getRouteParams();
    this.listenForRouteChange();
 }
 
 listenForRouteChange() {
    this.router.events
      .pipe(filter(x => x instanceof NavigationEnd))
      .subscribe(() => {
        this.getRouteParams();
      });
 }
 
 getRouteParams() {
  this.route.firstChild.paramMap
    .subscribe(async (paramMap) => {
      try {
        if (this.districts.children.length === 0) {
          this.districts = this.distritosService.getDistricts();
        }

        const firstAreaLevel = 2;
        this.routeCodes = [...this.defaultRoute];
        for (let level = firstAreaLevel; level <= 14; level++) {
          const routeAreaCode = paramMap.get(`areaCode${level}`);
          if (!routeAreaCode) break;
          
          this.routeCodes.push(routeAreaCode);
        }
      } catch (error) {
        console.error(error);
        this.router.navigate(['/apps', 'tableros', 'distritos']);
      }
    });
 }
}
