import tenienteData from "../../../../../../assets/json/api/collections/divisiones_el_teniente.json"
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

export default transformData(tenienteData);

/*
export default {
  name: DivisionNames[DivisionCodes.EL_TENIENTE],
  code: DivisionCodes.EL_TENIENTE,
  areas: [{
    name: 'Sulfuro',
    code: 'sulfuro',
    areas: [
      {
        name: OperationNames[OperationCodes.DTE_CHANCADO_PRIMARIO],
        code: OperationCodes.DTE_CHANCADO_PRIMARIO,
        areas: [{
          name: AreaNames[AreaCodes.DTE_CHANCADO_PRIMARIO_CHANCADO],
          code: AreaCodes.DTE_CHANCADO_PRIMARIO_CHANCADO,
        }, {
          name: AreaNames[AreaCodes.DTE_CHANCADO_PRIMARIO_ALIMENTACION],
          code: AreaCodes.DTE_CHANCADO_PRIMARIO_ALIMENTACION,
        }, {
          name: AreaNames[AreaCodes.DTE_CHANCADO_PRIMARIO_DESCARGA],
          code: AreaCodes.DTE_CHANCADO_PRIMARIO_DESCARGA,
        }],
      },
      {
        name: OperationNames[OperationCodes.DTE_CH_SEC_TER],
        code: OperationCodes.DTE_CH_SEC_TER,
        areas: [{
          name: AreaNames[AreaCodes.DTE_CH_SEC],
          code: AreaCodes.DTE_CH_SEC,
        }, {
          name: AreaNames[AreaCodes.DTE_CH_TER],
          code: AreaCodes.DTE_CH_TER,
        }],
      },
      {
        name: OperationNames[OperationCodes.DTE_MOLIENDA],
        code: OperationCodes.DTE_MOLIENDA,
        areas: [{
          name: AreaNames[AreaCodes.DTE_MOLIENDA_SAG],
          code: AreaCodes.DTE_MOLIENDA_SAG,
        }, {
          name: AreaNames[AreaCodes.DTE_MOLIENDA_CONVENCIONAL],
          code: AreaCodes.DTE_MOLIENDA_CONVENCIONAL,
        }],
      },
      {
        name: OperationNames[OperationCodes.DTE_FLOTACION_SAG],
        code: OperationCodes.DTE_FLOTACION_SAG,
        areas: [{
          name: AreaNames[AreaCodes.DTE_FLOTACION_SAG_REMOLIENDA_CONCENTRADO],
          code: AreaCodes.DTE_FLOTACION_SAG_REMOLIENDA_CONCENTRADO,
        }]
      },
      {
        name: OperationNames[OperationCodes.DTE_FLOTACION_CONVENCIONAL],
        code: OperationCodes.DTE_FLOTACION_CONVENCIONAL,
        areas: [{
          name: AreaNames[AreaCodes.DTE_FLOTACION_CONVENCIONAL_CIRCUITO_REMOLIENDA],
          code: AreaCodes.DTE_FLOTACION_CONVENCIONAL_CIRCUITO_REMOLIENDA,
        }],
      },
      {
        name: OperationNames[OperationCodes.DTE_FILTRO_Y_SECADO],
        code: OperationCodes.DTE_FILTRO_Y_SECADO,
        areas: [{
          name: AreaNames[AreaCodes.DTE_FILTRADO],
          code: AreaCodes.DTE_FILTRADO,
        }, {
          name: AreaNames[AreaCodes.DTE_SECADO],
          code: AreaCodes.DTE_SECADO,
        }],
      },
      {
        name: OperationNames[OperationCodes.DTE_FLOTACION_MOLIBDENITA],
        code: OperationCodes.DTE_FLOTACION_MOLIBDENITA,
      },
      {
        name: 'Planta Sewell',
        code: 'planta-sewell',
        areas: [{
          name: OperationNames[OperationCodes.DTE_CHANCADO_SEWELL],
          code: OperationCodes.DTE_CHANCADO_SEWELL,
          areas: [{
            name: AreaNames[AreaCodes.DTE_CHANCADO_SEWELL_CONMINUCION],
            code: AreaCodes.DTE_CHANCADO_SEWELL_CONMINUCION,
          }, {
            name: AreaNames[AreaCodes.DTE_CHANCADO_SEWELL_TRANSPORTES_FINOS],
            code: AreaCodes.DTE_CHANCADO_SEWELL_TRANSPORTES_FINOS,
          }]
        },
        {
          name: OperationNames[OperationCodes.DTE_MOLIENDA_SEWELL],
          code: OperationCodes.DTE_MOLIENDA_SEWELL,
          areas: [{
            name: AreaNames[AreaCodes.DTE_MOLIENDA_SEWELL_PRIMARIA],
            code: AreaCodes.DTE_MOLIENDA_SEWELL_PRIMARIA,
          }, {
            name: AreaNames[AreaCodes.DTE_MOLIENDA_SEWELL_SECUNDARIA],
            code: AreaCodes.DTE_MOLIENDA_SEWELL_SECUNDARIA,
          }],
        }]
      },
    ]
  }]
}
*/