import chuquicamataHidrometalurgiaData from "../../../../../../assets/json/api/collections/divisiones_chuquicamata_hidrometalurgia.json";

interface Area {
  name: string;
  code: string;
  areas: Area[];
  hide?: boolean;
}

interface Division {
  name: string;
  code: string;
  areas: Area[];
  hide?: boolean;
}

function transformData(data: any): Division {
  const itemsMap = new Map<string, Area>();

  // Crear un mapa de todos los ítems por su ID
  data.forEach((item: any) => {
    itemsMap.set(item.id, {
      name: item.name,
      code: item.code,
      areas: [],
    });
  });

  let divisions: Division;;

  // Organizar la estructura jerárquica
  data.forEach((item: any) => {
    const area = itemsMap.get(item.id);

    if (item.parent) {
      // Añadir el área a su padre correspondiente
      const parentArea = itemsMap.get(item.parent);
      if (parentArea) {
        parentArea.areas.push(area);
      }
    } else {
      // Si no tiene padre, es una división principal
      divisions = {
        name: item.name,
        code: item.code,
        areas: area?.areas || [],
      };
    }
  });

  return divisions;
}

export default transformData(chuquicamataHidrometalurgiaData);

/*export default {
  name: DivisionNames[DivisionCodes.CHUQUICAMATA_HIDROMETALURGIA],
  code: DivisionCodes.CHUQUICAMATA_HIDROMETALURGIA,
  areas: [
    {
      name: OperationNames[OperationCodes.DCH_HID_AREA_SECA],
      code: OperationCodes.DCH_HID_AREA_SECA,
      areas: [
        {
          name: AreaNames[AreaCodes.DCH_HID_AREA_SECA_TRASPASO],
          code: AreaCodes.DCH_HID_AREA_SECA_TRASPASO,
        },
        {
          name: AreaNames[AreaCodes.DCH_HID_AREA_SECA_AGLOMERACION],
          code: AreaCodes.DCH_HID_AREA_SECA_AGLOMERACION,
        },
        {
          name: AreaNames[AreaCodes.DCH_HID_AREA_SECA_APILAMIENTO],
          code: AreaCodes.DCH_HID_AREA_SECA_APILAMIENTO,
        },
        {
          name: AreaNames[AreaCodes.DCH_HID_AREA_SECA_ALIM_ACIDO],
          code: AreaCodes.DCH_HID_AREA_SECA_ALIM_ACIDO,
          hide: true,
        },
      ],
    },
    {
      name: OperationNames[OperationCodes.DCH_HID_AREA_HUMEDA],
      code: OperationCodes.DCH_HID_AREA_HUMEDA,
      areas: [
        {
          name: AreaNames[AreaCodes.DCH_HID_AREA_HUMEDA_GLOBAL_LX],
          code: AreaCodes.DCH_HID_AREA_HUMEDA_GLOBAL_LX,
          hide: true,
        },
        {
          name: AreaNames[AreaCodes.DCH_HID_AREA_HUMEDA_GLOBAL_SX],
          code: AreaCodes.DCH_HID_AREA_HUMEDA_GLOBAL_SX,
          hide: true,
        },
        {
          name: AreaNames[AreaCodes.DCH_HID_AREA_HUMEDA_GLOBAL_EW],
          code: AreaCodes.DCH_HID_AREA_HUMEDA_GLOBAL_EW,
        },
      ],
    },
    {
      name: OperationNames[OperationCodes.DCH_HID_SBL],
      code: OperationCodes.DCH_HID_SBL,
      areas: [
        {
          name: AreaNames[AreaCodes.DCH_HID_SBL_GLOBAL_PILAS_SBL],
          code: AreaCodes.DCH_HID_SBL_GLOBAL_PILAS_SBL,
          hide: true,
        },
        {
          name: AreaNames[AreaCodes.DCH_HID_SBL_GLOBAL_SX_SBL],
          code: AreaCodes.DCH_HID_SBL_GLOBAL_SX_SBL,
          hide: true,
        },
        {
          name: AreaNames[AreaCodes.DCH_HID_SBL_GLOBAL_EW_SBL],
          code: AreaCodes.DCH_HID_SBL_GLOBAL_EW_SBL,
        },
        {
          name: AreaNames[AreaCodes.DCH_HID_SBL_COSECHA],
          code: AreaCodes.DCH_HID_SBL_COSECHA,
        },
      ],
    },
  ],
};
*/
