import { Check, Maximize2, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CAMERA_ANGLE_ITEMS,
  CameraAngleItem,
  SHOT_SIZE_CHART_PATH,
  SHOT_SIZE_ITEMS,
  ShotSizeItem,
  WIDE_SHOT_REF_PATH,
} from '../data/cameraPrompts';
import { ComposerItem } from './ComposerDrawer';
import { CopyButton } from './CopyButton';
import { FlapNumber } from './FlapNumber';

interface CameraBasicsSectionProps {
  composerIds: string[];
  onAddToComposer: (item: ComposerItem) => void;
  onCopied?: (title: string) => void;
  ensureBothSignal?: number;
}

type ActiveSubView = 'both' | 'shot-size' | 'camera-angle';

interface ZoomTarget {
  titleZh: string;
  subtitleEn: string;
  descZh: string;
  imagePath: string;
  imageAlt: string;
  promptEn?: string;
  composerItem?: ComposerItem;
  isDiagram?: boolean;
}

export function CameraBasicsSection({
  composerIds,
  onAddToComposer,
  onCopied,
  ensureBothSignal,
}: CameraBasicsSectionProps) {
  const [activeView, setActiveView] = useState<ActiveSubView>('both');
  const [activeShotId, setActiveShotId] = useState<string>(SHOT_SIZE_ITEMS[2].id);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const [zoomTarget, setZoomTarget] = useState<ZoomTarget | null>(null);

  useEffect(() => {
    if (!ensureBothSignal) return;
    setActiveView('both');
  }, [ensureBothSignal]);

  useEffect(() => {
    if (!zoomTarget) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomTarget(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomTarget]);

  const wideShotItem: ShotSizeItem =
    SHOT_SIZE_ITEMS.find((s) => s.id === 'shot-wide-long') || SHOT_SIZE_ITEMS[7];

  const handleToggleShotSize = (shot: ShotSizeItem) => {
    onAddToComposer({
      id: shot.id,
      titleZh: `${shot.code} ${shot.titleZh}`,
      promptEn: shot.promptEn,
      categoryLabel: 'Shot Size 景別',
    });
  };

  const handleToggleAngle = (angle: CameraAngleItem) => {
    onAddToComposer({
      id: angle.id,
      titleZh: `${angle.titleEn} ${angle.titleZh}`,
      promptEn: angle.promptEn,
      categoryLabel: 'Camera Angle',
    });
  };

  return (
    <section id="camera-basics" className="scroll-mt-16 py-16 border-b border-zinc-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:pl-[112px] lg:pr-8 min-[1560px]:pl-8">
        {/* Section Header + Subview Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono font-medium text-[#9C4B1F] mb-2">
              FOUNDATIONAL CAMERA WORK · 鏡位基礎優先原則
            </p>
            <div className="flex items-center gap-4 sm:gap-6">
              <FlapNumber value="01" tone="light" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                <span className="sr-only">01. </span>鏡位基礎區：Shot Size 景別 × Camera Angle
              </h2>
            </div>
            <p className="text-sm text-zinc-600 mt-2 max-w-2xl leading-relaxed">
              先決定「人物佔畫面的比例（景別）」與「攝影機架設的高低方位（角度）」，再挑選鏡頭焦段與風格調色，才能精準掌控分鏡語言。點擊任意圖片皆可放大對照。
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 rounded-lg self-start lg:self-auto overflow-x-auto max-w-full">
            {(
              [
                { id: 'both', label: '全部顯示（景別 + 角度）' },
                { id: 'shot-size', label: 'Shot Size 景別' },
                { id: 'camera-angle', label: 'Camera Angle 角度' },
              ] as { id: ActiveSubView; label: string }[]
            ).map((tab) => {
              const active = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveView(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-section 1A: Shot Size 景別 */}
        {(activeView === 'both' || activeView === 'shot-size') && (
          <div id="basics-shot-size" className={`scroll-mt-24 ${activeView === 'both' ? 'mb-16' : ''}`}>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-zinc-200 mb-6">
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-900 tracking-tight">
                  A. Shot Size 景別對照指南（ECU → Extreme Long Shot）
                </h3>
                <p className="text-xs text-zinc-600 mt-1">
                  依「大特寫到極遠景」由近而遠排列，右側每條景別皆可單獨一鍵複製或加入組合盒優先置頂。
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500 whitespace-nowrap shrink-0">
                9 種標準電影景別
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sticky Visual Reference Column */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
                {/* Master Shot Size Framing Diagram */}
                <div className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomTarget({
                        titleZh: 'Shot Size 景別框線總覽圖',
                        subtitleEn: 'ECU · CU · MCU · MS · Cowboy · Three-Quarter · Full · Long · Extreme Long',
                        descZh:
                          '同一張天台實拍畫面中標記 9 種電影標準景別裁切範圍，拍攝與撰寫英文提示詞時可直接對應裁切邊界。',
                        imagePath: SHOT_SIZE_CHART_PATH,
                        imageAlt:
                          'Shot Size 景別完整框線對照圖：涵蓋 ECU 大特寫、CU 近景、MCU 中近景、MS 中景、Cowboy Shot 牛仔景、Three-Quarter 七分身、Full Shot 全身景、Long Shot 遠景與 Extreme Long Shot 極遠景',
                        isDiagram: true,
                      })
                    }
                    className="group relative w-full bg-white block text-left cursor-pointer border-b border-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
                  >
                    {!failedImgs['shot-size-chart'] ? (
                      <img
                        src={SHOT_SIZE_CHART_PATH}
                        alt="Shot Size 景別完整框線對照圖：涵蓋 ECU 至 Extreme Long Shot 九種裁切範圍"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, 'shot-size-chart': true }))
                        }
                        className="w-full h-auto object-contain block"
                      />
                    ) : (
                      <div className="aspect-square flex items-center justify-center p-8 bg-zinc-100 font-mono text-xs text-zinc-600">
                        Shot Size Framing Chart (ECU → ELS)
                      </div>
                    )}
                    <div className="px-4 py-2.5 bg-[#FAFAFA] border-t border-zinc-200 flex items-center justify-between text-xs font-mono text-zinc-600">
                      <span>Shot Size 景別總圖 · 完整框線無裁切</span>
                      <span className="inline-flex items-center gap-1 text-zinc-900 font-medium group-hover:text-[#9C4B1F] transition-colors">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>放大檢視</span>
                      </span>
                    </div>
                  </button>
                </div>

                {/* Companion Standalone Wide Shot Reference Photo */}
                <div className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl overflow-hidden">
                  <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                    <button
                      type="button"
                      onClick={() =>
                        setZoomTarget({
                          titleZh: 'Wide Shot 遠景 / 廣角空間實拍範例',
                          subtitleEn: 'Wide Shot (WS) · Full Figure + Urban Skyline Context',
                          descZh: wideShotItem.usageZh,
                          imagePath: WIDE_SHOT_REF_PATH,
                          imageAlt:
                            'Wide Shot 遠景實拍範例：全身人物置於寬闊天台場景與城市建築之間',
                          promptEn: wideShotItem.promptEn,
                          composerItem: {
                            id: wideShotItem.id,
                            titleZh: `${wideShotItem.code} ${wideShotItem.titleZh}`,
                            promptEn: wideShotItem.promptEn,
                            categoryLabel: 'Shot Size 景別',
                          },
                        })
                      }
                      className="sm:col-span-5 group relative aspect-square bg-zinc-100 overflow-hidden block text-left cursor-pointer border-b sm:border-b-0 sm:border-r border-zinc-200"
                    >
                      {!failedImgs['wide-shot-ref'] ? (
                        <img
                          src={WIDE_SHOT_REF_PATH}
                          alt="Wide Shot 遠景實拍範例：全身人物置於寬闊天台與城市高樓背景之中"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImgs((prev) => ({ ...prev, 'wide-shot-ref': true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-4 font-mono text-xs text-zinc-600">
                          Wide Shot
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                      <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-mono text-white">
                        <span>Wide Shot</span>
                        <Maximize2 className="w-3 h-3 opacity-85" />
                      </div>
                    </button>

                    <div className="sm:col-span-7 p-4 flex flex-col justify-between gap-3">
                      <div>
                        <div className="text-[11px] font-mono text-[#9C4B1F] font-medium">
                          WIDE SHOT EXAMPLE · 獨立實拍對照
                        </div>
                        <h4 className="font-display text-sm font-bold text-zinc-900 mt-1">
                          Wide Shot 遠景（人與環境並重）
                        </h4>
                        <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                          與 Full Shot（人物頂天立地）不同，Wide Shot 刻意拉遠機位保留大片天台地面與天空建築，強調人物身處空間中的孤立感或場域規模。
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <CopyButton
                          text={wideShotItem.promptEn}
                          label="複製 Wide Shot"
                          variant="primary"
                          className="flex-1"
                          onCopied={() => onCopied?.('Wide Shot 遠景')}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 9-Level Shot Size Prompt List */}
              <div className="lg:col-span-7 space-y-3">
                {SHOT_SIZE_ITEMS.map((shot, idx) => {
                  const isActive = activeShotId === shot.id;
                  const inComposer = composerIds.includes(shot.id);
                  return (
                    <article
                      key={shot.id}
                      onClick={() => setActiveShotId(shot.id)}
                      className={`rounded-xl border p-4 sm:p-5 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#FAFAFA] border-zinc-900'
                          : 'bg-white border-zinc-200 hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span
                              className="w-2.5 h-2.5 rounded-xs shrink-0 border border-black/15"
                              style={{ backgroundColor: shot.colorSwatch }}
                              aria-hidden="true"
                            />
                            <span className="font-mono text-xs font-bold text-zinc-900">
                              0{idx + 1} · {shot.code}
                            </span>
                            <span className="text-xs text-zinc-400">·</span>
                            <h4 className="font-display text-base font-semibold text-zinc-900">
                              {shot.titleZh}
                            </h4>
                          </div>

                          <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                            <span className="font-medium text-zinc-800">構圖邊界：</span>
                            {shot.cutLineZh}
                            <span className="mx-1.5 text-zinc-300">|</span>
                            <span className="font-medium text-zinc-800">用途：</span>
                            {shot.usageZh}
                          </p>

                          <div className="mt-3 bg-white border border-zinc-200 rounded-lg px-3.5 py-2.5 font-mono text-xs leading-relaxed text-zinc-900 select-all">
                            <p className="line-clamp-3" title={shot.promptEn}>
                              {shot.promptEn}
                            </p>
                          </div>
                        </div>

                        <div
                          className="flex sm:flex-col items-center sm:items-stretch gap-2 shrink-0 sm:w-32 pt-1 sm:pt-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <CopyButton
                            text={shot.promptEn}
                            label="複製"
                            variant="primary"
                            className="flex-1 sm:flex-none"
                            onCopied={() => onCopied?.(`${shot.code} ${shot.titleZh}`)}
                          />
                          <button
                            type="button"
                            onClick={() => handleToggleShotSize(shot)}
                            className={`inline-flex items-center justify-center gap-1 min-h-[40px] px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex-1 sm:flex-none ${
                              inComposer
                                ? 'bg-[#FCF3EC] text-[#853D17] border-[#E8C4AD]'
                                : 'bg-white text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 border-zinc-300'
                            }`}
                          >
                            {inComposer ? (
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
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Sub-section 1B: Camera Angle 攝影機角度 */}
        {(activeView === 'both' || activeView === 'camera-angle') && (
          <div id="basics-camera-angle" className="scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-zinc-200 mb-6">
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-900 tracking-tight">
                  B. Camera Angle 攝影機角度圖鑑（12 種標準機位實拍對照）
                </h3>
                <p className="text-xs text-zinc-600 mt-1">
                  同一位模特兒與天台場景，僅改變攝影機垂直高度、水平方位與傾斜角。觀察地平線與建築透視如何瞬間改變人物氣場。
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500 whitespace-nowrap shrink-0">
                {CAMERA_ANGLE_ITEMS.length} 種標準鏡位
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CAMERA_ANGLE_ITEMS.map((angle) => {
                const inComposer = composerIds.includes(angle.id);
                const imgFailed = Boolean(failedImgs[angle.id]);

                return (
                  <article
                    key={angle.id}
                    className="bg-[#FAFAFA] border border-zinc-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors hover:border-zinc-300"
                  >
                    <div>
                      {/* 1:1 Square Uncropped Angle Reference Image */}
                      <button
                        type="button"
                        onClick={() =>
                          setZoomTarget({
                            titleZh: `${angle.titleEn} · ${angle.titleZh}`,
                            subtitleEn: `Camera Angle · ${angle.tag}`,
                            descZh: `${angle.descZh}（適用：${angle.bestForZh}）`,
                            imagePath: angle.imagePath,
                            imageAlt: angle.imageAlt,
                            promptEn: angle.promptEn,
                            composerItem: {
                              id: angle.id,
                              titleZh: `${angle.titleEn} ${angle.titleZh}`,
                              promptEn: angle.promptEn,
                              categoryLabel: 'Camera Angle',
                            },
                          })
                        }
                        className="group relative w-full aspect-square bg-zinc-100 border-b border-zinc-200 overflow-hidden block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
                      >
                        {!imgFailed ? (
                          <img
                            src={angle.imagePath}
                            alt={angle.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImgs((prev) => ({ ...prev, [angle.id]: true }))
                            }
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-6 font-mono text-xs text-zinc-600">
                            {angle.titleEn}
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-white">
                          <span className="font-semibold">{angle.titleEn}</span>
                          <span className="inline-flex items-center gap-1 opacity-85 group-hover:opacity-100">
                            <Maximize2 className="w-3 h-3" />
                            <span>放大</span>
                          </span>
                        </div>
                      </button>

                      <div className="p-5 pb-4">
                        <div className="text-xs font-mono text-zinc-500">
                          Camera Angle · {angle.tag}
                        </div>
                        <h4 className="font-display text-lg font-semibold text-zinc-900 mt-1 tracking-tight">
                          {angle.titleZh}
                        </h4>
                        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mt-1.5">
                          {angle.descZh}
                        </p>

                        <div className="mt-3.5 bg-white border border-zinc-200 rounded-lg p-3 font-mono text-xs leading-relaxed text-zinc-900 select-all">
                          <p className="line-clamp-3" title={angle.promptEn}>
                            {angle.promptEn}
                          </p>
                        </div>

                        <p className="text-xs text-zinc-500 mt-2.5 leading-relaxed">
                          筆記建議：{angle.bestForZh}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
                      <CopyButton
                        text={angle.promptEn}
                        label="一鍵複製"
                        variant="primary"
                        className="flex-1"
                        onCopied={() => onCopied?.(`${angle.titleEn} ${angle.titleZh}`)}
                      />
                      <button
                        type="button"
                        onClick={() => handleToggleAngle(angle)}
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
        )}
      </div>

      {/* Lightbox Modal for Shot Size Chart, Wide Shot, and Angle References */}
      {zoomTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs"
          onClick={() => setZoomTarget(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomTarget.titleZh}
        >
          <div
            className="w-full max-w-4xl bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-200 bg-[#FAFAFA] shrink-0">
              <div className="min-w-0 pr-4">
                <div className="text-xs font-mono text-zinc-500 truncate">
                  {zoomTarget.subtitleEn}
                </div>
                <h4 className="font-display text-base font-bold text-zinc-900 truncate mt-0.5">
                  {zoomTarget.titleZh}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomTarget(null)}
                aria-label="關閉放大視窗"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-200/70 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
              <div className="bg-zinc-50 border border-zinc-200 rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={zoomTarget.imagePath}
                  alt={zoomTarget.imageAlt}
                  referrerPolicy="no-referrer"
                  className={
                    zoomTarget.isDiagram
                      ? 'w-full max-h-[65vh] object-contain'
                      : 'w-full max-h-[58vh] object-contain'
                  }
                />
              </div>

              <p className="text-sm text-zinc-600 leading-relaxed">{zoomTarget.descZh}</p>

              {zoomTarget.promptEn && (
                <div className="space-y-3">
                  <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 font-mono text-xs leading-relaxed text-zinc-900 select-all">
                    {zoomTarget.promptEn}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <CopyButton
                      text={zoomTarget.promptEn}
                      label="一鍵複製英文咒語"
                      variant="primary"
                      className="flex-1"
                      onCopied={() => onCopied?.(zoomTarget.titleZh)}
                    />
                    {zoomTarget.composerItem && (
                      <button
                        type="button"
                        onClick={() => onAddToComposer(zoomTarget.composerItem!)}
                        className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          composerIds.includes(zoomTarget.composerItem.id)
                            ? 'bg-[#FCF3EC] text-[#853D17] border-[#E8C4AD]'
                            : 'bg-white text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 border-zinc-300'
                        }`}
                      >
                        {composerIds.includes(zoomTarget.composerItem.id) ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>已在組合盒</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 shrink-0" />
                            <span>加入組合盒</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
