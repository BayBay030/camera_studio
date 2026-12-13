import { useState } from 'react';
import { CameraPromptItem } from '../data/cameraPrompts';

const IMG = {
  bay14: '/src/assets/images/focal_14mm_bay_1797102577586.jpg',
  bay35: '/src/assets/images/focal_35mm_anamorphic_bay_1797102577333.jpg',
  bay50: '/src/assets/images/focal_50mm_bay_1797102579052.jpg',
  bay85: '/src/assets/images/focal_85mm_bay_1797102579332.jpg',
  bay200: '/src/assets/images/focal_200mm_bay_1797102580597.jpg',
  helios: '/src/assets/images/ref_helios_swirly_1797103372162.jpg',
  dutch: '/src/assets/images/ref_dutch_low_angle_1797103372106.jpg',
  bicolor: '/src/assets/images/ref_bicolor_split_1797103373560.jpg',
  chiaroscuro: '/src/assets/images/ref_chiaroscuro_1797103373272.jpg',
  shutter: '/src/assets/images/ref_shutter_drag_1797103374469.jpg',
  prism: '/src/assets/images/ref_prism_refraction_1797103373798.jpg',
  leafLight: '/src/assets/images/light_dappled_leaf.jpg',
  prismRainbow: '/src/assets/images/light_prism_rainbow.jpg',
  bokehSpots: '/src/assets/images/light_bokeh_spots.jpg',
  movTruck: '/src/assets/images/mov_truck.jpg',
  movPedestal: '/src/assets/images/mov_pedestal.jpg',
  movPan: '/src/assets/images/mov_pan.jpg',
  movTilt: '/src/assets/images/mov_tilt.jpg',
  movRoll: '/src/assets/images/mov_roll.jpg',
  promist: '/src/assets/images/ref_black_promist_1797103686166.jpg',
  anamorphicMv: '/src/assets/images/style_anamorphic_mv_studio_1797111330940.jpg',
  wongKarWai: '/src/assets/images/style_wongkarwai_neon_studio_1797111330960.jpg',
  analog16mm: '/src/assets/images/style_16mm_analog_studio_1797111331641.jpg',
  brutalist: '/src/assets/images/style_dutch_mv_studio_1797111331847.jpg',
  jpStudio: '/src/assets/images/hero_japanese_studio_1797102163779.jpg',
  silverOlive: '/src/assets/images/ref_silver_olive_studio_1797108028778.jpg',
  motionBlurRef: '/src/assets/images/ref_motion_blur_studio_1797108028985.jpg',
  fisheyeStudio: '/src/assets/images/ref_fisheye_studio_1797108029455.jpg',
  directFlash: '/src/assets/images/ref_direct_flash_studio_1797110125534.jpg',
};

interface VisualConfig {
  src?: string;
  secondarySrc?: string;
  filterStyle?: string;
  objectPosition?: string;
  extraImgClass?: string;
  naturalPortrait?: boolean;
  overlayType?:
    | 'anamorphic-bars'
    | 'cinestill-halation'
    | 'gate-16mm'
    | 'arri-reticle'
    | 'red-reticle'
    | 'leica-frame'
    | 'portra-6x7'
    | 'imax-70'
    | 'probe-macro'
    | 'dolly-in'
    | 'low-angle'
    | 'dutch-angle'
    | 'fpv-dive'
    | 'snorricam'
    | 'orbit-360'
    | 'birds-eye'
    | 'handheld'
    | 'ecu-eyes'
    | 'teal-orange'
    | 'pro-mist'
    | 'split-diopter'
    | 'strobe'
    | 'vhs'
    | 'double-exp'
    | 'light-leak'
    | 'motion-blur'
    | 'direct-flash'
    | 'soft-defocus'
    | 'foreground-blur';
  caption: string;
  /** 圖片接近 4:3 時，卡片改用 4:3 框，避免上下被裁掉 */
  aspect43?: boolean;
}

