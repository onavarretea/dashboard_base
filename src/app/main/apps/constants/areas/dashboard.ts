import { MiningOperation } from "app/main/enums/mining-operation";
// import { DashboardArea } from "app/main/interfaces/dashboard-areas";

import dashBoardData from "../../../../../assets/json/api/collections/dashboard.json"; 

interface Division {
  title: string;
  code: string;
  areas: string[];
}

interface DashboardArea {
  title: string;
  operation: string;
  divisions: Division[];
  fake?: boolean;
}

function transformDashboardData(json: any): DashboardArea[] {
  const operations: DashboardArea[] = [
    {
      title: "Molienda",
      operation: MiningOperation.MOLIENDA,
      divisions: [],
    },
    {
      title: "Apilamiento",
      operation: MiningOperation.APILAMIENTO,
      divisions: [],
    },
    {
      title: "Fusión",
      operation: MiningOperation.FUSION,
      divisions: [],
    },
  ];

  json.forEach((item: any) => {
    const existingOperation = operations.find(
      (op) => op.operation === item.operation
    );

    const division = {
      title: item.title,
      code: item.code, // Aquí va el code, que es el OperationCode
      areas: item.area_code.split(","),
      fake: item.fake === "TRUE",
    };

    if (existingOperation) {
      existingOperation.divisions.push(division);
    } else {
      /*Aca para añadir cualquier tipo nuevo, se debe tener en cuenta que debe añadirse un nombre y opreacion,
      las divisiones pueden estar vacias en el primer registro, luego los siguientes se añadirán
      ESTE ELSE QUIZAS NO SE EJECUTE NUNCA, O ESTÁ DE MÁS
      */
      operations.push({
        title: item.title, // Usar el nombre de la operación como título
        operation: item.operation, // Este sería el string que representa MiningOperation
        divisions: [division],
      });
    }
  });

  return operations;
}

export const operations = transformDashboardData(dashBoardData);

/*export const operations: DashboardArea[] = [
  {
    title: "Molienda",
    operation: MiningOperation.MOLIENDA,
    divisions: [
      {
        title: "Chuquicamata",
        code: OperationCodes.DCH_SUL_MOLIENDA,
        areas: [
          AreaCodes.DCH_SUL_MOLIENDA_A0,
          AreaCodes.DCH_SUL_MOLIENDA_A1,
          AreaCodes.DCH_SUL_MOLIENDA_A2,
          AreaCodes.DCH_SUL_MOLIENDA_A3,
        ],
      },
      {
        title: "Ministro Hales",
        code: OperationCodes.DMH_MOLIENDA,
        areas: [
          OperationCodes.DMH_MOLIENDA,
          AreaCodes.DMH_MOLIENDA_PRIMARIA_SAG,
        ],
      },
      {
        title: "El Salvador",
        code: OperationCodes.DSAL_MOLIENDA_PRIMARIA,
        areas: [OperationCodes.DSAL_MOLIENDA_PRIMARIA],
      },
      {
        title: "Andina",
        code: OperationCodes.DAND_MOLIENDA,
        areas: [
          AreaCodes.DAND_MOLIENDA_CONV_MU1,
          AreaCodes.DAND_MOLIENDA_SAG_MUN2,
        ],
      },
      {
        title: "El Teniente",
        code: OperationCodes.DTE_MOLIENDA,
        areas: [
          AreaCodes.DTE_MOLIENDA_SAG,
          AreaCodes.DTE_MOLIENDA_CONVENCIONAL,
        ],
      },
    ],
  },
  {
    title: "Apilamiento",
    operation: MiningOperation.APILAMIENTO,
    divisions: [
      {
        title: "Radomiro Tomic",
        code: OperationCodes.DRT_APILAMIENTO_GRAL,
        areas: [
          AreaCodes.DRT_AREA_SECA_APILAMIENTO,
          AreaCodes.DRT_AREA_SECA_ALIM_PLANTA,
          AreaCodes.DRT_AREA_SECA_CHANCADO_FINO,
        ],
      },
      {
        title: "Chuquicamata",
        code: OperationCodes.DCH_HID_AREA_SECA_GENERAL,
        areas: [
          AreaCodes.DCH_HID_AREA_SECA_APILAMIENTO,
          AreaCodes.DCH_HID_AREA_SECA_TRASPASO,
          AreaCodes.DCH_HID_AREA_SECA_AGLOMERACION,
        ],
      },
      {
        title: "Gabriela Mistral",
        code: OperationCodes.DGM_APILAMIENTO_GRAL,
        areas: [
          AreaCodes.DGM_AREA_SECA_APILAMIENTO,
          AreaCodes.DGM_AREA_SECA_ALIM_PLANTA,
          AreaCodes.DGM_AREA_SECA_CHANCADO_FINO,
          AreaCodes.DGM_AREA_SECA_AGLOMERACION,
        ],
      },
      {
        title: "El Salvador",
        code: OperationCodes.DSAL_AREA_SECA,
        areas: [
          AreaCodes.DSAL_AREA_SECA_APILAMIENTO,
          AreaCodes.DSAL_AREA_SECA_CHANCADO_FINO,
          AreaCodes.DSAL_AREA_SECA_CHANCADO_PRIMARIO,
        ],
      },
    ],
  },
  {
    title: "Fusión",
    operation: MiningOperation.FUSION,
    divisions: [
      {
        title: "Chuquicamata",
        code: OperationCodes.DCH_FUSION,
        areas: [AreaCodes.DCH_SUL_FUSION],
      },
      {
        title: "Ministro Hales",
        code: OperationCodes.DMH_FUSION,
        areas: [OperationCodes.DMH_FUSION],
      },
      {
        title: "El Salvador",
        code: OperationCodes.DSAL_FUSION,
        areas: [OperationCodes.DSAL_FUSION],
      },
      {
        title: "El Teniente",
        code: OperationCodes.DTE_FUSION,
        areas: [OperationCodes.DCH_FUSION],
      },
    ],
    fake: true,
  },
];
*/