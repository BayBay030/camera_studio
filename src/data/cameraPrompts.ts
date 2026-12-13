export type PromptCategory =
  | 'lenses'
  | 'cameras'
  | 'movement'
  | 'lighting'
  | 'mvfx';

export type UseCaseType = 'photography' | 'mv' | 'cinema';

export interface CameraPromptItem {
  id: string;
  category: PromptCategory;
  categoryLabel: string;
  useCases: UseCaseType[];
  useCaseLabel: string;
  titleZh: string;
  descZh: string;
  promptEn: string;
  specTag: string;
  pairingTipZh: string;
}

export interface StylePreset {
  id: string;
  titleZh: string;
  subtitleEn: string;
  metaLine: string;
  descZh: string;
  promptEn: string;
  imagePath?: string;
  imageAlt?: string;
  aspectBadge: string;
  useCases: UseCaseType[];
}

export interface FormulaTemplate {
  id: string;
  titleZh: string;
  metaLine: string;
  descZh: string;
  templateEn: string;
}

export const CATEGORY_OPTIONS: { id: 'all' | PromptCategory | 'favorites'; label: string }[] = [
  { id: 'all', label: '全部咒語' },
  { id: 'lenses', label: '鏡頭焦段' },
  { id: 'cameras', label: '機身底片' },
  { id: 'movement', label: '運鏡角度' },
  { id: 'lighting', label: '光影色調' },
  { id: 'mvfx', label: 'MV 特效' },
  { id: 'favorites', label: '我的收藏' },
];

export const USE_CASE_OPTIONS: { id: 'all' | UseCaseType; label: string }[] = [
  { id: 'all', label: '全部場景' },
  { id: 'photography', label: '靜態攝影' },
  { id: 'mv', label: 'MV 拍攝' },
  { id: 'cinema', label: '電影質感' },
];

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'preset-anamorphic-rain-mv',
    titleZh: '暗夜雨街・變形寬銀幕 MV',
    subtitleEn: 'Midnight Rain Anamorphic MV',
    metaLine: 'MV 拍攝 · 電影感 · 2.39:1',
    descZh: '潮濕柏油路面反射鈉燈暖橘與冷青霓虹，搭配水平拉絲眩光與慢動作雨滴，最適合抒情搖滾或 R&B 主唱對嘴段落。',
    promptEn:
      'Shot on ARRI Alexa LF with Atlas Orion 40mm anamorphic lens, wide low-angle framing, 2.39:1 cinemascope, lone performer standing on wet reflective asphalt at night under warm amber sodium-vapor streetlights, dramatic rim light, intense horizontal anamorphic lens flare, 120fps slow-motion rain droplets, deep teal shadows, moody 35mm film grain',
    imagePath: '/src/assets/images/style_anamorphic_mv_studio_1797111330940.jpg',
    imageAlt: '攝影棚女主角站在雨夜柏油路與水平變形鏡頭眩光下的 MV 電影畫面',
    aspectBadge: '2.39:1',
    useCases: ['mv', 'cinema'],
  },
  {
    id: 'preset-wong-kar-wai',
    titleZh: '王家衛霓虹夜色・抽格殘影',
    subtitleEn: '90s Hong Kong Neon Step-Printing',
    metaLine: '電影感 · MV 拍攝 · 35mm',
    descZh: '經典港產文藝夜色：祖母綠陰影混搭鎢絲燈暖光、抽格慢快門殘影與玻璃窗雨滴，充滿疏離又曖昧的都會情緒。',
    promptEn:
      'Shot on 35mm Kodak Vision3 500T film, Wong Kar-wai 1990s Hong Kong cinema aesthetic, step-printing shutter drag motion blur, rich emerald green shadows and warm tungsten practical lamp glow, intimate off-center framing through rain-streaked glass window, Black Pro-Mist 1/4 diffusion filter, halation glow, organic film grain',
    imagePath: '/src/assets/images/style_wongkarwai_neon_studio_1797111330960.jpg',
    imageAlt: '攝影棚女主角坐於深夜茶餐廳祖母綠與暖黃光影交錯的 35mm 電影畫面',
    aspectBadge: '1.66:1',
    useCases: ['cinema', 'mv', 'photography'],
  },
  {
    id: 'preset-16mm-golden-hour',
    titleZh: '16mm 底片逆光・私密青春紀實',
    subtitleEn: '16mm Analog Sunlit Nostalgia',
    metaLine: '靜態攝影 · 電影感 · 16mm',
    descZh: '高顆粒 16mm 膠捲搭配夕陽窗光與高光紅暈（Halation），柔化數位銳利感，呈現真實皮膚紋理與懷舊回憶氛圍。',
    promptEn:
      'Shot on 16mm Bolex camera with Kodak Vision3 250D film, intimate candid portrait bathed in soft golden hour window backlight, pronounced warm red halation around highlights, vintage Cooke Panchro 40mm creamy bokeh, natural skin texture, heavy authentic 16mm film grain, subtle handheld documentary framing',
    imagePath: '/src/assets/images/style_16mm_analog_studio_1797111331641.jpg',
    imageAlt: '攝影棚女主角在金色窗光下自然柔和的 16mm 底片人像畫面',
    aspectBadge: '4:3',
    useCases: ['photography', 'cinema'],
  },
  {
    id: 'preset-brutalist-spotlight',
    titleZh: '粗獷主義頂光・高反差銀鹽 MV',
    subtitleEn: 'Brutalist Spotlight Bleach Bypass',
    metaLine: 'MV 拍攝 · 電影感 · 低角度',
    descZh: '低角度廣角仰拍清水模空間，單一強烈頂光穿透煙霧形成體積光束，結合漂白旁路低飽和銀灰調，張力極強。',
    promptEn:
      'Low-angle ultra-wide 18mm shot inside a monumental brutalist concrete hall, single stark overhead volumetric spotlight beam piercing through theatrical haze, silver-retention bleach bypass color grade, crushed deep blacks, crisp architectural lines, kinetic handheld MV energy, shot on RED V-Raptor 8K VV',
    imagePath: '/src/assets/images/style_dutch_mv_studio_1797111331847.jpg',
    imageAlt: '攝影棚女主角走過粗獷水泥建築單束頂光與煙霧的高反差電影畫面',
    aspectBadge: '2.39:1',
    useCases: ['mv', 'cinema'],
  },
  {
    id: 'preset-villeneuve-dune',
    titleZh: '丹尼維勒納夫・極簡巨物壓迫感',
    subtitleEn: 'Monumental Minimalist Sci-Fi Scale',
    metaLine: '電影感 · 風景攝影 · IMAX',
    descZh: '透過長焦壓縮或大畫幅廣角展現渺小人物與龐大建築的對比，沙塵薄霧與單色系低飽和調色，營造史詩級孤寂感。',
    promptEn:
      'Shot on ARRI Alexa 65 IMAX large format, Panavision System 65 anamorphic lens, monumental minimalist architecture dwarfing a tiny lone silhouette, thick atmospheric dust haze, muted ochre and cool slate monochromatic palette, razor-sharp geometric framing, Roger Deakins inspired diffused natural light',
    imagePath: '/src/assets/images/style_villeneuve_dune_studio_1797111783878.jpg',
    imageAlt: '攝影棚女主角站在巨大極簡建築與沙塵光霧中的 IMAX 史詩尺度電影畫面',
    aspectBadge: '2.39:1',
    useCases: ['cinema', 'photography'],
  },
  {
    id: 'preset-editorial-monochrome',
    titleZh: '中畫幅棚拍・高訂黑白時尚人像',
    subtitleEn: 'Medium Format Silver Gelatin Editorial',
    metaLine: '靜態攝影 · 棚拍人像 · B&W',
    descZh: '哈蘇中畫幅 80mm 鏡頭搭配硬調主燈雕塑臉部輪廓，呈現銀鹽相紙般細膩的灰階過渡與頂級時尚雜誌質感。',
    promptEn:
      'Medium format Hasselblad H6D-100c with 80mm f/2.8 lens, high-fashion editorial portrait, sculpted chiaroscuro hard key light with soft fill, ultra-crisp skin pores and fabric texture, high-contrast black and white silver gelatin print aesthetic, seamless charcoal studio backdrop',
    imagePath: '/src/assets/images/style_editorial_mono_studio_1797111784055.jpg',
    imageAlt: '攝影棚女主角的哈蘇中畫幅高對比銀鹽黑白時尚人像',
    aspectBadge: '4:5',
    useCases: ['photography'],
  },
];