const VISUAL_MAP: Record<string, VisualConfig> = {
  // 01. Lenses
  'lens-35mm-anamorphic': {
    src: IMG.bay35,
    overlayType: 'anamorphic-bars',
    caption: '35mm 變形寬銀幕 · 水平拉絲光斑',
  },
  'lens-85mm-prime': {
    src: IMG.bay85,
    caption: '85mm f/1.2 · 背景奶油散景',
  },
  'lens-14mm-ultrawide': {
    src: IMG.bay14,
    caption: '14mm 超廣角 · 空間大縱深拉伸',
  },
  'lens-cooke-anamorphic': {
    src: IMG.analog16mm,
    objectPosition: '50% 34%',
    filterStyle: 'saturate(1.08) contrast(0.96) sepia(0.1)',
    overlayType: 'anamorphic-bars',
    caption: 'Cooke /i · 溫潤膚色與柔和高光',
  },
  'lens-helios-swirly': {
    src: IMG.helios,
    caption: 'Helios 58mm · 經典漩渦散景',
  },
  'lens-200mm-telephoto': {
    src: IMG.bay200,
    caption: '200mm 長焦 · 背景巨幅壓縮貼近',
  },
  'lens-probe-macro': {
    src: IMG.bay50,
    extraImgClass: 'scale-150',
    objectPosition: '46% 62%',
    overlayType: 'probe-macro',
    caption: '24mm 探針微距 · 貼近穿鏡細節',
  },
  'lens-50mm-standard': {
    src: IMG.bay50,
    caption: '50mm 標準鏡 · 人眼自然視角',
  },

  // 02. Cameras & Film Stocks
  'cam-arri-alexa-35': {
    src: IMG.bay50,
    filterStyle: 'contrast(1.04) saturate(1.02)',
    overlayType: 'arri-reticle',
    caption: 'ARRI Alexa 35 · 柔和高光與寬容度',
  },
  'cam-kodak-500t': {
    src: IMG.wongKarWai,
    objectPosition: '50% 54%',
    overlayType: 'gate-16mm',
    caption: 'Vision3 500T · 鎢絲燈夜色顆粒',
  },
  'cam-cinestill-800t': {
    src: IMG.bay50,
    filterStyle: 'hue-rotate(-8deg) saturate(1.18) contrast(1.08)',
    overlayType: 'cinestill-halation',
    caption: 'CineStill 800T · 亮部紅暈 Halation',
  },
  'cam-16mm-bolex': {
    src: IMG.analog16mm,
    objectPosition: '50% 34%',
    filterStyle: 'contrast(1.1) sepia(0.14)',
    overlayType: 'gate-16mm',
    caption: '16mm Bolex · 粗粒片門與復古感',
  },
  'cam-kodak-portra-400': {
    src: IMG.bay85,
    filterStyle: 'sepia(0.18) saturate(1.14) brightness(1.04)',
    overlayType: 'portra-6x7',
    caption: 'Portra 400 · 暖調透亮膚色',
  },
  'cam-red-vraptor': {
    src: IMG.bay50,
    filterStyle: 'contrast(1.24) saturate(0.92) brightness(0.98)',
    overlayType: 'red-reticle',
    caption: 'RED 8K VV · 高銳利冷冽現代感',
  },
  'cam-imax-70mm': {
    src: IMG.brutalist,
    objectPosition: '50% 62%',
    overlayType: 'imax-70',
    caption: 'IMAX 70mm · 超大畫幅空間微反差',
  },
  'cam-leica-m11': {
    src: IMG.bay35,
    filterStyle: 'grayscale(0.55) contrast(1.2)',
    overlayType: 'leica-frame',
    caption: 'Leica M11 · 旁軸街拍微反差空氣感',
  },

  // 03. Camera Movement & Framing
  'mov-low-angle-hero': {
    src: IMG.dutch,
    objectPosition: '50% 35%',
    overlayType: 'low-angle',
    caption: '低角度仰拍 · 強化人物氣場',
  },
  'mov-truck': { src: IMG.movTruck, aspect43: true, caption: 'Truck 橫移 · 機身左右平移' },
  'mov-pedestal': { src: IMG.movPedestal, aspect43: true, caption: 'Pedestal 升降 · 機身垂直升降' },
  'mov-pan': { src: IMG.movPan, aspect43: true, caption: 'Pan 水平搖攝 · 機身不動鏡頭左右轉' },
  'mov-tilt-vertical': { src: IMG.movTilt, aspect43: true, caption: 'Tilt 垂直搖攝 · 機身不動鏡頭上下轉' },
  'mov-roll': { src: IMG.movRoll, aspect43: true, caption: 'Roll 滾轉 · 繞鏡頭光軸旋轉' },
  'light-bokeh-spots': { src: IMG.bokehSpots, caption: '柔焦圓形光斑 · 疊合散景與暖色漏光' },
  'mov-slow-dolly-in': {
    src: IMG.bay50,
    overlayType: 'dolly-in',
    caption: '滑軌推進 · 穩定拉近情緒張力',
  },
  'mov-dutch-tilt': {
    src: IMG.dutch,
    overlayType: 'dutch-angle',
    caption: '荷蘭式傾斜 20° · 戲劇張力失衡',
  },
  'mov-fpv-dive': {
    src: IMG.brutalist,
    objectPosition: '50% 62%',
    overlayType: 'fpv-dive',
    caption: 'FPV 高速俯衝 · 空間穿行軌跡',
  },
  'mov-snorricam': {
    src: IMG.bay35,
    overlayType: 'snorricam',
    caption: '胸前固定架 · 主體鎖定背景旋轉',
  },
  'mov-360-orbit': {
    src: IMG.bay50,
    overlayType: 'orbit-360',
    caption: '360° 環繞運鏡 · 動態視差轉換',
  },
  'mov-birds-eye': {
    overlayType: 'birds-eye',
    caption: '90° 上帝俯拍 · 全對稱幾何構圖',
  },
  'mov-handheld-raw': {
    src: IMG.bay35,
    overlayType: 'handheld',
    caption: '貼身手持呼吸感 · 寫實臨場微震',
  },
  'mov-ecu-eyes': {
    src: IMG.bay200,
    extraImgClass: 'scale-150',
    objectPosition: '50% 30%',
    overlayType: 'ecu-eyes',
    caption: 'ECU 極端大特寫 · 鎖定雙眼微光',
  },

  // 04. Lighting & Color
  'light-chiaroscuro': {
    src: IMG.chiaroscuro,
    caption: '明暗對照法 · 單燈雕塑立體陰影',
  },
  'light-volumetric-rays': {
    src: IMG.brutalist,
    objectPosition: '50% 62%',
    caption: '煙霧體積光 · 穿透霧氣的光柱',
  },
  'light-teal-orange': {
    src: IMG.bay50,
    filterStyle: 'contrast(1.14) saturate(1.25)',
    overlayType: 'teal-orange',
    caption: 'Teal & Orange · 暗部青藍亮部暖橙',
  },
  'light-bleach-bypass': {
    src: IMG.bay35,
    filterStyle: 'saturate(0.3) contrast(1.42) brightness(0.95)',
    caption: 'Bleach Bypass · 低飽和銀鹽冷灰調',
  },
  'light-bicolor-split': {
    src: IMG.bicolor,
    caption: '雙色冷暖劈面光 · 紅藍高反差',
  },
  'light-golden-rim': {
    src: IMG.analog16mm,
    objectPosition: '50% 34%',
    filterStyle: 'sepia(0.14) saturate(1.15)',
    caption: '黃金時刻逆光 · 溫暖髮絲輪廓光',
  },
  'light-practical-neon': {
    src: IMG.wongKarWai,
    objectPosition: '50% 54%',
    caption: '實景現場光源 · 檯燈與招牌自然光',
  },
  'light-soft-window': {
    src: IMG.jpStudio,
    caption: '大窗自然柔光 · 潔淨細膩階調',
  },
  'fx-dappled-shadow-light': {
    src: IMG.leafLight,
    caption: '斑駁樹影光斑 · 柔和過曝與葉影',
  },
  'fx-iridescent-prism-flare': {
    src: IMG.prismRainbow,
    caption: '彩虹稜鏡光斑 · 紙牆上的色散亮片',
  },

  // 05. MV FX
  'fx-step-printing': {
    src: IMG.shutter,
    caption: '低快門抽格殘影 · 夢幻時間軌跡',
  },
  'fx-pro-mist': {
    src: IMG.promist,
    secondarySrc: IMG.bay50,
    overlayType: 'pro-mist',
    caption: '左：無濾鏡銳利 ｜ 右：Black Pro-Mist 高光柔霧暈染',
  },
  'fx-split-diopter': {
    src: IMG.bay85,
    secondarySrc: IMG.bay14,
    overlayType: 'split-diopter',
    caption: '分裂屈光鏡 · 近景與遠景同時清晰',
  },
  'fx-prism-refraction': {
    src: IMG.prism,
    caption: '稜鏡折射 · 彩虹色散與重影邊框',
  },
  'fx-strobe-freeze': {
    src: IMG.bay14,
    filterStyle: 'contrast(1.48) brightness(0.86) grayscale(0.2)',
    overlayType: 'strobe',
    caption: '頻閃凍結 · 黑場高速閃光凝固動態',
  },
  'fx-239-letterbox': {
    src: IMG.anamorphicMv,
    objectPosition: '50% 34%',
    overlayType: 'anamorphic-bars',
    caption: '2.39:1 寬銀幕 · 電影上下黑邊構圖',
  },
  'fx-vhs-90s': {
    src: IMG.bay50,
    filterStyle: 'saturate(1.22) contrast(1.06) sepia(0.15)',
    overlayType: 'vhs',
    caption: '90s VHS · 磁帶掃描線與溢色質感',
  },
  'fx-double-exposure': {
    src: IMG.bay85,
    secondarySrc: IMG.anamorphicMv,
    overlayType: 'double-exp',
    caption: '雙重曝光 · 人像剪影疊合夜色燈影',
  },
  'fx-film-light-leak': {
    src: IMG.analog16mm,
    objectPosition: '50% 34%',
    filterStyle: 'contrast(1.06) saturate(1.12)',
    overlayType: 'light-leak',
    caption: '底片漏光 · 邊緣暖橘紅溢色光斑',
  },
  'fx-silver-olive-film': {
    src: IMG.silverOlive,
    objectPosition: '50% 35%',
    caption: '底片銀鹽褪色 · 綠咖暗部與低對比灰階亮部',
  },
  'fx-lens-motion-blur': {
    src: IMG.motionBlurRef,
    objectPosition: '50% 42%',
    caption: '鏡頭模糊 / 動態模糊 · 擺鏡速度拖影實拍',
  },
  'fx-fisheye-peephole': {
    src: IMG.fisheyeStudio,
    objectPosition: '50% 44%',
    caption: '8mm 魚眼 / 貓眼 · 180° 球面變形與圓框暗角',
  },
  'fx-lowlight-flash': {
    src: IMG.directFlash,
    objectPosition: '50% 34%',
    caption: '低光源直閃 · 臉部微過曝・瞳孔高光與背後清晰硬影',
  },
  'fx-film-soft-defocus': {
    src: IMG.bay85,
    filterStyle: 'blur(2.6px) sepia(0.14) saturate(1.08) contrast(0.95)',
    overlayType: 'soft-defocus',
    caption: '底片微失焦 · 柔化焦平面與鬆弛抓拍感',
  },
  'fx-foreground-blur': {
    src: IMG.bay85,
    objectPosition: '62% 40%',
    overlayType: 'foreground-blur',
    caption: '前景模糊 · 左側近景虛化遮擋製造窺視景深',
  },
};

