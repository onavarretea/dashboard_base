export interface Area {
  name: string;
  code?: string;
  hide?: boolean;
};

export type NestedAreas = Array<Area & {
  areas?: Array<Area & {
    areas?: Array<Area & {
      areas?: Array<Area & {
        areas?: Array<Area & {
          areas?: Array<Area & {
            areas?: Array<Area & {
              areas?: Array<Area & {
                areas?: Array<Area & {
                  areas?: Array<Area & {
                    areas?: Array<Area & {
                      areas?: Array<Area>
                    }>;
                  }>;
                }>;
              }>;
            }>;
          }>;
        }>;
      }>;
    }>;
  }>;
}>;