export const CAMERA_PROMPTS: CameraPromptItem[] = [
  // 01. 鏡頭焦段 (Lenses & Focal Lengths)
  {
    id: 'lens-35mm-anamorphic',
    category: 'lenses',
    categoryLabel: '鏡頭焦段',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '35mm 變形寬銀幕鏡頭',
    descZh: '創造電影標準的 2.39:1 寬廣視角、橢圓散景與水平拉絲炫光，兼顧環境敘事與人物張力。',
    promptEn: 'shot on 35mm anamorphic lens, f/1.8, oval bokeh, subtle horizontal lens flare',
    specTag: '35mm · f/1.8',
    pairingTipZh: '適合搭配夜間街景、舞台背光或雨天反光路面',
  },
  {
    id: 'lens-85mm-prime',
    category: 'lenses',
    categoryLabel: '鏡頭焦段',
    useCases: ['photography', 'cinema'],
    useCaseLabel: '攝影 / 電影',
    titleZh: '85mm 大光圈人像定焦',
    descZh: '人像黃金焦段，臉部比例自然零變形，奶油般極淺景深將主體從雜亂背景徹底剝離。',
    promptEn: '85mm prime portrait lens, f/1.2 wide open, razor-sharp eyes, creamy shallow depth of field',
    specTag: '85mm · f/1.2',
    pairingTipZh: '適合特寫情緒臉龐、MV 抒情對嘴近景',
  },
  {
    id: 'lens-14mm-ultrawide',
    category: 'lenses',
    categoryLabel: '鏡頭焦段',
    useCases: ['mv', 'photography'],
    useCaseLabel: 'MV / 攝影',
    titleZh: '14mm 超廣角誇張透視',
    descZh: '貼近主體拍攝時產生強烈空間延伸與邊緣張力，Hip-Hop、電子舞曲 MV 最愛用的衝擊感視角。',
    promptEn: '14mm ultra-wide angle lens, dramatic perspective distortion, close-to-subject dynamic framing',
    specTag: '14mm · f/2.8',
    pairingTipZh: '可結合「低角度仰拍」強化氣場與肢體延伸感',
  },
  {
    id: 'lens-cooke-anamorphic',
    category: 'lenses',
    categoryLabel: '鏡頭焦段',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: 'Cooke 變形鏡頭（溫潤膚色）',
    descZh: '傳說級「Cooke Look」電影鏡，膚色過渡溫潤立體、高光柔和不刺眼，人物彷彿自帶柔光。',
    promptEn: 'Cooke Anamorphic/i SF lens, painterly skin tone falloff, warm organic flares, subtle barrel distortion',
    specTag: 'Cooke /i · T2.3',
    pairingTipZh: '人物劇情片、復古時尚 MV 首選鏡頭關鍵字',
  },
  {
    id: 'lens-helios-swirly',
    category: 'lenses',
    categoryLabel: '鏡頭焦段',
    useCases: ['photography', 'mv'],
    useCaseLabel: '攝影 / MV',
    titleZh: 'Helios 44-2 八羽怪旋轉散景',
    descZh: '蘇聯老鏡經典漩渦狀背景散景，帶來夢幻迷離、記憶閃回般的復古視覺魔力。',
    promptEn: 'vintage Helios 44-2 58mm f/2 lens, signature swirly bokeh background, dreamy optical aberration',
    specTag: '58mm · f/2.0',
    pairingTipZh: '背景有樹葉縫隙光斑或城市夜燈時效果最明顯',
  },
  {
    id: 'lens-200mm-telephoto',
    category: 'lenses',
    categoryLabel: '鏡頭焦段',
    useCases: ['photography', 'cinema'],
    useCaseLabel: '攝影 / 電影',
    titleZh: '200mm 長焦空間壓縮',
    descZh: '極致壓縮前後景距離，讓遠方的太陽、招牌或群眾巨大化貼近主角，充滿偷窺或孤立感。',
    promptEn: '200mm telephoto lens compression, flattened background layers, isolated subject, f/2.8',
    specTag: '200mm · f/2.8',
    pairingTipZh: '適合街頭遠距跟拍、夕陽剪影或城市天橋畫面',
  },
  {
    id: 'lens-probe-macro',
    category: 'lenses',
    categoryLabel: '鏡頭焦段',
    useCases: ['mv', 'cinema'],
    useCaseLabel: 'MV / 商業',
    titleZh: 'Laowa 24mm 探針微距穿梭',
    descZh: '長管廣角微距鏡頭，可穿過酒杯、花叢或機械縫隙，呈現微觀世界與高難度穿鏡轉場。',
    promptEn: '24mm Laowa probe macro lens, extreme close-up perspective gliding through narrow foreground objects, deep focus',
    specTag: '24mm · f/14',
    pairingTipZh: 'MV 創意轉場、首飾道具或液體飛濺鏡頭必備',
  },
  {
    id: 'lens-50mm-standard',
    category: 'lenses',
    categoryLabel: '鏡頭焦段',
    useCases: ['cinema', 'photography'],
    useCaseLabel: '電影 / 攝影',
    titleZh: '50mm Panavision 經典標準鏡',
    descZh: '最貼近人眼自然視角的電影標準焦段，不誇張不炫技，專注於真實情感與故事本身。',
    promptEn: '50mm Panavision Primo prime lens, natural human-eye perspective, balanced depth separation, T1.9',
    specTag: '50mm · T1.9',
    pairingTipZh: '對話戲、雙人鏡與寫實風格攝影萬用基準',
  },

  // 02. 機身與底片感 (Cameras & Film Stocks)
  {
    id: 'cam-arri-alexa-35',
    category: 'cameras',
    categoryLabel: '機身底片',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: 'ARRI Alexa 35 數位電影機',
    descZh: '好萊塢與頂級 MV 標配機身，擁有極高寬容度、絲滑高光滾落與極度自然的亞洲/歐美膚色表現。',
    promptEn: 'shot on ARRI Alexa 35, REVEAL color science, 17 stops dynamic range, smooth highlight roll-off',
    specTag: 'ARRI · 4.6K',
    pairingTipZh: '幾乎所有追求「高預算電影感」的畫面都可加上這句',
  },
  {
    id: 'cam-kodak-500t',
    category: 'cameras',
    categoryLabel: '機身底片',
    useCases: ['cinema', 'mv', 'photography'],
    useCaseLabel: '電影 / MV / 攝影',
    titleZh: 'Kodak Vision3 500T 電影底片',
    descZh: '專為夜戲與室內鎢絲燈設計的高感光電影膠捲，暗部層次深邃、色彩濃郁且帶有細緻顆粒。',
    promptEn: 'Kodak Vision3 500T 5219 35mm film stock, tungsten balanced, rich shadow density, fine analog film grain',
    specTag: '35mm · 500T',
    pairingTipZh: '夜店、霓虹街道、深夜咖啡館等暗光場景神級底片',
  },
  {
    id: 'cam-cinestill-800t',
    category: 'cameras',
    categoryLabel: '機身底片',
    useCases: ['photography', 'mv'],
    useCaseLabel: '攝影 / MV',
    titleZh: 'CineStill 800T 紅暈夜拍底片',
    descZh: '移除石墨層的電影分裝底片，所有燈管與點光源邊緣都會泛出迷人的紅色光暈（Halation）。',
    promptEn: 'CineStill 800T film photography, signature glowing red halation around neon highlights, cool shadows, gritty night grain',
    specTag: '800T · Halation',
    pairingTipZh: '夜間加油站、便利商店、霓虹招牌下人像必用',
  },
  {
    id: 'cam-16mm-bolex',
    category: 'cameras',
    categoryLabel: '機身底片',
    useCases: ['mv', 'cinema'],
    useCaseLabel: 'MV / 電影',
    titleZh: '16mm Bolex 粗顆粒復古膠片',
    descZh: '獨立樂團 MV 與記憶片段最愛的質感：明顯的粗粒感、輕微片門抖動與不完美的懷舊溫度。',
    promptEn: 'shot on 16mm Bolex film camera, heavy organic film grain, subtle gate weave, warm vintage Kodak 250D tone',
    specTag: '16mm · 250D',
    pairingTipZh: '適合青春公路旅行、樂團練團室、復古回憶片段',
  },
  {
    id: 'cam-kodak-portra-400',
    category: 'cameras',
    categoryLabel: '機身底片',
    useCases: ['photography'],
    useCaseLabel: '靜態攝影',
    titleZh: 'Kodak Portra 400 日光人像底片',
    descZh: '人像底片之王，暖調清透的膚色與柔和的對比度，陰天或夕陽下都能拍出雜誌級質感。',
    promptEn: 'shot on Kodak Portra 400 medium format film, luminous warm skin tones, pastel highlights, fine organic grain',
    specTag: '120 · Portra 400',
    pairingTipZh: '搭配 Mamiya RZ67 或 Hasselblad 效果更逼真',
  },
  {
    id: 'cam-red-vraptor',
    category: 'cameras',
    categoryLabel: '機身底片',
    useCases: ['mv', 'cinema'],
    useCaseLabel: 'MV / 商業',
    titleZh: 'RED V-Raptor 8K 銳利現代感',
    descZh: '極高解析度與冷冽現代數位銳利感，適合科幻、未來感舞曲 MV 或高速運動廣告畫面。',
    promptEn: 'shot on RED V-Raptor 8K VV, razor-sharp micro-contrast, crisp modern digital cinema clarity, clean shadows',
    specTag: 'RED · 8K VV',
    pairingTipZh: '適合棚拍冷光、高科技場景、暗調金屬質感畫面',
  },
  {
    id: 'cam-imax-70mm',
    category: 'cameras',
    categoryLabel: '機身底片',
    useCases: ['cinema'],
    useCaseLabel: '電影感',
    titleZh: '65mm IMAX 70mm 史詩大畫幅',
    descZh: '諾蘭式超大片幅底片規格，擁有極度驚人的景深層次與幾乎看不見顆粒的宏大細節。',
    promptEn: 'shot on IMAX 70mm 15-perf film, monumental scale, ultra-high resolution clarity, breathtaking depth separation',
    specTag: '65mm · IMAX',
    pairingTipZh: '荒漠、冰川、城市俯瞰或千人史詩大場景專用',
  },
  {
    id: 'cam-leica-m11',
    category: 'cameras',
    categoryLabel: '機身底片',
    useCases: ['photography'],
    useCaseLabel: '靜態攝影',
    titleZh: 'Leica M11 紀實街拍微反差',
    descZh: '旁軸相機獨特的立體「空氣感」與街拍臨場感，色彩厚實沉穩，充滿人文紀實攝影靈魂。',
    promptEn: 'shot on Leica M11 with 35mm Summilux f/1.4, iconic Leica micro-contrast, candid street documentary realism',
    specTag: 'Leica · 35mm',
    pairingTipZh: '街頭抓拍、黑白紀實、雨後城市倒影極佳',
  },

  // 03. 運鏡與構圖角度 (Camera Movement & Framing)
  {
    id: 'mov-low-angle-hero',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['mv', 'cinema', 'photography'],
    useCaseLabel: 'MV / 電影 / 攝影',
    titleZh: '低角度英雄仰拍',
    descZh: '機位壓低向上仰視主角，瞬間賦予人物巨大權威感、巨星氣場與壓迫性張力。',
    promptEn: 'dramatic low-angle worm-eye view shot looking up at the subject, imposing heroic silhouette against the sky',
    specTag: 'Low Angle',
    pairingTipZh: '搭配 14mm–24mm 廣角鏡氣勢倍增',
  },
  {
    id: 'mov-slow-dolly-in',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '緩慢軌道推進（Dolly Push-in）',
    descZh: '滑順無震動地緩緩推向主角臉部，無聲地將觀眾拉入角色的內心獨白與情緒臨界點。',
    promptEn: 'slow hypnotic dolly push-in shot toward the protagonist face, building quiet emotional tension, rock-steady motion',
    specTag: 'Dolly In',
    pairingTipZh: '影片生成（Runway / Kling / Sora）極穩定的運鏡提示詞',
  },
  {
    id: 'mov-truck',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '橫移（Truck）',
    descZh: '整台攝影機沿著與被攝者平行的方向左右移動，前景與背景錯位產生視差，常用於跟拍行走的人物或沿著街景橫向展開。',
    promptEn: 'smooth lateral truck shot, camera sliding sideways parallel to the subject, strong foreground and background parallax, steady rail motion',
    specTag: 'Truck',
    pairingTipZh: '搭配「機身左右平移」說明，與搖攝（Pan）是不同動作，下指令時不要混用',
  },
  {
    id: 'mov-pedestal',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '升降（Pedestal）',
    descZh: '攝影機本身垂直升高或降低、鏡頭角度保持不變，用來從腰際升到視線高度，或不改變構圖地揭露畫面上方與下方的空間。',
    promptEn: 'pedestal up, camera rising vertically on a column while keeping a level horizon, smooth controlled lift revealing the space above',
    specTag: 'Pedestal',
    pairingTipZh: '與 Tilt 不同：Pedestal 是機身升降，Tilt 是鏡頭點頭，地平線不會傾斜',
  },
  {
    id: 'mov-pan',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '水平搖攝（Pan）',
    descZh: '攝影機固定在原地，像轉頭一樣左右旋轉，用於從一個人看向另一個人，或在原地展開環境全景。',
    promptEn: 'slow horizontal pan from left to right, camera pivoting on a fixed tripod head, gradually revealing the environment',
    specTag: 'Pan',
    pairingTipZh: '適合場景揭露與視線轉移，機位不動，與橫移（Truck）不同',
  },
  {
    id: 'mov-tilt-vertical',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '垂直搖攝（Tilt）',
    descZh: '攝影機固定在原地，鏡頭向上或向下點頭，從腳尖掃到臉，或從天際線垂到地面，常用來展現人物與建築的尺度。',
    promptEn: 'slow tilt up from boots to face, camera pivoting vertically on a fixed tripod head, revealing full body scale and stature',
    specTag: 'Tilt',
    pairingTipZh: '與荷蘭式傾斜（Dutch Angle）不同：Tilt 是上下轉動，Dutch 是地平線歪斜',
  },
  {
    id: 'mov-roll',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '滾轉（Roll）',
    descZh: '攝影機繞著鏡頭前方的軸線順時針或逆時針旋轉，畫面的地平線會跟著轉動，帶來失衡、迷幻與夢境般的轉場感。',
    promptEn: 'camera roll rotating clockwise around the lens axis, spinning horizon line, disorienting dreamlike twist, continuous smooth rotation',
    specTag: 'Roll',
    pairingTipZh: '運動中的旋轉；若只要靜態歪斜構圖請用荷蘭式傾斜（Dutch Angle）',
  },
  {
    id: 'mov-dutch-tilt',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['mv', 'cinema', 'photography'],
    useCaseLabel: 'MV / 電影 / 攝影',
    titleZh: '荷蘭式傾斜構圖（Dutch Angle）',
    descZh: '將地平線刻意傾斜 15 至 30 度，製造心理失衡、混亂、叛逆或懸疑不安的戲劇節奏。',
    promptEn: 'canted Dutch angle 20-degree tilted camera framing, psychological tension, off-kilter dynamic horizon line',
    specTag: '20° Tilt',
    pairingTipZh: '搖滾 MV、心理驚悚片、暗巷追逐或時尚大片愛用',
  },
  {
    id: 'mov-fpv-dive',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['mv', 'cinema'],
    useCaseLabel: 'MV / 電影',
    titleZh: 'FPV 穿越機高速俯衝跟拍',
    descZh: '像老鷹般從高空貼近建築或穿梭人群極速俯衝，為快節奏 MV 副歌帶來腎上腺素飆升感。',
    promptEn: 'high-speed FPV drone diving tracking shot sweeping smoothly through space, exhilarating kinetic motion blur',
    specTag: 'FPV Dive',
    pairingTipZh: '適合副歌爆發點、賽車追逐、屋頂演唱俯衝進場',
  },
  {
    id: 'mov-snorricam',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['mv', 'cinema'],
    useCaseLabel: 'MV / 電影',
    titleZh: '胸前固定架（SnorriCam）',
    descZh: '相機直接鎖在演員胸前，人物臉部在畫面正中紋絲不動，背景世界卻瘋狂晃動旋轉，暈眩感滿點。',
    promptEn: 'SnorriCam chest-mounted rig shot, subject face locked dead-center in frame while chaotic background spins and blurs',
    specTag: 'Chest Rig',
    pairingTipZh: '迷幻、酒醉、恐慌或高能量奔跑 MV 鏡頭經典手法',
  },
  {
    id: 'mov-360-orbit',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['mv', 'cinema'],
    useCaseLabel: 'MV / 電影',
    titleZh: '360 度環繞運鏡（Orbit Shot）',
    descZh: '攝影機圍繞站立的主角快速或緩慢旋轉一整圈，常搭配光影切換或背景時間流動。',
    promptEn: 'smooth 360-degree orbital tracking shot circling around the performer, shifting background lights, dynamic parallax',
    specTag: '360° Orbit',
    pairingTipZh: '樂團圍圈演奏、主角站在十字路口中央時極具張力',
  },
  {
    id: 'mov-birds-eye',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['photography', 'cinema', 'mv'],
    useCaseLabel: '攝影 / 電影 / MV',
    titleZh: '90 度上帝視角正俯拍',
    descZh: '垂直向下的全對稱幾何構圖，將街道、泳池、舞群或床鋪化為如平面畫作般的視覺秩序。',
    promptEn: 'overhead 90-degree bird-eye top-down symmetrical shot, geometric spatial patterns, crisp architectural composition',
    specTag: 'Top-Down 90°',
    pairingTipZh: '適合舞者群舞隊形、霓虹斑馬線、漂浮水面畫面',
  },
  {
    id: 'mov-handheld-raw',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '貼身手持呼吸感跟拍',
    descZh: '刻意保留攝影師呼吸與步伐微震，打破旁觀距離，像紀錄片一樣貼近主角真實心跳。',
    promptEn: 'intimate handheld shoulder-rig tracking shot, subtle organic camera shake, raw documentary immediacy',
    specTag: 'Handheld',
    pairingTipZh: '情緒崩潰戲、走廊奔跑、近距離側拍真實感極佳',
  },
  {
    id: 'mov-ecu-eyes',
    category: 'movement',
    categoryLabel: '運鏡角度',
    useCases: ['cinema', 'mv', 'photography'],
    useCaseLabel: '電影 / MV / 攝影',
    titleZh: '極端大特寫（ECU）瞳孔微光',
    descZh: '鏡頭塞滿雙眼或嘴唇細節，連睫毛與瞳孔反射的環境光都清晰可見，情感穿透力最強。',
    promptEn: 'extreme close-up (ECU) macro shot of expressive eyes, catchlight reflection in iris, visible skin pores and eyelashes',
    specTag: 'ECU Macro',
    pairingTipZh: 'MV 開頭第一秒抓眼球、情緒高潮無聲落淚必備',
  },

  // 04. 光影與色彩氛圍 (Lighting & Color Grading)
  {
    id: 'light-chiaroscuro',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['cinema', 'photography'],
    useCaseLabel: '電影 / 攝影',
    titleZh: '明暗對照法（Chiaroscuro）',
    descZh: '源自古典油畫與黑色電影的戲劇性強光影比，一半臉孔明亮立體、另一半隱沒於深沉黑暗中。',
    promptEn: 'dramatic chiaroscuro lighting, high-contrast sculpted shadows, single directional key light, deep velvety blacks',
    specTag: 'Low-Key',
    pairingTipZh: '想拍出高級懸疑感、男神輪廓光或古典油畫感必加',
  },
  {
    id: 'light-volumetric-rays',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['mv', 'cinema', 'photography'],
    useCaseLabel: 'MV / 電影 / 攝影',
    titleZh: '煙霧體積光束（God Rays）',
    descZh: '片場施放薄霧後打入強光，空氣中浮現肉眼可見的立體光柱，瞬間拉滿空間縱深與神聖感。',
    promptEn: 'volumetric god rays piercing through atmospheric theatrical haze, dusty light beams, dramatic backlit depth',
    specTag: 'Volumetric',
    pairingTipZh: '廢棄工廠、森林晨霧、舞台逆光剪影百試百靈',
  },
  {
    id: 'light-teal-orange',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '青橙互補電影調色（Teal & Orange）',
    descZh: '好萊塢商業大片最經典冷暖對比：陰影偏青藍、膚色與高光保持暖橙，主體視覺跳脫感極強。',
    promptEn: 'classic teal and orange cinematic color grading, cool cyan shadows contrasting warm golden skin tones',
    specTag: 'Teal / Amber',
    pairingTipZh: '夜景街頭、夕陽海邊、動作商業片與現代流行 MV 首選',
  },
  {
    id: 'light-bleach-bypass',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '漂白旁路銀鹽冷調（Bleach Bypass）',
    descZh: '保留底片銀粒的化學沖印技法：低飽和度、極高反差、帶有冰冷鐵灰與金屬質感。',
    promptEn: 'bleach bypass film process look, desaturated muted colors, high contrast silver-retention texture, gritty realism',
    specTag: 'Silver Look',
    pairingTipZh: '適合戰爭、末日廢土、搖滾樂團或硬派街頭風格',
  },
  {
    id: 'light-bicolor-split',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['mv', 'photography'],
    useCaseLabel: 'MV / 攝影',
    titleZh: '雙色冷暖劈面光（Bi-Color Split）',
    descZh: '左右兩側分別使用洋紅與冰藍／琥珀等強對比色燈管夾擊，立刻擁有時尚棚拍與賽博感。',
    promptEn: 'bi-color gelled studio lighting, vibrant crimson red key light on left and electric cyan rim light on right',
    specTag: 'RGB Gel',
    pairingTipZh: 'K-Pop、電子流行 MV 棚拍或現代感專輯封面定番打光',
  },
  {
    id: 'light-golden-rim',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['photography', 'mv', 'cinema'],
    useCaseLabel: '攝影 / MV / 電影',
    titleZh: '黃金時刻逆光髮絲光',
    descZh: '日落前低角度暖陽從背後勾勒人物髮絲與肩膀金邊，呈現溫柔浪漫且充滿生命力的光暈。',
    promptEn: 'golden hour natural sunlight, glowing warm amber hair rim light, gentle lens flare, soft backlit aura',
    specTag: '3200K Rim',
    pairingTipZh: '戶外草地、海邊奔跑、日系寫真與治癒系 MV 必備',
  },
  {
    id: 'light-practical-neon',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['cinema', 'mv', 'photography'],
    useCaseLabel: '電影 / MV / 攝影',
    titleZh: '現場實景光源（Practical Lighting）',
    descZh: '完全仰賴畫面內的檯燈、冰箱門、車頭燈或街邊霓虹照亮臉部，拒絕人工棚燈感，極致真實。',
    promptEn: 'motivated practical lighting only, illuminated by glowing diner neon sign and warm table lamp, authentic falloff',
    specTag: 'Practical',
    pairingTipZh: '追求《鬼才之道》《墜惡真相》等自然派電影感必加',
  },
  {
    id: 'light-soft-window',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['photography', 'cinema'],
    useCaseLabel: '攝影 / 電影',
    titleZh: '陰天大窗柔光（Vermeer Light）',
    descZh: '宛如維梅爾畫作般的柔和側窗自然光，皮膚階調細膩乾淨、毫無生硬陰影，典雅耐看。',
    promptEn: 'soft diffused overcast north-facing window light, painterly Vermeer tonal gradation, gentle shadow wrap',
    specTag: 'Soft Diffused',
    pairingTipZh: '文藝片室內戲、法式慵懶人像攝影最佳光線',
  },
  {
    id: 'fx-dappled-shadow-light',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['photography', 'mv', 'cinema'],
    useCaseLabel: '攝影 / MV / 電影',
    titleZh: '斑駁樹影光斑（Dappled Light）',
    descZh: '午後陽光穿過樹葉，在淺色牆面落下柔軟、微過曝的光斑與葉影，畫面乾淨、呼吸感強，帶有日系清晨與靜謐午後的氣息。',
    promptEn: 'soft dappled sunlight and blurred tree leaf shadows on a pale plaster wall, gentle overexposed highlights, airy high-key atmosphere, delicate natural light play, minimal clean backdrop',
    specTag: 'Dappled Light',
    pairingTipZh: '日系人像、產品靜物、清晨午後氛圍短片或需要乾淨留白的背景畫面',
  },
  {
    id: 'fx-iridescent-prism-flare',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['mv', 'photography'],
    useCaseLabel: 'MV / 攝影',
    titleZh: '彩虹稜鏡光斑覆蓋（Iridescent Prism Flare）',
    descZh: '白色紙牆上飄散的彩虹色稜鏡光斑與細碎色散亮片，混著柔和陰影，像手持水晶打出的夢幻光影，適合疊在畫面上增添光感。',
    promptEn: 'iridescent rainbow prism light flares scattered across a white textured paper wall, soft chromatic dispersion shards, pastel holographic glow, delicate soft shadows, dreamy light leak overlay',
    specTag: 'Prism Flare',
    pairingTipZh: '夢幻流行 MV、婚紗寫真、飾品與香氛廣告，也可當作疊圖光效素材',
  },
  {
    id: 'light-bokeh-spots',
    category: 'lighting',
    categoryLabel: '光影色調',
    useCases: ['photography', 'mv', 'cinema'],
    useCaseLabel: '攝影 / MV / 電影',
    titleZh: '柔焦圓形光斑（Layered Bokeh Light）',
    descZh: '淺米白牆面上，大小不一的圓形散景光斑互相疊合，帶一點暖色漏光與柔和暈散，留白多、質感安靜，適合當背景或疊圖光效。',
    promptEn: 'minimalist off-white wall backdrop, abstract soft round bokeh light circles overlapping in layers, subtle warm light leaks, gentle halation bloom, soft diffused overcast light, fine analog film grain, airy negative space, wide horizontal composition',
    specTag: 'Bokeh Spots',
    pairingTipZh: '想要彩虹色可再疊加「彩虹稜鏡光斑」，想要葉影邊緣可疊加「斑駁樹影光斑」',
  },

  // 05. MV 拍攝視覺特效 (MV Stylization & Optical FX)
  {
    id: 'fx-step-printing',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['mv', 'cinema'],
    useCaseLabel: 'MV / 電影',
    titleZh: '低快門抽格殘影（Shutter Drag）',
    descZh: '使用 1/8 秒慢快門搭配抽格剪輯，讓移動的人群或舞者拖曳出如夢似幻的時間殘影。',
    promptEn: 'step-printing slow shutter drag effect, ethereal motion trails, crisp illuminated face amidst streaking neon lights',
    specTag: '1/8s Drag',
    pairingTipZh: '表達失戀迷惘、派對迷幻或時間加速流逝的神技',
  },
  {
    id: 'fx-pro-mist',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['mv', 'cinema', 'photography'],
    useCaseLabel: 'MV / 電影 / 攝影',
    titleZh: 'Black Pro-Mist 1/4 黑柔濾鏡',
    descZh: '電影攝影師最愛掛在鏡頭前的秘密武器：讓燈泡與太陽高光柔和漫射，同時柔化數位銳角。',
    promptEn: 'Tiffen Black Pro-Mist 1/4 diffusion filter, dreamy glowing highlight bloom, softened digital edge, preserved shadow contrast',
    specTag: 'BPM 1/4',
    pairingTipZh: '想去掉「AI 味 / 數位塑膠感」最立竿見影的濾鏡咒語',
  },
  {
    id: 'fx-split-diopter',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '雙焦距分裂屈光鏡（Split Diopter）',
    descZh: '帕爾瑪與昆汀愛用的經典特殊鏡片：畫面左邊近景特寫與右邊極遠處人物「同時絕對清晰」。',
    promptEn: 'split diopter lens shot, extreme foreground object and distant background subject both tack sharp simultaneously, subtle blur seam',
    specTag: 'Split Focus',
    pairingTipZh: '兩人對峙、桌上手槍與遠方推門者同時聚焦極具張力',
  },
  {
    id: 'fx-prism-refraction',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['mv', 'photography'],
    useCaseLabel: 'MV / 攝影',
    titleZh: '稜鏡萬花筒色散折射',
    descZh: '於鏡頭前手持三稜鏡，在畫面邊緣折射出彩虹光斑與重影倒像，增添華麗奇幻的 MV 層次。',
    promptEn: 'crystal prism refraction in front of lens, subtle chromatic dispersion rainbow flare, dreamy layered foreground reflections',
    specTag: 'Prism FX',
    pairingTipZh: '華麗流行女歌手 MV、夢境婚紗寫真或奇幻概念照',
  },
  {
    id: 'fx-strobe-freeze',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['mv', 'photography'],
    useCaseLabel: 'MV / 攝影',
    titleZh: '頻閃凍結動作（Strobe Freeze）',
    descZh: '全黑空間中以高速頻閃閃光燈打亮舞者或主唱，凝固空中髮絲與汗水，產生強烈的視覺頓挫感。',
    promptEn: 'high-speed strobe flash freeze-frame in pitch-black studio, crisp airborne hair and sweat droplets, stark isolated silhouette',
    specTag: 'Strobe Sync',
    pairingTipZh: '搭配鼓點節奏剪輯或街舞 Solo 橋段震撼力十足',
  },
  {
    id: 'fx-239-letterbox',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['cinema', 'mv'],
    useCaseLabel: '電影 / MV',
    titleZh: '2.39:1 變形寬銀幕畫幅',
    descZh: '強制要求橫向寬廣構圖與電影上下黑邊視覺語言，迫使 AI 像電影導演般安排左右留白與空間感。',
    promptEn: '2.39:1 cinemascope widescreen aspect ratio, sweeping horizontal composition, theatrical cinema framing',
    specTag: '2.39:1 Scope',
    pairingTipZh: 'Midjourney 可額外加上 --ar 21:9 強化寬畫幅構圖',
  },
  {
    id: 'fx-vhs-90s',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['mv', 'photography'],
    useCaseLabel: 'MV / 攝影',
    titleZh: '90 年代 VHS 磁帶噪點質感',
    descZh: '低保真磁帶掃描線、輕微色彩溢色（Chroma Bleed）與家庭錄影帶年代感，復古 City Pop 必備。',
    promptEn: 'authentic 1990s VHS camcorder footage aesthetic, analog scanlines, subtle chroma bleed, nostalgic lo-fi tracking texture',
    specTag: 'VHS 4:3',
    pairingTipZh: '適合 City Pop、Lo-Fi Hip-Hop、復古懷舊 MV 穿插畫面',
  },
  {
    id: 'fx-double-exposure',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['mv', 'photography'],
    useCaseLabel: 'MV / 攝影',
    titleZh: '電影感雙重曝光疊影',
    descZh: '將主角側臉剪影與城市夜景、浪花或森林樹影融合於同一畫格，常用於 MV 片頭與詩意轉場。',
    promptEn: 'artistic cinematic double exposure blend, profile silhouette filled with glowing city night lights and misty forest',
    specTag: 'Multi-Exp',
    pairingTipZh: '搭配暗色背景讓疊影主體輪廓更乾淨高級',
  },
  {
    id: 'fx-film-light-leak',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['photography', 'mv', 'cinema'],
    useCaseLabel: '攝影 / MV / 電影',
    titleZh: '底片漏光（Film Light Leak）',
    descZh: '底片機身縫隙滲入的暖橘紅與琥珀光斑，為畫面邊緣染上有機的偶發性色彩溢散與懷舊情緒溫度。',
    promptEn: 'organic 35mm film light leak, warm amber and crimson edge light burn bleeding across frame, analog emulsion glow, accidental sun-kissed flare',
    specTag: 'Light Leak',
    pairingTipZh: '適合日落逆光、回憶片段、日系底片人像或情緒轉場畫面',
  },
  {
    id: 'fx-silver-olive-film',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['photography', 'cinema', 'mv'],
    useCaseLabel: '攝影 / 電影 / MV',
    titleZh: '底片銀鹽褪色（綠咖暗部・灰階亮部）',
    descZh: '極具顆粒感的復古銀鹽底片質感：暗部黑色被抬高成溫潤的橄欖綠咖色調（非死黑），亮部白衣與高光也呈現低反差灰階奶油感。',
    promptEn: 'analog silver-halide film photography, lifted matte shadows with muted olive-green and warm brown undertones instead of pure black, rolled-off low-contrast grayscale highlights and whites, heavy coarse 35mm organic film grain, 90s candid street snapshot',
    specTag: 'Silver · 綠咖灰階',
    pairingTipZh: '適合文藝街頭抓拍、水泥空間走路動態、低飽和 MV 與復古回憶段落',
  },
  {
    id: 'fx-lens-motion-blur',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['mv', 'photography', 'cinema'],
    useCaseLabel: 'MV / 攝影 / 電影',
    titleZh: '鏡頭模糊・動態跟拍模糊（Lens & Motion Blur）',
    descZh: '放慢快門並同步擺鏡跟拍，使建築背景與肢體化為流暢速度線，兼具「鏡頭模糊」柔化邊緣與「動態模糊」的陽光電影生命力。',
    promptEn: 'camera lens blur and expressive panning motion blur, slow shutter speed (1/15s) horizontal streaking background, windswept candid movement, soft imperfect focus, warm golden sunlight with organic 35mm film grain',
    specTag: 'Lens & Motion Blur',
    pairingTipZh: '同時帶出鏡頭模糊與動態拖影，適合奔跑抓拍、抱花街拍與 MV 副歌動態畫面',
  },
  {
    id: 'fx-fisheye-peephole',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['mv', 'photography', 'cinema'],
    useCaseLabel: 'MV / 攝影 / 電影',
    titleZh: '魚眼・貓眼超級特效（Fisheye / Cat-Eye）',
    descZh: '極端 8mm 全周魚眼或門上「貓眼」窺視視角，畫面達 180° 誇張桶狀球面變形，貼近鏡頭的手腳與五官張力爆棚。',
    promptEn: 'extreme 8mm circular fisheye lens (door peephole cat-eye perspective), 180-degree ultra-wide field of view, dramatic spherical barrel distortion curving straight architectural lines, exaggerated close-to-lens foreground, dark circular vignette edges',
    specTag: '8mm · 180° 貓眼',
    pairingTipZh: '千禧 Y2K 潮流 MV、嘻哈街舞貼臉、門縫窺視與滑板極限視覺必備超級特效',
  },
  {
    id: 'fx-lowlight-flash',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['photography', 'mv', 'cinema'],
    useCaseLabel: '攝影 / MV / 電影',
    titleZh: '低光源直打閃光燈（On-Camera Direct Flash）',
    descZh: '暗處近距離以機頂閃燈直擊主體：臉部略微過曝（Slightly Overexposed）、瞳孔與鏡片／金屬出現銳利超高光反光點，主角背後牆面投出輪廓結構極度清晰的硬陰影，周遭空間則隨距離急速沉入深黑。',
    promptEn: 'low-light 28mm direct on-camera point-and-shoot flash photography, slightly overexposed blown-out skin highlights on face, pinpoint specular flash reflection glinting in pupils and glasses, razor-sharp crisp hard drop shadow silhouette cast prominently behind subject on wall, rapid inverse-square falloff into dark night background, gritty 35mm film grain',
    specTag: 'Direct Flash · 硬影過曝',
    pairingTipZh: '適合夜街水泥柱、室內貼滿海報的牆面或黑白高反差肖像；加上「casting sharp wall shadow」可強制放大背後影子輪廓',
  },
  {
    id: 'fx-film-soft-defocus',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['photography', 'mv', 'cinema'],
    useCaseLabel: '攝影 / MV / 電影',
    titleZh: '底片機攝影微失焦（Soft Defocus）',
    descZh: '放棄銳利數位的完美準焦，讓整體焦平面略微鬆散柔化，喚醒抓拍底片的私密呼吸感、朦朧記憶與鬆弛美學。',
    promptEn: 'slightly out-of-focus analog film photography, soft missed-focus aesthetic, gentle optical lens blur, candid imperfect 35mm snapshot mood, organic film grain',
    specTag: 'Soft Defocus',
    pairingTipZh: '破除 AI 過度銳利塑膠感的秘密詞條，特別適合日常私密寫真與夢境回憶',
  },
  {
    id: 'fx-foreground-blur',
    category: 'mvfx',
    categoryLabel: 'MV 特效',
    useCases: ['cinema', 'photography', 'mv'],
    useCaseLabel: '電影 / 攝影 / MV',
    titleZh: '前景模糊遮擋（Foreground Blur）',
    descZh: '在鏡頭極近處放置虛化的樹葉、肩線、花瓣或玻璃邊框形成前散景遮擋，瞬間創造窺視深度與電影空間層次。',
    promptEn: 'heavy out-of-focus foreground blur bokeh framing the edge of lens, shooting past blurred foreground leaves or glass, layered cinematic depth',
    specTag: 'FG Bokeh',
    pairingTipZh: '搭配 85mm 大光圈或偷窺視角使用，畫面立刻多一層立體空間感',
  },
];

