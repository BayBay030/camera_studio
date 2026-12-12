import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { copyTextToClipboard } from '../utils/clipboard';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: 'primary' | 'secondary' | 'subtle';
  className?: string;
  onCopied?: () => void;
}

export function CopyButton({
  text,
  label = '一鍵複製',
  copiedLabel = '已複製',
  variant = 'primary',
  className = '',
  onCopied,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      onCopied?.();
    }
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.98]';

  const variantStyles = copied
    ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
    : variant === 'primary'
      ? 'bg-zinc-900 text-white hover:bg-zinc-800 border border-transparent'
      : variant === 'secondary'
        ? 'bg-white text-zinc-900 hover:bg-zinc-100 border border-zinc-300'
        : 'bg-transparent text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : `${label}：${text}`}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {copied ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
