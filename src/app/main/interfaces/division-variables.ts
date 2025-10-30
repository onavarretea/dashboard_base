import { MiningDivision } from "../enums/mining-division";

export interface DivisionVariables<T> {
  [MiningDivision.RODOMIRO_TOMIC]: T;
  [MiningDivision.CHUQUICAMATA]: T;
  [MiningDivision.MINISTRO_HALES]: T;
  [MiningDivision.GABRIELA_MISTRAL]: T;
  [MiningDivision.SALVADOR]: T;
  [MiningDivision.ANDINA]: T;
  [MiningDivision.EL_TENIENTE]: T;
  [MiningDivision.VENTANAS]: T;
}
