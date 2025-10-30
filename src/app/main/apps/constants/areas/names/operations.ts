import { OperationCodes } from "app/main/enums/area-codes/operations";

export const OperationNames = {
  //División General
  [OperationCodes.DG_HIDROMETALURGIA]: 'Hidrometalurgia',
  [OperationCodes.DG_SULFURO]: 'Sulfuro',
  // Chuquicamata - Hidrometalurgia
  [OperationCodes.DCH_HID_AREA_SECA]: 'Área Seca',
  [OperationCodes.DCH_HID_AREA_HUMEDA]: 'Área Húmeda',
  [OperationCodes.DCH_HID_SBL]: 'SBL',
  // Chuquicamata - Sulfuro
  [OperationCodes.DCH_SUL_CHANCADO_PRIMARIO]: 'Chancado Primario',
  [OperationCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO]: 'Chancado SEC-TER',
  [OperationCodes.DCH_SUL_MOLIENDA]: 'Molienda',
  [OperationCodes.DCH_SUL_FLOTACION]: 'Flotación',
  [OperationCodes.DCH_SUL_PTA_FILTRO]: 'Pta. Filtro',
  // Ministro Hales
  [OperationCodes.DMH_MOLIENDA]: 'Molienda',
  [OperationCodes.DMH_FLOTACION]: 'Flotación',
  [OperationCodes.DMH_ESPESAMIENTO_FILTRADO_CONCENTRADO]: 'Espesamiento y Filtrado Concentrado',
  [OperationCodes.DMH_RELAVES]: 'Relaves',
  [OperationCodes.DMH_PLANTA_DE_CAL]: 'Planta de CAL',
  // Radomiro Tomic
  [OperationCodes.DRT_AREA_SECA]: 'Área Seca',
  [OperationCodes.DRT_AREA_HUMEDA]: 'Área Húmeda',
  [OperationCodes.DRT_CHANCADO]: 'Chancado Primario Sulfuros',
  [OperationCodes.DRT_APILAMIENTO_GRAL]: 'Apilamiento General',
  // Gabriela Mistral
  [OperationCodes.DGM_AREA_SECA]: 'Área Seca',
  [OperationCodes.DGM_AREA_HUMEDA]: 'Área Húmeda',
  [OperationCodes.DGM_APILAMIENTO_GRAL]: 'Apilamiento General',
  // El Salvador
  [OperationCodes.DSAL_AREA_SECA]: 'Área Seca',
  [OperationCodes.DSAL_AREA_HUMEDA]: 'Área Húmeda',
  [OperationCodes.DSAL_CHANCADO_PRIMARIO]: 'Chancado Primario',
  [OperationCodes.DSAL_CH_SECUNDARIO_TERCIARIO]: 'Chancado SEC-TER',
  [OperationCodes.DSAL_MOLIENDA_PRIMARIA]: 'Molienda Primaria',
  [OperationCodes.DSAL_FLOTACION]: 'Flotación',
  [OperationCodes.DSAL_PLANTA_DE_FILTRO]: 'Planta de Filtro',
  // El Teniente
  [OperationCodes.DTE_MOLIENDA]: 'Molienda',
  [OperationCodes.DTE_FILTRO_Y_SECADO]: 'Filtro y Secado',
  [OperationCodes.DTE_FLOTACION_SAG]: 'Flotacion SAG',
  [OperationCodes.DTE_FLOTACION_CONVENCIONAL]: 'Flotacion Convencional',
  [OperationCodes.DTE_FLOTACION_MOLIBDENITA]: 'Molibdeno',
  [OperationCodes.DTE_CHANCADO_SEWELL]: 'Chancado Sewell',
  [OperationCodes.DTE_MOLIENDA_SEWELL]: 'Molienda Sewell',
  [OperationCodes.DTE_CH_SEC_TER]: 'CH SEC-TER',
  [OperationCodes.DTE_CHANCADO_PRIMARIO]: 'Chancado Primario',
  [OperationCodes.DTE_PLANTA_SEWELL]: 'Planta Sewell',
  // Andina
  [OperationCodes.DAND_TRASPASO]: 'Traspaso',
  [OperationCodes.DAND_PMFC]: 'PMFC',
  [OperationCodes.DAND_FLOTACION]: 'Flotación',
  [OperationCodes.DAND_MOLIENDA]: 'Molienda',
  // Fusion
  [OperationCodes.DCH_FUSION]: 'Fusion Chuquicamata',
  [OperationCodes.DMH_FUSION]: 'Fusion Ministro Hales',
  [OperationCodes.DSAL_FUSION]: 'Fusion El Salvador',
  [OperationCodes.DTE_FUSION]: 'Fusion El Teniente',
  [OperationCodes.DVE_FUSION]: 'Fusion Ventanas',
}
