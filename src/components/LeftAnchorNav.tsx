import { Compass, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PromptCategory } from '../data/cameraPrompts';

export interface AnchorSection {
  id: string;
  code: string;
  label: string;
  alwaysShowChildren?: boolean;
  children?: {
    id: string;
    label: string;
    libraryCategory?: PromptCategory;
    basicsSubView?: 'shot-size' | 'camera-angle';
  }[];
}

const NAV_SECTIONS: AnchorSection[] = [
  { id: 'top', code: '00', label: '首頁' },
  {
    id: 'camera-basics',
    code: '01',
    label: '鏡位',
    children: [
      { id: 'basics-shot-size', label: '景別', basicsSubView: 'shot-size' },
      { id: 'basics-camera-angle', label: '角度', basicsSubView: 'camera-angle' },
    ],
  },
  { id: 'focal-lab', code: '02', label: '實測' },
  {
    id: 'library',
    code: '03',
    label: '咒語',
    alwaysShowChildren: true,
    children: [
      { id: 'lib-lenses', label: '焦段', libraryCategory: 'lenses' },
      { id: 'lib-cameras', label: '底片', libraryCategory: 'cameras' },
      { id: 'lib-movement', label: '運鏡', libraryCategory: 'movement' },
      { id: 'lib-lighting', label: '光影', libraryCategory: 'lighting' },
      { id: 'lib-mvfx', label: '特效', libraryCategory: 'mvfx' },
    ],
  },
  { id: 'composer', code: '04', label: '組合' },
  { id: 'presets', code: '05', label: '風格' },
  { id: 'guide', code: '06', label: '公式' },
  { id: 'movements', code: '07', label: '運鏡' },
];

interface LeftAnchorNavProps {
  onJumpToLibrarySub: (anchorId: string, category: PromptCategory) => void;
  onJumpToBasicsSub: (anchorId: string) => void;
}

