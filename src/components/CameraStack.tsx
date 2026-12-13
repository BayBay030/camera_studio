import { motion, MotionValue, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';

/**
 * 相機散落 → 滑到兩側常駐（捲動綁定）
 * 1. 捲到這一區時，10 台小相機橫向散落在畫面中間。
 * 2. 繼續往下捲，它們依序滑向左右邊緣，停在「露出一半」的位置。
 * 3. 之後整個網站一直釘在視窗兩側（fixed、不擋滑鼠），並隨捲動輕輕漂浮。
 * 往上捲回去會倒帶。偏好「減少動態效果」者直接看到停在兩側的靜態版本。
 */

interface Cam {
  src: string;
  /** 相對寬度 */
  w: number;
  /** 散落時：x 為視窗寬度的百分比、y 為視窗高度的百分比、旋轉度數 */
  scatter: { x: number; y: number; r: number };
  /** 常駐時：side 左右、y 為視窗高度的百分比、旋轉度數 */
  rest: { side: -1 | 1; y: number; r: number };
}

// 排列順序同時決定上下疊放順序（後面的在上）
const CAMS: Cam[] = [
  { src: '/assets/camera/cam-01.webp', w: 1.0, scatter: { x: -39, y: -6, r: -12 }, rest: { side: -1, y: -34, r: -10 } },
  { src: '/assets/camera/cam-03.webp', w: 0.8, scatter: { x: -30, y: 5, r: 8 }, rest: { side: 1, y: -30, r: 9 } },
  { src: '/assets/camera/cam-05.webp', w: 0.95, scatter: { x: -21, y: -5, r: -6 }, rest: { side: -1, y: -14, r: 10 } },
  { src: '/assets/camera/cam-07.webp', w: 1.0, scatter: { x: -12, y: 6, r: 14 }, rest: { side: 1, y: -10, r: -8 } },
  { src: '/assets/camera/cam-09.webp', w: 0.9, scatter: { x: -4, y: -4, r: -4 }, rest: { side: -1, y: 8, r: -7 } },
  { src: '/assets/camera/cam-02.webp', w: 1.1, scatter: { x: 4, y: 5, r: 6 }, rest: { side: 1, y: 12, r: 8 } },
  { src: '/assets/camera/cam-04.webp', w: 1.05, scatter: { x: 13, y: -6, r: -10 }, rest: { side: -1, y: 28, r: 12 } },
  { src: '/assets/camera/cam-06.webp', w: 1.1, scatter: { x: 22, y: 4, r: 11 }, rest: { side: 1, y: 32, r: -9 } },
  { src: '/assets/camera/cam-08.webp', w: 1.0, scatter: { x: 31, y: -4, r: -7 }, rest: { side: -1, y: 44, r: -8 } },
  { src: '/assets/camera/cam-10.webp', w: 1.1, scatter: { x: 39, y: 6, r: 9 }, rest: { side: 1, y: 47, r: 7 } },
];

const REST_SCALE = 1.0;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (a === b ? 0 : (b - a) * t);

/** 與 CSS 的 clamp(56px, 6.5vw, 104px) 一致 */
const baseWidth = () => Math.min(104, Math.max(56, window.innerWidth * 0.065));

function CameraItem({
  cam,
  index,
  progress,
  scrollY,
}: {
  cam: Cam;
  index: number;
  progress: MotionValue<number>;
  scrollY: MotionValue<number>;
}) {
  const start = 0.14 + index * 0.05;
  const end = Math.min(0.97, start + 0.38);

  const x = useTransform(progress, (p) => {
    const t = easeInOut(clamp01((p - start) / (end - start)));
    const vw = window.innerWidth;
    const w = baseWidth() * cam.w * REST_SCALE;
    const visible = vw < 640 ? 0.3 : 0.5; // 露出比例
    const restX = cam.rest.side * (vw / 2 + w / 2 - visible * w);
    return lerp((cam.scatter.x / 100) * vw, restX, t);
  });
  const y = useTransform([progress, scrollY] as MotionValue<number>[], ([p, sy]: number[]) => {
    const t = easeInOut(clamp01((p - start) / (end - start)));
    const vh = window.innerHeight;
    const base = lerp((cam.scatter.y / 100) * vh, (cam.rest.y / 100) * vh, t);
    // 常駐後隨捲動輕輕漂浮（只在停好之後才有）
    const drift = Math.sin(sy / 380 + index * 1.7) * 7 * t;
    return base + drift;
  });
  const rotate = useTransform(progress, (p) => {
    const t = easeInOut(clamp01((p - start) / (end - start)));
    return lerp(cam.scatter.r, cam.rest.r, t);
  });

  return (
    <div className="cam-slot" style={{ zIndex: index + 1, ['--cw' as string]: cam.w }}>
      <motion.img
        src={cam.src}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="cam-img"
        style={{ x, y, rotate }}
      />
    </div>
  );
}

export function CameraStack() {
  const ref = useRef<HTMLElement>(null);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 進場：這一區從畫面下方捲上來的過程（相機跟著一起上來）
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  // 散開：這一區釘住期間
  const { scrollYProgress: pinned } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const { scrollY } = useScroll();

  const smoothPinned = useSpring(pinned, { stiffness: 110, damping: 26, mass: 0.5 });
  const done = useMotionValue(1);
  const progress = reduced ? done : smoothPinned;

  const layerY = useTransform(enter, (p) => (reduced ? 0 : (1 - p) * window.innerHeight));
  const layerOpacity = useTransform(enter, (p) => (reduced ? 1 : p > 0 ? 1 : 0));
  const glow = useTransform(progress, [0, 0.5], [1, 0]);

  return (
    <>
      <section ref={ref} aria-label="復古相機裝飾" className="cam-stack">
        <div className="cam-stage">
          <motion.div aria-hidden="true" className="cam-glow" style={{ opacity: glow }} />
        </div>
      </section>
      <motion.div aria-hidden="true" className="cam-layer" style={{ y: layerY, opacity: layerOpacity }}>
        {CAMS.map((cam, i) => (
          <CameraItem key={cam.src} cam={cam} index={i} progress={progress} scrollY={scrollY} />
        ))}
      </motion.div>
    </>
  );
}