export const FORMULA_TEMPLATES: FormulaTemplate[] = [
  {
    id: 'formula-mv',
    titleZh: 'MV 拍攝萬用黃金公式',
    metaLine: '運鏡 + 主體動作 + 鏡頭光學 + 實景光影 + 底片調色',
    descZh: '把以下英文結構中的括號替換成你的歌手、場景與服裝，即可產出具備專業攝影指導水準的 MV 分鏡。',
    templateEn:
      '[Low-angle slow dolly push-in shot], [singer wearing oversized leather jacket standing on rain-slicked rooftop], [shot on 35mm anamorphic lens, f/1.8, Black Pro-Mist 1/4], [warm sodium streetlight rim light and volumetric haze], [Kodak Vision3 500T film grain, 2.39:1 cinemascope]',
  },
  {
    id: 'formula-portrait',
    titleZh: '高質感電影人像攝影公式',
    metaLine: '景別構圖 + 人物神態 + 中畫幅/定焦 + 窗光/棚燈 + 膠片發色',
    descZh: '去掉常見的「8k, masterpiece, photorealistic」無效詞彙，改用真實機身與光線描述，皮膚質感立刻大幅提升。',
    templateEn:
      '[Intimate medium close-up portrait], [young woman looking off-camera by a cafe window], [shot on Hasselblad 80mm f/2.0, shallow depth of field], [soft overcast directional window light, gentle shadow falloff], [Kodak Portra 400 analog color palette, fine organic grain]',
  },
  {
    id: 'formula-cinema',
    titleZh: '大銀幕敘事電影感公式',
    metaLine: '畫幅景別 + 環境規模 + 電影機身 + 氛圍煙霧 + 色彩科學',
    descZh: '適合電影概念圖（Concept Art）或 AI 影片生成（Runway / Kling / Sora），強調空間深度與真實光線來源。',
    templateEn:
      '[Wide establishing shot, symmetrical framing], [lone traveler walking inside monumental brutalist concrete station], [shot on ARRI Alexa 35 with Panavision 40mm anamorphic lens], [single overhead volumetric god ray cutting through mist], [bleach bypass desaturated slate and ochre color grade]',
  },
];

