import { MiningDivision } from "app/main/enums/mining-division";

export const MiningDivisionNames = {
  [MiningDivision.CHUQUICAMATA]: 'Chuquicamata' as const,
  [MiningDivision.CHUQUICAMATA_HIDROMETALURGIA]: 'Chuquicamata' as const,
  [MiningDivision.CHUQUICAMATA_SULFURO]: 'Chuquicamata' as const,
  [MiningDivision.EL_TENIENTE]: 'El Teniente' as const,
  [MiningDivision.ANDINA]: 'Andina' as const,
  [MiningDivision.SALVADOR]: 'El Salvador' as const,
  [MiningDivision.MINISTRO_HALES]: 'Ministro Hales' as const,
  [MiningDivision.RODOMIRO_TOMIC]: 'Rodomiro Tomic' as const,
  [MiningDivision.GABRIELA_MISTRAL]: 'Gabriela Mistral' as const,
  [MiningDivision.VENTANAS]: 'Ventanas' as const,
};

export type MiningDivisionName = typeof MiningDivisionNames[keyof typeof MiningDivisionNames];