interface PromptVisualRefProps {
  item: CameraPromptItem;
  onInspect?: () => void;
  expanded?: boolean;
}

export function PromptVisualRef({ item, onInspect, expanded = false }: PromptVisualRefProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const cfg = VISUAL_MAP[item.id] || {
    src: IMG.bay50,
    caption: `${item.titleZh} · ${item.specTag}`,
  };

  const usePortraitModalFit = expanded && Boolean(cfg.naturalPortrait);

  return (
    <button
      type="button"
      onClick={onInspect}
      aria-label={`放大預覽 ${item.titleZh} 視覺參考`}
      className={`group relative w-full bg-zinc-900 rounded-xl overflow-hidden border border-zinc-200 block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
        usePortraitModalFit ? 'h-[52vh] max-h-[520px]' : cfg.aspect43 ? 'aspect-[4/3]' : 'aspect-[16/9]'
      }`}
    >
      {/* Special Pure Schematic: 90° Bird's-Eye Top-Down */}
      {cfg.overlayType === 'birds-eye' ? (
        <div className="w-full h-full bg-[#18181B] relative flex items-center justify-center">
          <svg
            viewBox="0 0 320 180"
            className="w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <pattern id="grid-topdown" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#27272A" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="320" height="180" fill="url(#grid-topdown)" />
            <rect x="70" y="24" width="180" height="132" fill="none" stroke="#52525B" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="160" cy="90" r="34" fill="none" stroke="#E4E4E7" strokeWidth="1.5" />
            <circle cx="160" cy="90" r="10" fill="#FAFAFA" />
            <line x1="160" y1="14" x2="160" y2="166" stroke="#3F3F46" strokeWidth="1" />
            <line x1="50" y1="90" x2="270" y2="90" stroke="#3F3F46" strokeWidth="1" />
            <text x="160" y="42" textAnchor="middle" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
              90° TOP-DOWN AXIS
            </text>
          </svg>
        </div>
      ) : cfg.src && !imgFailed ? (
        <>
          <img
            src={cfg.src}
            alt={cfg.caption}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={{
              filter: cfg.filterStyle,
              objectPosition: cfg.objectPosition || '50% 42%',
            }}
            className={`w-full h-full transition-transform duration-300 ${
              usePortraitModalFit
                ? 'object-contain bg-zinc-950'
                : 'object-cover group-hover:scale-[1.03]'
            } ${cfg.extraImgClass || ''}`}
          />

          {/* Secondary Overlay for Split Diopter or Double Exposure */}
          {cfg.overlayType === 'double-exp' && cfg.secondarySrc && (
            <img
              src={cfg.secondarySrc}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-75 pointer-events-none"
            />
          )}

          {cfg.overlayType === 'split-diopter' && cfg.secondarySrc && (
            <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-white/60 pointer-events-none">
              <img
                src={cfg.secondarySrc}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-[200%] max-w-none h-full object-cover -translate-x-1/2"
              />
              <span className="absolute top-2 right-2 bg-black/70 text-[10px] font-mono text-white px-1.5 py-0.5 rounded">
                遠景同步對焦
              </span>
            </div>
          )}

          {cfg.overlayType === 'pro-mist' && cfg.secondarySrc && (
            <div className="absolute inset-0 grid grid-cols-2 pointer-events-none">
              <div className="relative h-full overflow-hidden border-r border-white/80">
                <img
                  src={cfg.secondarySrc}
                  alt="無濾鏡銳利對照"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: '50% 40%' }}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 bg-black/75 text-[10px] font-mono text-zinc-200 px-1.5 py-0.5 rounded">
                  無濾鏡（銳利）
                </span>
              </div>
              <div className="relative h-full overflow-hidden">
                <img
                  src={cfg.src}
                  alt="Black Pro-Mist 柔光暈染效果"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: '50% 40%' }}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 right-2 bg-black/75 text-[10px] font-mono text-amber-300 px-1.5 py-0.5 rounded">
                  Pro-Mist 柔光暈
                </span>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-zinc-800 text-zinc-300 font-mono text-xs">
          {item.specTag}
        </div>
      )}

      {/* Optical / Framing / Film Stock Overlays */}
      {cfg.overlayType === 'anamorphic-bars' && (
        <>
          <div className="absolute inset-x-0 top-0 h-3.5 bg-black pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-3.5 bg-black pointer-events-none" />
        </>
      )}

      {cfg.overlayType === 'cinestill-halation' && (
        <div
          className="absolute inset-0 pointer-events-none mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle at 54% 38%, rgba(239,68,68,0.45) 0%, rgba(239,68,68,0.12) 28%, transparent 58%)',
          }}
        />
      )}

      {cfg.overlayType === 'teal-orange' && (
        <div
          className="absolute inset-0 pointer-events-none mix-blend-color opacity-65"
          style={{
            background: 'linear-gradient(135deg, #0d9488 0%, transparent 48%, #ea580c 100%)',
          }}
        />
      )}

      {cfg.overlayType === 'gate-16mm' && (
        <div className="absolute inset-0 border-[6px] border-black/85 rounded-xl pointer-events-none" />
      )}

      {cfg.overlayType === 'vhs' && (
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(0,0,0,0.65) 0px, rgba(0,0,0,0.65) 1px, transparent 1px, transparent 3px)',
          }}
        />
      )}

      {(cfg.overlayType === 'arri-reticle' ||
        cfg.overlayType === 'red-reticle' ||
        cfg.overlayType === 'leica-frame' ||
        cfg.overlayType === 'portra-6x7' ||
        cfg.overlayType === 'imax-70') && (
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <rect
            x="24"
            y="18"
            width="272"
            height="144"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1"
            strokeDasharray={cfg.overlayType === 'leica-frame' ? '12 8' : undefined}
          />
          <line x1="152" y1="90" x2="168" y2="90" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
          <line x1="160" y1="82" x2="160" y2="98" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
        </svg>
      )}

      {cfg.overlayType === 'probe-macro' && (
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <circle cx="152" cy="94" r="34" fill="none" stroke="#FACC15" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="20" y1="138" x2="124" y2="104" stroke="#FACC15" strokeWidth="2.5" />
        </svg>
      )}

      {cfg.overlayType === 'dolly-in' && (
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <line x1="40" y1="152" x2="132" y2="108" stroke="rgba(255,255,255,0.75)" strokeWidth="2" />
          <line x1="280" y1="152" x2="188" y2="108" stroke="rgba(255,255,255,0.75)" strokeWidth="2" />
          <path d="M 160 156 L 160 112 M 153 120 L 160 110 L 167 120" fill="none" stroke="#FACC15" strokeWidth="2.2" />
        </svg>
      )}

      {cfg.overlayType === 'low-angle' && (
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <path d="M 46 144 L 96 62 M 85 66 L 96 62 L 99 73" fill="none" stroke="#FACC15" strokeWidth="2.2" />
        </svg>
      )}

      {cfg.overlayType === 'dutch-angle' && (
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <line x1="28" y1="120" x2="292" y2="58" stroke="#FACC15" strokeWidth="1.4" strokeDasharray="5 4" />
        </svg>
      )}

      {cfg.overlayType === 'fpv-dive' && (
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M 28 32 Q 140 24 236 126"
            fill="none"
            stroke="#FACC15"
            strokeWidth="2.4"
            strokeDasharray="6 4"
          />
          <path d="M 225 126 L 238 128 L 236 115" fill="none" stroke="#FACC15" strokeWidth="2.2" />
        </svg>
      )}

      {cfg.overlayType === 'snorricam' && (
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <rect x="122" y="34" width="76" height="96" rx="4" fill="none" stroke="#FACC15" strokeWidth="1.6" />
          <path d="M 64 56 A 64 64 0 0 0 64 124" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" />
          <path d="M 256 124 A 64 64 0 0 0 256 56" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" />
        </svg>
      )}

      {cfg.overlayType === 'orbit-360' && (
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <ellipse cx="160" cy="118" rx="92" ry="26" fill="none" stroke="#FACC15" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M 244 106 L 254 116 L 240 121" fill="none" stroke="#FACC15" strokeWidth="2" />
        </svg>
      )}

      {cfg.overlayType === 'handheld' && (
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <rect x="28" y="20" width="264" height="140" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" transform="rotate(-1.5 160 90)" />
          <rect x="34" y="24" width="252" height="132" fill="none" stroke="#FACC15" strokeWidth="1.2" transform="rotate(1.8 160 90)" strokeDasharray="4 4" />
        </svg>
      )}

      {cfg.overlayType === 'ecu-eyes' && (
        <svg
          viewBox="0 0 320 180"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <rect x="64" y="54" width="192" height="62" fill="none" stroke="#FACC15" strokeWidth="1.5" strokeDasharray="5 3" />
        </svg>
      )}

      {cfg.overlayType === 'light-leak' && (
        <>
          <div
            className="absolute inset-0 pointer-events-none mix-blend-screen"
            style={{
              background:
                'radial-gradient(ellipse at 92% 42%, rgba(255,94,26,0.92) 0%, rgba(251,146,60,0.62) 24%, rgba(239,68,68,0.28) 46%, transparent 72%), radial-gradient(circle at 8% 86%, rgba(249,115,22,0.65) 0%, rgba(245,158,11,0.22) 26%, transparent 52%)',
            }}
          />
          <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-orange-500/45 via-amber-400/20 to-transparent mix-blend-screen pointer-events-none" />
        </>
      )}

      {cfg.overlayType === 'motion-blur' && cfg.src && (
        <>
          <img
            src={cfg.src}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-45 -translate-x-4 blur-[2.5px] mix-blend-screen pointer-events-none"
          />
          <img
            src={cfg.src}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-40 translate-x-4 blur-[3px] mix-blend-lighten pointer-events-none"
          />
          <svg
            viewBox="0 0 320 180"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
            aria-hidden="true"
          >
            <line x1="28" y1="62" x2="98" y2="62" stroke="#FACC15" strokeWidth="1.8" strokeDasharray="8 4" />
            <line x1="224" y1="78" x2="296" y2="78" stroke="#FACC15" strokeWidth="1.8" strokeDasharray="8 4" />
            <path d="M 278 72 L 296 78 L 278 84" fill="none" stroke="#FACC15" strokeWidth="1.8" />
          </svg>
        </>
      )}

      {cfg.overlayType === 'direct-flash' && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 26%, rgba(0,0,0,0.45) 56%, rgba(0,0,0,0.88) 88%)',
            }}
          />
          <span className="absolute top-2.5 right-2.5 bg-black/80 text-[10px] font-mono text-white px-2 py-0.5 rounded pointer-events-none">
            FLASH · ON-CAM
          </span>
        </>
      )}

      {cfg.overlayType === 'soft-defocus' && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, transparent 40%, rgba(24,24,27,0.35) 100%)',
            }}
          />
          <svg
            viewBox="0 0 320 180"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <rect
              x="118"
              y="46"
              width="84"
              height="64"
              rx="4"
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          </svg>
          <span className="absolute top-2.5 left-2.5 bg-black/70 text-[10px] font-mono text-zinc-200 px-2 py-0.5 rounded pointer-events-none">
            SOFT DEFOCUS
          </span>
        </>
      )}

      {cfg.overlayType === 'foreground-blur' && (
        <>
          <div
            className="absolute -left-6 -top-4 w-36 h-[120%] pointer-events-none blur-[10px]"
            style={{
              background:
                'radial-gradient(circle at 35% 38%, rgba(24,24,27,0.92) 0%, rgba(39,39,42,0.84) 48%, transparent 78%)',
            }}
          />
          <div
            className="absolute left-6 top-6 w-20 h-20 rounded-full pointer-events-none blur-[8px] opacity-65"
            style={{ backgroundColor: '#FDBA74' }}
          />
          <div
            className="absolute left-12 bottom-5 w-16 h-16 rounded-full pointer-events-none blur-[7px] opacity-50"
            style={{ backgroundColor: '#34D399' }}
          />
          <span className="absolute top-2.5 left-2.5 bg-black/75 text-[10px] font-mono text-amber-200 px-2 py-0.5 rounded pointer-events-none">
            前景虛化遮擋
          </span>
          <span className="absolute top-2.5 right-2.5 bg-black/75 text-[10px] font-mono text-emerald-300 px-2 py-0.5 rounded pointer-events-none">
            主體準焦
          </span>
        </>
      )}

      {/* Bottom Scrim & Caption */}
      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-mono text-white">
        <span className="truncate">{cfg.caption}</span>
        <span className="opacity-80 group-hover:opacity-100 shrink-0">查看圖解</span>
      </div>
    </button>
  );
}
