import salvadorData from "../../../../../../assets/json/api/collections/divisiones_el_salvador.json"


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

export default transformData(salvadorData);



/*
export default {
  name: DivisionNames[DivisionCodes.EL_SALVADOR],
  code: DivisionCodes.EL_SALVADOR,
  areas: [{
    name: 'Hidrometalurgia',
    code: 'hidrometalurgia',
    areas: [{
      name: OperationNames[OperationCodes.DSAL_AREA_SECA],
      code: OperationCodes.DSAL_AREA_SECA,
      areas: [{
        name: AreaNames[AreaCodes.DSAL_AREA_SECA_CHANCADO_FINO],
        code: AreaCodes.DSAL_AREA_SECA_CHANCADO_FINO,
      }, {
        name: AreaNames[AreaCodes.DSAL_AREA_SECA_APILAMIENTO],
        code: AreaCodes.DSAL_AREA_SECA_APILAMIENTO,
      }, {
        name: AreaNames[AreaCodes.DSAL_AREA_SECA_CHANCADO_PRIMARIO],
        code: AreaCodes.DSAL_AREA_SECA_CHANCADO_PRIMARIO,
      }],
    }, {
      name: OperationNames[OperationCodes.DSAL_AREA_HUMEDA],
      code: OperationCodes.DSAL_AREA_HUMEDA,
      areas: [{
        name: AreaNames[AreaCodes.DSAL_AREA_HUMEDA_LX],
        code: AreaCodes.DSAL_AREA_HUMEDA_LX,
        hide: true,
      }, {
        name: AreaNames[AreaCodes.DSAL_AREA_HUMEDA_SX],
        code: AreaCodes.DSAL_AREA_HUMEDA_SX,
        hide: true,
      }, {
        name: AreaNames[AreaCodes.DSAL_AREA_HUMEDA_EW],
        code: AreaCodes.DSAL_AREA_HUMEDA_EW,
      }],
    }]
  }, {
    name: 'Sulfuro',
    code: 'sulfuro',
    areas: [{
      name: OperationNames[OperationCodes.DSAL_CHANCADO_PRIMARIO],
      code: OperationCodes.DSAL_CHANCADO_PRIMARIO,
      areas: [{
        name: AreaNames[AreaCodes.DSAL_PARRILLAS_CLASIFICADORAS],
        code: AreaCodes.DSAL_PARRILLAS_CLASIFICADORAS
      }, {
        name: AreaNames[AreaCodes.DSAL_CHANCADORES],
        code: AreaCodes.DSAL_CHANCADORES
      },],
    }, {
      name: OperationNames[OperationCodes.DSAL_CH_SECUNDARIO_TERCIARIO],
      code: OperationCodes.DSAL_CH_SECUNDARIO_TERCIARIO,
      areas: [{
        name: AreaNames[AreaCodes.DSAL_CHANCADO_23_LINEA_1],
        code: AreaCodes.DSAL_CHANCADO_23_LINEA_1
      }, {
        name: AreaNames[AreaCodes.DSAL_CHANCADO_23_LINEA_2],
        code: AreaCodes.DSAL_CHANCADO_23_LINEA_2
      }, {
        name: AreaNames[AreaCodes.DSAL_CHANCADO_23_LINEA_3],
        code: AreaCodes.DSAL_CHANCADO_23_LINEA_3
      },],
    }, {
      name: OperationNames[OperationCodes.DSAL_MOLIENDA_PRIMARIA],
      code: OperationCodes.DSAL_MOLIENDA_PRIMARIA,
      areas: [{
        name: AreaNames[AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_1],
        code: AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_1
      }, {
        name: AreaNames[AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_2],
        code: AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_2
      }, {
        name: AreaNames[AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_3],
        code: AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_3
      }, {
        name: AreaNames[AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_4],
        code: AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_4
      }, {
        name: AreaNames[AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_5],
        code: AreaCodes.DSAL_MOLIENDA_PRIMARIA_LINEA_5
      },],
    }, {
      name: OperationNames[OperationCodes.DSAL_FLOTACION],
      code: OperationCodes.DSAL_FLOTACION,
      areas: [{
        name: AreaNames[AreaCodes.DSAL_FLOTACION_REMOLIENDA],
        code: AreaCodes.DSAL_FLOTACION_REMOLIENDA,
      }],
    }, {
      name: OperationNames[OperationCodes.DSAL_PLANTA_DE_FILTRO],
      code: OperationCodes.DSAL_PLANTA_DE_FILTRO,
    }]
  }],
}
*/
