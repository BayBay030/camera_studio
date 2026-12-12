import { Check, Plus, X } from 'lucide-react';
import { useEffect } from 'react';
import { CameraPromptItem } from '../data/cameraPrompts';
import { ComposerItem } from './ComposerDrawer';
import { CopyButton } from './CopyButton';
import { PromptVisualRef } from './PromptVisualRef';

interface PromptRefModalProps {
  item: CameraPromptItem | null;
  inComposer: boolean;
  onClose: () => void;
  onToggleComposer: (item: ComposerItem) => void;
  onCopied?: (title: string) => void;
}

export function PromptRefModal({
  item,
  inComposer,
  onClose,
  onToggleComposer,
  onCopied,
}: PromptRefModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.titleZh}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/55 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉圖解預覽"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/95 text-zinc-700 hover:text-zinc-950 border border-zinc-200 shadow-xs transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <div className="text-xs font-mono text-[#9C4B1F] font-medium">
              {item.categoryLabel} · {item.useCaseLabel} · {item.specTag}
            </div>
            <h3 className="font-display text-2xl font-bold text-zinc-900 mt-1.5 tracking-tight">
              {item.titleZh}
            </h3>
          </div>

          <div className="pointer-events-none">
            <PromptVisualRef item={item} expanded />
          </div>

          <div className="space-y-2">
            <p className="text-sm text-zinc-700 leading-relaxed">{item.descZh}</p>
            <p className="text-xs text-zinc-500">筆記建議：{item.pairingTipZh}</p>
          </div>

          <div>
            <div className="text-xs font-medium text-zinc-600 mb-2">對應英文咒語</div>
            <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 font-mono text-xs leading-relaxed text-zinc-900 select-all">
              {item.promptEn}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-zinc-200">
            <CopyButton
              text={item.promptEn}
              label="一鍵複製"
              variant="primary"
              className="flex-1"
              onCopied={() => onCopied?.(item.titleZh)}
            />
            <button
              type="button"
              onClick={() =>
                onToggleComposer({
                  id: item.id,
                  titleZh: item.titleZh,
                  promptEn: item.promptEn,
                  categoryLabel: item.categoryLabel,
                })
              }
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                inComposer
                  ? 'bg-[#FCF3EC] text-[#853D17] border-[#E8C4AD]'
                  : 'bg-white text-zinc-700 hover:bg-zinc-50 border-zinc-300'
              }`}
            >
              {inComposer ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{inComposer ? '已在組合盒' : '加入組合盒'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
