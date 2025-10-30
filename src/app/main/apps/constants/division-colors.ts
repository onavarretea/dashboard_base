import { MiningDivision } from "app/main/enums/mining-division";

import divisionColorData from "../../../../assets/json/api/collections/division_colors.json";

interface DivisionColors {
  [key: string]: string;
}

function transformData(data: any): DivisionColors {
  const result: DivisionColors = {};

  data.forEach((item: { DIVISION: string; COLOR: string }) => {
    result[item.DIVISION] = item.COLOR;
  });

  return result;
}

export const divisionColor = transformData(divisionColorData);

// export const divisionColor = {
//   [MiningDivision.RODOMIRO_TOMIC]: "#E65408",
//   [MiningDivision.CHUQUICAMATA]: "#4C99BE",
//   [MiningDivision.MINISTRO_HALES]: "#663333",
//   [MiningDivision.GABRIELA_MISTRAL]: "#006DA2",
//   [MiningDivision.SALVADOR]: "#4C99BE",
//   [MiningDivision.VENTANAS]: "#EA7535",
//   [MiningDivision.ANDINA]: "#105D67",
//   [MiningDivision.EL_TENIENTE]: "#C33A30",
// };