export interface FocalComparisonItem {
  id: string;
  focalLabel: string;
  titleZh: string;
  aperture: string;
  spaceNoteZh: string;
  backgroundEffectZh: string;
  bestForZh: string;
  promptEn: string;
  imagePath: string;
  imageAlt: string;
  composerPromptId: string;
}

export const REFERENCE_MODEL_PATH = '/assets/aistudio/verify_implant_mac_00001__106c5020.png';

export const FOCAL_COMPARISONS: FocalComparisonItem[] = [
  {
    id: 'cmp-14mm',
    focalLabel: '14mm',
    titleZh: '14mm 超廣角鏡頭',
    aperture: 'f/5.6',
    spaceNoteZh: '空間極度拉伸，天花板與地面透視誇張放大，主體貼近鏡頭時全身氣勢強烈。',
    backgroundEffectZh: '遠方「BAY (3X3)」霓虹字體縮小且線條銳利，景深極深、棚內燈架完整入鏡。',
    bestForZh: '潮牌 Lookbook、Hip-Hop MV 俯仰拍、強調空間規模的開場鏡',
    promptEn: 'shot on 14mm ultra-wide angle lens, f/5.6, dramatic perspective distortion, expansive studio depth, deep focus',
    imagePath: '/src/assets/images/focal_14mm_bay_1797102577586.jpg',
    imageAlt: '14mm 超廣角拍攝效果：空間大幅延伸，背景 BAY (3X3) 單色霓虹顯得遠而清晰',
    composerPromptId: 'lens-14mm-ultrawide',
  },
  {
    id: 'cmp-35mm',
    focalLabel: '35mm 變形',
    titleZh: '35mm 變形寬銀幕鏡頭',
    aperture: 'f/1.8',
    spaceNoteZh: '兼顧人物比例與棚內環境敘事，是電影與 MV 最常用的主鏡頭焦段。',
    backgroundEffectZh: '「BAY (3X3)」與側面棚燈呈現標誌性水平拉絲眩光（Flare）與柔和橢圓散景。',
    bestForZh: '電影感 MV、人物走動跟拍、夜間霓虹與實景光影敘事',
    promptEn: 'shot on 35mm anamorphic lens, f/1.8, subtle horizontal lens flare, oval bokeh, cinematic framing',
    imagePath: '/src/assets/images/focal_35mm_anamorphic_bay_1797102577333.jpg',
    imageAlt: '35mm 變形鏡頭拍攝效果：背景燈光產生水平拉絲炫光，BAY (3X3) 霓虹適中柔和',
    composerPromptId: 'lens-35mm-anamorphic',
  },
  {
    id: 'cmp-50mm',
    focalLabel: '50mm',
    titleZh: '50mm 標準定焦鏡頭',
    aperture: 'f/2.0',
    spaceNoteZh: '最貼近人眼自然透視，不壓縮也不誇張，呈現穩定耐看的寫實視覺。',
    backgroundEffectZh: '「BAY (3X3)」與後方燈架保持自然比例與距離，背景輕度柔化而不失空間輪廓。',
    bestForZh: '日系雜誌人物專訪、對話劇情片、自然真實感時尚穿搭',
    promptEn: 'shot on 50mm standard prime lens, f/2.0, natural human-eye perspective, balanced depth separation',
    imagePath: '/src/assets/images/focal_50mm_bay_1797102579052.jpg',
    imageAlt: '50mm 標準鏡拍攝效果：自然人眼比例，背景 BAY (3X3) 霓虹與燈架距離均衡',
    composerPromptId: 'lens-50mm-standard',
  },
  {
    id: 'cmp-85mm',
    focalLabel: '85mm',
    titleZh: '85mm 人像大光圈定焦',
    aperture: 'f/1.2',
    spaceNoteZh: '人像黃金焦段，臉部五官立體零變形，胸上構圖將注意力鎖定於神韻。',
    backgroundEffectZh: '「BAY (3X3)」霓虹與棚燈在 f/1.2 下徹底化為奶油狀柔美光斑，主體極度跳脫。',
    bestForZh: '高質感人像特寫、MV 抒情對嘴特寫、美妝與形象大片',
    promptEn: 'shot on 85mm portrait prime lens, f/1.2 wide open, razor-sharp eyes, creamy shallow depth of field bokeh',
    imagePath: '/src/assets/images/focal_85mm_bay_1797102579332.jpg',
    imageAlt: '85mm f/1.2 人像鏡拍攝效果：背景 BAY (3X3) 霓虹與燈泡虛化為奶油散景',
    composerPromptId: 'lens-85mm-prime',
  },
  {
    id: 'cmp-200mm',
    focalLabel: '200mm',
    titleZh: '200mm 長焦空間壓縮',
    aperture: 'f/2.8',
    spaceNoteZh: '強烈的長焦光學壓縮感，將前後景距離壓扁，人物與牆面彷彿緊貼在一起。',
    backgroundEffectZh: '遠方的「BAY (3X3)」被視覺巨幅放大至人物肩後，呈現厚實夢幻的局部背景虛化。',
    bestForZh: '封面級大特寫、街頭遠距壓縮、將遠景招牌/夕陽巨型化貼近主角',
    promptEn: 'shot on 200mm telephoto lens, f/2.8, extreme telephoto spatial compression, magnified blurred background',
    imagePath: '/src/assets/images/focal_200mm_bay_1797102580597.jpg',
    imageAlt: '200mm 長焦鏡頭拍攝效果：空間壓縮使背景 BAY (3X3) 顯得巨大且柔和貼近人物',
    composerPromptId: 'lens-200mm-telephoto',
  },
];

