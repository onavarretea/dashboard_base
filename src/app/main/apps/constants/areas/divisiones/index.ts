import gabrielaMistral from "./gabriela-mistral";
import ministroHales from "./ministro-hales";
import radomiroTomic from "./radomiro-tomic";
import andina from "./andina";
import elSalvador from "./el-salvador";
import elTeniente from "./el-teniente";
import chuquicamata from "./chuquicamata";
import ventanas from "./ventanas";

import divisionesData from "../../../../../../assets/json/api/collections/divisiones_index.json";

interface Division {
  name: string;
  code: string;
  areas: Division[];
  hide?: boolean;
}

const areaModules: { [key: string]: Division } = {
  radomiroTomic,
  chuquicamata,
  ministroHales,
  gabrielaMistral,
  elSalvador,
  ventanas,
  andina,
  elTeniente,
};

function transformData(data: any): Division {
  const itemsMap = new Map<string, Division>();

  // Crear un mapa de todos los ítems por su ID
  data.forEach((item: any) => {
    const importedArea = areaModules[item.code]; //Se usa item.code pero podria ser item.name tambien
    itemsMap.set(
      item.id,
      importedArea || {
        name: item.name,
        code: item.code,
        areas: [],
      }
    );
  });

  let divisions: Division;

  // Organizar la estructura jerárquica
  data.forEach((item: any) => {
    const division = itemsMap.get(item.id);

    if (item.parent) {
      // Añadir el área a su padre correspondiente
      const parentArea = itemsMap.get(item.parent);
      if (parentArea) {
        parentArea.areas.push(division);
      }
    } else {
      // Si no tiene padre, es una división principal
      divisions = {
        name: item.name,
        code: item.code,
        areas: division?.areas || [],
      };
    }
  });

  return divisions;
}

export default transformData(divisionesData);

// export default {
//   name: "Divisiones",
//   areas: [
//     radomiroTomic,
//     chuquicamata,
//     ministroHales,
//     gabrielaMistral,
//     elSalvador,
//     ventanas,
//     andina,
//     elTeniente,
//   ],
// };
