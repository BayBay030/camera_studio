/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ArrowDown,
  Bookmark,
  Check,
  Film,
  Maximize2,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { CameraBasicsSection } from './components/CameraBasicsSection';
import {
  AspectRatioOption,
  ComposerDrawer,
  ComposerItem,
} from './components/ComposerDrawer';
import { CopyButton } from './components/CopyButton';
import { FlapNumber } from './components/FlapNumber';
import { FocalLengthLab } from './components/FocalLengthLab';
import { HighTensionShowcase } from './components/HighTensionShowcase';
import { LeftAnchorNav } from './components/LeftAnchorNav';
import { PresetLightbox } from './components/PresetLightbox';
import { PromptRefModal } from './components/PromptRefModal';
import { ScrollProgress, usePointerLight, useScrollReveal } from './components/ScrollMotion';
import { PromptVisualRef } from './components/PromptVisualRef';
import {
  CAMERA_PROMPTS,
  CameraPromptItem,
  CATEGORY_OPTIONS,
  FORMULA_TEMPLATES,
  MOVEMENT_DIAGRAM_PATH,
  MOVEMENT_KNOWLEDGE,
  PromptCategory,
  STYLE_PRESETS,
  StylePreset,
  USE_CASE_OPTIONS,
  UseCaseType,
} from './data/cameraPrompts';

const STORAGE_FAVORITES_KEY = 'framecraft_favorites_v1';
const STORAGE_COMPOSER_KEY = 'framecraft_composer_v1';
const STORAGE_PREFIX_KEY = 'framecraft_prefix_v1';

const ASPECT_OPTIONS: { value: AspectRatioOption; label: string }[] = [
  { value: 'none', label: '無比例後綴' },
  { value: '--ar 2.39:1', label: '--ar 2.39:1' },
  { value: '--ar 16:9', label: '--ar 16:9' },
  { value: '--ar 9:16', label: '--ar 9:16' },
  { value: '--ar 4:5', label: '--ar 4:5' },
];

