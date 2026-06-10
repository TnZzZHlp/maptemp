export interface TreeNode {
  pxh: string;
  zsdqd: number;
  nr?: string; // Content / Text representation (optional in some nodes)
  ty: string;
  name?: string;
  jc?: string; // Short name / abbreviation
  pId?: string; // Parent ID
  id: string; // Node ID
  leaf?: string; // "1" for leaf, "0" for parent
  type?: string;
  pzsdh?: string;
  children?: TreeNode[];
}

export type ViewMode = 'mindmap' | 'tree' | 'column';
