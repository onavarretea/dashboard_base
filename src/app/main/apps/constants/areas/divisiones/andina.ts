import andinaData from "../../../../../../assets/json/api/collections/divisiones_andina.json"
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

export default transformData(andinaData);

/*export default {
  name: DivisionNames[DivisionCodes.ANDINA],
  code: DivisionCodes.ANDINA,
  areas: [{
    name: 'Sulfuro',
    code: 'sulfuro',
    areas: [
      {
        name: OperationNames[OperationCodes.DAND_TRASPASO],
        code: OperationCodes.DAND_TRASPASO,
        areas: [{
          name: AreaNames[AreaCodes.DAND_TRASPASO_CHANCADOR_PRIMARIO],
          code: AreaCodes.DAND_TRASPASO_CHANCADOR_PRIMARIO,
        }, {
          name: AreaNames[AreaCodes.DAND_TRASPASO_DIST_MATERIAL],
          code: AreaCodes.DAND_TRASPASO_DIST_MATERIAL,
        }]
      },
      {
        name: OperationNames[OperationCodes.DAND_MOLIENDA],
        code: OperationCodes.DAND_MOLIENDA,
        areas: [{
          name: AreaNames[AreaCodes.DAND_MOLIENDA_SAG_MUN2],
          code: AreaCodes.DAND_MOLIENDA_SAG_MUN2,
        }, {
          name: AreaNames[AreaCodes.DAND_MOLIENDA_CONV_MU1],
          code: AreaCodes.DAND_MOLIENDA_CONV_MU1,
        }],
      },
      {
        name: OperationNames[OperationCodes.DAND_FLOTACION],
        code: OperationCodes.DAND_FLOTACION,
        areas: [{
          name: AreaNames[AreaCodes.DAND_FLOTACION_REMOLIENDA],
          code: AreaCodes.DAND_FLOTACION_REMOLIENDA,
        }],
      },
      {
        name: OperationNames[OperationCodes.DAND_PMFC],
        code: OperationCodes.DAND_PMFC,
        areas: [{
          name: AreaNames[AreaCodes.DAND_PMFC_FILTRADO_DE_COBRE],
          code: AreaCodes.DAND_PMFC_FILTRADO_DE_COBRE,
        }, {
          name: AreaNames[AreaCodes.DAND_PMFC_FLOTACION_SELECTIVA],
          code: AreaCodes.DAND_PMFC_FLOTACION_SELECTIVA,
        }, {
          name: AreaNames[AreaCodes.DAND_PMFC_PTA_LIXIVIACION_REACCION],
          code: AreaCodes.DAND_PMFC_PTA_LIXIVIACION_REACCION,
        }],
      }
    ],
  }]
}
  */