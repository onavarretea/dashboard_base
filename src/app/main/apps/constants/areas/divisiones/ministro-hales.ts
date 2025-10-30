import ministroHalesData from "../../../../../../assets/json/api/collections/divisiones_ministro_hales.json"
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

export default transformData(ministroHalesData);

/*
export default {
  name: DivisionNames[DivisionCodes.MINISTRO_HALES],
  code: DivisionCodes.MINISTRO_HALES,
  areas: [{
    name: 'Sulfuro',
    code: 'sulfuro',
    areas: [{
      name: OperationNames[OperationCodes.DMH_MOLIENDA],
      code: OperationCodes.DMH_MOLIENDA,
      areas: [{
        name: AreaNames[AreaCodes.DMH_MOLIENDA_PRIMARIA_SAG],
        code: AreaCodes.DMH_MOLIENDA_PRIMARIA_SAG,
      }],
    }, {
      name: OperationNames[OperationCodes.DMH_FLOTACION],
      code: OperationCodes.DMH_FLOTACION,
      areas: [{
        name: AreaNames[AreaCodes.DMH_FLOTACION_PRIMARIA],
        code: AreaCodes.DMH_FLOTACION_PRIMARIA,
        hide: true,
      }, {
        name: AreaNames[AreaCodes.DMH_FLOTACION_ROUGHER],
        code: AreaCodes.DMH_FLOTACION_ROUGHER,
        hide: true,
      }, {
        name: AreaNames[AreaCodes.DMH_FLOTACION_REMOLIENDA],
        code: AreaCodes.DMH_FLOTACION_REMOLIENDA,
      }, {
        name: AreaNames[AreaCodes.DMH_FLOTACION_PRIMERA_LIMPIEZA_Y_BARRIDO],
        code: AreaCodes.DMH_FLOTACION_PRIMERA_LIMPIEZA_Y_BARRIDO,
        hide: true,
      }, {
        name: AreaNames[AreaCodes.DMH_FLOTACION_SEGUNDO_BARRIDO],
        code: AreaCodes.DMH_FLOTACION_SEGUNDO_BARRIDO,
        hide: true,
      }, {
        name: AreaNames[AreaCodes.DMH_FLOTACION_SEGUNDA_LIMPIEZA],
        code: AreaCodes.DMH_FLOTACION_SEGUNDA_LIMPIEZA,
        hide: true,
      }],
    }, {
      name: OperationNames[OperationCodes.DMH_ESPESAMIENTO_FILTRADO_CONCENTRADO],
      code: OperationCodes.DMH_ESPESAMIENTO_FILTRADO_CONCENTRADO,
      areas: [{
        name: AreaNames[AreaCodes.DMH_ESPESAMIENTO_FILTRADO_CONCENTRADO_FC],
        code: AreaCodes.DMH_ESPESAMIENTO_FILTRADO_CONCENTRADO_FC,
      }],
    }, {
      name: OperationNames[OperationCodes.DMH_RELAVES],
      code: OperationCodes.DMH_RELAVES,
      hide: true,
    }, {
      name: OperationNames[OperationCodes.DMH_PLANTA_DE_CAL],
      code: OperationCodes.DMH_PLANTA_DE_CAL,
      hide: true,
    }],
  }]
}
*/