import kpiGoalsPerAreaData from "../../../../../assets/json/api/collections/kpi_goals_per_area.json";

interface KPI {
  DIS: number;
  UTIL: number;
  TMEF: number;
  TMPR: number;
}

interface KPICollection {
  [key: string]: KPI;
}

function transformKPIData(data: any): KPICollection {
  const result: KPICollection = {};

  data.forEach(
    (item: {
      CODE: string;
      DIS: string;
      UTIL: string;
      TMEF: string;
      TMPR: string;
    }) => {
      result[item.CODE] = {
        DIS: parseFloat(item.DIS),
        UTIL: parseFloat(item.UTIL),
        TMEF: parseFloat(item.TMEF),
        TMPR: parseFloat(item.TMPR),
      };
    }
  );

  return result;
}

export const kpiGoalsPerArea = transformKPIData(kpiGoalsPerAreaData);

/*export const kpiGoalsPerArea = {
  //KPIGoalsPerArea
  [OperationCodes.DCH_HID_AREA_SECA]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO_LINEAS]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO_CORREAS_138_139]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO_CORREAS_AUXILIARES]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DCH_SUL_CHANCADO_PRIMARIO]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_CHANCADO_PRIMARIO_FUENTES_MATERIAL]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_CHANCADO_PRIMARIO_DESCARGA_MATERIAL]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DCH_SUL_MOLIENDA]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_MOLIENDA_A0]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_MOLIENDA_A1]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_MOLIENDA_A2]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_MOLIENDA_A3]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DTE_MOLIENDA]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_MOLIENDA_SAG]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_MOLIENDA_CONVENCIONAL]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DAND_MOLIENDA]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DAND_MOLIENDA_CONV_MU1]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DAND_MOLIENDA_SAG_MUN2]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DSAL_MOLIENDA_PRIMARIA]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DMH_MOLIENDA]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DMH_MOLIENDA_PRIMARIA_SAG]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DCH_HID_AREA_SECA_GENERAL]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_AREA_SECA_APILAMIENTO]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_AREA_SECA_TRASPASO]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_AREA_SECA_AGLOMERACION]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DRT_APILAMIENTO_GRAL]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DRT_AREA_SECA_APILAMIENTO]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DRT_AREA_SECA_ALIM_PLANTA]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DRT_AREA_SECA_CHANCADO_FINO]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DGM_APILAMIENTO_GRAL]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DGM_AREA_SECA_APILAMIENTO]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DGM_AREA_SECA_ALIM_PLANTA]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DGM_AREA_SECA_CHANCADO_FINO]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DGM_AREA_SECA_AGLOMERACION]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DSAL_AREA_SECA]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_AREA_SECA_APILAMIENTO]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_AREA_SECA_CHANCADO_FINO]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_AREA_SECA_CHANCADO_PRIMARIO]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DSAL_CHANCADO_PRIMARIO]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DSAL_CH_SECUNDARIO_TERCIARIO]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_PARRILLAS_CLASIFICADORAS]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_CHANCADORES]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_CHANCADO_23_LINEA_1]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_CHANCADO_23_LINEA_2]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_CHANCADO_23_LINEA_3]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DAND_TRASPASO]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DAND_TRASPASO_CHANCADOR_PRIMARIO]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DAND_TRASPASO_DIST_MATERIAL]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DAND_PMFC]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DAND_PMFC_FILTRADO_DE_COBRE]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DAND_PMFC_FLOTACION_SELECTIVA]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DAND_PMFC_PTA_LIXIVIACION_REACCION]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DAND_FLOTACION]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DAND_FLOTACION_REMOLIENDA]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_AREA_SECA_ALIM_ACIDO]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DCH_HID_AREA_HUMEDA]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_AREA_HUMEDA_GLOBAL_LX]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_AREA_HUMEDA_GLOBAL_SX]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_AREA_HUMEDA_GLOBAL_EW]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DCH_HID_SBL]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_SBL_GLOBAL_PILAS_SBL]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_SBL_GLOBAL_SX_SBL]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_SBL_GLOBAL_EW_SBL]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_HID_SBL_COSECHA]: {
    [KPIVariable.DISPONIBILITY]: 80,
    [KPIVariable.USAGE]: 80,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DCH_SUL_FLOTACION]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_FLOTACION_A0]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_FLOTACION_A1_A2]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_FLOTACION_MOLIENDA_REPASO]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_FLOTACION_MOLINOS_VERTICALES]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_FLOTACION_FLOTACION_DE_LIMPIEZA]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DCH_SUL_PTA_FILTRO]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DCH_SUL_PTA_FILTRO_FILTRADO]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DSAL_AREA_HUMEDA]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_AREA_HUMEDA_LX]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_AREA_HUMEDA_SX]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_AREA_HUMEDA_EW]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_1]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_2]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_3]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_4]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_5]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DSAL_FLOTACION]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DSAL_FLOTACION_REMOLIENDA]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DSAL_PLANTA_DE_FILTRO]: {
    [KPIVariable.DISPONIBILITY]: 95,
    [KPIVariable.USAGE]: 95,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DTE_FILTRO_Y_SECADO]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_FILTRADO]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_SECADO]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DTE_FLOTACION_SAG]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_FLOTACION_SAG_REMOLIENDA_CONCENTRADO]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DTE_FLOTACION_CONVENCIONAL]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_FLOTACION_CONVENCIONAL_CIRCUITO_REMOLIENDA]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DTE_FLOTACION_MOLIBDENITA]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DTE_CHANCADO_SEWELL]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_CHANCADO_SEWELL_CONMINUCION]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_CHANCADO_SEWELL_TRANSPORTES_FINOS]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DTE_MOLIENDA_SEWELL]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_MOLIENDA_SEWELL_PRIMARIA]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_MOLIENDA_SEWELL_SECUNDARIA]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DTE_CH_SEC_TER]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_CH_SEC]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_CH_TER]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DTE_CHANCADO_PRIMARIO]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_CHANCADO_PRIMARIO_CHANCADO]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_CHANCADO_PRIMARIO_ALIMENTACION]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DTE_CHANCADO_PRIMARIO_DESCARGA]: {
    [KPIVariable.DISPONIBILITY]: 91,
    [KPIVariable.USAGE]: 91,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DGM_AREA_SECA]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DGM_AREA_SECA_RIPIO]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DGM_AREA_HUMEDA]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DGM_AREA_HUMEDA_GLOBAL_PILAS]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DGM_AREA_HUMEDA_GLOBAL_SX]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DGM_AREA_HUMEDA_GLOBAL_EW]: {
    [KPIVariable.DISPONIBILITY]: 73,
    [KPIVariable.USAGE]: 73,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DMH_FLOTACION]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DMH_FLOTACION_PRIMARIA]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DMH_FLOTACION_ROUGHER]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DMH_FLOTACION_REMOLIENDA]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DMH_FLOTACION_PRIMERA_LIMPIEZA_Y_BARRIDO]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DMH_FLOTACION_SEGUNDO_BARRIDO]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DMH_FLOTACION_SEGUNDA_LIMPIEZA]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DMH_ESPESAMIENTO_FILTRADO_CONCENTRADO]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DMH_ESPESAMIENTO_FILTRADO_CONCENTRADO_FC]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DMH_RELAVES]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DMH_PLANTA_DE_CAL]: {
    [KPIVariable.DISPONIBILITY]: 94,
    [KPIVariable.USAGE]: 94,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DRT_AREA_SECA]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DRT_AREA_SECA_RIPIO]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DRT_AREA_HUMEDA]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DRT_AREA_HUMEDA_GLOBAL_PILAS]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DRT_AREA_HUMEDA_GLOBAL_SX]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [AreaCodes.DRT_AREA_HUMEDA_GLOBAL_EW]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DRT_CHANCADO]: {
    [KPIVariable.DISPONIBILITY]: 81,
    [KPIVariable.USAGE]: 81,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DCH_FUSION]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DMH_FUSION]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DSAL_FUSION]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DTE_FUSION]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
  [OperationCodes.DVE_FUSION]: {
    [KPIVariable.DISPONIBILITY]: 90,
    [KPIVariable.USAGE]: 90,
    [KPIVariable.TMEF]: 70,
    [KPIVariable.TMPR]: 4,
  },
};
*/
