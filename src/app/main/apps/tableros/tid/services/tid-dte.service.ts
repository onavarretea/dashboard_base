import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment.development";
import { Observable } from "rxjs";
import { DashboardDataService } from "./dashboard-data.service";

@Injectable({
  providedIn: "root",
})
export class TidDteService {
  private dataAllKPI = [];

  constructor(
    private http: HttpClient,
    private dashboardDataService: DashboardDataService
  ) {}

  findAll(): Observable<any[]> {
    // return this.http.get<any[]>("assets/tid-dte.json");
    return this.http.get<any[]>(`${environment.api_pocketbase}/api/collections/TID_DTE`,{withCredentials: true});
  }

  getAllKPI(granularity: any, codeLists: any, date: any) {
    const body = {
      dsCode: "ds-002",
      queryCode: "tid__tablaAreas",
      granularity: granularity,
      codes: codeLists,
      date: date,
    };

    this.dashboardDataService.getDataFromAPI(body).subscribe({
      next: (response) => {
        this.setDataKPI(response);
      },
      error: (error) => {
        console.error("API Error:", error);
      },
    });
  }

  setDataKPI(data) {
    this.dataAllKPI = data;
  }

  getDataAllKPI(): any {
    return this.dataAllKPI;
  }
}