export interface ShotSizeItem {
  id: string;
  code: string;
  titleZh: string;
  cutLineZh: string;
  usageZh: string;
  promptEn: string;
  colorSwatch: string;
  imagePath?: string;
  imageAlt?: string;
}

export interface CameraAngleItem {
  id: string;
  titleEn: string;
  titleZh: string;
  tag: string;
  descZh: string;
  bestForZh: string;
  promptEn: string;
  imagePath: string;
  imageAlt: string;
}

export const SHOT_SIZE_CHART_PATH = '/assets/aistudio/Shot_Size_84da4af3.png';
export const WIDE_SHOT_REF_PATH = '/assets/aistudio/Wide_Shot_c7344f2d.jpeg';

export const SHOT_SIZE_ITEMS: ShotSizeItem[] = [
  {
    id: 'shot-ecu',
    code: 'ECU',
    titleZh: '大特寫（臉部局部）',
    cutLineZh: '眉眼、雙唇或局部細節填滿畫面',
    usageZh: 'MV 開場抓眼神、無聲落淚或高張力細節切換。',
    promptEn: 'extreme close-up (ECU) shot, tight macro framing on eyes and subtle facial expression',
    colorSwatch: '#F9A8D4',
  },
  {
    id: 'shot-cu',
    code: 'CU',
    titleZh: '近景（臉部）',
    cutLineZh: '完整臉部至下巴／頸部上方',
    usageZh: '主唱對嘴特寫、人物情緒獨白與美妝封面肖像。',
    promptEn: 'close-up (CU) portrait shot, full face framing, sharp catchlight in eyes, shallow depth of field',
    colorSwatch: '#C4B5FD',
  },
  {
    id: 'shot-mcu',
    code: 'MCU',
    titleZh: '中近景（胸部以上）',
    cutLineZh: '胸口至頭頂，兼顧五官神態與肩頸造型',
    usageZh: '日系雜誌訪談、劇情對話鏡頭與專輯半身視覺。',
    promptEn: 'medium close-up (MCU) shot framed from chest up, balanced portrait headroom and shoulder line',
    colorSwatch: '#93C5FD',
  },
  {
    id: 'shot-ms',
    code: 'MS',
    titleZh: '中景（腰部以上）',
    cutLineZh: '腰帶以上構圖，保留雙手動作與上身穿搭',
    usageZh: '雙人互動對話、表演手勢與上身服飾展示。',
    promptEn: 'medium shot (MS) framed from waist up, capturing upper body gestures and natural posture',
    colorSwatch: '#6EE7B7',
  },
  {
    id: 'shot-cowboy',
    code: 'Cowboy Shot',
    titleZh: '牛仔景（大腿以上）',
    cutLineZh: '大腿中段至頭頂，經典西部片拔槍取景高度',
    usageZh: '街頭潮流 Lookbook、MV 酷帥站姿與腰部配件展示。',
    promptEn: 'cowboy shot (medium-wide) framed from mid-thigh up, confident editorial stance, visible outfit details',
    colorSwatch: '#FCD34D',
  },
  {
    id: 'shot-three-quarter',
    code: 'Three-Quarter',
    titleZh: '七分身（膝蓋以上）',
    cutLineZh: '膝蓋上方至頭頂，強調修長比例與穿搭輪廓',
    usageZh: '日系雜誌穿搭全貌、舞者上身與腿部動態延伸。',
    promptEn: 'three-quarter shot framed from knees up, sleek fashion editorial proportions, clean background context',
    colorSwatch: '#DDD6FE',
  },
  {
    id: 'shot-full',
    code: 'Full Shot',
    titleZh: '全身景（頭到腳）',
    cutLineZh: '完整保留頭頂留白至鞋履落地細節',
    usageZh: '靴款／球鞋造型展示、全身舞蹈走位與服裝定裝照。',
    promptEn: 'full shot (FS) showing head-to-toe full body figure including boots, grounded full-length framing',
    colorSwatch: '#99F6E4',
  },
  {
    id: 'shot-wide-long',
    code: 'Long / Wide Shot',
    titleZh: '遠景 / 廣角（全身 + 環境）',
    cutLineZh: '人物全身置於寬闊場景中，人景比例均衡',
    usageZh: '建立天台、街道或建築空間感，MV 副歌群舞與走位。',
    promptEn: 'wide long shot (WS / LS), full-body subject centered within expansive urban rooftop environment',
    colorSwatch: '#A5B4FC',
    imagePath: WIDE_SHOT_REF_PATH,
    imageAlt: 'Wide Shot 遠景實拍範例：全身人物與城市天際線天台空間保持平衡比例',
  },
  {
    id: 'shot-els',
    code: 'Extreme Long',
    titleZh: '極遠景（環境為主）',
    cutLineZh: '人物縮為畫面中的小比例點綴，建築與天空主導',
    usageZh: '電影開場定場鏡頭（Establishing Shot）、史詩孤寂氛圍。',
    promptEn: 'extreme long establishing shot (ELS), tiny lone figure dwarfed by vast architectural skyline and sky',
    colorSwatch: '#E9D5FF',
  },
];

