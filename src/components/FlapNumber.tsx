import { useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

/**
 * 機械翻牌數字（split-flap）：捲動進入畫面時，數字一張一張快速翻到目標值。
 * 偏好「減少動態效果」者直接顯示最終數字。點一下可重翻。
 */

const STEPS = 9;
const STEP_MS = 125;

function buildSeq(target: number): number[] {
  return Array.from({ length: STEPS + 1 }, (_, k) => (target - STEPS + k + 100) % 10);
}

function Digit({ target, run, delay, reduced }: { target: number; run: number; delay: number; reduced: boolean }) {
  const seq = buildSeq(target);
  const [idx, setIdx] = useState(reduced ? STEPS : 0);

  useEffect(() => {
    if (reduced) {
      setIdx(STEPS);
      return;
    }
    if (run === 0) {
      setIdx(0);
      return;
    }
    setIdx(0);
    let i = 0;
    let timer = 0;
    const tick = () => {
      i += 1;
      setIdx(i);
      if (i < STEPS) timer = window.setTimeout(tick, STEP_MS);
    };
    timer = window.setTimeout(tick, delay);
    return () => window.clearTimeout(timer);
  }, [run, delay, reduced, target]);

  const nxt = seq[idx];
  const cur = idx === 0 ? nxt : seq[idx - 1];
  const flipping = idx > 0;

  return (
    <span className="flap">
      <span className="flap-half flap-top"><span>{nxt}</span></span>
      <span className="flap-half flap-bottom"><span>{cur}</span></span>
      {flipping && (
        <>
          <span key={`t${idx}`} className="flap-half flap-top flap-fold-top"><span>{cur}</span></span>
          <span key={`b${idx}`} className="flap-half flap-bottom flap-fold-bottom"><span>{nxt}</span></span>
        </>
      )}
    </span>
  );
}

export function FlapNumber({ value, tone = 'light' }: { value: string; tone?: 'light' | 'dark' }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [run, setRun] = useState(0);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (inView) setRun((r) => (r === 0 ? 1 : r));
  }, [inView]);

  const digits = value.split('').map((d) => parseInt(d, 10));

  return (
    <span
      ref={ref}
      className={`flap-num${tone === 'dark' ? ' is-dark' : ''}`}
      aria-hidden="true"
      title="點一下重翻"
      onClick={() => setRun((r) => r + 1)}
    >
      {digits.map((d, i) => (
        <Digit key={i} target={d} run={run} delay={i * 110} reduced={reduced} />
      ))}
    </span>
  );
}
