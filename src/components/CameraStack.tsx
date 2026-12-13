import { motion, MotionValue, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';

/**
 * 相機：一開始就從首頁下方那塊灰色冒出來（橫向散落）→ 捲動時升到畫面中間 → 滑向左右邊緣常駐。
 * 1. 第一屏：相機散在首頁下緣的灰色區塊裡。
 * 2. 往下捲：這一區的灰色底往上，相機慢一點升到畫面中間。
 * 3. 釘住期間：相機依序（順序是亂的）滑向兩側，各自露出不同比例，停好後整個網站一直釘在邊緣。
 * 往上捲回去會倒帶。偏好「減少動態效果」者直接看到停在兩側的靜態版本。
 */

interface Cam {
  src: string;
  /** 相對寬度 */
  w: number;
  /** 散落時：x 為視窗寬度百分比、y 為視窗高度百分比（相對堆中心）、旋轉度數 */
  scatter: { x: number; y: number; r: number };
  /** 常駐時：side 左右、y 為視窗高度百分比（相對畫面中心）、visible 露出比例、旋轉度數 */
  rest: { side: -1 | 1; y: number; visible: number; r: number };
  /** 起跑順序（0 最先）— 刻意打亂 */
  order: number;
}

const CAMS: Cam[] = [
  { src: '/assets/camera/cam-01.webp', w: 1.0, scatter: { x: -37, y: -1.5, r: -15 }, rest: { side: -1, y: -38, visible: 0.5, r: -16 }, order: 3 },
  { src: '/assets/camera/cam-03.webp', w: 0.8, scatter: { x: -26, y: 2.5, r: 9 }, rest: { side: -1, y: -3, visible: 0.4, r: 11 }, order: 8 },
  { src: '/assets/camera/cam-05.webp', w: 0.95, scatter: { x: -17, y: -2.5, r: -7 }, rest: { side: 1, y: -27, visible: 0.6, r: -9 }, order: 1 },
  { src: '/assets/camera/cam-07.webp', w: 1.0, scatter: { x: -7, y: 3, r: 16 }, rest: { side: -1, y: 44, visible: 0.35, r: 17 }, order: 6 },
  { src: '/assets/camera/cam-09.webp', w: 0.9, scatter: { x: 2, y: -1, r: -5 }, rest: { side: -1, y: 15, visible: 0.62, r: -22 }, order: 0 },
  { src: '/assets/camera/cam-02.webp', w: 1.1, scatter: { x: 9, y: 2.8, r: 7 }, rest: { side: 1, y: -44, visible: 0.45, r: 14 }, order: 9 },
  { src: '/assets/camera/cam-04.webp', w: 1.05, scatter: { x: 18, y: -3, r: -11 }, rest: { side: 1, y: -9, visible: 0.38, r: 21 }, order: 4 },
  { src: '/assets/camera/cam-06.webp', w: 1.1, scatter: { x: 25, y: 1.5, r: 12 }, rest: { side: 1, y: 8, visible: 0.55, r: -13 }, order: 7 },
  { src: '/assets/camera/cam-08.webp', w: 1.0, scatter: { x: 32, y: -2, r: -8 }, rest: { side: 1, y: 27, visible: 0.4, r: 6 }, order: 2 },
  { src: '/assets/camera/cam-10.webp', w: 1.1, scatter: { x: 40, y: 3, r: 10 }, rest: { side: 1, y: 43, visible: 0.65, r: -19 }, order: 5 },
];

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** 與 CSS 的 clamp(56px, 6.5vw, 104px) 一致 */
const baseWidth = () => Math.min(104, Math.max(56, window.innerWidth * 0.065));

function CameraItem({
  cam,
  index,
  progress,
  scrollY,
  heapOffset,
}: {
  cam: Cam;
  index: number;
  progress: MotionValue<number>;
  scrollY: MotionValue<number>;
  /** 堆中心相對畫面中心的垂直位移（px）：從第一屏下緣的灰色區升到畫面中間 */
  heapOffset: MotionValue<number>;
}) {
  // 節奏壓短：約 3/4 的釘住距離內就全部到位，01 區才能早點接上
  const start = 0.04 + cam.order * 0.05;
  const end = start + 0.26;
  const spread = (p: number) => easeInOut(clamp01((p - start) / (end - start)));

  const x = useTransform(progress, (p) => {
    const t = spread(p);
    const vw = window.innerWidth;
    const w = baseWidth() * cam.w;
    const visible = vw < 640 ? cam.rest.visible * 0.6 : cam.rest.visible;
    const restX = cam.rest.side * (vw / 2 + w / 2 - visible * w);
    return lerp((cam.scatter.x / 100) * vw, restX, t);
  });
  const y = useTransform([progress, scrollY, heapOffset] as MotionValue<number>[], ([p, sy, ho]: number[]) => {
    const t = spread(p);
    const vh = window.innerHeight;
    const scatterY = ho + (cam.scatter.y / 100) * vh;
    const base = lerp(scatterY, (cam.rest.y / 100) * vh, t);
    // 常駐後隨捲動輕輕漂浮（只在停好之後才有）
    const drift = Math.sin(sy / 380 + index * 1.7) * 7 * t;
    return base + drift;
  });
  const rotate = useTransform(progress, (p) => lerp(cam.scatter.r, cam.rest.r, spread(p)));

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

  // 釘住期間的散開進度
  const { scrollYProgress: pinned } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const { scrollY } = useScroll();

  const smoothPinned = useSpring(pinned, { stiffness: 110, damping: 26, mass: 0.5 });
  const done = useMotionValue(1);
  const progress = reduced ? done : smoothPinned;

  // 堆中心：第一屏時落在「首頁下緣灰色區」中央，捲到區塊頂端釘住時升到畫面正中
  const heapOffset = useTransform(scrollY, (s) => {
    const vh = window.innerHeight;
    const top = (ref.current?.getBoundingClientRect().top ?? vh) + s; // 這一區距頁面頂端的距離
    const band = vh - top; // 第一屏下緣露出的灰色高度
    // 灰色區夠高就放在它正中；太矮（小螢幕）就讓相機探出畫面下緣，確保第一屏看得到
    const startY = Math.min(top + band / 2, vh - 52);
    const q = top > 0 ? clamp01(s / top) : 1;
    return lerp(startY, vh / 2, q) - vh / 2;
  });

  const glowY = useTransform(heapOffset, (v) => v);
  const glow = useTransform(progress, [0, 0.45], [1, 0]);

  return (
    <>
      <section ref={ref} aria-label="復古相機裝飾" className="cam-stack">
        <div className="cam-stage" />
      </section>
      <div aria-hidden="true" className="cam-layer">
        <motion.div className="cam-glow" style={{ y: glowY, opacity: glow }} />
        {CAMS.map((cam, i) => (
          <CameraItem
            key={cam.src}
            cam={cam}
            index={i}
            progress={progress}
            scrollY={scrollY}
            heapOffset={heapOffset}
          />
        ))}
      </div>
    </>
  );
}