const LIBRARY_SUBGROUPS: {
  id: PromptCategory;
  code: string;
  titleZh: string;
  subtitleEn: string;
}[] = [
  { id: 'lenses', code: '3.1', titleZh: '鏡頭焦段與光學特性', subtitleEn: 'Lenses & Optical Character' },
  { id: 'cameras', code: '3.2', titleZh: '攝影機身與底片規格', subtitleEn: 'Cameras & Film Stocks' },
  { id: 'movement', code: '3.3', titleZh: '運鏡軌跡與視角調度', subtitleEn: 'Camera Movement & Framing' },
  { id: 'lighting', code: '3.4', titleZh: '片場布光與電影色調', subtitleEn: 'Lighting & Color Grading' },
  { id: 'mvfx', code: '3.5', titleZh: 'MV 實驗特效與質感濾鏡', subtitleEn: 'MV Effects & Analog Filters' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | PromptCategory | 'favorites'>('all');
  const [selectedUseCase, setSelectedUseCase] = useState<'all' | UseCaseType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedPresetImgs, setFailedPresetImgs] = useState<Record<string, boolean>>({});

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FAVORITES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [composerItems, setComposerItems] = useState<ComposerItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COMPOSER_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage error
    }
    return [
      {
        id: 'lens-35mm-anamorphic',
        titleZh: '35mm 變形寬銀幕鏡頭',
        promptEn: 'shot on 35mm anamorphic lens, f/1.8, oval bokeh, subtle horizontal lens flare',
        categoryLabel: '鏡頭焦段',
      },
      {
        id: 'cam-kodak-500t',
        titleZh: 'Kodak Vision3 500T 電影底片',
        promptEn: 'Kodak Vision3 500T 5219 35mm film stock, tungsten balanced, rich shadow density, fine analog film grain',
        categoryLabel: '機身底片',
      },
      {
        id: 'light-volumetric-rays',
        titleZh: '煙霧體積光束（God Rays）',
        promptEn: 'volumetric god rays piercing through atmospheric theatrical haze, dusty light beams, dramatic backlit depth',
        categoryLabel: '光影色調',
      },
    ];
  });

  const [customPrefix, setCustomPrefix] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_PREFIX_KEY) || '';
    } catch {
      return '';
    }
  });

  const [aspectSuffix, setAspectSuffix] = useState<AspectRatioOption>('none');
  const [composerOpen, setComposerOpen] = useState(false);
  useScrollReveal();
  usePointerLight();
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 700], [0, 110]);
  const [lightboxPreset, setLightboxPreset] = useState<StylePreset | null>(null);
  const [inspectPromptItem, setInspectPromptItem] = useState<CameraPromptItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [ensureBasicsBothSignal, setEnsureBasicsBothSignal] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPOSER_KEY, JSON.stringify(composerItems));
    } catch {
      // ignore
    }
  }, [composerItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PREFIX_KEY, customPrefix);
    } catch {
      // ignore
    }
  }, [customPrefix]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const categoryPriority: Record<string, number> = {
    'Shot Size 景別': 1,
    'Camera Angle': 2,
    高張力構圖: 3,
    鏡頭焦段: 4,
    運鏡角度: 5,
    機身底片: 6,
    光影色調: 7,
    'MV 特效': 8,
    大師套組: 9,
  };

  const toggleComposerItem = (item: ComposerItem) => {
    setComposerItems((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        return prev.filter((i) => i.id !== item.id);
      }
      showToast(`已加入組合盒：${item.titleZh}`);
      return [...prev, item].sort(
        (a, b) => (categoryPriority[a.categoryLabel] ?? 99) - (categoryPriority[b.categoryLabel] ?? 99),
      );
    });
  };

  const moveComposerItem = (index: number, direction: -1 | 1) => {
    setComposerItems((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const applyPresetToComposer = (preset: StylePreset) => {
    setComposerItems([
      {
        id: preset.id,
        titleZh: preset.titleZh,
        promptEn: preset.promptEn,
        categoryLabel: '大師套組',
      },
    ]);
    setComposerOpen(true);
    showToast(`已載入套組至組合盒：${preset.titleZh}`);
  };

  const loadStarterCombo = (type: 'mv' | 'portrait' | 'cyber') => {
    const idsByType: Record<'mv' | 'portrait' | 'cyber', string[]> = {
      mv: ['lens-35mm-anamorphic', 'mov-low-angle-hero', 'cam-kodak-500t', 'fx-pro-mist', 'fx-239-letterbox'],
      portrait: ['lens-85mm-prime', 'mov-ecu-eyes', 'cam-kodak-portra-400', 'light-soft-window'],
      cyber: ['lens-14mm-ultrawide', 'mov-dutch-tilt', 'cam-red-vraptor', 'light-bicolor-split', 'fx-step-printing'],
    };
    const selected = idsByType[type]
      .map((id) => CAMERA_PROMPTS.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map((p) => ({
        id: p.id,
        titleZh: p.titleZh,
        promptEn: p.promptEn,
        categoryLabel: p.categoryLabel,
      }));
    setComposerItems(selected);
    showToast('已載入推薦鏡頭組合');
  };

  const combinedPrompt = useMemo(() => {
    const parts: string[] = [];
    if (customPrefix.trim()) parts.push(customPrefix.trim().replace(/,\s*$/, ''));
    composerItems.forEach((item) => {
      parts.push(item.promptEn.trim());
    });
    const base = parts.join(', ');
    if (!base) return '';
    return aspectSuffix !== 'none' ? `${base} ${aspectSuffix}` : base;
  }, [customPrefix, composerItems, aspectSuffix]);

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAMERA_PROMPTS.filter((item) => {
      if (selectedCategory === 'favorites' && !favorites.includes(item.id)) return false;
      if (selectedCategory !== 'all' && selectedCategory !== 'favorites' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedUseCase !== 'all' && !item.useCases.includes(selectedUseCase)) {
        return false;
      }
      if (!q) return true;
      return (
        item.titleZh.toLowerCase().includes(q) ||
        item.descZh.toLowerCase().includes(q) ||
        item.promptEn.toLowerCase().includes(q) ||
        item.pairingTipZh.toLowerCase().includes(q) ||
        item.specTag.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, selectedUseCase, searchQuery, favorites]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedUseCase('all');
    setSearchQuery('');
  };

  const groupedFilteredPrompts = useMemo(() => {
    return LIBRARY_SUBGROUPS.map((group) => ({
      ...group,
      items: filteredPrompts.filter((item) => item.category === group.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredPrompts]);

  const handleJumpToLibrarySub = (anchorId: string, category: PromptCategory) => {
    const needsReset =
      (selectedCategory !== 'all' && selectedCategory !== category) ||
      selectedUseCase !== 'all' ||
      searchQuery.trim() !== '';

    if (needsReset) {
      setSelectedCategory('all');
      setSelectedUseCase('all');
      setSearchQuery('');
      window.setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToBasicsSub = (anchorId: string) => {
    setEnsureBasicsBothSignal((n) => n + 1);
    window.setTimeout(() => {
      document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-zinc-900 flex flex-col">
      <ScrollProgress />
      {/* Top Bar Contract: 3-zone, 1-row, gap-8 */}
      <header className="sticky top-0 z-40 h-16 bg-white/90 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 hover:text-[#9C4B1F] transition-colors"
          >
            FrameCraft
          </a>

          {/* Zone 2: 5 single-line navigation links */}
          <nav
            aria-label="主導覽"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
          >
            <a
              href="#camera-basics"
              className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              鏡位基礎
            </a>
            <a
              href="#focal-lab"
              className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              焦段實測
            </a>
            <a
              href="#library"
              className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              咒語清單
            </a>
            <a
              href="#composer"
              className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              組合工作台
            </a>
            <a
              href="#presets"
              className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              風格套組
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setComposerOpen(true)}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span className="tabular-nums">組合盒 ({composerItems.length})</span>
            </button>
          </div>
        </div>
      </header>

      <LeftAnchorNav
        onJumpToLibrarySub={handleJumpToLibrarySub}
        onJumpToBasicsSub={handleJumpToBasicsSub}
      />

      <main className="flex-1">
        {/* Hero Split-Screen: Clean Japanese Editorial Studio Aesthetic + Full-Width Ambient Light Video */}
        <section className="relative overflow-hidden bg-[#F3F3F5] border-b border-zinc-200">
          <motion.div
            style={{ y: heroBgY, scale: 1.18 }}
            className="absolute inset-0 pointer-events-none overflow-hidden will-change-transform"
            aria-hidden="true"
          >
            <video
              src="/assets/aistudio/69087-529804950_medium_30264786.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-50 brightness-95 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/50 to-white/80" />
          </motion.div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:pl-[112px] lg:pr-8 min-[1560px]:pl-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Column: Typographic hierarchy */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#9C4B1F] tracking-wide mb-4">
                  日系雜誌攝影棚筆記 · 靜態攝影 · MV 拍攝與電影感教學站
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-zinc-900 [text-wrap:balance]">
                  像翻閱攝影棚筆記般，精準複製每一組鏡頭語言
                </h1>
                <p className="mt-5 text-base text-zinc-600 leading-relaxed max-w-xl">
                  把片場常用的鏡頭焦段、運鏡機位、底片發色與光影調度整理為可隨時取用的英文專用咒語。每條詞條皆附簡易中文筆記與搭配建議，支援單條秒複製與自由組裝。
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#camera-basics"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>查看鏡位基礎區</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>
                  <a
                    href="#focal-lab"
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-medium text-zinc-700 hover:text-zinc-950 bg-zinc-100 hover:bg-zinc-200/70 border border-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    鏡頭焦段實測
                  </a>
                </div>
              </div>

              {/* Right Column: Full-height daylight Japanese studio anchor */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
                  {!heroImgFailed ? (
                    <img
                      src="/src/assets/images/hero_japanese_studio_1797102163779.jpg"
                      alt="明亮潔淨的日系白灰攝影棚空間，木桌上整齊擺放中畫幅相機、電影鏡頭箱與攝影筆記本"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-zinc-100 to-zinc-200">
                      <Film className="w-12 h-12 text-zinc-400 mb-3" />
                      <p className="font-mono text-sm text-zinc-600">
                        Studio Note · Daylight Medium Format & Cinema Lens Kit
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-white font-mono">
                    <span>North Window Daylight · Studio Note 01</span>
                    <span className="text-zinc-200">Medium Format & Prime Kit</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column summary strip below hero split */}
            <div className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tabular-nums">
                  {CAMERA_PROMPTS.length}
                </div>
                <div className="text-xs text-zinc-600 mt-1">
                  實戰鏡頭與光影英文詞條
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tabular-nums">
                  9 × 12
                </div>
                <div className="text-xs text-zinc-600 mt-1">
                  Shot Size 景別 · Camera Angle 圖鑑
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tabular-nums">
                  {STYLE_PRESETS.length} 組
                </div>
                <div className="text-xs text-zinc-600 mt-1">
                  導演與 MV 視覺風格範例
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#9C4B1F] tabular-nums">
                  1-Click
                </div>
                <div className="text-xs text-zinc-600 mt-1">
                  英文為主 · 附中文筆記一鍵複製
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 01: Foundational Camera Basics (Shot Size & Camera Angle) */}
        <CameraBasicsSection
          composerIds={composerItems.map((i) => i.id)}
          onAddToComposer={toggleComposerItem}
          onCopied={(title) => showToast(`已複製：${title}`)}
          ensureBothSignal={ensureBasicsBothSignal}
        />

        {/* Section 02: Interactive Focal Length Comparison Lab (BAY 3X3 Studio) */}
        <FocalLengthLab
          composerIds={composerItems.map((i) => i.id)}
          onAddToComposer={toggleComposerItem}
          onCopied={(title) => showToast(`已複製：${title}`)}
        />

        {/* Section 03: Full Camera & Cinematography Prompt Directory (Lens/Camera First) */}
        <section id="library" className="scroll-mt-16 py-16 border-b border-zinc-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:pl-[112px] lg:pr-8 min-[1560px]:pl-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <FlapNumber value="03" tone="light" />
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                    <span className="sr-only">03. </span>鏡頭專用咒語詳細清單
                  </h2>
                </div>
                <p className="text-sm text-zinc-600 mt-2">
                  鏡頭焦段與機位優先置頂；英文詞條可直接複製貼至 Midjourney、Runway、Kling、Sora 或 Flux，建議多組疊加使用。
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-600 tabular-nums">
                顯示 {filteredPrompts.length} / {CAMERA_PROMPTS.length} 項詞條
              </div>
            </div>

            {/* Search & Filter Toolbar */}
            <div className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
              <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
                {/* Search Input */}
                <div className="relative flex-1 max-w-xl">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜尋英文咒語、鏡頭型號或中文關鍵字（如 anamorphic、柔焦、16mm、仰拍）"
                    aria-label="搜尋鏡頭咒語"
                    className="w-full min-h-[42px] bg-[#FAFAFA] border border-zinc-300 rounded-lg pl-10 pr-10 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="清除搜尋"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/60 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Use Case Segmented Control */}
                <div className="flex items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 rounded-lg overflow-x-auto">
                  {USE_CASE_OPTIONS.map((uc) => {
                    const active = selectedUseCase === uc.id;
                    return (
                      <button
                        key={uc.id}
                        type="button"
                        onClick={() => setSelectedUseCase(uc.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-zinc-900 shadow-xs'
                            : 'text-zinc-600 hover:text-zinc-900'
                        }`}
                      >
                        {uc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {CATEGORY_OPTIONS.map((cat) => {
                  const active = selectedCategory === cat.id;
                  const count =
                    cat.id === 'all'
                      ? CAMERA_PROMPTS.length
                      : cat.id === 'favorites'
                        ? favorites.length
                        : CAMERA_PROMPTS.filter((p) => p.category === cat.id).length;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-zinc-900 text-white border-zinc-900 font-semibold'
                          : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-300 hover:text-zinc-950'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`font-mono tabular-nums ${
                          active ? 'text-zinc-300' : 'text-zinc-500'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prompt Cards Grid */}
            {filteredPrompts.length === 0 ? (
              <div className="border border-dashed border-zinc-300 rounded-2xl p-12 text-center bg-white">
                <p className="text-base font-medium text-zinc-900">
                  找不到符合條件的鏡頭咒語
                </p>
                <p className="text-sm text-zinc-600 mt-1.5">
                  {selectedCategory === 'favorites'
                    ? '你尚未收藏任何詞條，點擊卡片右上角書籤圖示即可加入收藏。'
                    : '試試看更換關鍵字或重設分類篩選條件。'}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>顯示全部咒語</span>
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                {groupedFilteredPrompts.map((group) => (
                  <div
                    key={group.id}
                    id={`lib-${group.id}`}
                    className="scroll-mt-24"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 mb-5 border-b border-zinc-200">
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span className="font-mono text-xs font-bold text-[#9C4B1F]">
                          {group.code}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-zinc-900 tracking-tight">
                          {group.titleZh}
                        </h3>
                        <span className="font-mono text-xs text-zinc-400">
                          {group.subtitleEn}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-zinc-500 tabular-nums shrink-0">
                        {group.items.length} 項詞條
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                      {group.items.map((item) => {
                        const isFavorited = favorites.includes(item.id);
                        const inComposer = composerItems.some((c) => c.id === item.id);

                        return (
                          <article
                            key={item.id}
                            className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors hover:border-zinc-300"
                          >
                            <div>
                              {/* Quiet unboxed metadata line + Bookmark button */}
                              <div className="flex items-center justify-between gap-3">
                                <div className="text-xs text-zinc-500 font-mono tabular-nums truncate">
                                  {item.categoryLabel} · {item.useCaseLabel} · {item.specTag}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => toggleFavorite(item.id)}
                                  aria-label={isFavorited ? `取消收藏 ${item.titleZh}` : `收藏 ${item.titleZh}`}
                                  className={`w-8 h-8 inline-flex items-center justify-center rounded-lg transition-colors shrink-0 cursor-pointer ${
                                    isFavorited
                                      ? 'text-[#9C4B1F] bg-[#FCF3EC]'
                                      : 'text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200/60'
                                  }`}
                                >
                                  <Bookmark
                                    className="w-4 h-4"
                                    fill={isFavorited ? 'currentColor' : 'none'}
                                  />
                                </button>
                              </div>

                              {/* Small Visual Reference Thumbnail */}
                              <div className="mt-3">
                                <PromptVisualRef
                                  item={item}
                                  onInspect={() => setInspectPromptItem(item)}
                                />
                              </div>

                              <h3 className="font-display text-lg font-semibold text-zinc-900 mt-3.5 tracking-tight">
                                {item.titleZh}
                              </h3>
                              <p className="text-sm text-zinc-600 leading-relaxed mt-1.5">
                                {item.descZh}
                              </p>

                              {/* Monospace English Prompt Box */}
                              <div className="mt-3.5 bg-white border border-zinc-200 rounded-lg p-3.5 font-mono text-[13px] leading-relaxed text-zinc-900 select-all">
                                <p className="line-clamp-3" title={item.promptEn}>
                                  {item.promptEn}
                                </p>
                              </div>

                              <p className="text-xs text-zinc-500 mt-3 leading-relaxed">
                                筆記建議：{item.pairingTipZh}
                              </p>
                            </div>

                            {/* Action Footer */}
                            <div className="flex items-center gap-2.5 pt-3 border-t border-zinc-200/80">
                              <CopyButton
                                text={item.promptEn}
                                label="一鍵複製"
                                variant="primary"
                                className="flex-1"
                                onCopied={() => showToast(`已複製：${item.titleZh}`)}
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  toggleComposerItem({
                                    id: item.id,
                                    titleZh: item.titleZh,
                                    promptEn: item.promptEn,
                                    categoryLabel: item.categoryLabel,
                                  })
                                }
                                className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                  inComposer
                                    ? 'bg-[#FCF3EC] text-[#853D17] border-[#E8C4AD]'
                                    : 'bg-white text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 border-zinc-300'
                                }`}
                              >
                                {inComposer ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 shrink-0" />
                                    <span>已在組合盒</span>
                                  </>
                                ) : (
                                  <>
                                    <Plus className="w-3.5 h-3.5 shrink-0" />
                                    <span>加入組合</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 04: Inline Prompt Composer Workbench */}
        <section id="composer" className="scroll-mt-16 py-16 border-b border-zinc-200 bg-[#F5F5F7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:pl-[112px] lg:pr-8 min-[1560px]:pl-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <FlapNumber value="04" tone="light" />
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                    <span className="sr-only">04. </span>咒語自由組合工作台
                  </h2>
                </div>
                <p className="text-sm text-zinc-600 mt-2 max-w-2xl">
                  預設依「Shot Size 景別 → Camera Angle → 鏡頭焦段 → 運鏡機位 → 底片與光影風格」排序串接，填上主體即可一鍵複製完整咒語。
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-zinc-500 mr-1">快速範本：</span>
                <button
                  type="button"
                  onClick={() => loadStarterCombo('mv')}
                  className="px-3 py-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 bg-zinc-100 hover:bg-zinc-200/80 border border-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  夜雨寬銀幕 MV
                </button>
                <button
                  type="button"
                  onClick={() => loadStarterCombo('portrait')}
                  className="px-3 py-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 bg-zinc-100 hover:bg-zinc-200/80 border border-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  窗光膠片人像
                </button>
                <button
                  type="button"
                  onClick={() => loadStarterCombo('cyber')}
                  className="px-3 py-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 bg-zinc-100 hover:bg-zinc-200/80 border border-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  雙色棚拍舞曲
                </button>
              </div>
            </div>

            <div className="composer-frame grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Subject Input & Selected Chips */}
              <div className="lg:col-span-6 bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-6 space-y-5">
                <div>
                  <label
                    htmlFor="inline-subject-input"
                    className="block text-xs font-medium text-zinc-700 mb-2"
                  >
                    1. 主體與場景描述（選填，建議英文）
                  </label>
                  <input
                    id="inline-subject-input"
                    type="text"
                    value={customPrefix}
                    onChange={(e) => setCustomPrefix(e.target.value)}
                    placeholder="例如：Asian rock vocalist singing in empty neon subway station"
                    className="w-full min-h-[42px] bg-white border border-zinc-300 rounded-lg px-3.5 py-2 text-sm font-mono text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-medium text-zinc-700">
                      2. 已選鏡頭參數（{composerItems.length} 項）
                    </span>
                    {composerItems.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setComposerItems([])}
                        className="text-xs text-zinc-600 hover:text-zinc-950 transition-colors cursor-pointer"
                      >
                        清空模組
                      </button>
                    )}
                  </div>

                  {composerItems.length === 0 ? (
                    <div className="border border-dashed border-zinc-300 rounded-xl p-6 text-center bg-white">
                      <p className="text-xs text-zinc-600">
                        目前未選取任何模組，可點右上角「快速範本」或於上方清單點擊「+ 加入組合」。
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {composerItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 bg-white border border-zinc-200 rounded-lg px-3.5 py-2.5"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-zinc-900 truncate">
                              {item.categoryLabel} · {item.titleZh}
                            </div>
                            <div className="text-xs font-mono text-zinc-500 truncate mt-0.5">
                              {item.promptEn}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setComposerItems((prev) => prev.filter((p) => p.id !== item.id))
                            }
                            aria-label={`移除 ${item.titleZh}`}
                            className="w-8 h-8 inline-flex items-center justify-center rounded-md text-zinc-400 hover:text-red-600 hover:bg-red-50 shrink-0 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Combined Output & One-Click Copy */}
              <div className="lg:col-span-6 bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-6 space-y-5">
                <div>
                  <span className="block text-xs font-medium text-zinc-700 mb-2">
                    3. 畫幅比例後綴（選填）
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ASPECT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setAspectSuffix(opt.value)}
                        className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          aspectSuffix === opt.value
                            ? 'bg-zinc-900 text-white border-zinc-900 font-semibold'
                            : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-400'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-zinc-700">
                      即時產出完整英文咒語
                    </span>
                    <span className="text-xs font-mono text-zinc-500 tabular-nums">
                      {combinedPrompt.length} chars
                    </span>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-4 font-mono text-xs leading-relaxed text-zinc-900 min-h-[140px] select-all">
                    {combinedPrompt || (
                      <span className="text-zinc-400">
                        請選擇鏡頭咒語模組或輸入主體描述，即可在此一鍵複製完整提示詞。
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setComposerOpen(true)}
                    className="text-xs text-zinc-600 hover:text-zinc-950 underline underline-offset-4 cursor-pointer"
                  >
                    展開順序調整抽屜
                  </button>
                  <CopyButton
                    text={combinedPrompt}
                    label="複製完整組合咒語"
                    variant="primary"
                    onCopied={() => showToast('已複製完整組合咒語')}
                    className={!combinedPrompt ? 'opacity-40 pointer-events-none' : ''}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 05: Curated Director & MV Style Presets (Style After Lenses) */}
        <section id="presets" className="scroll-mt-16 py-16 border-b border-zinc-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:pl-[112px] lg:pr-8 min-[1560px]:pl-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <FlapNumber value="05" tone="light" />
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                    <span className="sr-only">05. </span>導演與 MV 風格預設套組
                  </h2>
                </div>
                <p className="text-sm text-zinc-600 mt-2 max-w-2xl">
                  風格套組整理於鏡頭清單之後；不想逐項挑選時，可直接參考以下實拍質感樣張並一鍵複製整組調校配方。
                </p>
              </div>
            </div>

            {/* Special Style Dossier: Avant-Garde High-Tension Composition */}
            <HighTensionShowcase
              composerIds={composerItems.map((i) => i.id)}
              onAddToComposer={toggleComposerItem}
              onCopied={(title) => showToast(`已複製：${title}`)}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {STYLE_PRESETS.map((preset) => {
                const hasImg = Boolean(preset.imagePath) && !failedPresetImgs[preset.id];
                return (
                  <article
                    key={preset.id}
                    className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors hover:border-zinc-300"
                  >
                    <div>
                      {/* Visual Thumbnail or Intentional Typographic Aspect Card */}
                      <button
                        type="button"
                        onClick={() => setLightboxPreset(preset)}
                        className="group relative w-full aspect-[4/3] bg-zinc-100 overflow-hidden block text-left cursor-pointer border-b border-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
                      >
                        {hasImg ? (
                          <img
                            src={preset.imagePath}
                            alt={preset.imageAlt || preset.titleZh}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedPresetImgs((prev) => ({ ...prev, [preset.id]: true }))
                            }
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-zinc-50 via-zinc-100 to-zinc-200/70">
                            <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                              <span>LOOKBOOK SPEC</span>
                              <span>{preset.aspectBadge}</span>
                            </div>
                            <div className="border border-zinc-300 rounded-lg p-5 flex items-center justify-center aspect-[2.39/1] bg-white">
                              <span className="font-mono text-xs text-zinc-800 tracking-wide text-center">
                                {preset.subtitleEn}
                              </span>
                            </div>
                            <div className="text-xs text-zinc-500 font-mono">
                              點擊檢視完整設定
                            </div>
                          </div>
                        )}
                        {hasImg && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                        )}
                        <div
                          className={`absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono ${
                            hasImg ? 'text-white' : 'text-zinc-700'
                          }`}
                        >
                          <span>{preset.aspectBadge}</span>
                          <span className="inline-flex items-center gap-1 opacity-85 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-3 h-3" />
                            <span>預覽</span>
                          </span>
                        </div>
                      </button>

                      <div className="p-6 pb-4">
                        <div className="text-xs text-zinc-500 font-mono tabular-nums">
                          {preset.metaLine}
                        </div>
                        <h3 className="font-display text-lg font-semibold text-zinc-900 mt-1.5 tracking-tight">
                          {preset.titleZh}
                        </h3>
                        <p className="text-sm text-zinc-600 leading-relaxed mt-2">
                          {preset.descZh}
                        </p>

                        <div className="mt-4 bg-white border border-zinc-200 rounded-lg p-3.5 font-mono text-xs leading-relaxed text-zinc-800 select-all">
                          <p className="line-clamp-3" title={preset.promptEn}>
                            {preset.promptEn}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                      <CopyButton
                        text={preset.promptEn}
                        label="一鍵複製"
                        variant="primary"
                        className="flex-1"
                        onCopied={() => showToast(`已複製「${preset.titleZh}」`)}
                      />
                      <button
                        type="button"
                        onClick={() => applyPresetToComposer(preset)}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-zinc-700 hover:text-zinc-950 bg-white hover:bg-zinc-100 border border-zinc-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>組合盒</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 06: Golden Prompt Formulas Guide */}
        <section id="guide" className="scroll-mt-16 py-16 border-b border-zinc-200 bg-[#F5F5F7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:pl-[112px] lg:pr-8 min-[1560px]:pl-8">
            <div className="mb-10">
              <div className="flex items-center gap-4 sm:gap-6">
                <FlapNumber value="06" tone="light" />
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                  <span className="sr-only">06. </span>攝影棚筆記・咒語黃金結構公式
                </h2>
              </div>
              <p className="text-sm text-zinc-600 mt-2 max-w-2xl">
                少用空洞的「8k, masterpiece」，改用真實攝影機、焦段與物理光源語言，能讓生成影像與分鏡參考精準度倍增。
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {FORMULA_TEMPLATES.map((tpl) => (
                <article
                  key={tpl.id}
                  className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="text-xs text-[#9C4B1F] font-mono font-medium">
                      {tpl.metaLine}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-zinc-900 mt-2 tracking-tight">
                      {tpl.titleZh}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed mt-2">
                      {tpl.descZh}
                    </p>
                    <div className="mt-4 bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 font-mono text-xs leading-relaxed text-zinc-800 select-all">
                      <p className="line-clamp-3" title={tpl.templateEn}>
                        {tpl.templateEn}
                      </p>
                    </div>
                  </div>
                  <div>
                    <CopyButton
                      text={tpl.templateEn}
                      label="複製公式範本"
                      variant="secondary"
                      className="w-full"
                      onCopied={() => showToast(`已複製「${tpl.titleZh}」`)}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 07: Camera Movement Knowledge */}
        <section id="movements" className="scroll-mt-16 py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:pl-[112px] lg:pr-8 min-[1560px]:pl-8">
            <div className="mb-10">
              <div className="flex items-center gap-4 sm:gap-6">
                <FlapNumber value="07" tone="light" />
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                  <span className="sr-only">07. </span>運鏡基礎知識：六種攝影機動作
                </h2>
              </div>
              <p className="text-sm text-zinc-600 mt-2 max-w-2xl">
                看懂「機身移動」與「鏡頭轉動」的差別，下指令時才不會把橫移寫成搖攝。Dolly（前後推軌）已收錄在上方咒語清單的「緩慢軌道推進」，這裡不重複。
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <figure className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-zinc-200 rounded-2xl p-4 shadow-[0_8px_28px_rgba(24,24,27,0.06)]">
                <img
                  src={MOVEMENT_DIAGRAM_PATH}
                  alt="攝影機六種運動示意圖：Dolly、Truck、Tilt、Pedestal、Pan、Roll"
                  loading="lazy"
                  className="w-full h-auto rounded-lg"
                />
                <figcaption className="mt-3 text-xs text-zinc-500">
                  Camera Movements · 前後 Dolly／左右 Truck／上下 Pedestal 為機身位移；Pan、Tilt、Roll 為原地轉動。
                </figcaption>
              </figure>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {MOVEMENT_KNOWLEDGE.map((mv) => (
                  <article
                    key={mv.id}
                    className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs text-[#9C4B1F] font-mono font-medium">{mv.axisZh}</div>
                      <h3 className="font-display text-lg font-semibold text-zinc-900 mt-1.5 tracking-tight">
                        {mv.nameEn} · {mv.nameZh}
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed mt-2">{mv.descZh}</p>
                      <div className="mt-3 bg-white border border-zinc-200 rounded-lg p-3 font-mono text-xs leading-relaxed text-zinc-800 select-all">
                        <p className="line-clamp-3" title={mv.promptEn}>
                          {mv.promptEn}
                        </p>
                      </div>
                    </div>
                    <CopyButton
                      text={mv.promptEn}
                      label="複製運鏡咒語"
                      variant="secondary"
                      className="w-full"
                      onCopied={() => showToast(`已複製「${mv.nameEn}」`)}
                    />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-[#ffb3ca] text-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:pl-[112px] lg:pr-8 min-[1560px]:pl-8 py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Left: tagline + declaration */}
          <div className="max-w-xl space-y-3">
            <p className="font-display text-lg font-bold tracking-tight">FrameCraft 鏡頭咒語庫</p>
            <p className="text-sm leading-relaxed text-zinc-800">讓每一個創作更輕鬆。</p>
            <p className="text-xs leading-relaxed text-zinc-800/80">
              聲明：本站範例圖皆為 AI 生成示意；文中提及的導演、電影、鏡頭與器材名稱僅作風格描述參考，與其權利人無隸屬或合作關係。咒語為整理與實測筆記，生成結果依各模型而異。
            </p>
            <p className="text-xs text-zinc-800/80">
              © 2026 BayBay 版權所有 · 2026 (c) All Rights Reserved
            </p>
          </div>

          {/* Right: contact + promo */}
          <div className="flex flex-col md:items-end gap-3 text-sm font-semibold">
            <a
              href="https://www.instagram.com/blahbay____"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:underline underline-offset-4"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
              </svg>
              @blahbay____
            </a>
            <a
              href="mailto:brenda.suitcase@gmail.com"
              className="inline-flex items-center gap-2 hover:underline underline-offset-4"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16v16H4z" />
                <path d="m22 6-10 7L2 6" />
              </svg>
              brenda.suitcase@gmail.com
            </a>
            <a
              href="https://bay-design-tools.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-1 px-4 py-2 rounded-lg bg-zinc-900 text-white text-xs hover:bg-zinc-800 transition-colors"
            >
              更多創作小工具 · Bay Design Tools
            </a>
          </div>
        </div>
        <div className="border-t border-zinc-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:pl-[112px] lg:pr-8 min-[1560px]:pl-8 py-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-800">
            <a href="#camera-basics" className="hover:underline underline-offset-4">鏡位基礎</a>
            <a href="#focal-lab" className="hover:underline underline-offset-4">焦段實測</a>
            <a href="#library" className="hover:underline underline-offset-4">咒語清單</a>
            <a href="#composer" className="hover:underline underline-offset-4">組合工作台</a>
            <a href="#presets" className="hover:underline underline-offset-4">風格套組</a>
            <a href="#top" className="hover:underline underline-offset-4">回到頂部</a>
          </div>
        </div>
      </footer>

      {/* Composer Slide-over Drawer */}
      <ComposerDrawer
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        items={composerItems}
        customPrefix={customPrefix}
        onCustomPrefixChange={setCustomPrefix}
        aspectSuffix={aspectSuffix}
        onAspectSuffixChange={setAspectSuffix}
        onRemoveItem={(id) => setComposerItems((prev) => prev.filter((item) => item.id !== id))}
        onMoveItem={moveComposerItem}
        onClearAll={() => setComposerItems([])}
        combinedPrompt={combinedPrompt}
      />

      {/* Lookbook Style Preset Lightbox */}
      <PresetLightbox
        preset={lightboxPreset}
        onClose={() => setLightboxPreset(null)}
        onApplyToComposer={applyPresetToComposer}
      />

      {/* Individual Prompt Visual Reference Modal */}
      <PromptRefModal
        item={inspectPromptItem}
        inComposer={Boolean(inspectPromptItem && composerItems.some((c) => c.id === inspectPromptItem.id))}
        onClose={() => setInspectPromptItem(null)}
        onToggleComposer={toggleComposerItem}
        onCopied={(title) => showToast(`已複製：${title}`)}
      />

      {/* Non-intrusive Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white text-xs font-medium rounded-lg shadow-xl"
        >
          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
