/* =========================================================================
   4 大漫画情景原画配置（支持 JPG / PNG / GIF / WebP / MP4 循环动画背景！）
   - image / video: 漫画底图（若换成 .gif 或 .mp4 动图，前端自动无缝播放）
   - fxSvg:         60fps 叠加活态动效（流水、飞溅水花、跳动炉火、袅袅热气、微风、气泡等）
   - hotspots:      每个词的 [x, y, w, h] 热区与大字号 [lx, ly] 标签位置
========================================================================= */
window.SCENE_ARTWORKS = {
  cooking: {
    image: 'images/scenes/cooking.jpg',
    // 若未来用图生视频做成 GIF/MP4，只需把上面改为 images/scenes/cooking.gif 或加 video: 'images/scenes/cooking.mp4'
    fxSvg: `
      <!-- 1. 汤锅袅袅上升的白色热气 -->
      <g fill="none" stroke="#FFFFFF" stroke-linecap="round" opacity="0.88">
        <path class="fx-steam"    d="M44.5 42 C43 38 46 35 44.2 30" stroke-width="1.35"/>
        <path class="fx-steam d2" d="M47.8 41 C49.5 36.5 46.2 33 48.2 27.5" stroke-width="1.5"/>
        <path class="fx-steam d3" d="M51 42 C49.6 38 52.4 34.8 50.6 30" stroke-width="1.25"/>
        <!-- 平底锅滋滋轻烟 -->
        <path class="fx-steam d2" d="M60.5 47 C59.5 44 61.5 41.5 60.2 38.5" stroke-width="1.05"/>
        <path class="fx-steam d3" d="M64.2 46.5 C65.2 43.5 63.2 41 64.5 38" stroke-width="1.05"/>
      </g>
      <!-- 2. 燃气灶双炉头跳动的蓝色火焰 -->
      <g>
        <!-- 左炉头火苗 -->
        <ellipse class="fx-flame"    cx="47.5" cy="56.5" rx="4.2" ry="1.4" fill="#38BDF8" opacity="0.45"/>
        <path    class="fx-flame"    d="M44.2 57.2 Q45.2 53.6 46.2 57.2 Z" fill="#38BDF8"/>
        <path    class="fx-flame d2" d="M46.4 57.4 Q47.6 53.0 48.8 57.4 Z" fill="#7DD3FC"/>
        <path    class="fx-flame d3" d="M48.8 57.2 Q49.8 53.8 50.8 57.2 Z" fill="#38BDF8"/>
        <!-- 右炉头火苗 -->
        <ellipse class="fx-flame d2" cx="62.2" cy="56.5" rx="4.2" ry="1.4" fill="#38BDF8" opacity="0.45"/>
        <path    class="fx-flame d3" d="M58.8 57.2 Q59.8 53.6 60.8 57.2 Z" fill="#38BDF8"/>
        <path    class="fx-flame"    d="M61.0 57.4 Q62.2 53.0 63.4 57.4 Z" fill="#7DD3FC"/>
        <path    class="fx-flame d2" d="M63.4 57.2 Q64.4 53.8 65.4 57.2 Z" fill="#38BDF8"/>
      </g>
      <!-- 3. 烤箱内金黄暖光呼吸 -->
      <rect class="fx-oven-glow" x="44" y="77.5" width="22" height="14.5" rx="1.8" fill="#FBBF24"/>
      <!-- 4. 水龙头奔流而下的动态水柱、飞溅水花与扩散涟漪 -->
      <g>
        <line class="fx-water-stream"    x1="91.0" y1="45.2" x2="91.0" y2="57.2" stroke="#E0F2FE" stroke-width="1.15" stroke-linecap="round"/>
        <line class="fx-water-stream d2" x1="92.0" y1="45.6" x2="92.0" y2="57.2" stroke="#FFFFFF" stroke-width="0.8" stroke-linecap="round" opacity="0.9"/>
        <!-- 撞击水面飞溅的小水珠 -->
        <circle class="fx-splash-drop"    cx="89.4" cy="56.6" r="0.85" fill="#FFFFFF" style="--dx:-2.2px;"/>
        <circle class="fx-splash-drop d2" cx="93.2" cy="56.6" r="0.85" fill="#E0F2FE" style="--dx:2.2px;"/>
        <circle class="fx-splash-drop d3" cx="91.3" cy="56.0" r="0.7"  fill="#FFFFFF" style="--dx:0.4px;"/>
        <!-- 水池扩散水波涟漪 -->
        <ellipse class="fx-ripple"    cx="91.4" cy="57.0" rx="4.2" ry="1.1" fill="none" stroke="#FFFFFF" stroke-width="0.65"/>
        <ellipse class="fx-ripple d2" cx="91.4" cy="57.0" rx="5.5" ry="1.4" fill="none" stroke="#BAE6FD" stroke-width="0.55"/>
      </g>
    `,
    hotspots: {
      fridge: { box: [0, 9, 21, 89],   label: [10, 32] },
      carrot: { box: [18, 46, 17, 15], label: [26, 39] },
      knife:  { box: [33, 49, 8, 13],  label: [30, 72] },
      pot:    { box: [40, 41, 16, 16], label: [47, 32] },
      pan:    { box: [55, 45, 20, 13], label: [67, 37] },
      stove:  { box: [38, 52, 34, 15], label: [55, 62] },
      oven:   { box: [38, 67, 34, 31], label: [55, 86] },
      sink:   { box: [75, 37, 25, 24], label: [87, 70] }
    }
  },

  living: {
    image: 'images/scenes/living.jpg',
    fxSvg: `
      <!-- 1. 落地电风扇吹出的动态凉爽微风 -->
      <g fill="none" stroke="#38BDF8" stroke-linecap="round" opacity="0.82">
        <path class="fx-wind"    d="M19.5 45 Q23.5 43.5 27.5 45.2" stroke-width="0.9"/>
        <path class="fx-wind d2" d="M20.5 50 Q24.5 48.5 28.5 50.2" stroke-width="0.95"/>
        <path class="fx-wind"    d="M19.5 55 Q23.5 53.5 27.5 55.2" stroke-width="0.85"/>
      </g>
      <!-- 2. 红碗热面条袅袅冒热气 -->
      <g fill="none" stroke="#FFFFFF" stroke-linecap="round" opacity="0.9">
        <path class="fx-steam"    d="M37.5 72 C36.5 68.5 38.8 66 37.4 62.5" stroke-width="1.15"/>
        <path class="fx-steam d2" d="M40.0 71.5 C41.2 68 38.8 65.5 40.2 61.5" stroke-width="1.2"/>
        <path class="fx-steam d3" d="M42.2 72 C41.2 68.8 43.2 66.5 42.0 63" stroke-width="1.05"/>
      </g>
      <!-- 3. 全家福相框爱心暖光轻跳 + 橙汁微闪 -->
      <circle class="fx-pulse" cx="49.7" cy="12.5" r="2.2" fill="#F43F5E" opacity="0.35"/>
      <circle class="fx-pulse" cx="53.5" cy="70.5" r="1.2" fill="#FFFFFF" opacity="0.75"/>
    `,
    hotspots: {
      family:         { box: [38, 4, 25, 26],  label: [50, 34] },
      fan:            { box: [3, 35, 19, 46],  label: [12, 25] },
      grandfather:    { box: [30, 31, 19, 43], label: [37, 56] },
      grandmother:    { box: [54, 29, 18, 45], label: [64, 56] },
      trousers:       { box: [79, 48, 19, 36], label: [88, 39] },
      noodles:        { box: [32, 69, 15, 14], label: [26, 89] },
      'orange juice': { box: [47, 65, 10, 18], label: [51, 90] },
      apple:          { box: [56, 70, 13, 13], label: [74, 89] }
    }
  },

  study: {
    image: 'images/scenes/study.jpg',
    fxSvg: `
      <!-- 1. 机器人天线发射动态信号波 + 眼睛柔光闪烁 -->
      <circle class="fx-ripple"    cx="35.3" cy="24.5" r="2.6" fill="none" stroke="#FBBF24" stroke-width="0.7"/>
      <circle class="fx-ripple d2" cx="35.3" cy="24.5" r="3.4" fill="none" stroke="#38BDF8" stroke-width="0.6"/>
      <circle class="fx-pulse" cx="33.5" cy="36.2" r="1.6" fill="#FEF08A" opacity="0.5"/>
      <circle class="fx-pulse" cx="39.5" cy="36.2" r="1.6" fill="#FEF08A" opacity="0.5"/>
      <!-- 2. 小提琴飘出灵动小音符 -->
      <text class="fx-steam"    x="21" y="34" font-size="4.8" fill="#F59E0B" stroke="#181411" stroke-width="0.5">♪</text>
      <text class="fx-steam d2" x="24" y="28" font-size="4.2" fill="#EC4899" stroke="#181411" stroke-width="0.5">♫</text>
    `,
    hotspots: {
      violin:            { box: [4, 5, 22, 62],  label: [15, 45] },
      robot:             { box: [26, 23, 19, 42], label: [36, 16] },
      small:             { box: [58, 41, 13, 23], label: [62, 33] },
      big:               { box: [66, 12, 32, 56], label: [84, 48] },
      crayon:            { box: [13, 70, 23, 15], label: [22, 89] },
      'coloured pencil': { box: [39, 66, 28, 22], label: [53, 90] },
      rubber:            { box: [72, 70, 17, 15], label: [82, 89] }
    }
  },

  park: {
    image: 'images/scenes/park.jpg',
    fxSvg: `
      <!-- 1. 右上太阳暖光缓慢脉动 -->
      <circle class="fx-pulse" cx="89.5" cy="11.5" r="8.2" fill="#FDE047" opacity="0.22"/>
      <!-- 2. 展翅飞鸟身后的流动微风 -->
      <g fill="none" stroke="#FFFFFF" stroke-linecap="round" opacity="0.9">
        <path class="fx-wind"    d="M52 29 Q58 27 62 24" stroke-width="0.9"/>
        <path class="fx-wind d2" d="M46 31 Q53 31.5 58 28.5" stroke-width="0.8"/>
      </g>
      <!-- 3. 池塘小鱼吐出的上升气泡 -->
      <circle class="fx-bubble"    cx="59.2" cy="80.5" r="0.9" fill="#FFFFFF" stroke="#0284C7" stroke-width="0.35"/>
      <circle class="fx-bubble d2" cx="60.4" cy="78.5" r="1.1" fill="#E0F2FE" stroke="#0284C7" stroke-width="0.35"/>
      <circle class="fx-bubble d3" cx="58.6" cy="76.0" r="0.75" fill="#FFFFFF" stroke="#0284C7" stroke-width="0.3"/>
      <!-- 4. 小鸭游泳扩散水波涟漪 -->
      <ellipse class="fx-ripple"    cx="78.8" cy="81.2" rx="6.2" ry="1.8" fill="none" stroke="#FFFFFF" stroke-width="0.65"/>
      <ellipse class="fx-ripple d2" cx="78.8" cy="81.2" rx="8.2" ry="2.3" fill="none" stroke="#E0F2FE" stroke-width="0.5"/>
      <!-- 5. 奔跑小狗身后的动态烟尘 -->
      <circle class="fx-splash-drop"    cx="5.5" cy="80" r="1.4" fill="#FFFFFF" opacity="0.85" style="--dx:-2px;"/>
      <circle class="fx-splash-drop d2" cx="7.2" cy="82" r="1.0" fill="#FFFFFF" opacity="0.7"  style="--dx:-3px;"/>
    `,
    hotspots: {
      bird: { box: [7, 6, 15, 18],  label: [29, 14] },
      fly:  { box: [58, 7, 19, 22], label: [68, 34] },
      bike: { box: [9, 35, 24, 24], label: [22, 34] },
      run:  { box: [6, 65, 25, 26], label: [18, 63] },
      frog: { box: [41, 53, 16, 18], label: [48, 47] },
      jump: { box: [76, 31, 15, 23], label: [84, 25] },
      fish: { box: [47, 76, 14, 14], label: [53, 91] },
      swim: { box: [71, 67, 15, 18], label: [79, 89] }
    }
  }
};
