import gabrielaMistralData from "../../../../../../assets/json/api/collections/divisiones_gabriela_mistral.json"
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

export default transformData(gabrielaMistralData);

/*
export default {
  name: DivisionNames[DivisionCodes.GABRIELA_MISTRAL],
  code: DivisionCodes.GABRIELA_MISTRAL,
  areas: [{
    name: 'Hidrometalurgia',
    code: 'hidrometalurgia',
    areas: [{
      name: OperationNames[OperationCodes.DGM_AREA_SECA],
      code: OperationCodes.DGM_AREA_SECA,
      areas: [{
        name: AreaNames[AreaCodes.DGM_AREA_SECA_APILAMIENTO_GRAL],
        code: AreaCodes.DGM_AREA_SECA_APILAMIENTO_GRAL,
      }, {
        name: AreaNames[AreaCodes.DGM_AREA_SECA_ALIM_PLANTA],
        code: AreaCodes.DGM_AREA_SECA_ALIM_PLANTA,
      }, {
        name: AreaNames[AreaCodes.DGM_AREA_SECA_CHANCADO_FINO],
        code: AreaCodes.DGM_AREA_SECA_CHANCADO_FINO,
      }, {
        name: AreaNames[AreaCodes.DGM_AREA_SECA_AGLOMERACION],
        code: AreaCodes.DGM_AREA_SECA_AGLOMERACION,
      }, {
        name: AreaNames[AreaCodes.DGM_AREA_SECA_APILAMIENTO],
        code: AreaCodes.DGM_AREA_SECA_APILAMIENTO,
      }, {
        name: AreaNames[AreaCodes.DGM_AREA_SECA_RIPIO],
        code: AreaCodes.DGM_AREA_SECA_RIPIO,
      }],
    }, {
      name: OperationNames[OperationCodes.DGM_AREA_HUMEDA],
      code: OperationCodes.DGM_AREA_HUMEDA,
      areas: [{
        name: AreaNames[AreaCodes.DGM_AREA_HUMEDA_GLOBAL_PILAS],
        code: AreaCodes.DGM_AREA_HUMEDA_GLOBAL_PILAS,
        hide: true,
      }, {
        name: AreaNames[AreaCodes.DGM_AREA_HUMEDA_GLOBAL_SX],
        code: AreaCodes.DGM_AREA_HUMEDA_GLOBAL_SX,
        hide: true,
      }, {
        name: AreaNames[AreaCodes.DGM_AREA_HUMEDA_GLOBAL_EW],
        code: AreaCodes.DGM_AREA_HUMEDA_GLOBAL_EW,
      }],
    }]
  }]
}
*/