import { GraphGranularity } from "../enums/graph-granularity";

export interface GranularityVariable<T> {
  [GraphGranularity.DAY]?: T;
  [GraphGranularity.WEEK]?: T;
  [GraphGranularity.MONTH]?: T;
}
