import { OperationCodes } from "app/main/enums/area-codes/operations";
import { MiningOperation } from "app/main/enums/mining-operation";
import globalDiponibilityData from "../../../../assets/json/api/collections/global_disponibility_ratios.json"

interface GlobalDisponibilityRatios {
  [key: string]: {
    [key: string]: number;
  }
};

function transformData(data: any): GlobalDisponibilityRatios {
  return data.reduce((result: GlobalDisponibilityRatios, item: any) => {
    const { MINING_OPERATION, CODE, RATIO } = item;

    if (!result[MINING_OPERATION]) {
      result[MINING_OPERATION] = {};
    }

    result[MINING_OPERATION][CODE] = parseFloat(RATIO);

    return result;
  }, {});
}

export const globalDisponibilityRatios = transformData(globalDiponibilityData);

/*export const globalDisponibilityRatios = {
  [MiningOperation.MOLIENDA]: {
    [OperationCodes.DSAL_MOLIENDA_PRIMARIA]: 0,
    [OperationCodes.DMH_MOLIENDA]: 0.13,
    [OperationCodes.DAND_MOLIENDA]: 0.18,
    [OperationCodes.DTE_MOLIENDA]: 0.32,
    [OperationCodes.DCH_SUL_MOLIENDA]: 0.37,
  },
  [MiningOperation.APILAMIENTO]: {
    [OperationCodes.DSAL_AREA_SECA]: 0.001,
    [OperationCodes.DCH_HID_AREA_SECA_GENERAL]: 0.129,
    [OperationCodes.DGM_APILAMIENTO_GRAL]: 0.345,
    [OperationCodes.DRT_APILAMIENTO_GRAL]: 0.516,
  },
  [MiningOperation.FUSION]: {
    [OperationCodes.DVE_FUSION]: 0.07,
    [OperationCodes.DMH_FUSION]: 0.15,
    [OperationCodes.DSAL_FUSION]: 0.17,
    [OperationCodes.DCH_FUSION]: 0.26,
    [OperationCodes.DTE_FUSION]: 0.35,
  },
  MOL: {
    AR_1: 0,
    AR_2: 0,
  },
};
*/