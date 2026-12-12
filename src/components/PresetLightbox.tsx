import { Film, Plus, X } from 'lucide-react';
import { useEffect } from 'react';
import { StylePreset } from '../data/cameraPrompts';
import { CopyButton } from './CopyButton';

interface PresetLightboxProps {
  preset: StylePreset | null;
  onClose: () => void;
  onApplyToComposer: (preset: StylePreset) => void;
}

export function PresetLightbox({ preset, onClose, onApplyToComposer }: PresetLightboxProps) {
  useEffect(() => {
    if (!preset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preset, onClose]);

  if (!preset) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={preset.titleZh}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/55 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉預覽"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/90 text-zinc-700 hover:text-zinc-950 hover:bg-white border border-zinc-200 shadow-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 bg-zinc-100 relative min-h-[260px] lg:min-h-[420px] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-zinc-200">
            {preset.imagePath ? (
              <img
                src={preset.imagePath}
                alt={preset.imageAlt || preset.titleZh}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-zinc-100 to-zinc-200/70">
                <Film className="w-10 h-10 text-zinc-400 mb-3" />
                <p className="font-mono text-xs text-zinc-700">{preset.subtitleEn}</p>
                <p className="text-sm text-zinc-500 mt-1">{preset.aspectBadge}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono tabular-nums">
                <span>{preset.metaLine}</span>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 mt-2 tracking-tight">
                {preset.titleZh}
              </h3>
              <p className="text-xs text-zinc-500 font-mono mt-0.5">{preset.subtitleEn}</p>
              <p className="text-sm text-zinc-600 leading-relaxed mt-4">{preset.descZh}</p>

              <div className="mt-5">
                <div className="text-xs text-zinc-600 mb-2 font-medium">完整英文咒語</div>
                <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 font-mono text-xs leading-relaxed text-zinc-800 select-all">
                  {preset.promptEn}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-200">
              <CopyButton text={preset.promptEn} label="複製整組咒語" variant="primary" className="flex-1" />
              <button
                type="button"
                onClick={() => {
                  onApplyToComposer(preset);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg bg-white text-zinc-800 hover:text-zinc-950 hover:bg-zinc-100 border border-zinc-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>載入組合盒</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
