import { Check, Maximize2, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  HIGH_TENSION_BREAKDOWN,
  HIGH_TENSION_MASTER_STYLE,
  HIGH_TENSION_REFERENCES,
  HighTensionRefItem,
} from '../data/cameraPrompts';
import { ComposerItem } from './ComposerDrawer';
import { CopyButton } from './CopyButton';

interface HighTensionShowcaseProps {
  composerIds: string[];
  onAddToComposer: (item: ComposerItem) => void;
  onCopied?: (title: string) => void;
}

export function HighTensionShowcase({
  composerIds,
  onAddToComposer,
  onCopied,
}: HighTensionShowcaseProps) {
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const [zoomRef, setZoomRef] = useState<HighTensionRefItem | null>(null);

  useEffect(() => {
    if (!zoomRef) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomRef(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomRef]);

  const masterInComposer = composerIds.includes(HIGH_TENSION_MASTER_STYLE.id);

  return (
    <div
      id="presets-hightension"
      className="scroll-mt-24 mb-12 bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-8"
    >
      {/* Header + Master Prompt */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <div className="text-xs font-mono font-medium text-[#9C4B1F]">
            SPECIAL STYLE DOSSIER · 非常規大膽風格
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 mt-2 tracking-tight">
            {HIGH_TENSION_MASTER_STYLE.titleZh}
          </h3>
          <p className="text-xs font-mono text-zinc-500 mt-1">
            {HIGH_TENSION_MASTER_STYLE.metaLine}
          </p>
          <p className="text-sm text-zinc-600 leading-relaxed mt-3">
            {HIGH_TENSION_MASTER_STYLE.descZh}
          </p>
        </div>

        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-zinc-900">
              高張力風格・完整總結英文咒語
            </span>
            <span className="text-[11px] font-mono text-zinc-500">
              {HIGH_TENSION_MASTER_STYLE.subtitleEn}
            </span>
          </div>

          <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 font-mono text-xs leading-relaxed text-zinc-900 select-all">
            <p className="line-clamp-3" title={HIGH_TENSION_MASTER_STYLE.promptEn}>
              {HIGH_TENSION_MASTER_STYLE.promptEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <CopyButton
              text={HIGH_TENSION_MASTER_STYLE.promptEn}
              label="一鍵複製整套高張力咒語"
              variant="primary"
              className="flex-1"
              onCopied={() => onCopied?.('非常規高張力構圖總結咒語')}
            />
            <button
              type="button"
              onClick={() =>
                onAddToComposer({
                  id: HIGH_TENSION_MASTER_STYLE.id,
                  titleZh: HIGH_TENSION_MASTER_STYLE.titleZh,
                  promptEn: HIGH_TENSION_MASTER_STYLE.promptEn,
                  categoryLabel: '大師套組',
                })
              }
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                masterInComposer
                  ? 'bg-[#FCF3EC] text-[#853D17] border-[#E8C4AD]'
                  : 'bg-white text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 border-zinc-300'
              }`}
            >
              {masterInComposer ? (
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
          </div>
        </div>
      </div>

      {/* 5-Image Reference Contact Sheet */}
      <div>
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h4 className="text-xs font-semibold text-zinc-900">
            5 組非常規參考樣張（點擊可放大檢視完整構圖）
          </h4>
          <span className="text-[11px] font-mono text-zinc-500">
            12mm–14mm · Extreme Angles & Poses
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {HIGH_TENSION_REFERENCES.map((ref) => {
            const failed = Boolean(failedImgs[ref.id]);
            return (
              <button
                key={ref.id}
                type="button"
                onClick={() => setZoomRef(ref)}
                className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100 text-left block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
              >
                {!failed ? (
                  <img
                    src={ref.imagePath}
                    alt={ref.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImgs((prev) => ({ ...prev, [ref.id]: true }))}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 font-mono text-xs text-zinc-600">
                    {ref.indexLabel}
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300">
                    <span>{ref.indexLabel}</span>
                    <Maximize2 className="w-3 h-3 opacity-80 group-hover:opacity-100" />
                  </div>
                  <div className="text-xs font-medium leading-snug mt-0.5 line-clamp-2">
                    {ref.titleZh}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Modular Breakdown Sub-prompts */}
      <div>
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h4 className="text-xs font-semibold text-zinc-900">
            高張力構圖・4 大可拆解核心詞條（可單獨複製或混搭鏡頭）
          </h4>
          <span className="text-[11px] font-mono text-zinc-500">Modular Building Blocks</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HIGH_TENSION_BREAKDOWN.map((sub) => {
            const added = composerIds.includes(sub.id);
            return (
              <article
                key={sub.id}
                className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3.5"
              >
                <div>
                  <div className="text-xs font-mono text-zinc-500">
                    {sub.stepNo} · {sub.tag}
                  </div>
                  <h5 className="font-display text-base font-semibold text-zinc-900 mt-1">
                    {sub.titleZh}
                  </h5>
                  <p className="text-xs text-zinc-600 leading-relaxed mt-1">{sub.descZh}</p>
                  <div className="mt-3 bg-zinc-50 border border-zinc-200 rounded-lg p-3 font-mono text-xs leading-relaxed text-zinc-900 select-all">
                    <p className="line-clamp-3" title={sub.promptEn}>
                      {sub.promptEn}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <CopyButton
                    text={sub.promptEn}
                    label="複製此元素"
                    variant="secondary"
                    className="flex-1"
                    onCopied={() => onCopied?.(sub.titleZh)}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onAddToComposer({
                        id: sub.id,
                        titleZh: sub.titleZh,
                        promptEn: sub.promptEn,
                        categoryLabel: '高張力構圖',
                      })
                    }
                    className={`inline-flex items-center justify-center gap-1 min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      added
                        ? 'bg-[#FCF3EC] text-[#853D17] border-[#E8C4AD]'
                        : 'bg-white text-zinc-700 hover:bg-zinc-50 border-zinc-300'
                    }`}
                  >
                    {added ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{added ? '已加入' : '加入組合'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for inspecting any of the 5 references */}
      {zoomRef && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs"
          onClick={() => setZoomRef(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomRef.titleZh}
        >
          <div
            className="w-full max-w-2xl bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-200 bg-[#FAFAFA] shrink-0">
              <div className="min-w-0 pr-4">
                <div className="text-xs font-mono text-zinc-500">
                  {zoomRef.indexLabel} · 高張力非常規構圖參考
                </div>
                <h4 className="font-display text-base font-bold text-zinc-900 truncate mt-0.5">
                  {zoomRef.titleZh}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomRef(null)}
                aria-label="關閉放大視窗"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-200/70 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 space-y-4">
              <div className="bg-zinc-950 border border-zinc-200 rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={zoomRef.imagePath}
                  alt={zoomRef.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[58vh] object-contain"
                />
              </div>

              <p className="text-sm text-zinc-700 leading-relaxed">
                <span className="font-semibold text-zinc-900">構圖技法重點：</span>
                {zoomRef.techniqueZh}
              </p>

              <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 font-mono text-xs leading-relaxed text-zinc-900 select-all">
                {HIGH_TENSION_MASTER_STYLE.promptEn}
              </div>

              <CopyButton
                text={HIGH_TENSION_MASTER_STYLE.promptEn}
                label="一鍵複製高張力總結咒語"
                variant="primary"
                className="w-full"
                onCopied={() => onCopied?.('非常規高張力構圖總結咒語')}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
