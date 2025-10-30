import { KPIVariable } from "app/main/enums/kpi-variable";

export const KPIVariableNames = {
  [KPIVariable.USAGE]: 'Utilización' as const,
  [KPIVariable.DISPONIBILITY]: 'Disponibilidad' as const,
  [KPIVariable.TMEF]: 'TMEF' as const,
  [KPIVariable.TMPR]: 'TMPR' as const,
}

export type KPIVariableName = typeof KPIVariableNames[keyof typeof KPIVariableNames];
