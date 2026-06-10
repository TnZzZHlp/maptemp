/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  ChevronRight, 
  ChevronDown, 
  BookOpen, 
  Bookmark, 
  HelpCircle, 
  CheckCircle, 
  X, 
  Sparkles, 
  FolderOpen, 
  Folder, 
  FileText, 
  Languages, 
  Moon, 
  Sun,
  Award,
  BookMarked,
  Info,
  Calculator,
  Atom,
  Clock
} from 'lucide-react';
import { TreeNode } from './types';
import {
  chineseTree,
  mathTree,
  englishTree,
  scienceTree,
  moralityTree,
  idToNodeMap,
  nodeParentMap,
  getBreadcrumb
} from './data/jsonData';
import { knowledgeDetails, getCategoryTheme, NodeDetail } from './data/nodeDetails';

// Simple subject metadata array
const SUBJECTS = [
  { 
    id: 'chinese', 
    name: '语文', 
    icon: BookOpen, 
    color: 'indigo', 
    accent: 'bg-indigo-600', 
    hover: 'hover:bg-indigo-50 dark:hover:bg-indigo-950/20 text-indigo-700 dark:text-indigo-400',
    selectedStyle: 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20',
    initialDesc: '识记拼音汉字、阅读鉴赏、诗词文言，贯通博雅文心',
    tree: chineseTree,
    defaultNodeId: chineseTree[0]?.children?.[0]?.children?.[0]?.children?.[0]?.id || chineseTree[0]?.id
  },
  { 
    id: 'math', 
    name: '数学', 
    icon: Calculator, 
    color: 'emerald', 
    accent: 'bg-emerald-600', 
    hover: 'hover:bg-emerald-50 dark:hover:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400',
    selectedStyle: 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20',
    initialDesc: '数与代数、整式方程、平面几何函数，探究数理奥秘',
    tree: mathTree,
    defaultNodeId: mathTree[0]?.children?.[0]?.children?.[0]?.children?.[0]?.id || mathTree[0]?.id
  },
  { 
    id: 'english', 
    name: '英语', 
    icon: Languages, 
    color: 'sky', 
    accent: 'bg-sky-600', 
    hover: 'hover:bg-sky-50 dark:hover:bg-sky-950/20 text-sky-700 dark:text-sky-400',
    selectedStyle: 'bg-sky-600 text-white shadow-lg shadow-sky-600/20',
    initialDesc: '国际音标、名词词性、高级句型时态，赋能国际视野',
    tree: englishTree,
    defaultNodeId: englishTree[0]?.children?.[0]?.children?.[0]?.children?.[0]?.id || englishTree[0]?.id
  },
  { 
    id: 'science', 
    name: '科学', 
    icon: Atom, 
    color: 'amber', 
    accent: 'bg-amber-600', 
    hover: 'hover:bg-amber-50 dark:hover:bg-amber-950/20 text-amber-700 dark:text-amber-400',
    selectedStyle: 'bg-amber-600 text-white shadow-lg shadow-amber-600/20',
    initialDesc: '物质科学、生命科学、地球宇宙，探索自然规律',
    tree: scienceTree,
    defaultNodeId: scienceTree[0]?.children?.[0]?.children?.[0]?.children?.[0]?.id || scienceTree[0]?.id
  },
  { 
    id: 'morality', 
    name: '道德与法治', 
    icon: BookMarked, 
    color: 'rose', 
    accent: 'bg-rose-600', 
    hover: 'hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-700 dark:text-rose-400',
    selectedStyle: 'bg-rose-600 text-white shadow-lg shadow-rose-600/20',
    initialDesc: '心理健康、法律常识、国情国策，培育公民素养',
    tree: moralityTree,
    defaultNodeId: moralityTree[0]?.children?.[0]?.children?.[0]?.children?.[0]?.id || moralityTree[0]?.id
  }
] as const;

