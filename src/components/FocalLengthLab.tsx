import {
  Check,
  ChevronLeft,
  ChevronRight,
  Columns2,
  LayoutGrid,
  Maximize2,
  Plus,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ClockNumber } from './ClockNumber';
import {
  FOCAL_COMPARISONS,
  FocalComparisonItem,
  REFERENCE_MODEL_PATH,
} from '../data/cameraPrompts';
import { ComposerItem } from './ComposerDrawer';
import { CopyButton } from './CopyButton';

interface FocalLengthLabProps {
  composerIds: string[];
  onAddToComposer: (item: ComposerItem) => void;
  onCopied?: (title: string) => void;
}

interface OpticalTelemetry {
  fovDeg: number;
  fovPercent: number;
  compressionPercent: number;
  distortionLabel: string;
  barrelScaleMarks: string[];
}

const OPTICAL_TELEMETRY: Record<string, OpticalTelemetry> = {
  'cmp-14mm': {
    fovDeg: 114,
    fovPercent: 96,
    compressionPercent: 14,
    distortionLabel: '極強透視擴張',
    barrelScaleMarks: ['12', '14', '16', '18', '21'],
  },
  'cmp-35mm': {
    fovDeg: 63,
    fovPercent: 64,
    compressionPercent: 38,
    distortionLabel: '電影寬銀幕敘事',
    barrelScaleMarks: ['24', '28', '35', '40', '45'],
  },
  'cmp-50mm': {
    fovDeg: 47,
    fovPercent: 48,
    compressionPercent: 54,
    distortionLabel: '人眼零變形比例',
    barrelScaleMarks: ['40', '45', '50', '55', '65'],
  },
  'cmp-85mm': {
    fovDeg: 29,
    fovPercent: 30,
    compressionPercent: 78,
    distortionLabel: '奶油虛化人像透視',
    barrelScaleMarks: ['70', '75', '85', '100', '115'],
  },
  'cmp-200mm': {
    fovDeg: 12,
    fovPercent: 14,
    compressionPercent: 98,
    distortionLabel: '極致長焦平面壓縮',
    barrelScaleMarks: ['150', '180', '200', '220', '250'],
  },
};

