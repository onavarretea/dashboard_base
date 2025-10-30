import randomiroTomicData from "../../../../../../assets/json/api/collections/divisiones_radomiro_tomic.json"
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

export default transformData(randomiroTomicData);

/*
export default {
  name: DivisionNames[DivisionCodes.RADOMIRO_TOMIC],
  code: DivisionCodes.RADOMIRO_TOMIC,
  areas: [
    {
      name: 'Hidrometalurgia',
      code: 'hidrometalurgia',
      areas: [
        {
          name: OperationNames[OperationCodes.DRT_AREA_SECA],
          code: OperationCodes.DRT_AREA_SECA,
          areas: [{
            name: AreaNames[AreaCodes.DRT_AREA_SECA_APILAMIENTO_GRAL],
            code: AreaCodes.DRT_AREA_SECA_APILAMIENTO_GRAL,
          }, {
            name: AreaNames[AreaCodes.DRT_AREA_SECA_ALIM_PLANTA],
            code: AreaCodes.DRT_AREA_SECA_ALIM_PLANTA,
          }, {
            name: AreaNames[AreaCodes.DRT_AREA_SECA_CHANCADO_FINO],
            code: AreaCodes.DRT_AREA_SECA_CHANCADO_FINO,
          }, {
            name: AreaNames[AreaCodes.DRT_AREA_SECA_APILAMIENTO],
            code: AreaCodes.DRT_AREA_SECA_APILAMIENTO,
          }, {
            name: AreaNames[AreaCodes.DRT_AREA_SECA_RIPIO],
            code: AreaCodes.DRT_AREA_SECA_RIPIO,
          }],
        },
        {
          name: OperationNames[OperationCodes.DRT_AREA_HUMEDA],
          code: OperationCodes.DRT_AREA_HUMEDA,
          areas: [{
            name: AreaNames[AreaCodes.DRT_AREA_HUMEDA_GLOBAL_PILAS],
            code: AreaCodes.DRT_AREA_HUMEDA_GLOBAL_PILAS,
            hide: true,
          }, {
            name: AreaNames[AreaCodes.DRT_AREA_HUMEDA_GLOBAL_SX],
            code: AreaCodes.DRT_AREA_HUMEDA_GLOBAL_SX,
            hide: true,
          }, {
            name: AreaNames[AreaCodes.DRT_AREA_HUMEDA_GLOBAL_EW],
            code: AreaCodes.DRT_AREA_HUMEDA_GLOBAL_EW,
          }],
        },
      ]
    },
    {
      name: 'Sulfuro',
      code: 'sulfuro',
      areas: [
        {
          name: OperationNames[OperationCodes.DRT_CHANCADO],
          code: OperationCodes.DRT_CHANCADO,
          areas: [], // TODO
        },
      ]
    }
  ]
}
*/