import { MiningOperation } from "app/main/enums/mining-operation";

export const MiningOperationNames = {
  [MiningOperation.MOLIENDA]: 'Molienda' as const,
  [MiningOperation.APILAMIENTO]: 'Apilamiento' as const,
  [MiningOperation.FUSION]: 'Fusión' as const,
};

export type MiningOperationName = typeof MiningOperationNames[keyof typeof MiningOperationNames];