export function LeftAnchorNav({
  onJumpToLibrarySub,
  onJumpToBasicsSub,
}: LeftAnchorNavProps) {
  const [activeParentId, setActiveParentId] = useState<string>('top');
  const [activeChildId, setActiveChildId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const computeActive = () => {
      rafId = null;
      const offset = 155;
      let currentParent = 'top';
      let currentChild: string | null = null;

      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            currentParent = sec.id;
            currentChild = null;
          }
        }
        if (sec.children) {
          for (const child of sec.children) {
            const cEl = document.getElementById(child.id);
            if (cEl) {
              const cRect = cEl.getBoundingClientRect();
              if (cRect.top <= offset + 20) {
                currentParent = sec.id;
                currentChild = child.id;
              }
            }
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        currentParent = 'movements';
        currentChild = null;
      }

      setActiveParentId(currentParent);
      setActiveChildId(currentChild);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToElement = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleClick = (
    id: string,
    opts?: { libraryCategory?: PromptCategory; basicsSubView?: 'shot-size' | 'camera-angle' },
  ) => {
    setMobileOpen(false);
    if (opts?.libraryCategory) {
      onJumpToLibrarySub(id, opts.libraryCategory);
      return;
    }
    if (opts?.basicsSubView) {
      onJumpToBasicsSub(id);
      return;
    }
    scrollToElement(id);
  };

  const activeLabel = (() => {
    for (const sec of NAV_SECTIONS) {
      if (activeChildId && sec.children) {
        const found = sec.children.find((c) => c.id === activeChildId);
        if (found) return `${sec.code} · ${found.label}`;
      }
      if (sec.id === activeParentId) return `${sec.code} · ${sec.label}`;
    }
    return '00 · 首頁';
  })();

  const isOverDarkSection = activeParentId === 'focal-lab';

  return (
    <>
      {/* Desktop Minimalist Frosted-Glass Typographic Index Rail */}
      <nav
        aria-label="頁面章節快速定位"
        className={`hidden lg:block fixed left-3.5 xl:left-5 top-1/2 -translate-y-1/2 z-30 w-[82px] select-none backdrop-blur-xl rounded-xl py-2.5 px-2 transition-colors duration-300 ${
          isOverDarkSection
            ? 'bg-black/30 border border-white/15 shadow-[0_8px_28px_rgba(0,0,0,0.28)]'
            : 'bg-white/40 border border-white/60 shadow-[0_8px_28px_rgba(24,24,27,0.06)]'
        }`}
      >
        <ul className="space-y-1">
          {NAV_SECTIONS.map((sec) => {
            const isParentActive = activeParentId === sec.id;
            const showChildren =
              Boolean(sec.children?.length) && (sec.alwaysShowChildren || isParentActive);

            return (
              <li key={sec.id}>
                <button
                  type="button"
                  onClick={() => handleClick(sec.id)}
                  className={`group relative w-full flex items-center gap-2 py-1 pl-2.5 text-left transition-colors cursor-pointer ${
                    isOverDarkSection
                      ? isParentActive
                        ? 'text-white font-semibold'
                        : 'text-zinc-300/75 hover:text-white'
                      : isParentActive
                        ? 'text-zinc-950 font-semibold'
                        : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full transition-colors ${
                      isParentActive && !activeChildId
                        ? isOverDarkSection
                          ? 'bg-[#F08A4B]'
                          : 'bg-[#9C4B1F]'
                        : isParentActive
                          ? isOverDarkSection
                            ? 'bg-white/40'
                            : 'bg-zinc-400'
                          : isOverDarkSection
                            ? 'bg-transparent group-hover:bg-white/30'
                            : 'bg-transparent group-hover:bg-zinc-300'
                    }`}
                  />
                  <span className="font-mono text-[10px] tabular-nums opacity-70 shrink-0">
                    {sec.code}
                  </span>
                  <span className="text-[11.5px] tracking-tight truncate">{sec.label}</span>
                </button>

                {showChildren && (
                  <ul className="mt-0.5 mb-1.5 pl-4 space-y-0.5">
                    {sec.children!.map((child) => {
                      const isChildActive = activeChildId === child.id;
                      return (
                        <li key={child.id}>
                          <button
                            type="button"
                            onClick={() =>
                              handleClick(child.id, {
                                libraryCategory: child.libraryCategory,
                                basicsSubView: child.basicsSubView,
                              })
                            }
                            className={`relative w-full py-0.5 pl-2 text-left text-[11px] transition-colors cursor-pointer truncate block ${
                              isOverDarkSection
                                ? isChildActive
                                  ? 'text-[#F08A4B] font-semibold'
                                  : 'text-zinc-300/70 hover:text-white'
                                : isChildActive
                                  ? 'text-[#9C4B1F] font-semibold'
                                  : 'text-zinc-500 hover:text-zinc-900'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`absolute left-0 top-1 bottom-1 w-[1.5px] rounded-full transition-colors ${
                                isChildActive
                                  ? isOverDarkSection
                                    ? 'bg-[#F08A4B]'
                                    : 'bg-[#B25420]'
                                  : 'bg-transparent'
                              }`}
                            />
                            {child.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile / Tablet Compact Frosted-Glass Anchor Trigger */}
      <div className="lg:hidden fixed bottom-5 left-4 z-40">
        {mobileOpen && (
          <div className="mb-2 w-52 bg-white/75 backdrop-blur-xl border border-white/70 rounded-xl shadow-xl overflow-hidden">
            <div className="px-3.5 py-2 border-b border-zinc-200/60 flex items-center justify-between">
              <span className="text-[11px] font-mono text-zinc-500">INDEX</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="關閉章節目錄"
                className="w-6 h-6 inline-flex items-center justify-center text-zinc-500 hover:text-zinc-900 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <ul className="p-2 space-y-0.5 max-h-[60vh] overflow-y-auto">
              {NAV_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => handleClick(sec.id)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-xs cursor-pointer ${
                      activeParentId === sec.id
                        ? 'text-zinc-950 font-semibold bg-white/70'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-60">{sec.code}</span>
                    <span>{sec.label}</span>
                  </button>
                  {sec.children && (
                    <ul className="pl-6 my-0.5 space-y-0.5">
                      {sec.children.map((child) => (
                        <li key={child.id}>
                          <button
                            type="button"
                            onClick={() =>
                              handleClick(child.id, {
                                libraryCategory: child.libraryCategory,
                                basicsSubView: child.basicsSubView,
                              })
                            }
                            className={`w-full py-1 px-2 rounded-md text-left text-[11px] cursor-pointer ${
                              activeChildId === child.id
                                ? 'text-[#9C4B1F] font-semibold bg-[#FCF3EC]/85'
                                : 'text-zinc-500 hover:text-zinc-900'
                            }`}
                          >
                            {child.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-3 py-2 bg-white/55 backdrop-blur-xl border border-white/70 rounded-lg shadow-sm text-xs text-zinc-900 cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5 text-[#9C4B1F] shrink-0" />
          <span className="font-mono text-[11px] font-medium">{activeLabel}</span>
        </button>
      </div>
    </>
  );
}