export const CAMERA_ANGLE_ITEMS: CameraAngleItem[] = [
  {
    id: 'angle-eye-level',
    titleEn: 'Eye Level',
    titleZh: '平視角（視平線）',
    tag: '0° Neutral',
    descZh: '攝影機與模特兒雙眼等高，沒有透視壓迫或俯視感，呈現最真誠、平衡且貼近日常的觀察視角。',
    bestForZh: '人像定裝、日系雜誌主視覺、自然對話戲',
    promptEn: 'eye-level shot, camera at subject eye height, neutral balanced horizon, direct natural perspective',
    imagePath: '/assets/aistudio/Eye_Level_024fb222.jpeg',
    imageAlt: 'Eye Level 平視角實拍範例：攝影機與視線等高，比例最自然平衡',
  },
  {
    id: 'angle-34-profile',
    titleEn: '3/4 Profile',
    titleZh: '三分之四側面（45° 側視）',
    tag: '45° Turn',
    descZh: '人物臉部與身體微側 45 度望向畫外，既保留雙眼立體神韻，又能勾勒鼻樑、耳機與下顎線輪廓。',
    bestForZh: 'MV 氛圍轉場、側面凝視特寫、時尚肖像',
    promptEn: 'three-quarter profile shot, 45-degree side angle looking off-camera, sculpted jawline and depth',
    imagePath: '/assets/aistudio/34_Profile_4b7ef125.jpeg',
    imageAlt: '3/4 Profile 三分之四側面實拍範例：人物微側 45 度展現立體輪廓與延伸感',
  },
  {
    id: 'angle-side-profile',
    titleEn: 'Profile / Side View',
    titleZh: '正側面（90° 側拍）',
    tag: '90° Profile',
    descZh: '機位完全位於人物正側 90 度，強化身體剪影線條與前行方向感，常帶有冷靜、抽離的觀察氛圍。',
    bestForZh: '側面剪影對比、行走側跟拍、孤獨或沉思敘事',
    promptEn: 'strict 90-degree side profile view shot, crisp lateral silhouette, architectural horizon line',
    imagePath: '/assets/aistudio/Profile__Side_View_2ddfc17f.jpeg',
    imageAlt: 'Profile Side View 正側面實拍範例：90 度純側面展示完整身形與背景城市線條',
  },
  {
    id: 'angle-low',
    titleEn: 'Low Angle',
    titleZh: '低角度仰拍',
    tag: 'Low Upward',
    descZh: '機位壓低至腰部或膝蓋高度向上仰拍，讓人物雙腿修長且頭頂襯托大片天空與高樓，氣勢十足。',
    bestForZh: '歌手巨星登場、Hip-Hop / 街頭穿搭、英雄氣場',
    promptEn: 'low-angle shot looking up at subject, towering heroic presence, clean sky backdrop, elongated silhouette',
    imagePath: '/assets/aistudio/Low_Angle_ca0c6bd4.jpeg',
    imageAlt: 'Low Angle 低角度仰拍實拍範例：從低處仰視拉長身形並帶出大片藍天與氣場',
  },
  {
    id: 'angle-low-34',
    titleEn: 'Low 3/4 Angle',
    titleZh: '低角度斜仰拍',
    tag: 'Low 3/4',
    descZh: '結合低機位仰拍與斜側站姿透視，能同時呈現服裝正面與側面結構，張力強又不會過於死板對稱。',
    bestForZh: 'MV 動態走位、潮流靴款搭配、建築幾何構圖',
    promptEn: 'low three-quarter angle shot looking upward diagonally, dynamic fashion stance, bold architectural sky lines',
    imagePath: '/assets/aistudio/Low_34_Angle_c3d79f59.jpeg',
    imageAlt: 'Low 3/4 Angle 低角度斜仰拍實拍範例：帶出斜向地平線透視與修長動態',
  },
  {
    id: 'angle-ground-level',
    titleEn: 'Ground Level',
    titleZh: '貼地極低角度（螞蟻視角）',
    tag: 'Ground 0m',
    descZh: '鏡頭幾乎貼齊地面柏油向上廣角仰望，前腳靴底與周遭高樓形成極端匯聚線，視覺衝擊力最強。',
    bestForZh: '舞曲踩點動作、滑板／球鞋特寫、極具壓迫感的開場',
    promptEn: 'ground-level worm-eye angle shot placed directly on concrete floor looking steeply up, extreme perspective',
    imagePath: '/assets/aistudio/Ground_Level_eb8cd569.jpeg',
    imageAlt: 'Ground Level 貼地極低角度實拍範例：鏡頭貼地仰拍使高樓向天空集中產生強烈衝擊',
  },
  {
    id: 'angle-high',
    titleEn: 'High Angle',
    titleZh: '高角度俯拍',
    tag: 'High Down',
    descZh: '機位高於頭頂向下俯視人物，人物目光抬頭回望鏡頭，地面佔據較大比例，營造被注視或脆弱感。',
    bestForZh: '抒情仰望鏡頭、孤單情緒段落、視覺視線互動',
    promptEn: 'high-angle shot looking down from above eye level, subject gazing up toward lens, grounded floor texture',
    imagePath: '/assets/aistudio/High_Angle_418448d3.jpeg',
    imageAlt: 'High Angle 高角度俯拍實拍範例：從高處俯視天台地面，人物抬頭與鏡頭對話',
  },
  {
    id: 'angle-high-34',
    titleEn: 'High 3/4 Angle',
    titleZh: '高角度斜俯拍',
    tag: 'High 3/4',
    descZh: '從高處斜側俯視人物與天台背景建築群，同時交代環境方位與人物神態，比正俯拍更有空間斜向延伸。',
    bestForZh: '都市空間定位、MV 過場、角色與環境關係建立',
    promptEn: 'high three-quarter angle shot, elevated diagonal viewpoint revealing subject and surrounding rooftop geometry',
    imagePath: '/assets/aistudio/High_34_Angle_4117facb.jpeg',
    imageAlt: 'High 3/4 Angle 高角度斜俯拍實拍範例：高處斜側視角兼顧背景樓群與人物動作',
  },
  {
    id: 'angle-birds-eye',
    titleEn: "Bird's-Eye View",
    titleZh: '鳥瞰高俯視角',
    tag: "Bird's Eye",
    descZh: '大幅度高懸於人物正上方俯瞰，穿透圍牆帶出下方街道車流與建築屋頂，宛如無人機懸停的戲劇張力。',
    bestForZh: '天台邊緣高空感、群舞隊形、城市地理空間敘事',
    promptEn: "steep bird's-eye view overhead shot from high above looking down past rooftop edge onto street below",
    imagePath: '/assets/aistudio/Bird_s_Eye_View_dc17efbd.jpeg',
    imageAlt: "Bird's-Eye View 鳥瞰視角實拍範例：極高處俯視人物並帶出下方街道與周邊屋頂",
  },
  {
    id: 'angle-dutch',
    titleEn: 'Dutch Angle',
    titleZh: '荷蘭式傾斜鏡頭',
    tag: '20° Tilt',
    descZh: '刻意將攝影機滾轉傾斜，打破水平與垂直線條的穩定感，瞬間注入叛逆、不安、迷幻或強烈節奏張力。',
    bestForZh: '搖滾／電子 MV、心理驚悚、時尚雜誌反骨大片',
    promptEn: 'canted Dutch angle shot with 20-degree tilted horizon line, off-kilter kinetic energy and tension',
    imagePath: '/assets/aistudio/Dutch_Angle_b98a2cb3.jpeg',
    imageAlt: 'Dutch Angle 荷蘭式傾斜實拍範例：傾斜的地平線與大樓帶來不安與動感張力',
  },
  {
    id: 'angle-ots',
    titleEn: 'Over the Shoulder',
    titleZh: '過肩鏡頭（OTS）',
    tag: 'OTS Framing',
    descZh: '以前景虛化的他人肩膀與側臉作為畫框，引導視線聚焦於對面主角，是電影建立雙人關係與對話空間的核心鏡位。',
    bestForZh: '雙人對手戲、MV 故事劇情對望、製造前景縱深層次',
    promptEn: 'over-the-shoulder (OTS) shot, out-of-focus foreground person shoulder framing the facing subject in crisp focus',
    imagePath: '/assets/aistudio/Over_the_Shoulder_7119d6b1.jpeg',
    imageAlt: 'Over the Shoulder 過肩鏡頭實拍範例：前景虛化背影肩線引導視線看向對面主角',
  },
  {
    id: 'angle-over-the-head',
    titleEn: 'Over the Head',
    titleZh: '越頂後方視角',
    tag: 'Behind POV',
    descZh: '攝影機架設於主角頭頂後方朝前拍攝，讓觀眾與角色共享前方開闊視野，充滿「即將出發」的沉浸臨場感。',
    bestForZh: '主角眺望城市天際線、第一人稱跟隨感、MV 序幕或尾聲',
    promptEn: 'over-the-head rear POV shot positioned behind subject looking forward over rooftop toward city skyline',
    imagePath: '/assets/aistudio/Over_the_Head_9878822f.jpeg',
    imageAlt: 'Over the Head 越頂後方視角實拍範例：從模特兒後腦上方共同望向城市天際線',
  },
];

