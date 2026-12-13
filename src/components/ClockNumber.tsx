import { useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

/**
 * 電子鬧鐘七段顯示數字：捲動進入畫面後，各位數隨機跳動，再依序「跳」到正確數字並閃一下。
 * 偏好「減少動態效果」者直接顯示最終數字。點一下可重播。
 */

const SEGMENTS: Record<string, string> = {
  a: '11,3 49,3 43,11 17,11',
  b: '52,6 52,46 48,50 44,46 44,14',
  c: '52,54 48,50 44,54 44,86 52,94',
  d: '11,97 49,97 43,89 17,89',
  e: '8,54 12,50 16,54 16,86 8,94',
  f: '8,6 16,14 16,46 12,50 8,46',
  g: '13,50 18,46 42,46 47,50 42,54 18,54',
};

const DIGIT_SEGS: string[] = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];

function SegDigit({ value, landed }: { value: number | null; landed: number }) {
  const lit = value === null ? '' : DIGIT_SEGS[value];
  return (
    <svg
      key={landed}
      className={`seg-digit${landed ? ' seg-landed' : ''}`}
      viewBox="0 0 60 100"
      aria-hidden="true"
    >
      {Object.entries(SEGMENTS).map(([k, pts]) => (
        <polygon key={k} points={pts} className={lit.includes(k) ? 'seg-on' : 'seg-off'} />
      ))}
    </svg>
  );
}

function useDigit(target: number, run: number, reduced: boolean, settleMs: number) {
  const [value, setValue] = useState<number | null>(reduced ? target : null);
  const [landed, setLanded] = useState(0);

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }
    if (run === 0) {
      setValue(null);
      return;
    }
    let prev = -1;
    const started = performance.now();
    const id = window.setInterval(() => {
      if (performance.now() - started >= settleMs) {
        window.clearInterval(id);
        setValue(target);
        setLanded((n) => n + 1);
        return;
      }
      let r = Math.floor(Math.random() * 10);
      if (r === prev || r === target) r = (r + 3) % 10;
      prev = r;
      setValue(r);
    }, 75);
    return () => window.clearInterval(id);
  }, [run, reduced, target, settleMs]);

  return { value, landed };
}

export function ClockNumber({ value, tone = 'light' }: { value: string; tone?: 'light' | 'dark' }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [run, setRun] = useState(0);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (inView) setRun((r) => (r === 0 ? 1 : r));
  }, [inView]);

  const [tens, ones] = value.split('').map((d) => parseInt(d, 10));
  const d1 = useDigit(tens, run, reduced, 650);
  const d2 = useDigit(ones, run, reduced, 1000);

  return (
    <span
      ref={ref}
      className={`clock-num${tone === 'dark' ? ' is-dark' : ''}`}
      aria-hidden="true"
      title="點一下重播"
      onClick={() => setRun((r) => r + 1)}
    >
      <SegDigit value={d1.value} landed={d1.landed} />
      <SegDigit value={d2.value} landed={d2.landed} />
    </span>
  );
}
