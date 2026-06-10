import { TreeNode } from '../types';

// Import JSON data from root directory
import chineseData from '../../语文.json';
import mathData from '../../数学.json';
import englishData from '../../英语.json';
import scienceData from '../../科学.json';
import moralityData from '../../道德与法治.json';

// Extract tree arrays from JSON structure
export const chineseTree: TreeNode[] = chineseData.result.tree;
export const mathTree: TreeNode[] = mathData.result.tree;
export const englishTree: TreeNode[] = englishData.result.tree;
export const scienceTree: TreeNode[] = scienceData.result.tree;
export const moralityTree: TreeNode[] = moralityData.result.tree;

// Build id-to-node map for quick lookup
export const idToNodeMap: Record<string, TreeNode> = {};

function buildNodeMap(nodes: TreeNode[]) {
  for (const node of nodes) {
    idToNodeMap[node.id] = node;
    if (node.children && node.children.length > 0) {
      buildNodeMap(node.children);
    }
  }
}

// Build maps for all subjects
buildNodeMap(chineseTree);
buildNodeMap(mathTree);
buildNodeMap(englishTree);
buildNodeMap(scienceTree);
buildNodeMap(moralityTree);

// Build parent map for breadcrumb navigation
export const nodeParentMap: Record<string, TreeNode> = {};

function buildParentMap(nodes: TreeNode[], parent?: TreeNode) {
  for (const node of nodes) {
    if (parent) {
      nodeParentMap[node.id] = parent;
    }
    if (node.children && node.children.length > 0) {
      buildParentMap(node.children, node);
    }
  }
}

buildParentMap(chineseTree);
buildParentMap(mathTree);
buildParentMap(englishTree);
buildParentMap(scienceTree);
buildParentMap(moralityTree);

// Get breadcrumb path for a node
export function getBreadcrumb(nodeId: string): string[] {
  const path: string[] = [];
  let curr = idToNodeMap[nodeId];
  
  while (curr) {
    path.unshift(curr.nr || curr.name || curr.id);
    curr = nodeParentMap[curr.id];
  }
  
  return path;
}

// Export all trees as a unified map
export const subjectTrees = {
  chinese: chineseTree,
  math: mathTree,
  english: englishTree,
  science: scienceTree,
  morality: moralityTree
};