export interface HighTensionSubPrompt {
  id: string;
  stepNo: string;
  titleZh: string;
  tag: string;
  descZh: string;
  promptEn: string;
}

export interface HighTensionRefItem {
  id: string;
  indexLabel: string;
  titleZh: string;
  techniqueZh: string;
  imagePath: string;
  imageAlt: string;
}

export const HIGH_TENSION_MASTER_STYLE = {
  id: 'special-high-tension-master',
  titleZh: '非常規・大膽高張力構圖總結咒語',
  subtitleEn: 'Avant-Garde Extreme Foreshortening & Unconventional Pose',
  metaLine: '特殊風格 · 高張力構圖 · 12mm–14mm 超廣角 / 魚眼 · 非常規姿態',
  descZh:
    '綜合這組大膽視覺的核心法則：以 12mm–14mm 超廣角或魚眼貼近單一前景（巨型靴底、伸向鏡頭的手、道具）製造爆框壓迫感，搭配倒置／躺臥／深蹲等非常規肢體，並選用貼地蟻視或垂直俯瞰機位，最後以直打硬閃或偏光撞色強化龐克時尚張力。',
  promptEn:
    'extreme 12mm-14mm ultra-wide foreshortening perspective, unconventional contorted editorial pose (sprawling on asphalt, upside-down legs propped on car door, or deep crouch leaning into lens), exaggerated oversized foreground element inches from camera glass, steep ground-level worm-eye OR overhead bird-eye angle, harsh direct on-camera flash or deep polarized cyan sky with punchy red and caution yellow accents, raw 90s Y2K avant-garde street fashion film grain',
};

