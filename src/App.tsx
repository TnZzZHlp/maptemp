/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect, useRef, type MouseEvent as ReactMouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ChevronRight,
  BookOpen,
  X,
  FolderOpen,
  Folder,
  FileText,
  Languages,
  Moon,
  Sun,
  BookMarked,
  Calculator,
  Atom,
  Layers,
  GitBranch,
  Sparkles,
  Hash,
  Compass,
  Menu,
  Copy,
  Check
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

type SubjectId = 'chinese' | 'math' | 'english' | 'science' | 'morality';

interface SubjectConfig {
  id: SubjectId;
  name: string;
  shortName: string;
  icon: typeof BookOpen;
  gradient: string;
  solidBg: string;
  shadow: string;
  softBg: string;
  softBorder: string;
  softText: string;
  badge: string;
  iconBg: string;
  ring: string;
  ambientGlow: string;
  initialDesc: string;
  tree: TreeNode[];
  defaultNodeId: string;
}

const SUBJECTS: SubjectConfig[] = [
  {
    id: 'chinese',
    name: '语文',
    shortName: '语文',
    icon: BookOpen,
    gradient: 'bg-gradient-to-r from-indigo-600 to-violet-600',
    solidBg: 'bg-indigo-600',
    shadow: 'shadow-md shadow-indigo-500/25',
    softBg: 'bg-indigo-50/90 dark:bg-indigo-500/15',
    softBorder: 'border-indigo-200/80 dark:border-indigo-500/30',
    softText: 'text-indigo-700 dark:text-indigo-300',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
    iconBg: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
    ring: 'focus:ring-indigo-500/25 focus:border-indigo-400 dark:focus:border-indigo-500',
    ambientGlow: 'from-indigo-500/[0.06] via-transparent to-transparent dark:from-indigo-500/[0.09]',
    initialDesc: '拼音汉字、阅读鉴赏、诗词文言',
    tree: chineseTree,
    defaultNodeId: chineseTree[0]?.children?.[0]?.children?.[0]?.children?.[0]?.id || chineseTree[0]?.id
  },
  {
    id: 'math',
    name: '数学',
    shortName: '数学',
    icon: Calculator,
    gradient: 'bg-gradient-to-r from-emerald-600 to-teal-600',
    solidBg: 'bg-emerald-600',
    shadow: 'shadow-md shadow-emerald-500/25',
    softBg: 'bg-emerald-50/90 dark:bg-emerald-500/15',
    softBorder: 'border-emerald-200/80 dark:border-emerald-500/30',
    softText: 'text-emerald-700 dark:text-emerald-300',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
    ring: 'focus:ring-emerald-500/25 focus:border-emerald-400 dark:focus:border-emerald-500',
    ambientGlow: 'from-emerald-500/[0.06] via-transparent to-transparent dark:from-emerald-500/[0.09]',
    initialDesc: '数与代数、整式方程、平面几何',
    tree: mathTree,
    defaultNodeId: mathTree[0]?.children?.[0]?.children?.[0]?.children?.[0]?.id || mathTree[0]?.id
  },
  {
    id: 'english',
    name: '英语',
    shortName: '英语',
    icon: Languages,
    gradient: 'bg-gradient-to-r from-sky-500 to-blue-600',
    solidBg: 'bg-sky-600',
    shadow: 'shadow-md shadow-sky-500/25',
    softBg: 'bg-sky-50/90 dark:bg-sky-500/15',
    softBorder: 'border-sky-200/80 dark:border-sky-500/30',
    softText: 'text-sky-700 dark:text-sky-300',
    badge: 'bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
    iconBg: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400',
    ring: 'focus:ring-sky-500/25 focus:border-sky-400 dark:focus:border-sky-500',
    ambientGlow: 'from-sky-500/[0.06] via-transparent to-transparent dark:from-sky-500/[0.09]',
    initialDesc: '国际音标、词汇词性、句型时态',
    tree: englishTree,
    defaultNodeId: englishTree[0]?.children?.[0]?.children?.[0]?.children?.[0]?.id || englishTree[0]?.id
  },
  {
    id: 'science',
    name: '科学',
    shortName: '科学',
    icon: Atom,
    gradient: 'bg-gradient-to-r from-amber-500 to-orange-500',
    solidBg: 'bg-amber-500',
    shadow: 'shadow-md shadow-amber-500/25',
    softBg: 'bg-amber-50/90 dark:bg-amber-500/15',
    softBorder: 'border-amber-200/80 dark:border-amber-500/30',
    softText: 'text-amber-700 dark:text-amber-300',
    badge: 'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
    ring: 'focus:ring-amber-500/25 focus:border-amber-400 dark:focus:border-amber-500',
    ambientGlow: 'from-amber-500/[0.06] via-transparent to-transparent dark:from-amber-500/[0.09]',
    initialDesc: '物质科学、生命科学、地球宇宙',
    tree: scienceTree,
    defaultNodeId: scienceTree[0]?.children?.[0]?.children?.[0]?.children?.[0]?.id || scienceTree[0]?.id
  },
  {
    id: 'morality',
    name: '道德与法治',
    shortName: '道法',
    icon: BookMarked,
    gradient: 'bg-gradient-to-r from-rose-500 to-pink-600',
    solidBg: 'bg-rose-600',
    shadow: 'shadow-md shadow-rose-500/25',
    softBg: 'bg-rose-50/90 dark:bg-rose-500/15',
    softBorder: 'border-rose-200/80 dark:border-rose-500/30',
    softText: 'text-rose-700 dark:text-rose-300',
    badge: 'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
    iconBg: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400',
    ring: 'focus:ring-rose-500/25 focus:border-rose-400 dark:focus:border-rose-500',
    ambientGlow: 'from-rose-500/[0.06] via-transparent to-transparent dark:from-rose-500/[0.09]',
    initialDesc: '心理健康、法律常识、国情国策',
    tree: moralityTree,
    defaultNodeId: moralityTree[0]?.children?.[0]?.children?.[0]?.children?.[0]?.id || moralityTree[0]?.id
  }
];

