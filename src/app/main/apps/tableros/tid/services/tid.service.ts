import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, of } from "rxjs";
import { TreeNode } from "../models/tree-node.model";
import { DashboardDataService } from "./dashboard-data.service";
import { map } from "rxjs/internal/operators/map";
import { environment } from "environments/environment.development";

@Injectable({
  providedIn: "root",
})
export class TidService {
  codeLists: string[] = [];
  constructor(
    private http: HttpClient,
    private dashboardDataService: DashboardDataService
  ) {}

  getDataPB(division: string): Observable<TreeNode[]> {
    // const ruta = `assets/json/tid-${division.toLowerCase()}.json`;
    const ruta2 = `${environment.api_pocketbase}/api/collections/TID_${division.toUpperCase()}`;
    return this.http.get<any>(ruta2, {
      withCredentials: true  // Añadimos esta opción
    }).pipe(
      map((response) => {
        response.forEach((item) => this.setCodeLists(item.code));
        return response;
      })
    );
  }

  fetchDataKPI(
    codes: string[],
    granularity: string,
    date: string
  ): Observable<any[]> {
    console.log(codes, granularity, date);
    const body = {
      dsCode: "ds-002",
      queryCode: "tid__tablaAreas",
      granularity: granularity,
      codes: codes.map((code) => `'${code}'`).join(", "),
      date: date,
    };

    return this.dashboardDataService.getDataFromAPI(body);
  }

  fetchDateDayKPI(codes: string[], date: string): Observable<any[]> {
    const body = {
      dsCode: "ds-002",
      queryCode: "tid__tablaAreas",
      granularity: "DIA",
      codes: codes.map((code) => `'${code}'`).join(", "),
      date: date,
    };

    return this.dashboardDataService.getDataFromAPI(body);
  }

  buildTree(items: TreeNode[]): TreeNode[] {
    const map = new Map<string, TreeNode>();
    const roots: TreeNode[] = [];

    items.forEach((item) =>
      map.set(item.id, { ...item, children: [], expanded: false })
    );

    map.forEach((node) => {
      if (node.parent) {
        const parent = map.get(node.parent);
        if (parent) {
          parent.children!.push(node);
        }
      } else {
        roots.push(node);
      }
    });

    return roots;
  }

  private setCodeLists(code: string): void {
    if (code !== "") {
      this.codeLists.push(code);
    }
  }

  getCodeLists(): Observable<string[]> {
    return of(this.codeLists);
  }
}
