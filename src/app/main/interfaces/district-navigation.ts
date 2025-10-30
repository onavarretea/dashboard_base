import { TreeNode } from "../classes/treeNode";

export interface Area {
  code?: string;
  name?: string;
}

export type DistrictNavigation = TreeNode<Area>;