function getPathToNode(nodeId: string): string[] {
  const path: string[] = [];
  let curr = idToNodeMap[nodeId];
  while (curr) {
    path.unshift(curr.id);
    curr = nodeParentMap[curr.id];
  }
  return path;
}

function getSubjectOfNode(nodeId: string): SubjectId {
  let curr = idToNodeMap[nodeId];
  while (curr) {
    if (curr.id.startsWith('01')) return 'chinese';
    if (curr.id.startsWith('02')) return 'math';
    if (curr.id.startsWith('03')) return 'english';
    if (curr.id.startsWith('04') || curr.id.startsWith('05')) return 'science';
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
}

function isFuzzyMatched(text: string, query: string): boolean {
  if (!query) return true;
  const cleanText = text.toLowerCase().trim();
  const cleanQuery = query.toLowerCase().trim();
  if (cleanText.includes(cleanQuery)) return true;

  let tIdx = 0;
  let qIdx = 0;
  while (tIdx < cleanText.length && qIdx < cleanQuery.length) {
    if (cleanText[tIdx] === cleanQuery[qIdx]) {
      qIdx++;
    }
    tIdx++;
  }
  return qIdx === cleanQuery.length;
}

function getColHeader(idx: number): { level: string; title: string } {
  switch (idx) {
    case 0:
      return { level: 'L1', title: '主大纲范畴' };
    case 1:
      return { level: 'L2', title: '子级大纲' };
    case 2:
      return { level: 'L3', title: '考纲知识点' };
    case 3:
      return { level: 'L4', title: '细分考察点' };
    default:
      return { level: `L${idx + 1}`, title: '知识延展层' };
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('chinese');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copyToast, setCopyToast] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const initialNodeId = SUBJECTS[0].defaultNodeId;
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(initialNodeId);
  const [columnPath, setColumnPath] = useState<string[]>(() =>
    initialNodeId ? getPathToNode(initialNodeId) : []
  );

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const columnsScrollRef = useRef<HTMLDivElement>(null);

  const activeSubject = useMemo(
    () => SUBJECTS.find(s => s.id === activeSubjectId) || SUBJECTS[0],
    [activeSubjectId]
  );

  const selectedNode = selectedNodeId ? idToNodeMap[selectedNodeId] : null;
  const selectedIsLeaf = selectedNode ? !selectedNode.children || selectedNode.children.length === 0 : false;

  const breadcrumbNodes = useMemo(() => {
    if (!selectedNodeId) return [];
    return getPathToNode(selectedNodeId)
      .map(id => idToNodeMap[id])
      .filter(Boolean);
  }, [selectedNodeId]);

  const handleSubjectSwitch = (subjId: SubjectId) => {
    setActiveSubjectId(subjId);
    const chosen = SUBJECTS.find(s => s.id === subjId) || SUBJECTS[0];
    const startNodeId = chosen.defaultNodeId;
    setSelectedNodeId(startNodeId);
    setColumnPath(startNodeId ? getPathToNode(startNodeId) : []);
    setMobileMenuOpen(false);
  };

  const handleSelectNode = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setColumnPath(getPathToNode(nodeId));
  };

  const handleCopyText = async (text: string, key: string, e?: ReactMouseEvent) => {
    if (e) e.stopPropagation();
    const cleanText = text.trim();
    if (!cleanText) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(cleanText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = cleanText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedKey(key);
      setCopyToast(cleanText);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedKey(null);
        setCopyToast(null);
      }, 1800);
    } catch {
      // Ignore clipboard permission errors silently
    }
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleSelectSearchResult = (nodeId: string) => {
    const sub = getSubjectOfNode(nodeId);
    setActiveSubjectId(sub);
    setColumnPath(getPathToNode(nodeId));
    setSelectedNodeId(nodeId);
    setSearchQuery('');
    setIsSearchFocused(false);
    setMobileMenuOpen(false);
  };

  // Subject statistics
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

  // Cross-subject fuzzy search
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const results: { node: TreeNode; subjectId: SubjectId; breadcrumb: string[] }[] = [];

    function traverse(node: TreeNode, subId: SubjectId) {
      if (results.length >= 12) return;
      const matchName = isFuzzyMatched(node.nr || node.name || '', searchQuery);
      if (matchName) {
        results.push({
          node,
          subjectId: subId,
          breadcrumb: getBreadcrumb(node.id)
        });
      }
      if (node.children) {
        for (const child of node.children) {
          if (results.length >= 12) break;
          traverse(child, subId);
        }
      }
    }

    chineseTree.forEach(root => traverse(root, 'chinese'));
    mathTree.forEach(root => traverse(root, 'math'));
    englishTree.forEach(root => traverse(root, 'english'));
    scienceTree.forEach(root => traverse(root, 'science'));
    moralityTree.forEach(root => traverse(root, 'morality'));

    return results;
  }, [searchQuery]);

  // Build Finder columns
  const columnsToRender = useMemo(() => {
    const cols: { parentId: string | null; nodes: TreeNode[]; selectedId: string | null }[] = [];
    const roots = activeSubject.tree;
    const fullPath = selectedNodeId ? getPathToNode(selectedNodeId) : [];

    cols.push({
      parentId: null,
      nodes: roots,
      selectedId: fullPath.length > 0 ? fullPath[0] : null
    });

    for (let i = 0; i < fullPath.length; i++) {
      const nodeId = fullPath[i];
      const node = idToNodeMap[nodeId];
      if (node && node.children && node.children.length > 0) {
        cols.push({
          parentId: nodeId,
          nodes: node.children,
          selectedId: i + 1 < fullPath.length ? fullPath[i + 1] : null
        });
      }
    }

    return cols;
  }, [selectedNodeId, activeSubject]);

  // Sync dark mode class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Keyboard shortcuts: Cmd/Ctrl+K or '/' focuses search, Escape clears/blurs
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        setSearchQuery('');
        setIsSearchFocused(false);
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close search dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Smooth auto-scroll Finder canvas to the rightmost column when drilling deeper
  useEffect(() => {
    const el = columnsScrollRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      el.scrollTo({
        left: el.scrollWidth,
        behavior: 'smooth'
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [columnsToRender.length, selectedNodeId]);

  const ActiveSubjectIcon = activeSubject.icon;

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 select-none">
      {/* Mobile / Tablet Header */}
      <header className="lg:hidden flex-shrink-0 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md z-20">
        <div className="px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-white ${activeSubject.gradient} ${activeSubject.shadow}`}>
              <ActiveSubjectIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white truncate">
                知识图谱浏览器
              </h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                K-12 多学科考纲视图
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="切换明暗主题"
              className="p-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(v => !v)}
              aria-label="展开搜索与学科面板"
              className="p-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Horizontal subject pills on mobile */}
        <div className="px-4 pb-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {SUBJECTS.map(subj => {
            const isActive = activeSubjectId === subj.id;
            const Icon = subj.icon;
            return (
              <button
                key={subj.id}
                onClick={() => handleSubjectSwitch(subj.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? `${subj.gradient} text-white ${subj.shadow}`
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{subj.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile expandable search */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-slate-200/80 dark:border-slate-800/80 px-4 py-3 bg-slate-50/90 dark:bg-slate-900/95"
            >
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="跨科目搜索知识点..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className={`w-full pl-9 pr-8 py-2 rounded-xl text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${activeSubject.ring}`}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              {searchQuery && (
                <div className="mt-2 max-h-60 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 divide-y divide-slate-100 dark:divide-slate-800/70">
                  {searchResults.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-400">未找到匹配的知识点</div>
                  ) : (
                    searchResults.map(({ node, subjectId, breadcrumb }) => {
                      const sub = SUBJECTS.find(s => s.id === subjectId);
                      return (
                        <button
                          key={node.id}
                          onClick={() => handleSelectSearchResult(node.id)}
                          className="w-full text-left px-3 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                              {node.nr || node.name}
                            </span>
                            <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md border flex-shrink-0 ${sub?.badge}`}>
                              {sub?.shortName}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                            {breadcrumb.join(' / ')}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Desktop Sidebar */}
        <aside className="w-80 hidden lg:flex flex-col flex-shrink-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/70 backdrop-blur-xl z-20">
          {/* Brand Header & Theme Toggle */}
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white transition-all duration-300 ${activeSubject.gradient} ${activeSubject.shadow}`}>
                <ActiveSubjectIcon className="w-[18px] h-[18px]" />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
                  知识图谱浏览器
                </h1>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  K-12 学科考纲导航
                </p>
              </div>
            </div>

            <button
              onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
              title={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
              className="w-8 h-8 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/60 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Real-time Fuzzy Search */}
          <div ref={searchContainerRef} className="px-4 py-3.5 border-b border-slate-100 dark:border-slate-800/80 relative">
            <div className="relative group">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-slate-600 dark:group-focus-within:text-slate-300 transition-colors" />
              <input
                ref={searchInputRef}
                id="search-input"
                type="text"
                placeholder="跨科目检索知识点..."
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);
                }}
                className={`w-full pl-9 pr-14 py-2 rounded-xl text-xs bg-slate-100/80 dark:bg-slate-950/80 border border-slate-200/70 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-950 focus:outline-none focus:ring-2 transition-all ${activeSubject.ring}`}
              />
              {searchQuery ? (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono font-medium text-slate-400 dark:text-slate-500 bg-white/90 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700/80 rounded-md shadow-2xs pointer-events-none">
                  ⌘K
                </kbd>
              )}
            </div>

            {/* Search Dropdown */}
            <AnimatePresence>
              {isSearchFocused && searchQuery.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-4 right-4 top-full mt-1.5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-slate-900/10 dark:shadow-black/40 z-30 overflow-hidden"
                >
                  <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-950/50">
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-slate-400" />
                      匹配结果
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                      {searchResults.length} 项
                    </span>
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70">
                    {searchResults.length === 0 ? (
                      <div className="px-4 py-8 text-center">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          未搜寻到相关知识点
                        </p>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                          可尝试更简短的关键词，如“拼音”“函数”“时态”
                        </p>
                      </div>
                    ) : (
                      searchResults.map(({ node, subjectId, breadcrumb }) => {
                        const associatedSub = SUBJECTS.find(s => s.id === subjectId);
                        return (
                          <button
                            key={node.id}
                            onClick={() => handleSelectSearchResult(node.id)}
                            className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors flex flex-col gap-1 cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-xs text-slate-800 dark:text-slate-100 truncate">
                                {node.nr || node.name}
                              </span>
                              <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md border flex-shrink-0 ${associatedSub?.badge}`}>
                                {associatedSub?.shortName}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center flex-wrap gap-0.5 leading-snug">
                              {breadcrumb.map((crumb, idx) => (
                                <span key={idx} className="flex items-center">
                                  {idx > 0 && <ChevronRight className="w-2.5 h-2.5 mx-0.5 opacity-50" />}
                                  <span className={idx === breadcrumb.length - 1 ? 'text-slate-600 dark:text-slate-300 font-medium' : ''}>
                                    {crumb}
                                  </span>
                                </span>
                              ))}
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Subject List */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div className="flex items-center justify-between px-1 mb-2.5">
              <span className="text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                学科大纲
              </span>
              <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                {SUBJECTS.length} 学科
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {SUBJECTS.map(subj => {
                const isActive = activeSubjectId === subj.id;
                const IconComponent = subj.icon;
                return (
                  <button
                    key={subj.id}
                    id={`subject-tab-${subj.id}`}
                    onClick={() => handleSubjectSwitch(subj.id)}
                    className={`group w-full text-left p-3 rounded-2xl transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? `${subj.gradient} text-white border-transparent ${subj.shadow}`
                        : 'bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200 border-slate-200/70 dark:border-slate-800/80 hover:border-slate-300/80 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                          isActive ? 'bg-white/20 text-white' : subj.iconBg
                        }`}
                      >
                        <IconComponent className="w-[18px] h-[18px]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-semibold truncate">
                            {subj.name}
                          </span>
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full flex-shrink-0 ${
                              isActive
                                ? 'bg-white/20 text-white font-medium'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {subj.tree.length} 类
                          </span>
                        </div>
                        <p
                          className={`text-[11px] truncate mt-0.5 ${
                            isActive ? 'text-white/80' : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {subj.initialDesc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Subject Stats Footer */}
          <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/40">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800/80 px-2.5 py-2 text-center">
                <div className="text-sm font-bold font-mono text-slate-800 dark:text-slate-100">
                  {stats.totalNodes}
                </div>
                <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                  总知识点
                </div>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800/80 px-2.5 py-2 text-center">
                <div className="text-sm font-bold font-mono text-slate-800 dark:text-slate-100">
                  {stats.leafNodes}
                </div>
                <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                  细分考点
                </div>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800/80 px-2.5 py-2 text-center">
                <div className="text-sm font-bold font-mono text-slate-800 dark:text-slate-100">
                  {stats.maxDepth}
                </div>
                <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                  最大层级
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Core Finder Multi-Column Canvas */}
        <main className="flex-1 flex flex-col overflow-hidden min-w-0 relative bg-slate-50 dark:bg-slate-950">
          {/* Subtle Ambient Subject Glow */}
          <div
            className={`pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b ${activeSubject.ambientGlow} transition-all duration-500`}
          />

          {/* Interactive Breadcrumb Header */}
          <div className="relative z-10 px-5 py-3 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/70 backdrop-blur-md flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 min-w-0 overflow-x-auto no-scrollbar">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border flex-shrink-0 ${activeSubject.badge}`}
              >
                <ActiveSubjectIcon className="w-3.5 h-3.5" />
                {activeSubject.name}
              </span>

              {breadcrumbNodes.length > 0 ? (
                <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs min-w-0">
                  {breadcrumbNodes.map((node, idx) => {
                    const isLast = idx === breadcrumbNodes.length - 1;
                    return (
                      <span key={node.id} className="flex items-center gap-1 flex-shrink-0">
                        <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600" />
                        <button
                          onClick={() => handleSelectNode(node.id)}
                          className={`px-1.5 py-0.5 rounded-md transition-colors cursor-pointer ${
                            isLast
                              ? `font-semibold ${activeSubject.softText} ${activeSubject.softBg}`
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {node.nr || node.name}
                        </button>
                      </span>
                    );
                  })}
                </nav>
              ) : (
                <span className="text-xs text-slate-400">请选择知识点</span>
              )}
            </div>

            <div className="flex items-center gap-2.5 text-[11px] font-mono text-slate-400 dark:text-slate-500 flex-shrink-0">
              {selectedNode && (
                <button
                  onClick={e =>
                    handleCopyText(
                      selectedNode.nr || selectedNode.name || '',
                      `breadcrumb-${selectedNode.id}`,
                      e
                    )
                  }
                  title="复制当前节点名称"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors font-sans font-medium cursor-pointer"
                >
                  {copiedKey === `breadcrumb-${selectedNode.id}` ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">已复制</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>复制名称</span>
                    </>
                  )}
                </button>
              )}
              <span className="hidden sm:flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" />
                第 {breadcrumbNodes.length || 1} 级
              </span>
              <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
              <span className="hidden sm:flex items-center gap-1">
                <GitBranch className="w-3.5 h-3.5" />
                {selectedNode?.children?.length ? `${selectedNode.children.length} 个子项` : '叶子考点'}
              </span>
            </div>
          </div>

          {/* Horizontal Finder Columns Viewport */}
          <div
            ref={columnsScrollRef}
            className="flex-1 overflow-x-auto overflow-y-hidden p-5 finder-canvas-bg relative"
          >
            <div
              className="flex gap-4 items-stretch h-full min-w-max pr-6"
              id="finder-columns-container"
            >
              <AnimatePresence initial={false}>
                {columnsToRender.map((col, colIdx) => {
                  const header = getColHeader(colIdx);
                  return (
                    <motion.section
                      key={`${activeSubjectId}-col-${colIdx}-${col.parentId || 'root'}`}
                      id={`finder-column-${colIdx}`}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="w-72 rounded-2xl border border-slate-200/80 dark:border-slate-800/90 bg-white/95 dark:bg-slate-900/85 backdrop-blur-sm flex flex-col flex-shrink-0 overflow-hidden shadow-sm shadow-slate-900/[0.03] dark:shadow-black/25"
                    >
                      {/* Column Header */}
                      <div className="px-3.5 py-3 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/70 dark:bg-slate-900/90">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md border ${activeSubject.badge}`}
                          >
                            {header.level}
                          </span>
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">
                            {header.title}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono font-medium text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                          {col.nodes.length}
                        </span>
                      </div>

                      {/* Column Nodes List */}
                      <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-1">
                        {col.nodes.map(node => {
                          const isNodeSelected = selectedNodeId === node.id;
                          const isNodeInPath = columnPath[colIdx] === node.id;
                          const childCount = node.children?.length || 0;
                          const hasChildren = childCount > 0;
                          const nodeLabel = node.nr || node.name || '';
                          const isCopied = copiedKey === `col-${node.id}`;

                          return (
                            <div
                              key={node.id}
                              id={`finder-node-${node.id}`}
                              role="button"
                              tabIndex={0}
                              onClick={() => {
                                setSelectedNodeId(node.id);
                                const prePath = columnPath.slice(0, colIdx);
                                setColumnPath([...prePath, node.id]);
                              }}
                              onKeyDown={e => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setSelectedNodeId(node.id);
                                  const prePath = columnPath.slice(0, colIdx);
                                  setColumnPath([...prePath, node.id]);
                                }
                              }}
                              title={nodeLabel}
                              className={`group w-full text-left px-3 py-2.5 rounded-xl text-[13px] flex items-center justify-between gap-2 cursor-pointer transition-all duration-150 border ${
                                isNodeSelected
                                  ? `${activeSubject.gradient} text-white border-transparent font-semibold ${activeSubject.shadow}`
                                  : isNodeInPath
                                    ? `${activeSubject.softBg} ${activeSubject.softBorder} ${activeSubject.softText} font-semibold`
                                    : 'border-transparent text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              <span className="min-w-0 flex items-center gap-2.5 flex-1">
                                {hasChildren ? (
                                  isNodeInPath ? (
                                    <FolderOpen
                                      className={`w-4 h-4 flex-shrink-0 ${
                                        isNodeSelected ? 'text-white' : 'text-amber-500 dark:text-amber-400'
                                      }`}
                                    />
                                  ) : (
                                    <Folder
                                      className={`w-4 h-4 flex-shrink-0 ${
                                        isNodeSelected
                                          ? 'text-white'
                                          : 'text-amber-400/90 dark:text-amber-500/80 group-hover:text-amber-500'
                                      }`}
                                    />
                                  )
                                ) : (
                                  <FileText
                                    className={`w-3.5 h-3.5 flex-shrink-0 ${
                                      isNodeSelected
                                        ? 'text-white/90'
                                        : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-500 dark:group-hover:text-slate-400'
                                    }`}
                                  />
                                )}
                                <span className="truncate leading-snug">
                                  {nodeLabel}
                                </span>
                              </span>

                              <span className="flex items-center gap-1 flex-shrink-0">
                                <button
                                  type="button"
                                  onClick={e => handleCopyText(nodeLabel, `col-${node.id}`, e)}
                                  title={`复制“${nodeLabel}”`}
                                  aria-label={`复制 ${nodeLabel}`}
                                  className={`p-1 rounded-lg transition-all cursor-pointer ${
                                    isCopied
                                      ? isNodeSelected
                                        ? 'bg-white/25 text-white opacity-100'
                                        : 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 opacity-100'
                                      : isNodeSelected
                                        ? 'opacity-75 hover:opacity-100 hover:bg-white/20 text-white'
                                        : 'opacity-0 group-hover:opacity-100 focus:opacity-100 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700/70'
                                  }`}
                                >
                                  {isCopied ? (
                                    <Check className="w-3.5 h-3.5" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>

                                {hasChildren && (
                                  <>
                                    <span
                                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                                        isNodeSelected
                                          ? 'bg-white/20 text-white'
                                          : isNodeInPath
                                            ? 'bg-white/70 dark:bg-slate-900/50 text-current opacity-80'
                                            : 'text-slate-400 dark:text-slate-500 group-hover:bg-slate-200/60 dark:group-hover:bg-slate-700/60'
                                      }`}
                                    >
                                      {childCount}
                                    </span>
                                    <ChevronRight
                                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                                        isNodeSelected
                                          ? 'text-white/90 translate-x-0.5'
                                          : 'text-slate-400/70 group-hover:translate-x-0.5'
                                      }`}
                                    />
                                  </>
                                )}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </motion.section>
                  );
                })}
              </AnimatePresence>

              {/* Finder Leaf Inspector Column */}
              {selectedNode && selectedIsLeaf && (
                <motion.aside
                  key={`inspector-${selectedNode.id}`}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="w-80 rounded-2xl border border-slate-200/80 dark:border-slate-800/90 bg-white/95 dark:bg-slate-900/85 backdrop-blur-sm flex flex-col flex-shrink-0 overflow-hidden shadow-sm shadow-slate-900/[0.03] dark:shadow-black/25"
                >
                  <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/90 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-slate-400" />
                      考点信息
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${activeSubject.badge}`}>
                      叶子考点
                    </span>
                  </div>

                  <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
                    {/* Hero Card */}
                    <div className="flex flex-col items-center text-center pt-2">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-3.5 ${activeSubject.gradient} ${activeSubject.shadow}`}>
                        <FileText className="w-6 h-6" />
                      </div>
                      <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug select-text">
                        {selectedNode.nr || selectedNode.name}
                      </h2>
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                        {activeSubject.name} · 第 {breadcrumbNodes.length} 级知识点
                      </p>
                      <button
                        type="button"
                        onClick={e =>
                          handleCopyText(
                            selectedNode.nr || selectedNode.name || '',
                            `inspector-${selectedNode.id}`,
                            e
                          )
                        }
                        className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedKey === `inspector-${selectedNode.id}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-emerald-600 dark:text-emerald-400">已复制节点名称</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>复制节点名称</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Metadata list */}
                    <div className="rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/50 divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
                      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <span className="text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                          <Hash className="w-3.5 h-3.5" />
                          节点编号
                        </span>
                        <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                          {selectedNode.id}
                        </span>
                      </div>
                      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <span className="text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5" />
                          所属学科
                        </span>
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {activeSubject.name}
                        </span>
                      </div>
                      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <span className="text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                          <GitBranch className="w-3.5 h-3.5" />
                          上级分类
                        </span>
                        <span className="font-medium text-slate-700 dark:text-slate-300 truncate max-w-[150px]">
                          {nodeParentMap[selectedNode.id]?.nr || nodeParentMap[selectedNode.id]?.name || '根节点'}
                        </span>
                      </div>
                    </div>

                    {/* Full Hierarchy Path */}
                    <div>
                      <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                        完整知识链路
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {breadcrumbNodes.map((crumb, idx) => {
                          const isCurrent = crumb.id === selectedNode.id;
                          const crumbLabel = crumb.nr || crumb.name || '';
                          const isCrumbCopied = copiedKey === `chain-${crumb.id}`;
                          return (
                            <div
                              key={crumb.id}
                              role="button"
                              tabIndex={0}
                              onClick={() => handleSelectNode(crumb.id)}
                              onKeyDown={e => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handleSelectNode(crumb.id);
                                }
                              }}
                              className={`group w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer border ${
                                isCurrent
                                  ? `${activeSubject.softBg} ${activeSubject.softBorder} ${activeSubject.softText} font-semibold`
                                  : 'border-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/70 text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              <span className="min-w-0 flex items-center gap-2">
                                <span className="text-[10px] font-mono opacity-60 w-5 flex-shrink-0">
                                  L{idx + 1}
                                </span>
                                <span className="truncate">{crumbLabel}</span>
                              </span>
                              <button
                                type="button"
                                onClick={e => handleCopyText(crumbLabel, `chain-${crumb.id}`, e)}
                                title={`复制“${crumbLabel}”`}
                                aria-label={`复制 ${crumbLabel}`}
                                className={`p-1 rounded-md transition-all flex-shrink-0 cursor-pointer ${
                                  isCrumbCopied
                                    ? 'text-emerald-600 dark:text-emerald-400 opacity-100'
                                    : 'opacity-0 group-hover:opacity-100 focus:opacity-100 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700/60'
                                }`}
                              >
                                {isCrumbCopied ? (
                                  <Check className="w-3 h-3" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.aside>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Floating Copy Toast */}
      <AnimatePresence>
        {copyToast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/95 dark:bg-slate-100/95 text-white dark:text-slate-900 text-xs font-medium shadow-xl shadow-slate-900/20 backdrop-blur-md">
              <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600 flex-shrink-0" />
              <span className="max-w-xs truncate">已复制：{copyToast}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