export default function App() {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Currently Selected Subject ID
  const [activeSubjectId, setActiveSubjectId] = useState<'chinese' | 'math' | 'english' | 'science' | 'morality'>('chinese');

  // Core Search query
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected Node Tracker
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("019119000000004"); 

  // macOS finder column list path indices
  const [columnPath, setColumnPath] = useState<string[]>(["019119000000001", "019119000000002", "019119000000003"]);

  // Interactive practice quiz state
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  // Active Subject Data
  const activeSubject = useMemo(() => {
    return SUBJECTS.find(s => s.id === activeSubjectId) || SUBJECTS[0];
  }, [activeSubjectId]);

  // Handle active subject selection switch
  const handleSubjectSwitch = (subjId: 'chinese' | 'math' | 'english' | 'science' | 'morality') => {
    setActiveSubjectId(subjId);
    const chosen = SUBJECTS.find(s => s.id === subjId) || SUBJECTS[0];
    
    // Choose its default node as starting focus
    const startNodeId = chosen.defaultNodeId;
    setSelectedNodeId(startNodeId);
    
    // Reconstruct full path for column presentation
    const path: string[] = [];
    let curr = idToNodeMap[startNodeId];
    while (curr) {
      path.unshift(curr.id);
      curr = nodeParentMap[curr.id];
    }
    setColumnPath(path);
    
    // Reset quiz
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(null);
  };

  // Helper function to find path and walk up parent pointers
  const getPathToNode = (nodeId: string): string[] => {
    const path: string[] = [];
    let curr = idToNodeMap[nodeId];
    while (curr) {
      path.unshift(curr.id);
      curr = nodeParentMap[curr.id];
    }
    return path;
  };

  // Determine which subject a node belongs to
  const getSubjectOfNode = (nodeId: string): 'chinese' | 'math' | 'english' | 'science' | 'morality' => {
    let curr = idToNodeMap[nodeId];
    while (curr) {
      // Chinese: IDs starting with 01
      if (curr.id.startsWith('01')) return 'chinese';
      // Math: IDs starting with 02
      if (curr.id.startsWith('02')) return 'math';
      // English: IDs starting with 03
      if (curr.id.startsWith('03')) return 'english';
      // Science: IDs starting with 04 or 05
      if (curr.id.startsWith('04') || curr.id.startsWith('05')) return 'science';
      // Morality: IDs starting with 06
      if (curr.id.startsWith('06')) return 'morality';
      
      const parent = nodeParentMap[curr.id];
      if (!parent) {
        if (mathTree.some(r => r.id === curr.id)) return 'math';
        if (englishTree.some(r => r.id === curr.id)) return 'english';
        if (scienceTree.some(r => r.id === curr.id)) return 'science';
        if (moralityTree.some(r => r.id === curr.id)) return 'morality';
        return 'chinese';
      }
      curr = parent;
    }
    return 'chinese';
  };

  // Focus and paths setup on specific selection
  const handleSelectNode = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    const path = getPathToNode(nodeId);
    setColumnPath(path);

    // Reset quiz state
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(null);
  };

  // Dynamic system statistics calculations based on active subject selection
  const stats = useMemo(() => {
    let totalNodes = 0;
    let leafNodes = 0;
    let maxDepth = 0;

    function traverse(node: TreeNode, depth: number) {
      totalNodes++;
      maxDepth = Math.max(maxDepth, depth);
      if (!node.children || node.children.length === 0) {
        leafNodes++;
      } else {
        node.children.forEach(child => traverse(child, depth + 1));
      }
    }

    activeSubject.tree.forEach(root => traverse(root, 1));
    return { totalNodes, leafNodes, maxDepth };
  }, [activeSubject]);

  // Fuzzy search matcher supporting character distance and clean matches
  const isFuzzyMatched = (text: string, query: string): boolean => {
    if (!query) return true;
    const cleanText = text.toLowerCase().trim();
    const cleanQuery = query.toLowerCase().trim();
    
    if (cleanText.includes(cleanQuery)) return true;
    
    // Character sequence scanner
    let tIdx = 0;
    let qIdx = 0;
    while (tIdx < cleanText.length && qIdx < cleanQuery.length) {
      if (cleanText[tIdx] === cleanQuery[qIdx]) {
        qIdx++;
      }
      tIdx++;
    }
    return qIdx === cleanQuery.length;
  };

  // Combined across-all-subjects search results for seamless traversals
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const results: { node: TreeNode; subjectId: 'chinese' | 'math' | 'english' | 'science' | 'morality'; breadcrumb: string[] }[] = [];

    function traverse(node: TreeNode, subId: 'chinese' | 'math' | 'english' | 'science' | 'morality') {
      const matchName = isFuzzyMatched(node.nr || node.name || "", searchQuery);
      if (matchName) {
        results.push({
          node,
          subjectId: subId,
          breadcrumb: getBreadcrumb(node.id)
        });
      }
      if (node.children) {
        node.children.forEach(child => traverse(child, subId));
      }
    }

    // Traverse all modules
    chineseTree.forEach(root => traverse(root, 'chinese'));
    mathTree.forEach(root => traverse(root, 'math'));
    englishTree.forEach(root => traverse(root, 'english'));
    scienceTree.forEach(root => traverse(root, 'science'));
    moralityTree.forEach(root => traverse(root, 'morality'));

    return results.slice(0, 10); // Limit matches
  }, [searchQuery]);

  // Jump directly to matching node, changing active subject if needed
  const handleSelectSearchResult = (nodeId: string) => {
    const sub = getSubjectOfNode(nodeId);
    setActiveSubjectId(sub);
    const path = getPathToNode(nodeId);
    setColumnPath(path);
    setSelectedNodeId(nodeId);
    setSearchQuery('');

    // Reset quiz
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(null);
  };

  // Selected node details configuration
  const nodeDetail: NodeDetail = useMemo(() => {
    if (selectedNodeId && knowledgeDetails[selectedNodeId]) {
      return knowledgeDetails[selectedNodeId];
    }
    
    // Elegant organic fallback generator
    const activeNode = selectedNodeId ? idToNodeMap[selectedNodeId] : null;
    const label = activeNode ? (activeNode.nr || activeNode.name) : "核心概念";
    const parentNode = selectedNodeId ? nodeParentMap[selectedNodeId] : null;
    const parentLabel = parentNode ? (parentNode.nr || parentNode.name) : "学科模块";
    const subName = activeSubject.name;

    return {
      concept: `“${label}”是 ${subName} 课程标准中 “${parentLabel}” 板块的重要构成考点。系统性地掌握该要点对确立完备的学科认知链路具有不可替代的作用。`,
      examples: [
        `考查形式 1：在常见的巩固测试及历年中考真题中，多以原理分析和综合解答应用题的方式展现。`,
        `考查形式 2：复习关键在于明晰条件转化，从浅层感性认知过渡到理性的核心结构拆解。`
      ],
      formulas: `学习心法：针对 “${label}”，应多次对照考点大纲完成思维发散、闭眼默写，梳理细节考问规律。`,
      exercises: [
        {
          question: `根据您对 “${label}” 考点概念与常见题型的理解，下列相关归纳最客观全面的一项是：`,
          options: [
            `A. 它是该知识链的必考支撑，必须抓牢基本公式推导及多维变式应用`,
            `B. 该细分要点在实际测试中不占据分值，仅需课外简单浏览了解`,
            `C. 任何情境下都可以忽略它与对应子级分类的关系，独立死记硬背`,
            `D. 该内容仅在难度偏大的竞赛级别试卷中偶尔考查，不作普通标准`
          ],
          answer: `A. 它是该知识链的必考支撑，必须抓牢基本公式推导及多维变式应用`,
          explanation: `在当前 ${subName} 体系下，“${label}” 属于大纲推荐聚焦并透彻突破的关键极。选择选项 A 能够全方位兼顾备考基础与拓展。`
        }
      ]
    };
  }, [selectedNodeId, activeSubjectId]);

  // Quiz submission scorer
  const handleQuizAnswer = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    const activeQuestion = nodeDetail.exercises[0];
    const correct = option.startsWith(activeQuestion.answer.substring(0, 1));
    setIsCorrect(correct);
    if (correct) {
      setQuizScore(prev => prev + 10);
    }
  };

  // Dynamic system headers column titles mapper
  const getColHeader = (idx: number) => {
    switch (idx) {
      case 0: return "LEVEL 1 · 主大纲范畴";
      case 1: return "LEVEL 2 · 各子级大纲";
      case 2: return "LEVEL 3 · 考纲知识点";
      case 3: return "LEVEL 4 · 细分考察点";
      default: return `LEVEL ${idx + 1} · 知识延展层`;
    }
  };

  // Column nodes rendering builder
  const columnsToRender = useMemo(() => {
    const cols: { parentId: string | null; nodes: TreeNode[]; selectedId: string | null }[] = [];
    
    // Always render Column 0 as root level of the active subject
    const roots = activeSubject.tree;
    let col0SelectedId: string | null = null;
    
    if (selectedNodeId) {
      const fullPath = getPathToNode(selectedNodeId);
      if (fullPath.length > 0) {
        col0SelectedId = fullPath[0];
      }
    }
    cols.push({ parentId: null, nodes: roots, selectedId: col0SelectedId });

    if (selectedNodeId) {
      const fullPath = getPathToNode(selectedNodeId);
      // For each element in the navigated path, if it has kids, render them in their own subsequent column list
      for (let i = 0; i < fullPath.length; i++) {
        const nodeId = fullPath[i];
        const node = idToNodeMap[nodeId];
        if (node && node.children && node.children.length > 0) {
          const nextSelectedId = i + 1 < fullPath.length ? fullPath[i + 1] : null;
          cols.push({
            parentId: nodeId,
            nodes: node.children,
            selectedId: nextSelectedId
          });
        }
      }
    }
    return cols;
  }, [selectedNodeId, activeSubjectId]);

  // Append body class for dark mode consistency
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className={`min-h-screen font-sans ${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50/50 text-slate-800'} transition-colors duration-300 flex flex-col select-none`}>

      {/* Main Container Workspace */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* 2. THE SEARCH AND SUBJECT RAIL SIDEBAR */}
        <aside className={`w-80 border-r hidden lg:flex flex-col flex-shrink-0 transition-all ${theme === 'dark' ? 'border-slate-800 bg-slate-900/30' : 'border-slate-200 bg-white'}`}>
          
          {/* Sidebar Header with Title & Theme Switcher */}
          <div className="p-4 border-b border-inherit flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-lg text-white shadow ${activeSubject.accent}`}>
                {(() => {
                  const IconComp = activeSubject.icon;
                  return <IconComp className="w-4 h-4" />;
                })()}
              </div>
            </div>
          </div>
          
          {/* Real-time Fuzzy Search */}
          <div className="p-4 border-b border-inherit relative">
            <label className="text-[10px] font-extrabold tracking-wider text-slate-400 dark:text-slate-500 uppercase block mb-1.5 px-1">
              跨科目快速检索 (支持模糊拼配)
            </label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400 dark:text-slate-500" />
              <input 
                id="search-input"
                type="text"
                placeholder="搜索拼音、几何、定语从句..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-9 pr-8 py-2.5 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${theme === 'dark' ? 'border-slate-800 bg-slate-950 text-white placeholder-slate-650' : 'border-slate-200 bg-white placeholder-slate-400'}`}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Auto-complete dropdown popup */}
            <AnimatePresence>
              {searchQuery && (
                <motion.div 
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className={`absolute left-4 right-4 mt-2 rounded-xl border shadow-2xl z-30 max-h-80 overflow-y-auto ${theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'}`}
                >
                  <div className="p-2 border-b border-slate-100 dark:border-slate-800 text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase px-3 flex items-center justify-between">
                    <span>考纲树级匹配节点</span>
                    <span className="text-[9px] bg-slate-200 dark:bg-slate-850 px-1 rounded font-normal">多科目</span>
                  </div>
                  {searchResults.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-405">
                      未搜寻到该关键字，普通话/英文/公式缩写可能更见效
                    </div>
                  ) : (
                    searchResults.map(({ node, subjectId, breadcrumb }) => {
                      const associatedSub = SUBJECTS.find(s => s.id === subjectId);
                      return (
                        <button
                          key={node.id}
                          onClick={() => handleSelectSearchResult(node.id)}
                          className={`w-full text-left p-3 hover:bg-slate-100/60 dark:hover:bg-slate-800/80 transition-colors flex flex-col gap-1 border-b last:border-0 ${theme === 'dark' ? 'border-slate-800/50' : 'border-slate-100'}`}
                        >
                          <div className="font-semibold text-xs text-slate-800 dark:text-white flex items-center justify-between">
                            <span className="flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-spin" />
                              {node.nr || node.name}
                            </span>
                            <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${associatedSub?.selectedStyle}`}>
                              {associatedSub?.name || '模块'}
                            </span>
                          </div>
                          <div className="text-[9px] text-slate-400 dark:text-slate-550 flex items-center flex-wrap gap-0.5 leading-normal">
                            {breadcrumb.map((crumb, idx) => (
                              <span key={idx} className="flex items-center">
                                {idx > 0 && <ChevronRight className="w-2.5 h-2.5 opacity-55" />}
                                <span className={idx === breadcrumb.length - 1 ? 'underline text-indigo-500' : ''}>{crumb}</span>
                              </span>
                            ))}
                          </div>
                        </button>
                      );
                    })
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Subject Switchers Selector */}
          <div className="p-4 flex-1 flex flex-col gap-4 overflow-y-auto">
            <div>
              <label className="text-[10px] font-extrabold tracking-wider text-slate-400 dark:text-slate-500 uppercase block mb-3 px-1">
                选择大纲学科类别
              </label>
              
              <div className="flex flex-col gap-2.5">
                {SUBJECTS.map((subj) => {
                  const isActive = activeSubjectId === subj.id;
                  const IconComponent = subj.icon;
                  return (
                    <button
                      key={subj.id}
                      id={`subject-tab-${subj.id}`}
                      onClick={() => handleSubjectSwitch(subj.id)}
                      className={`w-full text-left p-3.5 rounded-2xl text-xs font-bold flex flex-col transition-all cursor-pointer ${isActive ? subj.selectedStyle : theme === 'dark' ? 'hover:bg-slate-800 text-slate-300 bg-slate-900/35 border border-slate-800/50' : 'hover:bg-slate-50 text-slate-700 bg-white border border-slate-200/60'}`}
                    >
                      <div className="flex items-center justify-between w-full mb-1">
                        <span className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4" />
                          <span className="text-sm font-semibold">{subj.name}知识大纲</span>
                        </span>
                        {isActive ? (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 bg-white/20 rounded-full">当前选中</span>
                        ) : (
                          <span className="text-[9px] px-1.5 py-0.5 bg-slate-100/40 dark:bg-slate-950/30 text-slate-450 dark:text-slate-500 rounded-full font-mono">
                            {subj.tree.length}个主分类
                          </span>
                        )}
                      </div>
                      <p className={`text-[10px] font-normal leading-relaxed ${isActive ? 'text-white/80' : 'text-slate-400 dark:text-slate-500'}`}>
                        {subj.initialDesc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>



          </div>
        </aside>

        {/* 3. CORE FINDER MULTICOLUMN VIEW CANVAS WINDOW */}
        <main className={`flex-1 flex flex-col overflow-hidden min-w-0 ${theme === 'dark' ? 'bg-slate-950/40' : 'bg-slate-100/45'}`}>
          
          {/* Breadcrumb path for the selected node */}
          <div className={`px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-4 select-none ${theme === 'dark' ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200/70 bg-white/60'}`}>
            <div className="flex items-center gap-1.5">
              {selectedNodeId ? (
                <div className="text-3xs text-slate-500 dark:text-slate-400 flex items-center flex-wrap gap-0.5 font-sans">
                  {getBreadcrumb(selectedNodeId).map((crumb, idx) => (
                    <span key={idx} className="flex items-center gap-0.5 font-bold">
                      {idx > 0 && <ChevronRight className="w-2.5 h-2.5 opacity-60 text-slate-400" />}
                      <span className={idx === getBreadcrumb(selectedNodeId).length - 1 ? "text-indigo-600 dark:text-indigo-400 underline underline-offset-2" : ""}>
                        {crumb}
                      </span>
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-2xs text-slate-400">无可聚焦足迹</span>
              )}
            </div>

            <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400 dark:text-slate-500">
              <span>学科: {activeSubject.name}</span>
              <span className="mx-1.5">•</span>
              <span>主类: {activeSubject.tree.length}门</span>
            </div>
          </div>

          {/* Horizontal multi-column Finder list area */}
          <div className="flex-1 overflow-x-auto overflow-y-hidden p-6 relative">
            <div className="flex gap-4 items-stretch h-full min-h-[480px] w-full" id="finder-columns-container">
              
              {/* Dynamic Columns Renderer */}
              {columnsToRender.map((col, colIdx) => {
                return (
                  <div 
                    key={colIdx}
                    id={`finder-column-${colIdx}`}
                    className={`w-64 border rounded-2xl flex flex-col flex-shrink-0 overflow-hidden shadow-sm transition-all ${theme === 'dark' ? 'border-slate-800 bg-slate-900/60' : 'border-slate-200 bg-white'}`}
                  >
                    {/* Column Level Header */}
                    <div className="p-3 text-[10px] font-bold text-slate-400 border-b border-slate-100 dark:border-slate-800 tracking-wide select-none flex items-center justify-between">
                      <span>{getColHeader(colIdx)}</span>
                      <span className="text-[9px] bg-slate-100 dark:bg-slate-950 font-mono text-slate-500 px-1 rounded-md">
                        {col.nodes.length}
                      </span>
                    </div>

                    {/* Column List Elements */}
                    <div className="flex-1 overflow-y-auto p-1.5 flex flex-col gap-1">
                      {col.nodes.map((node) => {
                        const isNodeSelected = selectedNodeId === node.id;
                        // Determine if this is part of the path (active route)
                        const isNodeInPath = columnPath[colIdx] === node.id;
                        const hasChildren = node.children && node.children.length > 0;

                        return (
                          <button
                            key={node.id}
                            id={`finder-node-${node.id}`}
                            onClick={() => {
                              // Select the node
                              setSelectedNodeId(node.id);
                              // Refit columns path
                              const prePath = columnPath.slice(0, colIdx);
                              setColumnPath([...prePath, node.id]);

                              // Reset quiz
                              setSelectedOption(null);
                              setIsAnswered(false);
                              setIsCorrect(null);
                            }}
                            className={`w-full text-left p-2.5 rounded-xl text-xs font-semibold flex items-center justify-between truncate cursor-pointer transition-all border ${
                              isNodeSelected 
                                ? `${activeSubject.accent} text-white border-transparent shadow-md` 
                                : isNodeInPath 
                                  ? 'bg-indigo-50/50 dark:bg-indigo-950/25 border-indigo-100 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-300' 
                                  : 'hover:bg-slate-100/75 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-transparent'
                            }`}
                          >
                            <span className="truncate flex items-center gap-2">
                              {hasChildren ? (
                                isNodeInPath ? (
                                  <FolderOpen className={`w-4 h-4 flex-shrink-0 ${isNodeSelected ? 'text-white' : 'text-amber-500'}`} />
                                ) : (
                                  <Folder className={`w-4 h-4 flex-shrink-0 ${isNodeSelected ? 'text-white' : 'text-amber-400'}`} />
                                )
                              ) : (
                                <FileText className={`w-3.5 h-3.5 flex-shrink-0 ${isNodeSelected ? 'text-white' : 'text-slate-400'}`} />
                              )}
                              <span className="truncate text-3xs leading-tight font-sans">
                                {node.nr || node.name}
                              </span>
                            </span>
                            {hasChildren && (
                              <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 ${isNodeSelected ? 'text-white' : 'text-slate-400 opacity-60'}`} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Auxiliary guidance card if no selected node */}
              {!selectedNodeId && (
                <div className="flex-1 border-2 border-dashed border-slate-250 dark:border-slate-800 rounded-2xl flex flex-col justify-center items-center text-slate-400 p-8 select-none">
                  <HelpCircle className="w-11 h-11 mb-2 opacity-35 text-indigo-500" />
                  <div className="text-sm font-bold text-slate-700 dark:text-white">
                      Finder 层级多栏未激活
                  </div>
                  <p className="text-xs text-center max-w-sm mt-1 leading-normal text-slate-400 dark:text-slate-500">
                    请在左侧学科栏中选择您想要学习的模块，系统将立即为您呈现 Finder 列式经典大纲图谱。
                  </p>
                </div>
              )}

            </div>
          </div>
        </main>

      </div>

    </div>
  );
}
