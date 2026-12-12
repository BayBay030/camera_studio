import { ArrowDown, ArrowUp, RotateCcw, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { CopyButton } from './CopyButton';

export interface ComposerItem {
  id: string;
  titleZh: string;
  promptEn: string;
  categoryLabel: string;
}

export type AspectRatioOption = 'none' | '--ar 2.39:1' | '--ar 16:9' | '--ar 9:16' | '--ar 4:5';

const ASPECT_OPTIONS: { value: AspectRatioOption; label: string }[] = [
  { value: 'none', label: '無後綴（通用）' },
  { value: '--ar 2.39:1', label: '2.39:1 電影寬銀幕' },
  { value: '--ar 16:9', label: '16:9 橫式標準' },
  { value: '--ar 9:16', label: '9:16 直式短影音' },
  { value: '--ar 4:5', label: '4:5 社群人像' },
];

interface ComposerDrawerProps {
  open: boolean;
  onClose: () => void;
  items: ComposerItem[];
  customPrefix: string;
  onCustomPrefixChange: (value: string) => void;
  aspectSuffix: AspectRatioOption;
  onAspectSuffixChange: (value: AspectRatioOption) => void;
  onRemoveItem: (id: string) => void;
  onMoveItem: (index: number, direction: -1 | 1) => void;
  onClearAll: () => void;
  combinedPrompt: string;
}

export function ComposerDrawer({
  open,
  onClose,
  items,
  customPrefix,
  onCustomPrefixChange,
  aspectSuffix,
  onAspectSuffixChange,
  onRemoveItem,
  onMoveItem,
  onClearAll,
  combinedPrompt,
}: ComposerDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="自訂咒語組合工作台"
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/40 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-xl h-full bg-white border-l border-zinc-200 flex flex-col justify-between overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-200">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 tracking-tight">
              攝影棚咒語組合盒
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              已選 {items.length} 項鏡頭參數 · 依「鏡頭位置優先、風格在後」串接
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉咒語組合盒"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 bg-[#FAFAFA]">
          <div>
            <label
              htmlFor="drawer-subject-input"
              className="block text-xs font-medium text-zinc-700 mb-2"
            >
              畫面主體開頭（選填，英文效果最佳）
            </label>
            <input
              id="drawer-subject-input"
              type="text"
              value={customPrefix}
              onChange={(e) => onCustomPrefixChange(e.target.value)}
              placeholder="例如：singer in silver trench coat standing on rainy rooftop"
              className="w-full bg-white border border-zinc-300 rounded-lg px-3.5 py-2.5 text-sm font-mono text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-medium text-zinc-700">已加入的鏡頭咒語模組</span>
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>全部清空</span>
                </button>
              )}
            </div>

            {items.length === 0 ? (
              <div className="border border-dashed border-zinc-300 rounded-xl p-6 text-center bg-white">
                <p className="text-sm text-zinc-700">尚未加入任何鏡頭參數</p>
                <p className="text-xs text-zinc-500 mt-1">
                  請在筆記清單點擊「+ 加入組合」，即可自由疊加鏡頭、運鏡、底片與光影。
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="bg-white border border-zinc-200 rounded-xl p-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-zinc-500 font-medium">
                        {item.categoryLabel} · {item.titleZh}
                      </div>
                      <p className="font-mono text-xs text-zinc-800 mt-1 break-words leading-relaxed">
                        {item.promptEn}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onMoveItem(idx, -1)}
                        disabled={idx === 0}
                        aria-label="上移"
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onMoveItem(idx, 1)}
                        disabled={idx === items.length - 1}
                        aria-label="下移"
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`移除 ${item.titleZh}`}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md text-zinc-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="block text-xs font-medium text-zinc-700 mb-2">
              畫幅比例參數（Midjourney / 通用）
            </span>
            <div className="flex flex-wrap gap-1.5">
              {ASPECT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onAspectSuffixChange(opt.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    aspectSuffix === opt.value
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-400 hover:text-zinc-950'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-zinc-700 mb-2">
              即時組裝預覽（可直接反白微調）
            </span>
            <div className="bg-white border border-zinc-200 rounded-xl p-4 font-mono text-xs leading-relaxed text-zinc-800 min-h-[110px] select-all">
              {combinedPrompt || (
                <span className="text-zinc-400">
                  加入任一鏡頭參數或輸入主體描述後，完整英文咒語會顯示於此處。
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-zinc-200 bg-white flex items-center justify-between gap-4">
          <span className="text-xs text-zinc-500 font-mono tabular-nums">
            {combinedPrompt.length} chars
          </span>
          <CopyButton
            text={combinedPrompt}
            label="複製完整組合咒語"
            variant="primary"
            className={!combinedPrompt ? 'opacity-40 pointer-events-none' : ''}
          />
        </div>
      </aside>
    </div>
  );
}
