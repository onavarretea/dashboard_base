import { Injectable } from "@angular/core";
import { KPIVariable } from "app/main/enums/kpi-variable";
import { ChartData } from "app/main/interfaces/chart-data";
import { getKpiDelta, getKpiDeltaForArea } from "app/main/utils/kpi-delta";
import { DashboardDataService } from "app/main/services/dashboard-data.service";
import { AcumuladoMes } from "app/main/interfaces/principal/acumulado-mes";
import { GraficoPorArea } from "app/main/interfaces/principal/grafico-por-area";
import { AreaKpi } from "app/main/interfaces/principal/area-kpi";
import { formatKpiChartData } from "app/main/utils/format-kpi-chart-data";
import { KpiVariables } from "app/main/interfaces/kpi-variables";
import { KPIData } from "app/main/interfaces/kpi-data";

@Injectable({
  providedIn: "root",
})
export class PrincipalService {
  constructor(private ds: DashboardDataService) {}

  async getAcumuladoMes(
    code: string | any,
    date: string
  ): Promise<KpiVariables<KPIData>> {
    const body = {
      dsCode: "ds-002",
      queryCode: "principal__acumuladoMes",
      codeEquipmentArea: code,
      date,
    };

    let data: AcumuladoMes[] = await this.ds.getDataFromAPI(body);

    // Verificar si hay datos para la fecha especificada
    if (!data || data.length === 0) {
      // Si no hay datos para la fecha especificada, obtener datos del primer día del mes anterior
      const dateObject = new Date("2024-06-01");
      dateObject.setDate(1);
      dateObject.setMonth(dateObject.getMonth() - 1); // Obtener el primer día del mes anterior
      const previousMonthDate = dateObject.toISOString().slice(0, 10);

      const previousMonthBody = {
        dsCode: "ds-002",
        queryCode: "principal__acumuladoMes",
        codeEquipmentArea: code,
        date: previousMonthDate,
      };

      data = await this.ds.getDataFromAPI(previousMonthBody);
    }

    if (data && data.length > 0) {
      const { DIS, UTIL, TMEF, TMPR } = data[0];

      return {
        [KPIVariable.DISPONIBILITY]: {
          value: DIS,
          delta: getKpiDeltaForArea(code, KPIVariable.DISPONIBILITY, DIS),
        },
        [KPIVariable.USAGE]: {
          value: UTIL,
          delta: getKpiDeltaForArea(code, KPIVariable.USAGE, UTIL),
        },
        [KPIVariable.TMEF]: {
          value: TMEF,
          delta: getKpiDeltaForArea(code, KPIVariable.TMEF, TMEF),
        },
        [KPIVariable.TMPR]: {
          value: TMPR,
          delta: getKpiDeltaForArea(code, KPIVariable.TMPR, TMPR),
        },
      };
    } else {
      // Manejar el caso en el que no hay datos disponibles para la fecha especificada ni para el primer día del mes anterior
      return {
        [KPIVariable.DISPONIBILITY]: {
          value: 0,
          delta: 0,
        },
        [KPIVariable.USAGE]: {
          value: 0,
          delta: 0,
        },
        [KPIVariable.TMEF]: {
          value: 0,
          delta: 0,
        },
        [KPIVariable.TMPR]: {
          value: 0,
          delta: 0,
        },
      };
    }
  }

  mapDISChart({ DIS, Date }: GraficoPorArea): ChartData {
    return formatKpiChartData(DIS, Date);
  }

  mapUSOChart({ UTIL, Date }: GraficoPorArea): ChartData {
    return formatKpiChartData(UTIL, Date);
  }

  mapTMEFChart({ TMEF, Date }: GraficoPorArea): ChartData {
    return formatKpiChartData(TMEF, Date);
  }

  mapTMPRChart({ TMPR, Date }: GraficoPorArea): ChartData {
    return formatKpiChartData(TMPR, Date);
  }

  async getGraficoPorArea(
    code: string | any,
    finicio: string,
    ffinal: string
  ): Promise<AreaKpi> {
    const body = {
      dsCode: "ds-002",
      queryCode: "principal__graficoPorArea",
      codeEquipmentArea: code,
      finicio: finicio,
      ffinal: ffinal,
    };

    const data: GraficoPorArea[] = await this.ds.getDataFromAPI(body);
    const { DIS, UTIL, TMEF, TMPR, Title: title } = data[data.length - 1];

    return {
      title,
      code,
      [KPIVariable.DISPONIBILITY]: {
        data: data.map(this.mapDISChart),
        card: {
          value: DIS,
          delta: getKpiDeltaForArea(code, KPIVariable.DISPONIBILITY, DIS),
        },
      },
      [KPIVariable.USAGE]: {
        data: data.map(this.mapUSOChart),
        card: {
          value: UTIL,
          delta: getKpiDeltaForArea(code, KPIVariable.USAGE, UTIL),
        },
      },
      [KPIVariable.TMEF]: {
        data: data.map(this.mapTMEFChart),
        card: {
          value: TMEF,
          delta: getKpiDeltaForArea(code, KPIVariable.TMEF, TMEF),
        },
      },
      [KPIVariable.TMPR]: {
        data: data.map(this.mapTMPRChart),
        card: {
          value: TMPR,
          delta: getKpiDeltaForArea(code, KPIVariable.TMPR, TMPR),
        },
      },
    };
  }
}
