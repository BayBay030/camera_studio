import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect } from 'react';

/**
 * 捲動動態（Premium：慢、順、不彈跳）
 * - ScrollProgress：頂端咖啡到琥珀色進度條
 * - useScrollReveal：區塊標題與卡片捲到時淡入上浮，同一排依序出現
 * 偏好「減少動態效果」的使用者會自動跳過。
 */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#9C4B1F] via-[#C9822B] to-[#E8B84A]"
    />
  );
}

const TARGETS = 'h2, h2 + p, [class*="grid"] > *';

export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sections = document.querySelectorAll<HTMLElement>('main > section');
    const seen = new Set<HTMLElement>();
    const timers: number[] = [];

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          // 被快速捲過（已在畫面上方）的元素，直接顯示，不播動畫
          if (!entry.isIntersecting) {
            if (entry.boundingClientRect.bottom < 0) {
              io.unobserve(el);
              el.classList.remove('sm-hidden', 'sm-show');
              el.style.transitionDelay = '';
            }
            continue;
          }
          io.unobserve(el);
          el.classList.add('sm-show');
          // 動畫結束後把我們加的 class 全拿掉，不干擾卡片原本的 hover 效果
          timers.push(
            window.setTimeout(() => {
              el.classList.remove('sm-hidden', 'sm-show');
              el.style.transitionDelay = '';
            }, 1100),
          );
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    sections.forEach((section) => {
      section.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (el instanceof SVGElement || seen.has(el) || el.closest('.fixed') || el.querySelector('.fixed')) return;
        seen.add(el);
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [el];
        const idx = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = `${Math.min(idx, 5) * 70}ms`;
        el.classList.add('sm-hidden');
        io.observe(el);
      });
    });

    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      seen.forEach((el) => {
        el.classList.remove('sm-hidden', 'sm-show');
        el.style.transitionDelay = '';
      });
    };
  }, []);
}

/** 滑鼠聚光：把游標位置寫成 CSS 變數，供各區段的光使用（觸控裝置與減少動態者略過） */
export function usePointerLight() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const root = document.documentElement;
    let raf = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        root.style.setProperty('--mx', `${x}px`);
        root.style.setProperty('--my', `${y}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}