export function FocalLengthLab({
  composerIds,
  onAddToComposer,
  onCopied,
}: FocalLengthLabProps) {
  const [viewMode, setViewMode] = useState<'interactive' | 'grid'>('interactive');
  const [selectedId, setSelectedId] = useState<string>(FOCAL_COMPARISONS[1].id);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const [showRefModel, setShowRefModel] = useState(false);
  const [zoomItem, setZoomItem] = useState<FocalComparisonItem | null>(null);

  const activeIndex = Math.max(
    0,
    FOCAL_COMPARISONS.findIndex((item) => item.id === selectedId),
  );
  const activeItem: FocalComparisonItem = FOCAL_COMPARISONS[activeIndex] || FOCAL_COMPARISONS[0];
  const telemetry = OPTICAL_TELEMETRY[activeItem.id] || OPTICAL_TELEMETRY['cmp-50mm'];
  const isAdded = composerIds.includes(activeItem.composerPromptId);

  useEffect(() => {
    if (!zoomItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomItem]);

  const handleSelectAndAdd = (item: FocalComparisonItem) => {
    onAddToComposer({
      id: item.composerPromptId,
      titleZh: item.titleZh,
      promptEn: item.promptEn,
      categoryLabel: '鏡頭焦段',
    });
  };

  const stepFocal = (delta: -1 | 1) => {
    const nextIdx = Math.min(
      FOCAL_COMPARISONS.length - 1,
      Math.max(0, activeIndex + delta),
    );
    setSelectedId(FOCAL_COMPARISONS[nextIdx].id);
  };

  return (
    <section
      id="focal-lab"
      className="scroll-mt-16 relative overflow-hidden w-full py-14 sm:py-16 bg-gradient-to-br from-[#211b20] via-[#17181d] to-[#281b15] text-zinc-100 border-b border-zinc-800"
    >
      {/* Analog Film Light-Leak Gradient Washes */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 90% 18%, rgba(251,146,60,0.26) 0%, rgba(234,88,12,0.10) 32%, transparent 64%), radial-gradient(circle at 12% 84%, rgba(244,63,94,0.16) 0%, rgba(245,158,11,0.08) 30%, transparent 58%), radial-gradient(circle at 22% 14%, rgba(148,163,184,0.14) 0%, transparent 46%)',
          }}
        />
      </div>

      {/* Full-Bleed Header Bar */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:pl-[max(116px,calc((100vw-1400px)/2))] lg:pr-[max(48px,calc((100vw-1400px)/2))]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <div className="text-[11px] font-mono tracking-widest text-amber-400 uppercase mb-2">
              OPTICAL CALIBRATION BENCH · FULL-WIDTH BAY (3X3)
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              <ClockNumber value="02" tone="dark" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                <span className="sr-only">02. </span>鏡頭焦段實測對照（BAY 3X3 攝影棚實驗）
              </h2>
            </div>
            <p className="text-sm text-zinc-400 mt-2 max-w-2xl">
              同一位模特兒與單色「BAY (3X3)」霓虹燈牌，轉動下方焦距刻度環即時切換焦段，觀察透視擴張、背景壓縮與散景變化。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowRefModel((prev) => !prev)}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showRefModel
                  ? 'bg-amber-400/15 text-amber-300 border-amber-400/40'
                  : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:text-white hover:border-zinc-500'
              }`}
            >
              {showRefModel ? '隱藏原模特兒參考' : '查看原模特兒參考'}
            </button>

            <div className="flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'interactive'
                    ? 'bg-zinc-100 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>焦段刻度實測</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-zinc-100 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>五焦段並排</span>
              </button>
            </div>
          </div>
        </div>

        {/* Optional Reference Model Strip */}
        {showRefModel && (
          <div className="mt-6 bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5">
            <div className="w-20 h-28 rounded-lg overflow-hidden border border-zinc-700 bg-zinc-950 shrink-0">
              <img
                src={REFERENCE_MODEL_PATH}
                alt="原始白灰棚拍模特兒參考圖"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-[11px] font-mono text-amber-400 font-medium">
                BASE SUBJECT REFERENCE
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-white mt-1">
                實測模特兒基準設定（固定人物服裝與手抱復古電腦，僅調整攝影棚焦段與機位）
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
                從 14mm 到 200mm 保持相同的灰色水泥棚與後方單色白光「BAY (3X3)」霓虹燈牌，藉此清楚觀察廣角擴張與長焦壓縮帶來的空間視覺變化。
              </p>
            </div>
          </div>
        )}
      </div>

      {viewMode === 'interactive' ? (
        <div className="relative z-10 w-full mt-7">
          {/* Full-Bleed Cinema Lens Barrel Focal Ring Selector */}
          <div className="w-full bg-black/25 backdrop-blur-sm border-y border-white/10 px-4 sm:px-8 lg:pl-[max(116px,calc((100vw-1400px)/2))] lg:pr-[max(48px,calc((100vw-1400px)/2))] py-5">
            <div className="flex flex-col gap-4">
              {/* Top Rail: Calibration Readout & Prev/Next Stepper */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-zinc-500">FOCAL RING</span>
                  <span className="text-amber-400 font-bold text-sm tabular-nums">
                    {activeItem.focalLabel}
                  </span>
                  <span className="text-zinc-600">/</span>
                  <span className="text-zinc-300 tabular-nums">{activeItem.aperture}</span>
                  <span className="text-zinc-600 hidden sm:inline">·</span>
                  <span className="text-zinc-400 hidden sm:inline tabular-nums">
                    FOV {telemetry.fovDeg}° · {telemetry.distortionLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepFocal(-1)}
                    disabled={activeIndex === 0}
                    aria-label="切換至更廣角焦段"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-mono rounded border border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-white hover:border-zinc-500 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>廣角</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepFocal(1)}
                    disabled={activeIndex === FOCAL_COMPARISONS.length - 1}
                    aria-label="切換至更長焦段"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-mono rounded border border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-white hover:border-zinc-500 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                  >
                    <span>長焦</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Mechanical Engraved Focal Scale Bar */}
              <div className="relative pt-2 pb-1">
                {/* Engraved background tick track */}
                <div
                  className="hidden sm:flex items-end justify-between px-2 mb-2 pointer-events-none select-none opacity-45"
                  aria-hidden="true"
                >
                  {Array.from({ length: 49 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`w-px ${
                        idx % 12 === 0
                          ? 'h-3.5 bg-zinc-300'
                          : idx % 4 === 0
                            ? 'h-2.5 bg-zinc-500'
                            : 'h-1.5 bg-zinc-700'
                      }`}
                    />
                  ))}
                </div>

                {/* 5 Interactive Focal Stop Buttons across full width */}
                <div className="grid grid-cols-5 gap-2 sm:gap-3">
                  {FOCAL_COMPARISONS.map((item, idx) => {
                    const active = item.id === activeItem.id;
                    const itemTel = OPTICAL_TELEMETRY[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`group relative rounded-lg px-2.5 sm:px-4 py-2.5 sm:py-3 text-left border transition-all cursor-pointer ${
                          active
                            ? 'bg-zinc-950 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.12)]'
                            : 'bg-zinc-900/70 border-zinc-800 hover:border-zinc-600 hover:bg-zinc-900'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`font-mono text-xs sm:text-sm font-bold tabular-nums ${
                              active ? 'text-amber-400' : 'text-zinc-200 group-hover:text-white'
                            }`}
                          >
                            {item.focalLabel}
                          </span>
                          <span
                            className={`hidden md:inline font-mono text-[10px] tabular-nums ${
                              active ? 'text-amber-300/90' : 'text-zinc-500'
                            }`}
                          >
                            {itemTel?.fovDeg}°
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="font-mono text-[10px] sm:text-[11px] text-zinc-400 tabular-nums">
                            {item.aperture}
                          </span>
                          <span className="hidden sm:inline font-mono text-[10px] text-zinc-600 tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-px inset-x-3 h-0.5 bg-amber-400"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Main Full-Bleed Workbench: 2/3 Large Preview Monitor + Compact 1/3 Right Controls & Mini Filmstrip */}
          <div className="w-full px-4 sm:px-8 lg:pl-[max(116px,calc((100vw-1400px)/2))] lg:pr-[max(48px,calc((100vw-1400px)/2))] pt-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left (2/3 width): Large Precision Viewfinder Monitor */}
              <div className="lg:col-span-8">
                <div className="bg-black/35 backdrop-blur-sm border border-white/15 rounded-2xl p-2.5 sm:p-3 shadow-2xl">
                  <div className="flex items-center justify-between px-2 pb-2 text-[11px] font-mono text-zinc-300">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span>EVF MONITOR · {activeItem.focalLabel}</span>
                    </span>
                    <span className="tabular-nums text-zinc-400">
                      {activeItem.aperture} · {telemetry.fovDeg}° FOV · {telemetry.distortionLabel}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setZoomItem(activeItem)}
                    aria-label={`放大檢視 ${activeItem.titleZh}`}
                    className="group relative w-full aspect-[4/3] max-h-[560px] bg-black rounded-xl overflow-hidden block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    {!failedImgs[activeItem.id] ? (
                      <img
                        src={activeItem.imagePath}
                        alt={activeItem.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [activeItem.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                        <p className="font-mono text-sm text-zinc-300">{activeItem.titleZh}</p>
                      </div>
                    )}

                    {/* Viewfinder corner reticles */}
                    <span
                      aria-hidden="true"
                      className="absolute top-3.5 left-3.5 w-4 h-4 border-t border-l border-white/60 pointer-events-none"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3.5 right-3.5 w-4 h-4 border-t border-r border-white/60 pointer-events-none"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3.5 left-3.5 w-4 h-4 border-b border-l border-white/60 pointer-events-none"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3.5 right-3.5 w-4 h-4 border-b border-r border-white/60 pointer-events-none"
                    />

                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-zinc-200">
                      <span>BAY (3X3) · Studio Optical Test</span>
                      <span className="inline-flex items-center gap-1.5 text-amber-300 opacity-90 group-hover:opacity-100">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>放大檢視</span>
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Right (1/3 width): Compact Mini Filmstrip + Notes & Prompt */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-4 bg-black/25 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-5">
                <div className="space-y-4">
                  {/* Mini 5-Frame Contact Strip placed in right column */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-2">
                      <span>快速切換樣張</span>
                      <span className="tabular-nums">0{activeIndex + 1} / 05</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {FOCAL_COMPARISONS.map((item) => {
                        const active = item.id === activeItem.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedId(item.id)}
                            aria-label={`切換至 ${item.focalLabel}`}
                            className={`relative aspect-[4/3] rounded-md overflow-hidden border transition-all cursor-pointer ${
                              active
                                ? 'border-amber-400 ring-1 ring-amber-400/70 opacity-100'
                                : 'border-white/15 opacity-55 hover:opacity-95 hover:border-white/40'
                            }`}
                          >
                            {!failedImgs[item.id] ? (
                              <img
                                src={item.imagePath}
                                alt=""
                                aria-hidden="true"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full bg-zinc-900" />
                            )}
                            <span className="absolute inset-x-0 bottom-0 bg-black/80 text-[9px] font-mono text-center text-zinc-200 py-0.5 tabular-nums">
                              {item.focalLabel.replace(' 變形', '')}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Compact Title & Scale Readout */}
                  <div className="pt-1 border-t border-white/10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-amber-400 font-medium">
                        {activeItem.focalLabel} · {activeItem.aperture}
                      </span>
                      <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                        {telemetry.barrelScaleMarks.map((mark) => (
                          <span
                            key={mark}
                            className={
                              activeItem.focalLabel.startsWith(mark)
                                ? 'text-amber-400 font-bold'
                                : 'text-zinc-500'
                            }
                          >
                            {mark}
                          </span>
                        ))}
                        <span>mm</span>
                      </div>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-1 tracking-tight">
                      {activeItem.titleZh}
                    </h3>
                  </div>

                  {/* Compact Optical Telemetry Meters */}
                  <div className="grid grid-cols-2 gap-3 bg-black/30 border border-white/10 rounded-xl p-3">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                        <span className="text-zinc-400">視角 FOV</span>
                        <span className="text-zinc-100 tabular-nums">{telemetry.fovDeg}°</span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-zinc-200 transition-all duration-300"
                          style={{ width: `${telemetry.fovPercent}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                        <span className="text-zinc-400">壓縮感</span>
                        <span className="text-amber-400 tabular-nums">
                          {telemetry.compressionPercent}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 transition-all duration-300"
                          style={{ width: `${telemetry.compressionPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Compact Stacked Field Notes */}
                  <div className="space-y-2 text-xs leading-relaxed bg-black/25 border border-white/10 rounded-xl p-3.5">
                    <p className="text-zinc-300">
                      <span className="font-semibold text-white">透視變化：</span>
                      <span className="text-zinc-400">{activeItem.spaceNoteZh}</span>
                    </p>
                    <p className="text-zinc-300">
                      <span className="font-semibold text-white">背景表現：</span>
                      <span className="text-zinc-400">{activeItem.backgroundEffectZh}</span>
                    </p>
                    <p className="text-zinc-300">
                      <span className="font-semibold text-white">適用場景：</span>
                      <span className="text-zinc-400">{activeItem.bestForZh}</span>
                    </p>
                  </div>

                  {/* Monospace Prompt Box (clamped to 3 lines) */}
                  <div>
                    <div className="text-[11px] font-mono text-zinc-400 mb-1.5">
                      對應鏡頭英文咒語
                    </div>
                    <div className="bg-black/45 border border-white/10 rounded-lg p-3 font-mono text-xs leading-relaxed text-zinc-100 select-all">
                      <p className="line-clamp-3" title={activeItem.promptEn}>
                        {activeItem.promptEn}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                  <CopyButton
                    text={activeItem.promptEn}
                    label="複製咒語"
                    variant="secondary"
                    className="flex-1"
                    onCopied={() => onCopied?.(activeItem.titleZh)}
                  />
                  <button
                    type="button"
                    onClick={() => handleSelectAndAdd(activeItem)}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isAdded
                        ? 'bg-amber-400/15 text-amber-300 border-amber-400/40'
                        : 'bg-zinc-900/80 text-zinc-200 hover:text-white hover:bg-zinc-800 border-white/15'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>已在組合</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        <span>加入組合</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Full-Bleed 5-Column Side-by-Side Contact Strip (Compact Cards) */
        <div className="relative z-10 w-full px-4 sm:px-8 lg:pl-[max(116px,calc((100vw-1400px)/2))] lg:pr-[max(48px,calc((100vw-1400px)/2))] mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
            {FOCAL_COMPARISONS.map((item) => {
              const added = composerIds.includes(item.composerPromptId);
              const itemTel = OPTICAL_TELEMETRY[item.id];
              return (
                <article
                  key={item.id}
                  className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-white/25"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setViewMode('interactive');
                      }}
                      className="group relative w-full aspect-[4/3] bg-black border-b border-white/10 overflow-hidden block text-left cursor-pointer"
                    >
                      {!failedImgs[item.id] ? (
                        <img
                          src={item.imagePath}
                          alt={item.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImgs((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-4 bg-zinc-950 font-mono text-xs text-zinc-400">
                          {item.focalLabel} · {item.aperture}
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                      <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white">
                        <span className="text-amber-300 font-semibold">
                          {item.focalLabel} · {item.aperture}
                        </span>
                        <span className="text-zinc-300 tabular-nums">{itemTel?.fovDeg}°</span>
                      </div>
                    </button>

                    <div className="p-4 pb-2">
                      <h3 className="font-display text-sm font-semibold text-white">
                        {item.titleZh}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed line-clamp-2">
                        {item.backgroundEffectZh}
                      </p>
                      <div className="mt-3 bg-black/45 border border-white/10 rounded-lg p-2.5 font-mono text-[11px] leading-relaxed text-zinc-200 select-all">
                        <p className="line-clamp-3" title={item.promptEn}>
                          {item.promptEn}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-2 flex items-center gap-2">
                    <CopyButton
                      text={item.promptEn}
                      label="複製"
                      variant="secondary"
                      className="flex-1"
                      onCopied={() => onCopied?.(item.titleZh)}
                    />
                    <button
                      type="button"
                      onClick={() => handleSelectAndAdd(item)}
                      className={`inline-flex items-center justify-center gap-1 min-h-[40px] px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        added
                          ? 'bg-amber-400/15 text-amber-300 border-amber-400/40'
                          : 'bg-black/40 text-zinc-300 hover:text-white border-white/15'
                      }`}
                    >
                      {added ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{added ? '已加' : '加入'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional Zoom Modal for Compact Monitor */}
      {zoomItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
          onClick={() => setZoomItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomItem.titleZh}
        >
          <div
            className="w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800 bg-zinc-900 shrink-0">
              <div className="min-w-0 pr-4">
                <div className="text-xs font-mono text-amber-400">
                  {zoomItem.focalLabel} · {zoomItem.aperture} · BAY (3X3) 實測
                </div>
                <h4 className="font-display text-base font-bold text-white truncate mt-0.5">
                  {zoomItem.titleZh}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomItem(null)}
                aria-label="關閉放大視窗"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 space-y-4">
              <div className="bg-black border border-zinc-800 rounded-xl overflow-hidden">
                <img
                  src={zoomItem.imagePath}
                  alt={zoomItem.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[58vh] object-contain"
                />
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 font-mono text-xs leading-relaxed text-zinc-100 select-all">
                {zoomItem.promptEn}
              </div>
              <CopyButton
                text={zoomItem.promptEn}
                label="一鍵複製此焦段英文咒語"
                variant="secondary"
                className="w-full"
                onCopied={() => onCopied?.(zoomItem.titleZh)}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
