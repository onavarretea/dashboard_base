import chuquicamataHidrometalurgia from "./chuquicamata-hidrometalurgia";
import chuquicamataSulfuro from "./chuquicamata-sulfuro";
import chuquicamataFusion from "./chuquicamata-fusion"
import chuquicamataData from "../../../../../../assets/json/api/collections/divisiones_chuquicamata.json"

interface Division {
  name: string;
  code: string;
  areas: Division[];
  hide?: boolean;
}

const areaModules: { [key: string]: Division } = {
  chuquicamataHidrometalurgia,
  chuquicamataSulfuro,
  chuquicamataFusion
};

function transformData(data: any): Division {
  const itemsMap = new Map<string, Division>();

  // Crear un mapa de todos los ítems por su ID
  data.forEach((item: any) => {
    const importedArea = areaModules[item.code]; //Se usa item.code pero podria ser item.name tambien
    itemsMap.set(item.id, importedArea || {
      name: item.name,
      code: item.code,
      areas: [],
    });
  });

  let divisions: Division;;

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

export default transformData(chuquicamataData);


// export default {
//   name: 'Chuquicamata',
//   code: 'chuquicamata',
//   areas: [
//     chuquicamataHidrometalurgia,
//     chuquicamataSulfuro
//   ],
// }
