import { easeInOut, motion, MotionValue, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';

/**
 * 相機堆疊（捲動綁定）：
 * 一開始 10 台相機疊成一堆；往下捲時，6 台滑向左右兩側停在一半露出，4 台旋轉飛出畫面並淡出。
 * 往上捲會倒帶。偏好「減少動態效果」者只看到靜態的一堆。
 */

interface Cam {
  src: string;
  /** 相對寬度（1 = 基準寬度） */
  w: number;
  /** 堆疊時：位移 vw/vh、旋轉度數、縮放 */
  stack: { x: number; y: number; r: number; s: number };
  /** 結束時 */
  end: { x: number; y: number; r: number; s: number };
  /** 是否飛出畫面並淡出 */
  fly?: boolean;
}

const CAMS: Cam[] = [
  { src: '/assets/camera/cam-01.webp', w: 1.0, stack: { x: -3, y: -2, r: -14, s: 1 }, end: { x: -47, y: -27, r: -12, s: 1.15 } },
  { src: '/assets/camera/cam-02.webp', w: 1.1, stack: { x: 3, y: -3, r: 9, s: 1 }, end: { x: 48, y: -31, r: 8, s: 1.15 } },
  { src: '/assets/camera/cam-03.webp', w: 0.8, stack: { x: -1, y: 1, r: -5, s: 1.02 }, end: { x: -49, y: 6, r: 7, s: 1.25 } },
  { src: '/assets/camera/cam-04.webp', w: 1.05, stack: { x: 2, y: 2, r: 6, s: 1 }, end: { x: 49, y: 5, r: -7, s: 1.2 } },
  { src: '/assets/camera/cam-05.webp', w: 0.95, stack: { x: -3, y: 3, r: 12, s: 1 }, end: { x: -46, y: 35, r: 14, s: 1.15 } },
  { src: '/assets/camera/cam-06.webp', w: 1.1, stack: { x: 3, y: 4, r: -9, s: 1 }, end: { x: 48, y: 35, r: -10, s: 1.15 } },
  { src: '/assets/camera/cam-07.webp', w: 1.0, stack: { x: -2, y: -1, r: 16, s: 1 }, end: { x: -88, y: -42, r: -45, s: 1.3 }, fly: true },
  { src: '/assets/camera/cam-08.webp', w: 1.0, stack: { x: 2, y: 0, r: -17, s: 1 }, end: { x: 88, y: -46, r: 38, s: 1.3 }, fly: true },
  { src: '/assets/camera/cam-09.webp', w: 0.9, stack: { x: 0, y: 3, r: 4, s: 1.03 }, end: { x: -84, y: 50, r: 30, s: 1.3 }, fly: true },
  { src: '/assets/camera/cam-10.webp', w: 1.1, stack: { x: 1, y: -4, r: -3, s: 1.05 }, end: { x: 90, y: 52, r: -34, s: 1.3 }, fly: true },
];

function CameraItem({ cam, index, progress }: { cam: Cam; index: number; progress: MotionValue<number> }) {
  // 每台相機錯開起跑點，先停一下讓人看見那一堆
  const start = 0.1 + index * 0.025;
  const end = Math.min(0.97, 0.62 + index * 0.035);
  const opts = { ease: easeInOut };

  const x = useTransform(progress, [start, end], [`${cam.stack.x}vw`, `${cam.end.x}vw`], opts);
  const y = useTransform(progress, [start, end], [`${cam.stack.y}vh`, `${cam.end.y}vh`], opts);
  const rotate = useTransform(progress, [start, end], [cam.stack.r, cam.end.r], opts);
  const scale = useTransform(progress, [start, end], [cam.stack.s, cam.end.s], opts);
  const opacity = useTransform(progress, cam.fly ? [start, start + (end - start) * 0.6, end] : [0, 1], cam.fly ? [1, 1, 0] : [1, 1]);

  return (
    <div className="cam-slot" style={{ zIndex: index + 1, ['--cw' as string]: cam.w }}>
      <motion.img
        src={cam.src}
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="lazy"
        className="cam-img"
        style={{ x, y, rotate, scale, opacity }}
      />
    </div>
  );
}

export function CameraStack() {
  const ref = useRef<HTMLElement>(null);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.5 });
  const still = useMotionValue(0);
  const progress = reduced ? still : smooth;

  // 中央柔光：相機散開後慢慢淡出
  const glow = useTransform(progress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={ref}
      aria-label="復古相機裝飾"
      className={`cam-stack${reduced ? ' is-static' : ''}`}
    >
      <div className="cam-stage">
        <motion.div aria-hidden="true" className="cam-glow" style={{ opacity: glow }} />
        {CAMS.map((cam, i) => (
          <CameraItem key={cam.src} cam={cam} index={i} progress={progress} />
        ))}
      </div>
    </section>
  );
}
