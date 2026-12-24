/* =========================================================================
   Kids English v2 · 原创童趣圆润双色 SVG 图标库（全站零 Emoji）
   风格：圆润绘本 + 积木糖果双色（暖阳黄 / 晴空蓝 / 薄荷绿 / 珊瑚粉 / 葡萄紫）
========================================================================= */
(function () {
  const UI_ICONS = {
    speaker: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z" fill="#CFEAFF"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>`,
    mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="rgba(255,255,255,0.38)"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/><path d="M8.5 21h7"/></svg>`,
    swap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m7 4-4 4 4 4"/><path d="M3 8h15"/><path d="m17 20 4-4-4-4"/><path d="M21 16H6"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.6c0-1.1 1.2-1.8 2.2-1.2l10.2 6.4c.9.5.9 1.9 0 2.4L9.2 19.6c-1 .6-2.2-.1-2.2-1.2V5.6Z"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.5" height="14" rx="2"/><rect x="13.5" y="5" width="4.5" height="14" rx="2"/></svg>`,
    prev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5v14"/><path d="M18 6 9 12l9 6V6Z" fill="#DCEEFF"/></svg>`,
    turtle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" fill="#E3F9F0"/><path d="M12 7.5v5l3 2"/></svg>`,
    sparkle: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5c.6 4.2 1.8 5.4 6 6-4.2.6-5.4 1.8-6 6-.6-4.2-1.8-5.4-6-6 4.2-.6 5.4-1.8 6-6Z"/><circle cx="18.5" cy="17.5" r="2.2" opacity="0.7"/><circle cx="5.5" cy="16.5" r="1.5" opacity="0.6"/></svg>`,
    pic: `<svg viewBox="0 0 32 32" fill="none"><rect x="3" y="5" width="26" height="22" rx="7" fill="#EDE7FF" stroke="#7A5AF8" stroke-width="2.4"/><circle cx="11.5" cy="13" r="3" fill="#FFC436"/><path d="M6 23l6.5-6.2a2 2 0 0 1 2.8 0l3.7 3.7 2.5-2.3a2 2 0 0 1 2.8 0L27 21v2a4 4 0 0 1-4 4H9a4 4 0 0 1-3-4Z" fill="#8D73FF"/></svg>`,
    match: `<svg viewBox="0 0 32 32" fill="none"><rect x="4" y="6" width="13" height="13" rx="4.5" fill="#5BB6FF" stroke="#1976D2" stroke-width="2.2"/><rect x="15" y="13" width="13" height="13" rx="4.5" fill="#FFC94A" stroke="#D9820B" stroke-width="2.2"/><circle cx="10.5" cy="12.5" r="2.2" fill="#fff"/><circle cx="21.5" cy="19.5" r="2.2" fill="#fff"/></svg>`,
    flash: `<svg viewBox="0 0 32 32" fill="none"><rect x="5" y="7" width="18" height="20" rx="5" transform="rotate(-7 5 7)" fill="#FFD59E" stroke="#E07B16" stroke-width="2.2"/><rect x="10" y="5" width="18" height="20" rx="5" fill="#FFF7EB" stroke="#FF8A2B" stroke-width="2.2"/><path d="M19 10l1.4 3.1 3.4.3-2.6 2.2.8 3.3-3-1.8-3 1.8.8-3.3-2.6-2.2 3.4-.3L19 10Z" fill="#FFB82E"/></svg>`,
    spell: `<svg viewBox="0 0 32 32" fill="none"><rect x="3" y="6" width="26" height="20" rx="6" fill="#DFFAF0" stroke="#19B57A" stroke-width="2.4"/><rect x="7" y="11" width="5" height="5" rx="1.5" fill="#29C782"/><rect x="13.5" y="11" width="5" height="5" rx="1.5" fill="#29C782"/><rect x="20" y="11" width="5" height="5" rx="1.5" fill="#29C782"/><rect x="9" y="18.5" width="14" height="4" rx="2" fill="#19B57A"/></svg>`,
    trophy: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" fill="#FFF3CC"/><path d="M16 14h16v9a8 8 0 0 1-16 0v-9Z" fill="#FFC436" stroke="#E08E0B" stroke-width="2.6"/><path d="M16 17h-4a4 4 0 0 0 4 5M32 17h4a4 4 0 0 1-4 5" stroke="#E08E0B" stroke-width="2.6" stroke-linecap="round"/><path d="M24 31v5M17 37h14" stroke="#E08E0B" stroke-width="3" stroke-linecap="round"/><path d="M24 18l1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4L24 18Z" fill="#FFFDF5"/></svg>`,
    party: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" fill="#FFE8F0"/><path d="M24 10l3.7 7.6 8.3 1.2-6 5.8 1.4 8.2L24 28.9l-7.4 3.9 1.4-8.2-6-5.8 8.3-1.2L24 10Z" fill="#FFC436" stroke="#E08E0B" stroke-width="2.4" stroke-linejoin="round"/><circle cx="11" cy="14" r="2.5" fill="#FF718B"/><circle cx="37" cy="13" r="2.5" fill="#38A6FF"/><circle cx="38" cy="34" r="2.2" fill="#29C782"/><circle cx="11" cy="35" r="2" fill="#9B7BFF"/></svg>`,
    starFill: `<svg viewBox="0 0 24 24" fill="#FFC436" stroke="#E0940E" stroke-width="1.6" stroke-linejoin="round"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9 6.6 19.8l1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>`,
    starEmpty: `<svg viewBox="0 0 24 24" fill="#EDF1F7" stroke="#CBD5E1" stroke-width="1.6" stroke-linejoin="round"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9 6.6 19.8l1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>`,
    smile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9" fill="#FFF3CC"/><circle cx="9" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.2" fill="currentColor" stroke="none"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/></svg>`,
    oops: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9" fill="#FFE6EC"/><circle cx="9" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.2" fill="currentColor" stroke="none"/><path d="M9 16a4 4 0 0 1 6 0"/></svg>`,
    flagUS: `<svg viewBox="0 0 24 24"><clipPath id="fu"><circle cx="12" cy="12" r="11"/></clipPath><g clip-path="url(#fu)"><rect width="24" height="24" fill="#fff"/><rect y="0" width="24" height="2.8" fill="#E84B5B"/><rect y="5.6" width="24" height="2.8" fill="#E84B5B"/><rect y="11.2" width="24" height="2.8" fill="#E84B5B"/><rect y="16.8" width="24" height="2.8" fill="#E84B5B"/><rect y="21.2" width="24" height="2.8" fill="#E84B5B"/><rect width="12" height="12" fill="#2F66D0"/><circle cx="3.8" cy="3.8" r="1" fill="#fff"/><circle cx="8" cy="3.8" r="1" fill="#fff"/><circle cx="5.9" cy="6.6" r="1" fill="#fff"/><circle cx="3.8" cy="9.2" r="1" fill="#fff"/><circle cx="8" cy="9.2" r="1" fill="#fff"/></g><circle cx="12" cy="12" r="11" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1.2"/></svg>`,
    flagUK: `<svg viewBox="0 0 24 24"><clipPath id="fg"><circle cx="12" cy="12" r="11"/></clipPath><g clip-path="url(#fg)"><rect width="24" height="24" fill="#2B52A8"/><path d="M0 0 24 24M24 0 0 24" stroke="#fff" stroke-width="4.2"/><path d="M0 0 24 24M24 0 0 24" stroke="#E84B5B" stroke-width="2"/><path d="M12 0v24M0 12h24" stroke="#fff" stroke-width="6"/><path d="M12 0v24M0 12h24" stroke="#E84B5B" stroke-width="3.2"/></g><circle cx="12" cy="12" r="11" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1.2"/></svg>`,
    // 原创可爱圆胖小云朵宝宝吉祥物（品牌形象，零表情包！）
    mascot: `<svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="34" r="24" fill="#FFFDF7" stroke="#2D3852" stroke-width="2.6"/>
      <circle cx="16" cy="22" r="10" fill="#FFFDF7" stroke="#2D3852" stroke-width="2.6"/>
      <circle cx="48" cy="22" r="10" fill="#FFFDF7" stroke="#2D3852" stroke-width="2.6"/>
      <circle cx="32" cy="35" r="21.5" fill="#FFFDF7"/>
      <circle cx="16" cy="22" r="8" fill="#FFE6EE"/>
      <circle cx="48" cy="22" r="8" fill="#FFE6EE"/>
      <ellipse cx="22" cy="35" rx="3.4" ry="4" fill="#2D3852"/>
      <ellipse cx="42" cy="35" rx="3.4" ry="4" fill="#2D3852"/>
      <circle cx="23.2" cy="33.5" r="1.3" fill="#fff"/>
      <circle cx="43.2" cy="33.5" r="1.3" fill="#fff"/>
      <ellipse cx="16" cy="41" rx="4.2" ry="2.6" fill="#FF9CB0" opacity="0.65"/>
      <ellipse cx="48" cy="41" rx="4.2" ry="2.6" fill="#FF9CB0" opacity="0.65"/>
      <path d="M26 42.5c2 3 10 3 12 0" stroke="#2D3852" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M32 6l1.7 3.8 4.1.4-3.1 2.7.9 4-3.6-2.1-3.6 2.1.9-4-3.1-2.7 4.1-.4L32 6Z" fill="#FFC436" stroke="#D98B0A" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>`,
    brandMark: `<svg viewBox="0 0 36 36" fill="none"><rect x="2" y="2" width="32" height="32" rx="11" fill="#38A6FF"/><rect x="2" y="2" width="32" height="28" rx="11" fill="#4DB8FF"/><circle cx="14" cy="17" r="2.2" fill="#fff"/><circle cx="22" cy="17" r="2.2" fill="#fff"/><path d="M13 22c2.2 2.4 7.8 2.4 10 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="26" cy="10" r="3.2" fill="#FFC436"/></svg>`,
  };

  // 33 主题专属圆润双色 SVG 图标（零 Emoji！）
  const THEME_ICONS = {
    fruits: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 11c0-3 2.5-5 5-5" stroke="#6B4423" stroke-width="2.6" stroke-linecap="round"/><path d="M21 10c3-4 8-3 9 1-4 2-7 1-9-1Z" fill="#38C976"/><circle cx="20" cy="23" r="11" fill="#FF6B7A"/><path d="M15 18a6 6 0 0 1 3-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/></svg>`,
    numbers: `<svg viewBox="0 0 40 40" fill="none"><rect x="5" y="5" width="13" height="13" rx="4" fill="#FF718B"/><rect x="22" y="5" width="13" height="13" rx="4" fill="#38A6FF"/><rect x="5" y="22" width="13" height="13" rx="4" fill="#FFC436"/><rect x="22" y="22" width="13" height="13" rx="4" fill="#29C782"/><text x="11.5" y="15.5" font-size="10" font-weight="900" fill="#fff" text-anchor="middle">1</text><text x="28.5" y="15.5" font-size="10" font-weight="900" fill="#fff" text-anchor="middle">2</text><text x="11.5" y="32.5" font-size="10" font-weight="900" fill="#fff" text-anchor="middle">3</text><text x="28.5" y="32.5" font-size="10" font-weight="900" fill="#fff" text-anchor="middle">4</text></svg>`,
    colors: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 7c-7.5 0-13 5.5-13 12.5 0 6.5 5 11.5 11 11.5 2 0 3.5-1.3 3.5-3s1.2-2.8 3-2.8h2c3.8 0 6.5-2.6 6.5-6.2C33 12.2 27.2 7 20 7Z" fill="#FFE8C2" stroke="#D98B2B" stroke-width="2.2"/><circle cx="14" cy="17" r="2.8" fill="#FF6B7A"/><circle cx="20" cy="13" r="2.8" fill="#FFC436"/><circle cx="26" cy="17" r="2.8" fill="#38A6FF"/><circle cx="15" cy="24" r="2.8" fill="#29C782"/></svg>`,
    animals: `<svg viewBox="0 0 40 40" fill="none"><circle cx="11" cy="14" r="5" fill="#4A5568"/><circle cx="29" cy="14" r="5" fill="#4A5568"/><circle cx="20" cy="22" r="12" fill="#fff" stroke="#4A5568" stroke-width="2.2"/><ellipse cx="15.5" cy="21" rx="3" ry="3.6" fill="#4A5568"/><ellipse cx="24.5" cy="21" rx="3" ry="3.6" fill="#4A5568"/><circle cx="15.5" cy="20.5" r="1" fill="#fff"/><circle cx="24.5" cy="20.5" r="1" fill="#fff"/><ellipse cx="20" cy="25.5" rx="2.4" ry="1.8" fill="#4A5568"/></svg>`,
    foods: `<svg viewBox="0 0 40 40" fill="none"><rect x="8" y="18" width="24" height="14" rx="5" fill="#FFE3B3" stroke="#E08B2B" stroke-width="2.2"/><path d="M8 21c0-3 2.5-5 5-5h14c2.5 0 5 2 5 5v2c-2.5 2-4.5 2-6.5 0s-3.5-2-5.5 0-3.5 2-5.5 0S10.5 23 8 23v-2Z" fill="#FF8FA3"/><circle cx="20" cy="12" r="3.6" fill="#FF4D6D"/></svg>`,
    stationery: `<svg viewBox="0 0 40 40" fill="none"><path d="M12 29l-3 4 4-3 17-17a2.8 2.8 0 0 0-4-4L12 29Z" fill="#FFC436" stroke="#D9820B" stroke-width="2"/><path d="M23 12l4 4" stroke="#D9820B" stroke-width="2"/><path d="M27 8l4 4-2 2-4-4 2-2Z" fill="#FF718B"/></svg>`,
    vehicles: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="12" width="26" height="17" rx="6" fill="#38A6FF" stroke="#1976D2" stroke-width="2.2"/><rect x="11" y="16" width="18" height="7" rx="2.5" fill="#E3F4FF"/><circle cx="13" cy="30" r="3.5" fill="#FFC436" stroke="#2D3852" stroke-width="2"/><circle cx="27" cy="30" r="3.5" fill="#FFC436" stroke="#2D3852" stroke-width="2"/></svg>`,
    family: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 33S7 25 7 15.5a7 7 0 0 1 13-3.6 7 7 0 0 1 13 3.6C33 25 20 33 20 33Z" fill="#FF7B9C" stroke="#E0476F" stroke-width="2.2" stroke-linejoin="round"/><circle cx="15" cy="16" r="2" fill="#fff" opacity="0.65"/></svg>`,
    body: `<svg viewBox="0 0 40 40" fill="none"><path d="M14 21v-9a2 2 0 1 1 4 0v6-9a2 2 0 1 1 4 0v9-7a2 2 0 1 1 4 0v9l2.5-2.5a2.1 2.1 0 1 1 3 3l-6 7.5A9 9 0 0 1 11 26v-5a2 2 0 1 1 3 0Z" fill="#FFD166" stroke="#D9820B" stroke-width="2" stroke-linejoin="round"/></svg>`,
    self: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="13" fill="#8AE6B8" stroke="#18A16B" stroke-width="2.4"/><circle cx="15.5" cy="18" r="2" fill="#1F3B33"/><circle cx="24.5" cy="18" r="2" fill="#1F3B33"/><path d="M14.5 23.5a6.5 6.5 0 0 0 11 0" stroke="#1F3B33" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    clothes: `<svg viewBox="0 0 40 40" fill="none"><path d="M14 9l6 4 6-4 7 5-4 6-3-2v14H14V18l-3 2-4-6 7-5Z" fill="#D59BFF" stroke="#7E3AF2" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
    nature: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 33V17" stroke="#6B4423" stroke-width="3" stroke-linecap="round"/><path d="M20 26c-8 0-12-5-11-13 8-1 13 4 11 13Z" fill="#38C976"/><path d="M20 21c7-1 11-5 11-12-7 0-11 4-11 12Z" fill="#7DE29A"/></svg>`,
    weather: `<svg viewBox="0 0 40 40" fill="none"><circle cx="16" cy="16" r="7" fill="#FFC436"/><path d="M16 29h14a5.5 5.5 0 0 0 .5-11 7 7 0 0 0-13.5-1.5A5.5 5.5 0 0 0 16 29Z" fill="#E3F2FF" stroke="#38A6FF" stroke-width="2.2"/></svg>`,
    items: `<svg viewBox="0 0 40 40" fill="none"><rect x="9" y="16" width="22" height="16" rx="4" fill="#FFD166" stroke="#D9820B" stroke-width="2.2"/><rect x="7" y="12" width="26" height="6" rx="2.5" fill="#FF718B" stroke="#D94565" stroke-width="2"/><path d="M20 12v20" stroke="#D94565" stroke-width="3"/></svg>`,
    home: `<svg viewBox="0 0 40 40" fill="none"><path d="M8 19 20 9l12 10v13a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V19Z" fill="#FFE1C2" stroke="#E07B16" stroke-width="2.2" stroke-linejoin="round"/><path d="M6 20 20 8l14 12" stroke="#FF718B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="16" y="23" width="8" height="11" rx="2" fill="#38A6FF"/></svg>`,
    sports: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="13" fill="#fff" stroke="#2D3852" stroke-width="2.3"/><path d="M20 13l5.5 4-2.1 6.5h-6.8L14.5 17 20 13Z" fill="#38A6FF"/></svg>`,
    music: `<svg viewBox="0 0 40 40" fill="none"><path d="M16 27V11l14-3v16" stroke="#7A5AF8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12.5" cy="27.5" r="4" fill="#A992FF" stroke="#7A5AF8" stroke-width="2.2"/><circle cx="26.5" cy="24.5" r="4" fill="#FF8FA3" stroke="#D94565" stroke-width="2.2"/></svg>`,
    school: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="16" width="26" height="17" rx="3" fill="#DCEEFF" stroke="#2563EB" stroke-width="2.2"/><path d="M5 17 20 8l15 9" stroke="#2563EB" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="16.5" y="23" width="7" height="10" rx="1.5" fill="#FFC436"/></svg>`,
    subjects: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="11" width="13" height="20" rx="3" fill="#5BB6FF" stroke="#1976D2" stroke-width="2"/><rect x="20" y="11" width="13" height="20" rx="3" fill="#FFC436" stroke="#D9820B" stroke-width="2"/><path d="M11 17h5M24 17h5M11 22h5M24 22h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
    weeks: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="10" width="26" height="23" rx="5" fill="#FFF7E0" stroke="#D98B0A" stroke-width="2.2"/><rect x="7" y="10" width="26" height="8" rx="4" fill="#FFC436"/><path d="M14 7v5M26 7v5" stroke="#B45309" stroke-width="2.6" stroke-linecap="round"/><circle cx="15" cy="25" r="2.2" fill="#FF718B"/><circle cx="25" cy="25" r="2.2" fill="#38A6FF"/></svg>`,
    months: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="10" width="26" height="23" rx="5" fill="#FFF0F4" stroke="#E0476F" stroke-width="2.2"/><rect x="7" y="10" width="26" height="8" rx="4" fill="#FF718B"/><path d="M14 7v5M26 7v5" stroke="#BE123C" stroke-width="2.6" stroke-linecap="round"/><rect x="13" y="23" width="14" height="5" rx="2" fill="#FFC436"/></svg>`,
    time: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="21" r="12" fill="#EDE7FF" stroke="#7A5AF8" stroke-width="2.4"/><path d="M20 14v7l5 3" stroke="#5B21B6" stroke-width="2.6" stroke-linecap="round"/><path d="M10 10l4-2M30 10l-4-2" stroke="#7A5AF8" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    jobs: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="14" r="6.5" fill="#FFE0B2" stroke="#D9820B" stroke-width="2.2"/><path d="M9 32c1-7 5-10 11-10s10 3 11 10" fill="#818CF8" stroke="#4F46E5" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    places: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 33s10-9.5 10-16a10 10 0 1 0-20 0c0 6.5 10 16 10 16Z" fill="#86EFAC" stroke="#16A34A" stroke-width="2.2"/><circle cx="20" cy="17" r="4" fill="#fff"/></svg>`,
    city: `<svg viewBox="0 0 40 40" fill="none"><rect x="7" y="16" width="10" height="17" rx="2" fill="#94A3B8"/><rect x="17" y="8" width="16" height="25" rx="2.5" fill="#64748B"/><rect x="21" y="13" width="3" height="3" rx="0.8" fill="#FFE082"/><rect x="26" y="13" width="3" height="3" rx="0.8" fill="#FFE082"/><rect x="21" y="19" width="3" height="3" rx="0.8" fill="#FFE082"/><rect x="26" y="19" width="3" height="3" rx="0.8" fill="#FFE082"/></svg>`,
    activities: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="13" fill="#FFEDD5"/><path d="M13 24l5-8 5 4 5-7" stroke="#EA580C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="28" cy="13" r="3" fill="#FF718B"/></svg>`,
    actions: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="13" fill="#FCE7F3"/><path d="M14 22l4-8 4 6 4-4 2 8H14Z" fill="#EC4899"/></svg>`,
    feelings: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="13" fill="#FFE680" stroke="#D98B0A" stroke-width="2.2"/><path d="M14 17l2-2 2 2M22 17l2-2 2 2" stroke="#78350F" stroke-width="2.2" stroke-linecap="round"/><path d="M14 23a6.5 6.5 0 0 0 12 0" stroke="#78350F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    traits: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 7l3.6 7.4 8.2 1.2-5.9 5.7 1.4 8.1-7.3-3.9-7.3 3.9 1.4-8.1-5.9-5.7 8.2-1.2L20 7Z" fill="#C4B5FD" stroke="#7C3AED" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
    nouns: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="17" r="9" fill="#FFE58F" stroke="#D98B0A" stroke-width="2.2"/><rect x="16" y="26" width="8" height="6" rx="2" fill="#38A6FF"/></svg>`,
    verbs: `<svg viewBox="0 0 40 40" fill="none"><path d="M22 7 11 22h8l-1 11 11-15h-8l1-11Z" fill="#FF718B" stroke="#D93B5C" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
    adverbs: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 8c5 5 7 11 7 17H13c0-6 2-12 7-17Z" fill="#5BB6FF" stroke="#1976D2" stroke-width="2.2"/><circle cx="20" cy="18" r="3" fill="#fff"/><path d="M16 25l4 7 4-7" fill="#FFC436"/></svg>`,
    world: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="13" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2.2"/><path d="M11 18c4-2 6 2 9 0s4 4 2 8-6 2-9 0-3-6-2-8Z" fill="#4ADE80"/><path d="M24 11c3 0 5 3 4 6-2 1-5-1-4-6Z" fill="#4ADE80"/></svg>`,
  };

  // 儿童糖果配色池（用于无图单词卡的立体字母积木）
  const TILE_PALETTES = [
    ['#FFE8EC', '#FF6B84'],
    ['#E3F4FF', '#2B9CF5'],
    ['#FFF4D4', '#F0A202'],
    ['#E3F9EE', '#18B87E'],
    ['#F0E9FF', '#8465F6'],
    ['#FFEFE0', '#F57F3B'],
  ];

  function ui(name, cls = '') {
    const svg = UI_ICONS[name] || UI_ICONS.sparkle;
    return `<span class="v-ico ${cls}">${svg}</span>`;
  }

  function themeIcon(themeId) {
    return THEME_ICONS[themeId] || THEME_ICONS.traits;
  }

  // 当单词尚无 3D 照片时，展示“立体积木字母 + 主题小贴纸”（彻底告别系统 Emoji！）
  function wordBlock(wordObj, size = 'md') {
    const key = wordObj.word || '?';
    const sum = Array.from(key).reduce((a, c) => a + c.charCodeAt(0), 0);
    const [bg, fg] = TILE_PALETTES[sum % TILE_PALETTES.length];
    const ch = (key[0] || 'A').toUpperCase();
    const themeSvg = themeIcon(wordObj.themeId);
    return `
      <div class="toy-block toy-block-${size}" style="--tb-bg:${bg};--tb-fg:${fg};">
        <span class="toy-block-letter">${ch}</span>
        <span class="toy-block-sticker">${themeSvg}</span>
      </div>`;
  }

  window.KidsIcons = { ui, themeIcon, wordBlock, UI_ICONS, THEME_ICONS };
})();
