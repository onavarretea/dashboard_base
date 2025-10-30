import chuquicamataSulfroData from "../../../../../../assets/json/api/collections/divisiones_chuquicamata_sulfuro.json";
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

export default transformData(chuquicamataSulfroData);


/*export default {
  name: DivisionNames[DivisionCodes.CHUQUICAMATA_SULFURO],
  code: DivisionCodes.CHUQUICAMATA_SULFURO,
  areas: [{
    name: OperationNames[OperationCodes.DCH_SUL_CHANCADO_PRIMARIO],
    code: OperationCodes.DCH_SUL_CHANCADO_PRIMARIO,
    areas: [
      {
        name: AreaNames[AreaCodes.DCH_SUL_CHANCADO_PRIMARIO_FUENTES_MATERIAL],
        code: AreaCodes.DCH_SUL_CHANCADO_PRIMARIO_FUENTES_MATERIAL,
      }, {
        name: AreaNames[AreaCodes.DCH_SUL_CHANCADO_PRIMARIO_DESCARGA_MATERIAL],
        code: AreaCodes.DCH_SUL_CHANCADO_PRIMARIO_DESCARGA_MATERIAL,
      }]
  }, {
    name: OperationNames[OperationCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO],
    code: OperationCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO,
    areas: [{
      name: AreaNames[AreaCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO_LINEAS],
      code: AreaCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO_LINEAS,
    }, {
      name: AreaNames[AreaCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO_CORREAS_138_139],
      code: AreaCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO_CORREAS_138_139,
    }, {
      name: AreaNames[AreaCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO_CORREAS_AUXILIARES],
      code: AreaCodes.DCH_SUL_CHANCADO_SECUNDARIO_TERCIARIO_CORREAS_AUXILIARES,
    }],
  }, {
    name: OperationNames[OperationCodes.DCH_SUL_MOLIENDA],
    code: OperationCodes.DCH_SUL_MOLIENDA,
    areas: [{
      name: AreaNames[AreaCodes.DCH_SUL_MOLIENDA_A0],
      code: AreaCodes.DCH_SUL_MOLIENDA_A0,
    }, {
      name: AreaNames[AreaCodes.DCH_SUL_MOLIENDA_A1],
      code: AreaCodes.DCH_SUL_MOLIENDA_A1,
    }, {
      name: AreaNames[AreaCodes.DCH_SUL_MOLIENDA_A2],
      code: AreaCodes.DCH_SUL_MOLIENDA_A2,
    }, {
      name: AreaNames[AreaCodes.DCH_SUL_MOLIENDA_A3],
      code: AreaCodes.DCH_SUL_MOLIENDA_A3,
    }],
  }, {
    name: OperationNames[OperationCodes.DCH_SUL_FLOTACION],
    code: OperationCodes.DCH_SUL_FLOTACION,
    areas: [{
      name: AreaNames[AreaCodes.DCH_SUL_FLOTACION_A0],
      code: AreaCodes.DCH_SUL_FLOTACION_A0,
      hide: true,
    }, {
      name: AreaNames[AreaCodes.DCH_SUL_FLOTACION_A1_A2],
      code: AreaCodes.DCH_SUL_FLOTACION_A1_A2,
      hide: true,
    }, {
      name: AreaNames[AreaCodes.DCH_SUL_FLOTACION_MOLIENDA_REPASO],
      code: AreaCodes.DCH_SUL_FLOTACION_MOLIENDA_REPASO,
    }, {
      name: AreaNames[AreaCodes.DCH_SUL_FLOTACION_MOLINOS_VERTICALES],
      code: AreaCodes.DCH_SUL_FLOTACION_MOLINOS_VERTICALES,
    }, {
      name: AreaNames[AreaCodes.DCH_SUL_FLOTACION_FLOTACION_DE_LIMPIEZA],
      code: AreaCodes.DCH_SUL_FLOTACION_FLOTACION_DE_LIMPIEZA,
      hide: true,
    }],
  }, {
    name: OperationNames[OperationCodes.DCH_SUL_PTA_FILTRO],
    code: OperationCodes.DCH_SUL_PTA_FILTRO,
    areas: [{
      name: AreaNames[AreaCodes.DCH_SUL_PTA_FILTRO_FILTRADO],
      code: AreaCodes.DCH_SUL_PTA_FILTRO_FILTRADO,
    }]
  }],
}
*/