export const HIGH_TENSION_BREAKDOWN: HighTensionSubPrompt[] = [
  {
    id: 'ht-foreshortening',
    stepNo: '01',
    titleZh: '前景極端暴力放大（爆框透視）',
    tag: '12mm–14mm · Foreshortening',
    descZh: '把靴底、伸出的手掌或手上道具推到距離鏡片僅幾公分處，造成強烈「近大遠小」透視衝擊。',
    promptEn:
      'extreme 12mm ultra-wide lens foreshortening, foreground platform boot or reaching hand thrust inches from glass appearing gigantic while body recedes',
  },
  {
    id: 'ht-contorted-pose',
    stepNo: '02',
    titleZh: '非常規反折與倒置肢體',
    tag: 'Pose · 反常規姿態',
    descZh: '拒絕站直看鏡頭：改採躺地抬腿、靠車倒置、歪頭後仰或深蹲前傾回眸，立刻打破平庸日常感。',
    promptEn:
      'unconventional contorted fashion pose, body twisted diagonally on pavement, legs propped upside-down, or deep crouch leaning sharply toward lens',
  },
  {
    id: 'ht-extreme-axis',
    stepNo: '03',
    titleZh: '貼地蟻視 或 垂直俯瞰極端機位',
    tag: 'Angle · 0m / 90°',
    descZh: '機位不是貼齊鞋底仰望天空與弧形屋簷，就是垂直從頭頂俯拍地標文字與身體幾何，完全避開平視。',
    promptEn:
      'extreme ground-level worm-eye angle hugging asphalt OR steep overhead top-down viewpoint looking straight down onto street markings, curved horizon',
  },
  {
    id: 'ht-flash-contrast',
    stepNo: '04',
    titleZh: '機頂硬閃夜景 或 偏光撞色日光',
    tag: 'Color · 強反差街頭',
    descZh: '夜間以直打閃燈打出皮膚油亮高光與深黑地面；白晝以深青藍偏光天空襯托警戒黃、櫻桃紅高飽和撞色。',
    promptEn:
      'direct harsh on-camera flash specular highlights on dark street OR deep polarized cyan sky contrasting bold cherry red and yellow tape accents, gritty film grain',
  },
];

export const HIGH_TENSION_REFERENCES: HighTensionRefItem[] = [
  {
    id: 'ht-ref-1',
    indexLabel: 'REF 01',
    titleZh: '魚眼深蹲 × 古今建築彎曲張力',
    techniqueZh: '高架／超廣角魚眼彎曲屋簷與摩天樓，冷暖撞色與直視眼神聚焦中心',
    imagePath: '/src/assets/images/ht_ref_1_studio_1797109612977.jpg',
    imageAlt: '高張力參考 01：魚眼超廣角拍攝蹲伏姿態，傳統屋簷與現代大樓向畫面中央彎曲包夾',
  },
  {
    id: 'ht-ref-2',
    indexLabel: 'REF 02',
    titleZh: '高角度扭身 × 街頭廣角視覺',
    techniqueZh: '由上往下超廣角俯拍歪頭仰望與前景手部道具，打破街道秩序',
    imagePath: '/src/assets/images/ht_ref_2_studio_1797109614553.jpg',
    imageAlt: '高張力參考 02：高角度超廣角在街邊俯拍扭身抬頭與手持蘋果的前景透視',
  },
  {
    id: 'ht-ref-3',
    indexLabel: 'REF 03',
    titleZh: '柏油路面躺拍 × 機頂直閃高光',
    techniqueZh: '深夜街頭標線為背景，俯拍斜躺抱復古電腦搭配硬調閃光燈製造時尚高光',
    imagePath: '/src/assets/images/ht_ref_3_studio_1797109616175.jpg',
    imageAlt: '高張力參考 03：夜晚柏油路黃白標線上斜躺俯拍搭配直打閃光燈的高對比時尚構圖',
  },
  {
    id: 'ht-ref-4',
    indexLabel: 'REF 04',
    titleZh: '倒置抬腿 × 伸手入鏡搶焦互動',
    techniqueZh: '倒躺草地並將雙腿高架黃色復古車門，單手伸至鏡頭極近處製造第一人稱拉扯感',
    imagePath: '/src/assets/images/ht_ref_4_studio_1797109617122.jpg',
    imageAlt: '高張力參考 04：倒置靠車門抬腿並將手掌極近伸向超廣角鏡頭的撞色復古構圖',
  },
  {
    id: 'ht-ref-5',
    indexLabel: 'REF 05',
    titleZh: '貼地蟻視 × 巨型厚底靴壓迫前景',
    techniqueZh: '12mm 貼地貼近厚底靴放大前景數倍，結合偏光深藍天空與警戒黃飄帶橫掃',
    imagePath: '/src/assets/images/ht_ref_5_studio_1797109616066.jpg',
    imageAlt: '高張力參考 05：貼地極低角度超廣角讓前景靴子巨大化並搭配黃色警戒帶與深藍天空',
  },
];



