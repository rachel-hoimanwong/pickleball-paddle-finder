import React, { useState, useMemo } from 'react';

// ============================================================================
// 1. 莫蘭迪雙主題配色系統 (預設：莫蘭迪粉紅 Morandi Pink · 可一鍵切換莫蘭迪藍綠)
// ============================================================================
const THEMES = {
  pink: {
    id: 'pink',
    buttonLabel: '🌸 莫蘭迪粉紅',
    switchHint: '點擊切換至莫蘭迪藍綠主題',
    bgPage: '#FAF5F6',
    headerBg: 'rgba(250, 245, 246, 0.96)',
    cardBg: '#FFFFFF',
    softBg: '#F5E6E9',
    softCardBg: '#FDF9FA',
    badgeText: '#8F4A57',
    primary: '#C47D8A',
    primaryHover: '#B06976',
    secondary: '#D49BA5',
    border: '#EAD8DC',
    textMain: '#362D2F',
    textMuted: '#7A686C',
    heroGradient: 'linear-gradient(135deg, #F5E6E9 0%, #FAF5F6 58%, #E3EFF0 100%)',
    radarFill: 'rgba(196, 125, 138, 0.24)',
    radarStroke: '#C47D8A',
    radarDot: '#568791',
  },
  teal: {
    id: 'teal',
    buttonLabel: '🌊 莫蘭迪藍綠',
    switchHint: '點擊切換至莫蘭迪粉紅主題',
    bgPage: '#F3F7F8',
    headerBg: 'rgba(243, 247, 248, 0.96)',
    cardBg: '#FFFFFF',
    softBg: '#E3EEF0',
    softCardBg: '#F8FBFC',
    badgeText: '#3A656E',
    primary: '#568791',
    primaryHover: '#44727B',
    secondary: '#76A3AC',
    border: '#D3E3E5',
    textMain: '#2D383A',
    textMuted: '#5C6F73',
    heroGradient: 'linear-gradient(135deg, #E3EEF0 0%, #F3F7F8 58%, #F5E6E9 100%)',
    radarFill: 'rgba(86, 135, 145, 0.24)',
    radarStroke: '#568791',
    radarDot: '#C47D8A',
  },
};

const SHAPE_LABELS = {
  Elongated: '加長型 (Elongated)',
  Hybrid: '混合型 (Hybrid)',
  Widebody: '寬版型 (Widebody)',
};

// ============================================================================
// 2. 全球 58 款匹克球拍資料庫 (17 大品牌 · 收錄 2026 職業球壇 Top 10 球星同款)
// ============================================================================
const PADDLES = [
  // --- 1. JOOLA (4) ---
  {
    id: 'joola-perseus-pro-v-16',
    brand: 'JOOLA',
    model: 'Perseus Pro V 16mm',
    shape: 'Elongated',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Charged Carbon + KineticFrame',
    priceHkd: 2450,
    elbowFriendly: false,
    tier: 'pro',
    proPlayer: 'Ben Johns (男單/男雙世界第一)',
    stats: { power: 9.3, control: 8.5, spin: 9.5, agility: 8.1, forgiveness: 8.0 },
    tagline: 'Ben Johns 2026 旗艦戰拍！全新 KineticFrame 動態彈性框，重抽火力與精準控線兼備。',
    pros: [
      'KineticFrame 彈性框令底線重抽極具穿透力同時減少偏心晃動',
      '5.5 吋加長握把雙手反手發力流暢就手',
      'Charged Carbon 拍面咬球旋轉屬職業頂級水準',
    ],
    cons: ['旗艦定價較高', '加長拍面甜區較集中，需要一定擊球準繩度'],
  },
  {
    id: 'joola-scorpeus-pro-v-14',
    brand: 'JOOLA',
    model: 'Scorpeus Pro V 14mm',
    shape: 'Widebody',
    weightOz: 7.8,
    thicknessMm: 14,
    handleLength: '5.25"',
    face: 'Charged Carbon + KineticFrame',
    priceHkd: 2380,
    elbowFriendly: false,
    tier: 'pro',
    proPlayer: 'Anna Bright (女雙世界頂尖)',
    stats: { power: 8.9, control: 8.3, spin: 9.1, agility: 9.5, forgiveness: 9.2 },
    tagline: 'Anna Bright 戰拍！7.8oz 低揮重寬版配 14mm 快彈核心，網前手速與連環反擊天花板。',
    pros: [
      '7.8oz 輕快低揮重配寬版超大甜區，網前快擋手速極快',
      '14mm 推進核心令借力擋波反擊球速凌厲',
      'KineticFrame 加強抗扭穩定度，硬食重殺唔易震歪',
    ],
    cons: ['5.25 吋握把偏向單手反手', '14mm 放軟波需要較細膩手感'],
  },
  {
    id: 'joola-kosmos-pro-v-16',
    brand: 'JOOLA',
    model: 'Kosmos Pro V 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Charged Carbon + KineticFrame',
    priceHkd: 2380,
    elbowFriendly: false,
    tier: 'pro',
    proPlayer: 'Federico Staksrud (男單前世界第一)',
    stats: { power: 8.9, control: 8.7, spin: 9.3, agility: 8.4, forgiveness: 8.6 },
    tagline: 'Federico Staksrud 混合型旗艦！破風弧形拍頭兼顧重抽火力、強烈上旋與寬容甜區。',
    pros: [
      '破風混合拍型揮拍流暢，兼顧重抽穿透力與網前靈活度',
      '16mm 厚芯令底線對抽與廚房區 Reset 都極為穩健',
      '5.5 吋長握把支援雙手反手抽擊',
    ],
    cons: ['旗艦級定價較高'],
  },
  {
    id: 'joola-agassi-pro-v-14',
    brand: 'JOOLA',
    model: 'Agassi Pro V 14mm',
    shape: 'Elongated',
    weightOz: 7.9,
    thicknessMm: 14,
    handleLength: '5.5"',
    face: 'Charged Carbon 延伸甜區',
    priceHkd: 2380,
    elbowFriendly: false,
    tier: 'pro',
    proPlayer: 'Kate Fahey (女單 Top 10)',
    stats: { power: 9.2, control: 8.1, spin: 9.3, agility: 8.5, forgiveness: 8.2 },
    tagline: 'Kate Fahey 戰拍！網球傳奇 Agassi 聯名延伸拍頭設計，14mm 快彈抽擊極具壓迫感。',
    pros: [
      '延伸拍頭設計擴大拍面中上部甜區，底線抽殺威力猛烈',
      '14mm 快彈核心出波速度極快，容易製造對手失誤',
      '5.5 吋長柄適合網球底子雙手反手發力',
    ],
    cons: ['放軟波容錯略遜 16mm 版本'],
  },

  // --- 2. Franklin (3) ---
  {
    id: 'franklin-c45-dynasty-16',
    brand: 'Franklin',
    model: 'C45 Dynasty 16mm',
    shape: 'Elongated',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.6"',
    face: '45° 斜紋 T700 雙層熱壓碳纖',
    priceHkd: 1850,
    elbowFriendly: false,
    tier: 'pro',
    proPlayer: 'Hayden Patriquin (男雙 Top 5)',
    stats: { power: 9.2, control: 8.6, spin: 9.3, agility: 8.2, forgiveness: 8.3 },
    tagline: 'Hayden Patriquin 戰拍！45 度斜紋碳纖雙重熱壓 16mm 加長拍，抽擊旋轉與穩定兼備。',
    pros: [
      '45 度斜紋 T700 碳纖咬球旋轉極強，抽擊下墜弧線明顯',
      '16mm 雙重熱壓核心兼具爆發力與廚房區精準手感',
      '5.6 吋長握把雙手反手發力非常順手',
    ],
    cons: ['加長拍頭需要一定主動揮拍速度'],
  },
  {
    id: 'franklin-c45-alw-aurelius-14',
    brand: 'Franklin',
    model: 'C45 ALW Aurelius 14mm',
    shape: 'Hybrid',
    weightOz: 7.8,
    thicknessMm: 14,
    handleLength: '5.3"',
    face: '45° 斜紋 T700 碳纖維',
    priceHkd: 1920,
    elbowFriendly: false,
    tier: 'pro',
    proPlayer: 'Anna Leigh Waters (女子三冠王世界第一)',
    stats: { power: 9.1, control: 8.2, spin: 9.2, agility: 9.5, forgiveness: 8.7 },
    tagline: '球后 Anna Leigh Waters 2026 簽名神拍！7.8oz 超快揮速配 14mm 快彈核心，進攻快狠準。',
    pros: [
      '7.8oz 超輕巧低揮重，網前連環快擋與閃電反擊全市頂尖',
      '14mm 雙層熱壓核心借力極強，輕鬆打出凌厲抽擊球速',
      'Hybrid 拍型兼顧進攻槓桿與甜區容錯',
    ],
    cons: ['14mm 彈力充沛，初學者放 Dink 需控制力度'],
  },
  {
    id: 'franklin-fs-tour-tempo-16',
    brand: 'Franklin',
    model: 'FS Tour Tempo 16mm',
    shape: 'Widebody',
    weightOz: 7.9,
    thicknessMm: 16,
    handleLength: '5.0"',
    face: 'Raw T700 碳纖維',
    priceHkd: 1220,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 7.9, control: 9.2, spin: 8.8, agility: 8.9, forgiveness: 9.3 },
    tagline: '16mm 寬版職業系列！超大甜區穩定控球，大品牌高性價比穩陣之選。',
    pros: [
      '寬版大甜區＋16mm 控球厚芯，穩定度極高',
      'T700 原碳纖維咬球旋轉佳，價錢親民',
      '一體成形握把抗震與耐用度不俗',
    ],
    cons: ['5.0 吋握把偏向單手反手'],
  },

  // --- 3. Six Zero (4) ---
  {
    id: 'sixzero-coral-16',
    brand: 'Six Zero',
    model: 'Coral 16mm Hybrid',
    shape: 'Hybrid',
    weightOz: 7.8,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: '日本 Toray T700 輕量化碳纖',
    priceHkd: 1520,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.4, control: 9.2, spin: 9.1, agility: 9.3, forgiveness: 9.2 },
    tagline: '7.8oz 輕量化 16mm 混合神拍！兼顧超快手速、5.5 吋雙反長柄與吸震控球，男女球手大熱。',
    pros: [
      '7.8oz 超低揮重配 16mm 混合大甜區，手速快兼極易駕馭',
      '5.5 吋長柄支援雙手反手，吸震護手表現出色',
      '溫柔珊瑚粉白配色外型極具質感',
    ],
    cons: ['底線純暴力扣殺略溫和於 Black Opal'],
  },
  {
    id: 'sixzero-dbd-16',
    brand: 'Six Zero',
    model: 'Double Black Diamond Control 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: '日本 Toray T700 碳纖維',
    priceHkd: 1480,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.6, control: 9.0, spin: 9.2, agility: 8.8, forgiveness: 9.0 },
    tagline: '全球口碑神級混合全能拍！16mm 熱壓一體核心實現抽擊穿透力、控球同容錯黃金比例。',
    pros: [
      '破風混合拍型兼顧重抽穿透力、甜區容錯與揮拍速度',
      '16mm 熱壓一體結構令硬食重殺同主動進攻都極為穩健',
      '5.5 吋長握把雙手反手發力流暢',
    ],
    cons: ['純爆發力略遜 14mm 暴力版，需主動完整揮拍'],
  },
  {
    id: 'sixzero-ruby-16',
    brand: 'Six Zero',
    model: 'Ruby 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: '100% Aramid 克維拉編織',
    priceHkd: 1620,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.6, control: 9.0, spin: 9.5, agility: 8.5, forgiveness: 9.0 },
    tagline: '鮮紅全克維拉編織混合拍，重抽紮實有分量且極度耐磨護手，高頻率進攻手首選。',
    pros: [
      '100% Kevlar 拍面極度襟打耐磨，咬球旋轉頂級',
      '混合拍型兼顧底線抽擊分量與大甜區穩定性',
      '吸震護手表現出色，減少手腕與前臂負擔',
    ],
    cons: ['出球手感偏柔順包球，喜歡清脆聲響需適應'],
  },
  {
    id: 'sixzero-black-opal-14',
    brand: 'Six Zero',
    model: 'Black Opal 14mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 14,
    handleLength: '5.5"',
    face: 'Diamond Tough 碳纖 + 航太泡棉',
    priceHkd: 1780,
    elbowFriendly: false,
    tier: 'carbon',
    stats: { power: 9.5, control: 8.1, spin: 9.4, agility: 8.7, forgiveness: 8.1 },
    tagline: '進階重炮代表作！14mm G4 航太泡棉混合拍，底線抽殺球速與上旋爆發力極具威脅。',
    pros: [
      '航太泡棉核心帶嚟炸裂抽擊球速與極高上旋上限',
      '混合拍型比純加長拍更靈活，網前快擋唔輸蝕',
      '5.5 吋長柄雙手反手發力流暢',
    ],
    cons: ['甜區較集中，適合有一定控球底子嘅中進階球手'],
  },

  // --- 4. CRBN (3) ---
  {
    id: 'crbn-trufoam-barrage-14',
    brand: 'CRBN',
    model: 'TruFoam Barrage 14mm',
    shape: 'Elongated',
    weightOz: 7.9,
    thicknessMm: 14,
    handleLength: '5.5"',
    face: 'T700 碳纖 + 100% 全泡棉核心',
    priceHkd: 1850,
    elbowFriendly: true,
    tier: 'pro',
    proPlayer: 'Andrei Daescu (男雙世界頂尖)',
    stats: { power: 9.1, control: 8.5, spin: 9.4, agility: 8.7, forgiveness: 8.3 },
    tagline: 'Andrei Daescu 戰拍！全泡棉結構兼顧 14mm 快彈球速、超長食波旋轉與永不塌芯耐用度。',
    pros: [
      '100% TruFoam 全泡棉核心永不塌芯，吸震同時保留 14mm 爽脆彈力',
      '超長停留時間令拉上旋弧線極度誇張',
      '7.9oz 揮重輕巧，加長拍身依然轉向敏捷',
    ],
    cons: ['全黑低調外型，高階價位'],
  },
  {
    id: 'crbn-2-classic-16',
    brand: 'CRBN',
    model: 'CRBN 2 Classic 16mm',
    shape: 'Widebody',
    weightOz: 7.8,
    thicknessMm: 16,
    handleLength: '4.75"',
    face: 'Raw T700 碳纖維',
    priceHkd: 1420,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 7.5, control: 9.4, spin: 8.8, agility: 9.2, forgiveness: 9.6 },
    tagline: '7.8oz 經典 16mm 寬版控球神拍！超大甜區配超低揮重，放網與防守穩如泰山。',
    pros: [
      '16mm 控球厚芯配寬版超大甜區，容錯率極高',
      '7.8oz 輕巧敏捷，網前轉向快兼吸震護手',
      'T700 原碳纖維拍面咬球旋轉依然出色',
    ],
    cons: ['4.75 吋短握把偏向單手反手', '底線純重扣較溫和'],
  },
  {
    id: 'crbn-3x-16',
    brand: 'CRBN',
    model: 'CRBN 3X Power 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.25"',
    face: 'Raw T700 一體熱壓碳纖維',
    priceHkd: 1750,
    elbowFriendly: false,
    tier: 'carbon',
    stats: { power: 9.0, control: 8.6, spin: 9.2, agility: 8.4, forgiveness: 8.6 },
    tagline: 'CRBN 混合進攻旗艦！16mm 一體熱壓厚芯兼顧重抽穿透力、強烈上旋與寬容甜區。',
    pros: [
      'Hybrid 拍型比加長拍更大甜區，同時保留紮實底線重抽威力',
      '16mm 一體熱壓核心令強攻與 Reset 控場兼備',
      'Raw T700 碳纖維上旋咬球能力極強',
    ],
    cons: ['手感偏紮實硬朗', '5.25 吋握把對大手掌雙反略緊'],
  },

  // --- 5. Honolulu Pickleball Co. (3) ---
  {
    id: 'honolulu-j6cr-16',
    brand: 'Honolulu Pickleball Co.',
    model: 'J6CR 16mm',
    shape: 'Elongated',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.75"',
    face: 'Dynamic PowerFlex 全泡棉碳纖',
    priceHkd: 1580,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.9, control: 9.1, spin: 9.4, agility: 8.4, forgiveness: 8.6 },
    tagline: '口碑全泡棉加長神拍！多密度泡棉 16mm 核心兼顧重抽威力、食波旋轉與 5.75 吋超長柄。',
    pros: [
      '多密度泡棉核心極致食波旋轉，底線抽擊重而精準',
      '5.75 吋超長握把雙手反手發力空間充裕',
      '吸震護手表現優秀且性價比突出',
    ],
    cons: ['超長握把令拍面重心略靠前'],
  },
  {
    id: 'honolulu-j2cr-16',
    brand: 'Honolulu Pickleball Co.',
    model: 'J2CR 16mm',
    shape: 'Hybrid',
    weightOz: 7.9,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Dynamic PowerFlex 全泡棉碳纖',
    priceHkd: 1550,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.6, control: 9.3, spin: 9.4, agility: 9.1, forgiveness: 9.2 },
    tagline: '混合拍型全能王者！7.9oz 輕快揮速配全泡棉 16mm 核心，控球、旋轉、甜區全部頂班。',
    pros: [
      'Hybrid 拍型兼顧超大甜區容錯、網前手速與紮實抽擊',
      '全泡棉結構極致柔順吸震，Dink 與 Reset 精準度極高',
      '5.5 吋長柄支援雙手反手，男女球手皆宜',
    ],
    cons: ['純爆發力略遜 14mm 薄芯拍'],
  },
  {
    id: 'honolulu-j2k-16',
    brand: 'Honolulu Pickleball Co.',
    model: 'Sword & Shield J2K 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Kevlar / Carbon 混編',
    priceHkd: 1320,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.8, control: 9.0, spin: 9.2, agility: 9.2, forgiveness: 9.2 },
    tagline: '全球爆紅克維拉混合戰神！超低揮重 16mm 混合拍配超大甜區，重抽同手速都快到飛起。',
    pros: [
      '混合拍型兼顧重抽穿透力、網前手速與超大甜區容錯',
      'Kevlar 混編拍面極度耐磨又高旋轉',
      '5.5 吋長柄支援雙手反手，性價比極高',
    ],
    cons: ['原廠握把偏幼，大手掌建議加多層手膠'],
  },

  // --- 6. Luzz (3) ---
  {
    id: 'luzz-glider-16',
    brand: 'Luzz',
    model: 'Glider 16mm',
    shape: 'Hybrid',
    weightOz: 7.9,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: '柔順碳纖複合控球拍面',
    priceHkd: 1280,
    elbowFriendly: true,
    tier: 'pro',
    proPlayer: 'Catherine Parenteau (女單/女雙世界 Top 5)',
    stats: { power: 8.2, control: 9.5, spin: 9.1, agility: 9.1, forgiveness: 9.4 },
    tagline: '世界 Top 5 Catherine Parenteau 實戰同款！16mm 柔順控球混合拍，軟波 Reset 外掛級精準。',
    pros: [
      '職業頂尖女將實戰愛用，廚房區 Dink 與卸力擋殺穩如泰山',
      '7.9oz 輕快低揮重配寬容混合甜區，護手吸震極佳',
      'HK$1,300 內擁有職業賽級控球手感，性價比極高',
    ],
    cons: ['底線純重扣需要主動完整揮拍發力'],
  },
  {
    id: 'luzz-pro-4-inferno-16',
    brand: 'Luzz',
    model: 'Pro 4 Inferno 16mm',
    shape: 'Elongated',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Raw T700 + 100% 全泡棉核心',
    priceHkd: 1380,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 9.3, control: 8.4, spin: 9.2, agility: 8.3, forgiveness: 8.3 },
    tagline: '100% 全泡棉加長重炮戰拍！底線重抽爆發力驚人同時保有 16mm 泡棉緩震手感。',
    pros: [
      '全泡棉核心帶嚟極強能量回饋與底線抽殺貫穿力',
      '16mm 泡棉緩震比傳統蜂巢薄芯更護手耐用',
      '5.5 吋長柄雙手反手抽擊威力十足',
    ],
    cons: ['彈力充沛，初學者控軟波需要適應'],
  },
  {
    id: 'luzz-pro-cannon-16',
    brand: 'Luzz',
    model: 'Pro Cannon 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Raw T700 熱壓碳纖維',
    priceHkd: 790,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 9.0, control: 8.6, spin: 9.0, agility: 8.8, forgiveness: 8.8 },
    tagline: 'HK$790 亞洲高人氣 16mm 熱壓混合重炮拍！5.5 吋長柄配紮實彈力，攻守兼備超抵玩。',
    pros: [
      'HK$800 內擁有熱壓 16mm 混合進攻性能與 5.5 吋長柄',
      '底線重抽穿透力強同時保留 16mm 控球容錯',
      '亞洲波友口碑極佳，性價比突出',
    ],
    cons: ['手感比 Glider 略紮實清脆'],
  },

  // --- 7. Vatic Pro (3) ---
  {
    id: 'vatic-vsol-tour-16',
    brand: 'Vatic Pro',
    model: 'V-SOL Tour 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Raw T700 + 全泡棉核心',
    priceHkd: 1150,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.9, control: 8.9, spin: 9.2, agility: 8.9, forgiveness: 9.0 },
    tagline: 'HK$1,150 競技級全泡棉 16mm 混合拍！兼顧強勁線性抽擊、吸震控球與 5.5 吋長柄。',
    pros: [
      '線性力量輸出令重抽極具威脅同時唔易失控飛界',
      '16mm 泡棉厚芯兼顧 Dink 軟波手感與抗扭穩定性',
      '親民價格已達高階競技拍水準',
    ],
    cons: ['外觀設計走低調實用路線'],
  },
  {
    id: 'vatic-prism-flash-16',
    brand: 'Vatic Pro',
    model: 'Prism Flash 16mm',
    shape: 'Hybrid',
    weightOz: 7.9,
    thicknessMm: 16,
    handleLength: '5.3"',
    face: 'Raw T700 冷壓碳纖維',
    priceHkd: 820,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.0, control: 9.2, spin: 9.0, agility: 9.0, forgiveness: 9.2 },
    tagline: 'HK$820 全球公認入門進階混合神王！7.9oz 低揮重 16mm 泡棉注邊，攻守兼備高容錯。',
    pros: [
      '平價已有高階 T700 碳纖配 16mm 泡棉注邊混合拍型',
      '7.9oz 低揮重靈活高容錯，吸震護手同時落點精準',
      '由新手進階到中階波友都極易發揮水準',
    ],
    cons: ['冷壓結構純爆發力較溫和，重抽需自身主動發力'],
  },
  {
    id: 'vatic-oni-16',
    brand: 'Vatic Pro',
    model: 'Oni Flash 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.3"',
    face: 'Raw T700 雙層泡棉熱壓碳纖維',
    priceHkd: 1180,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.9, control: 8.7, spin: 9.1, agility: 8.9, forgiveness: 8.9 },
    tagline: '雙層泡棉浮動核心 16mm 混合進攻拍！兼顧炸裂彈力、吸震護手與低揮重手速。',
    pros: [
      '浮動核心帶嚟極強能量回饋與重抽貫穿力',
      '16mm 混合拍型兼顧甜區容錯與減震舒適度',
      'HK$1,200 內性價比極為突出',
    ],
    cons: ['擊球音效較清脆響亮'],
  },

  // --- 8. Paddletek (3) ---
  {
    id: 'paddletek-honeyfoam-tkox-16',
    brand: 'Paddletek',
    model: 'Honeyfoam TKO-X 16mm',
    shape: 'Elongated',
    weightOz: 8.1,
    thicknessMm: 16,
    handleLength: '5.75"',
    face: 'PT-700 Raw Carbon + 蜂巢泡棉',
    priceHkd: 2050,
    elbowFriendly: true,
    tier: 'pro',
    proPlayer: 'Christian Alshon & JW Johnson (男單/男雙 Top 5)',
    stats: { power: 9.4, control: 8.5, spin: 9.3, agility: 8.0, forgiveness: 8.1 },
    tagline: 'Christian Alshon 職業戰拍！蜂巢泡棉 16mm 加長重炮，5.75 吋超長柄雙反爆發力驚人。',
    pros: [
      '蜂巢泡棉複合核心保留 TKO 系列爆裂球速同時大幅提升控球',
      '5.75 吋超長握把網球底子雙手反手最愛',
      'PT-700 原碳纖維拍面咬球清脆直接',
    ],
    cons: ['8.1oz 加長拍頭揮重略高，需要一定手腕力量'],
  },
  {
    id: 'paddletek-tempest-wave-pro-c',
    brand: 'Paddletek',
    model: 'Tempest Wave Pro-C 14.3mm',
    shape: 'Widebody',
    weightOz: 7.9,
    thicknessMm: 14.3,
    handleLength: '5.25"',
    face: 'Raw Carbon 碳纖維',
    priceHkd: 1720,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 7.9, control: 9.4, spin: 8.8, agility: 9.0, forgiveness: 9.2 },
    tagline: '長青控球經典碳纖升級版！寬版甜區配智慧控球核心，放網手感極度細膩。',
    pros: [
      'Dink 同 Reset 精準度極高，卸力擋波順滑',
      '寬版大甜區唔易打失，吸震護手表現良好',
      '7.9oz 輕快配重網前轉向靈活',
    ],
    cons: ['14.3mm 厚度略薄於 16mm 厚芯拍'],
  },
  {
    id: 'paddletek-bantam-exl-pro-16',
    brand: 'Paddletek',
    model: 'Bantam EX-L Pro 16mm',
    shape: 'Widebody',
    weightOz: 7.8,
    thicknessMm: 16,
    handleLength: '5.0"',
    face: 'PT-700 Raw Carbon 碳纖維',
    priceHkd: 1150,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 8.0, control: 9.2, spin: 8.8, agility: 9.2, forgiveness: 9.4 },
    tagline: '7.8oz 輕量 16mm 寬版厚芯神拍！兼顧超大甜區容錯、柔順吸震與充裕借力。',
    pros: [
      '7.8oz 輕快寬版配 16mm 控球厚芯，容錯率極高',
      '美製 Bantam 核心既有吸震穩定度又容易借力',
      'PT-700 原碳纖維拍面旋轉咬球感優秀',
    ],
    cons: ['5.0 吋握把偏向單手反手'],
  },

  // --- 9. ProKennex (3) ---
  {
    id: 'prokennex-kinetic-pro-speed-ii',
    brand: 'ProKennex',
    model: 'Kinetic Pro Speed II 14mm',
    shape: 'Hybrid',
    weightOz: 7.8,
    thicknessMm: 14,
    handleLength: '4.9"',
    face: '碳纖維 + Kinetic 動能護肘',
    priceHkd: 1650,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 8.4, control: 8.2, spin: 8.2, agility: 9.4, forgiveness: 8.6 },
    tagline: '7.8oz 橢圓破風 14mm 混合護手快彈拍，兼顧保護手肘、極速揮拍與爽快借力。',
    pros: [
      '專利 Kinetic 動能吸震微珠，網球肘同手腕痛首選救星',
      '7.8oz 輕巧敏捷，14mm 拍面網前反擊快狠準',
      '偏幼握把對細手掌球友非常友好',
    ],
    cons: ['4.9 吋短柄偏向單手反手'],
  },
  {
    id: 'prokennex-kinetic-ovation-flight-16',
    brand: 'ProKennex',
    model: 'Kinetic Ovation Flight 16mm',
    shape: 'Widebody',
    weightOz: 7.7,
    thicknessMm: 16,
    handleLength: '4.9"',
    face: '專利碳纖 + Kinetic 動能護肘',
    priceHkd: 1680,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 7.5, control: 9.2, spin: 8.2, agility: 9.6, forgiveness: 9.6 },
    tagline: '7.7oz 超輕寬版 16mm 護肘天花板！極致輕巧低揮重＋超大甜區，打足三粒鐘都唔攰。',
    pros: [
      '專利 Kinetic 動能吸震系統，最大程度過濾手肘與手腕震盪',
      '7.7oz 超輕寬版配 16mm 厚芯，手速極快且零震動',
      '橢圓寬版甜區極大，慢半拍救波都超穩陣',
    ],
    cons: ['4.9 吋短握把偏向單手反手握拍'],
  },
  {
    id: 'prokennex-black-ace-pro-14',
    brand: 'ProKennex',
    model: 'Black Ace Pro 14mm',
    shape: 'Elongated',
    weightOz: 7.9,
    thicknessMm: 14,
    handleLength: '5.3"',
    face: 'Toray 碳纖維 + Kinetic 護肘',
    priceHkd: 1780,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 9.2, control: 7.8, spin: 8.8, agility: 9.0, forgiveness: 7.6 },
    tagline: '少有兼顧暴力快彈同頂級護肘嘅無框 14mm 加長進攻拍，破風揮速極快。',
    pros: [
      '無框破風設計配 14mm 核心，出球速度快且揮拍極輕',
      '內置 Kinetic 減震微珠大幅過濾擊球衝擊力',
      '底線抽擊與網前封網極具攻擊性',
    ],
    cons: ['14mm 無框結構甜區偏集中，控軟波需要時間適應'],
  },

  // --- 10. Gearbox (3) ---
  {
    id: 'gearbox-gx2-power-hybrid-16',
    brand: 'Gearbox',
    model: 'GX2 Power Hybrid 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: '3K 編織碳纖維 + SST 碳管',
    priceHkd: 1980,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 9.0, control: 8.8, spin: 9.0, agility: 8.6, forgiveness: 8.8 },
    tagline: '新一代 16mm 混合型碳管重炮全能拍！更寬容嘅甜區配搭紮實彈力與永不塌芯耐用度。',
    pros: [
      'Hybrid 拍型比加長版甜區更寬容，重抽穿透力與手速兼備',
      '16mm 調校兼顧 SST 碳管借力與細膩控球手感',
      '專利全碳管永不塌芯，高頻率打波極度耐用',
    ],
    cons: ['定價屬中高階旗艦區間'],
  },
  {
    id: 'gearbox-pro-ultimate-elongated-16',
    brand: 'Gearbox',
    model: 'Pro Ultimate Elongated 16mm',
    shape: 'Elongated',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Raw Carbon + SST 碳管核心',
    priceHkd: 2150,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 8.8, control: 9.1, spin: 9.1, agility: 8.4, forgiveness: 8.4 },
    tagline: 'SST 全碳管無蜂巢結構永不塌芯！16mm 調校帶來柔順包球感與精準底線重抽控制。',
    pros: [
      '專利全碳管核心永不塌芯，高頻狂打都唔怕老化',
      '16mm 調校停留時間長，落點精準且吸震護手',
      '5.5 吋長柄支援雙手反手',
    ],
    cons: ['頂級旗艦售價較高', '原廠握把偏幼建議加手膠'],
  },
  {
    id: 'gearbox-cx14e-14',
    brand: 'Gearbox',
    model: 'CX14E Ultimate Power 14mm',
    shape: 'Elongated',
    weightOz: 8.0,
    thicknessMm: 14,
    handleLength: '5.625"',
    face: '3K 編織碳纖維 + SST 碳管',
    priceHkd: 1680,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 8.9, control: 8.3, spin: 8.8, agility: 8.6, forgiveness: 8.1 },
    tagline: '破風超薄 14mm 全碳管加長拍，揮速破風流暢且擁有 5.625 吋超長雙手反手握把。',
    pros: [
      '破風揮速極快，底線重抽同網前截擊轉換敏捷',
      '5.625 吋超長柄極度適合雙手反手抽擊',
      '全碳管結構吸震護手且極致耐用',
    ],
    cons: ['甜區較集中於拍面中心'],
  },

  // --- 11. Friday (3) ---
  {
    id: 'friday-fever-102-elongated-16',
    brand: 'Friday',
    model: 'Fever 102 Elongated 16mm',
    shape: 'Elongated',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Raw T700 碳纖維',
    priceHkd: 980,
    elbowFriendly: true,
    tier: 'pro',
    proPlayer: 'Rachel Rohrabacher (女雙世界 Top 5)',
    stats: { power: 8.8, control: 8.8, spin: 9.1, agility: 8.4, forgiveness: 8.5 },
    tagline: '女雙名將 Rachel Rohrabacher 實戰戰拍！千元內 16mm 加長碳纖競技拍，性價比驚人。',
    pros: [
      'HK$1,000 內買到職業賽場同款 16mm 加長碳纖戰拍',
      '5.5 吋長柄雙手反手發力流暢，重抽與截擊均衡',
      'T700 碳纖拍面旋轉咬球表現出色',
    ],
    cons: ['香港本地實體店較少見，多需網購'],
  },
  {
    id: 'friday-aura-widebody-16',
    brand: 'Friday',
    model: 'Aura Pro Widebody 16mm',
    shape: 'Widebody',
    weightOz: 7.9,
    thicknessMm: 16,
    handleLength: '5.25"',
    face: 'Raw T700 + 全泡棉減震環',
    priceHkd: 1120,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.4, control: 9.2, spin: 8.9, agility: 9.1, forgiveness: 9.4 },
    tagline: '全泡棉加橡膠減震環 16mm 寬版拍！網前快擋清脆有力同時保有柔順控軟波手感。',
    pros: [
      '泡棉核心配減震邊框令放網手感極度柔順精準',
      '7.9oz 輕快寬版甜區極大，雙打網前防守穩陣',
      '親民價位已有全泡棉世代結構',
    ],
    cons: ['5.25 吋握把偏向單手反手'],
  },
  {
    id: 'friday-original-16',
    brand: 'Friday',
    model: 'Original 16mm',
    shape: 'Hybrid',
    weightOz: 7.9,
    thicknessMm: 16,
    handleLength: '5.25"',
    face: 'Raw T700 碳纖維',
    priceHkd: 760,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.1, control: 8.8, spin: 8.7, agility: 8.9, forgiveness: 9.0 },
    tagline: 'HK$760 高顏值入門進階混合碳纖拍！7.9oz 輕快 16mm 厚芯，新手小薯仔輕鬆上手。',
    pros: [
      'HK$800 內買到真 T700 碳纖＋16mm 厚芯混合拍型',
      '7.9oz 輕快易揮，配色時尚搶眼',
      '攻守均衡，由新手打到中階都夠用',
    ],
    cons: ['底線純重扣力量較溫和'],
  },

  // --- 12. Pickleball Apes (3) ---
  {
    id: 'apes-pulse-s-16',
    brand: 'Pickleball Apes',
    model: 'Pulse S 16mm',
    shape: 'Widebody',
    weightOz: 7.9,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Kevlar / Carbon + 泡棉核心',
    priceHkd: 1480,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.2, control: 9.2, spin: 9.0, agility: 9.2, forgiveness: 9.6 },
    tagline: '7.9oz 輕量寬版 16mm 夢幻神拍！超大甜區、超快手速同 5.5 吋長柄同時擁有。',
    pros: [
      '罕見寬版 16mm 厚芯＋5.5 吋長柄黃金組合',
      '7.9oz 超低揮重配超大甜區，網前手速快兼護手',
      '雙層泡棉緩震結構令擋殺與 Reset 極為穩定',
    ],
    cons: ['全球人氣極高經常斷貨', '單打極限延伸略短'],
  },
  {
    id: 'apes-pro-line-energy-s-16',
    brand: 'Pickleball Apes',
    model: 'Pro Line Energy S 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Kevlar / Carbon 混編',
    priceHkd: 1380,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.7, control: 9.0, spin: 9.2, agility: 8.6, forgiveness: 9.0 },
    tagline: '16mm 混合全能戰拍！克維拉混編拍面兼具底線重抽分量、高旋轉與寬容甜區。',
    pros: [
      '混合拍型兼顧底線抽擊穿透力與大甜區容錯',
      '16mm 厚芯吸震護手，克維拉拍面旋轉咬球極強',
      '5.5 吋長柄支援雙手反手，性價比出眾',
    ],
    cons: ['極速網前轉向略遜 Pulse S 寬版'],
  },
  {
    id: 'apes-charm-16',
    brand: 'Pickleball Apes',
    model: 'Charm 16mm',
    shape: 'Hybrid',
    weightOz: 7.8,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Kevlar / Carbon 輕量混編',
    priceHkd: 1450,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.4, control: 9.2, spin: 9.1, agility: 9.3, forgiveness: 9.2 },
    tagline: '7.8oz 輕巧 16mm 混合全能拍！超低揮重配 5.5 吋長柄，靈活快攻與吸震控球兼得。',
    pros: [
      '7.8oz 超低揮重，女性球手及追求手速玩家極易發揮',
      '克維拉混編耐磨吸震，5.5 吋長柄雙反順手',
      'Hybrid 拍型兼顧網前敏捷與底線延伸',
    ],
    cons: ['底線純重扣需要主動揮拍加速'],
  },

  // --- 13. 11SIX24 (3) ---
  {
    id: '11six24-pegasus-jelly-bean-16',
    brand: '11SIX24',
    model: 'Pegasus Jelly Bean 16mm',
    shape: 'Widebody',
    weightOz: 7.8,
    thicknessMm: 16,
    handleLength: '5.3"',
    face: 'Raw T700 + 玻纖緩衝層',
    priceHkd: 850,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 7.9, control: 9.2, spin: 8.8, agility: 9.2, forgiveness: 9.6 },
    tagline: 'HK$850 超低揮重 16mm 寬版神拍！頂級大甜區＋極致敏捷手速，入門進階零門檻。',
    pros: [
      '7.8oz 超低揮重＋16mm 寬版大甜區，轉向極快',
      '極致容錯與柔順護手，慢半拍趕到波位都超穩',
      'HK$850 性價比爆燈，新手番薯小薯仔閉眼入',
    ],
    cons: ['底線純重扣威力偏溫和，需主動發力'],
  },
  {
    id: '11six24-hurache-x-control-16',
    brand: '11SIX24',
    model: 'Hurache-X Control 16mm',
    shape: 'Elongated',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.75"',
    face: 'Raw T700 碳纖維',
    priceHkd: 880,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.5, control: 9.0, spin: 9.0, agility: 8.0, forgiveness: 8.6 },
    tagline: 'HK$880 罕見 5.75 吋超長握把配 16mm 控球厚芯！網球轉型或雙手反手高性價比首選。',
    pros: [
      '5.75 吋超長握把雙手反手空間無敵',
      '千元內價位擁有頂級 16mm 控球與旋轉表現',
      '泡棉注邊結構提升加長拍穩定度',
    ],
    cons: ['長柄令拍面略靠前，需適應網前快節奏'],
  },
  {
    id: '11six24-monarch-all-court-16',
    brand: '11SIX24',
    model: 'Monarch All Court 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Fiberglass / Carbon 複合拍面',
    priceHkd: 1080,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.8, control: 8.8, spin: 9.0, agility: 8.9, forgiveness: 9.1 },
    tagline: 'HK$1,080 混合型 16mm 全能進攻拍！5.5 吋長柄配大甜區與充裕彈力，雙打雙反高性價比王。',
    pros: [
      '千一蚊內打出頂級混合型 16mm 攻守兼備表現',
      '寬容大甜區＋5.5 吋長柄雙反極順手',
      '複合彈力層提供充裕借力，底線抽球輕鬆深遠',
    ],
    cons: ['外觀走低調實用路線'],
  },

  // --- 14. Bread & Butter (3) ---
  {
    id: 'bnb-loco-2-16',
    brand: 'Bread & Butter',
    model: 'Loco 2 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.3"',
    face: 'Raw T700 + 雙密度泡棉',
    priceHkd: 1350,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.9, control: 8.8, spin: 9.1, agility: 8.9, forgiveness: 9.0 },
    tagline: '高人氣 16mm 雙密度泡棉混合進攻神拍！兼顧重抽穿透力、高容錯甜區同潮牌搶眼外型。',
    pros: [
      'Hybrid 拍型兼顧大甜區容錯與紮實底線重抽火力',
      '雙密度泡棉核心出球清脆有力同時吸震護手',
      '潮牌設計辨識度高且性價比出色',
    ],
    cons: ['5.3 吋柄長對極大手掌雙反略緊'],
  },
  {
    id: 'bnb-filth-16',
    brand: 'Bread & Butter',
    model: 'Filth 16mm',
    shape: 'Elongated',
    weightOz: 8.1,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Raw T700 碳纖維',
    priceHkd: 1320,
    elbowFriendly: false,
    tier: 'value',
    stats: { power: 9.2, control: 8.2, spin: 9.0, agility: 8.0, forgiveness: 8.0 },
    tagline: '街頭潮牌外型配紮實 16mm 熱壓一體性能，加長拍頭底線重抽威力十足。',
    pros: [
      '潮牌外觀極具辨識度，質感出眾',
      '16mm 熱壓一體加長結構，底線重抽穿透力強',
      '5.5 吋長柄雙手反手發力順暢',
    ],
    cons: ['手感偏清脆硬朗', '8.1oz 加長拍頭需要一定手腕力量'],
  },
  {
    id: 'bnb-shogun-16',
    brand: 'Bread & Butter',
    model: 'Shogun 16mm',
    shape: 'Elongated',
    weightOz: 8.1,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: '鈦絲 / T700 碳纖混編',
    priceHkd: 1450,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 9.0, control: 8.7, spin: 9.3, agility: 8.1, forgiveness: 8.4 },
    tagline: '鈦絲碳纖編織加長戰拍！兼具底線重抽爆發力、柔順食波手感與浮世繪潮牌美學。',
    pros: [
      '鈦絲碳纖混編拍面既耐磨又比純碳纖更柔順吸震',
      '加長拍型底線重抽穿透力強且旋轉極高',
      '5.5 吋長柄雙手反手發力流暢',
    ],
    cons: ['8.1oz 揮重略具分量'],
  },

  // --- 15. Engage (3) ---
  {
    id: 'engage-x2-elongated-16',
    brand: 'Engage',
    model: 'X2 Elongated 16mm',
    shape: 'Elongated',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.75"',
    face: 'Raw Toray T700 吸震碳纖',
    priceHkd: 1950,
    elbowFriendly: true,
    tier: 'pro',
    proPlayer: 'Eric Oncins (男雙 Top 10)',
    stats: { power: 8.9, control: 9.0, spin: 9.2, agility: 8.4, forgiveness: 8.4 },
    tagline: 'Eric Oncins 戰拍！5.75 吋超長柄配 16mm 減震吸能核心，護手同時兼顧重抽火力。',
    pros: [
      '5.75 吋超長握把雙手反手空間全市頂尖',
      '專為減輕手臂疲勞設計，吸震護肘表現優秀',
      '上旋咬球極強，底線抽擊與網前截擊均衡',
    ],
    cons: ['旗艦級定價較高'],
  },
  {
    id: 'engage-pursuit-pro1-16',
    brand: 'Engage',
    model: 'Pursuit Pro1 16mm',
    shape: 'Elongated',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.75"',
    face: 'Raw Toray T700 碳纖維',
    priceHkd: 2050,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 9.0, control: 8.8, spin: 9.2, agility: 8.4, forgiveness: 8.2 },
    tagline: '5.75 吋超長握把配 16mm 專利吸震核心，火力、旋轉與舒適度兼備嘅美製旗艦。',
    pros: [
      '5.75 吋超長握把雙手反手空間充裕',
      '上旋咬球極強且破風揮重比多數長拍更輕快',
      '16mm Control Pro 吸震芯兼顧火力與控球',
    ],
    cons: ['旗艦級定價較高'],
  },
  {
    id: 'engage-pursuit-pro-ex-16',
    brand: 'Engage',
    model: 'Pursuit Pro EX 16mm',
    shape: 'Widebody',
    weightOz: 7.9,
    thicknessMm: 16,
    handleLength: '5.0"',
    face: 'Raw Toray T700 碳纖維',
    priceHkd: 1980,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 8.0, control: 9.4, spin: 9.0, agility: 9.0, forgiveness: 9.6 },
    tagline: '7.9oz 輕量 16mm 寬版控球旗艦！超大甜區配長停留時間，擋重波紋風不動。',
    pros: [
      '7.9oz 寬版配 16mm 厚芯，超大甜區極致抗扭',
      '控球與旋轉雙優，吸震護手表現出色',
      '軟波放網與借力反擊轉換自然',
    ],
    cons: ['5.0 吋握把偏向單手反手', '旗艦價位較高'],
  },

  // --- 16. Warping Point (3) ---
  {
    id: 'warping-point-grasp-16',
    brand: 'Warping Point',
    model: 'Grasp 16mm',
    shape: 'Widebody',
    weightOz: 7.8,
    thicknessMm: 16,
    handleLength: '5.25"',
    face: 'Raw T700 碳纖維',
    priceHkd: 680,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 7.8, control: 9.0, spin: 8.6, agility: 9.0, forgiveness: 9.4 },
    tagline: 'HK$680 香港波友熱捧高性價比 16mm 寬版拍！7.8oz 輕快大甜區，新手入門零壓力。',
    pros: [
      'HK$700 以下已有 T700 碳纖配 16mm 控球厚芯',
      '7.8oz 輕快低揮重＋寬版大甜區，極易上手',
      '香港本地及網購極易入手，新手性價比首選',
    ],
    cons: ['底線純重抽爆發力較溫和'],
  },
  {
    id: 'warping-point-neon-14',
    brand: 'Warping Point',
    model: 'Neon 14mm',
    shape: 'Hybrid',
    weightOz: 7.8,
    thicknessMm: 14,
    handleLength: '5.25"',
    face: 'Raw T700 碳纖維',
    priceHkd: 780,
    elbowFriendly: false,
    tier: 'value',
    stats: { power: 8.8, control: 8.0, spin: 8.8, agility: 9.2, forgiveness: 8.4 },
    tagline: 'HK$780 輕量 14mm 快彈混合拍！7.8oz 超輕揮速幫進攻型球友輕鬆借力反擊。',
    pros: [
      'HK$800 內買到 7.8oz 超輕 14mm T700 碳纖混合拍',
      '網前手速極快，出球清脆爽快容易借力',
      'Hybrid 拍型兼顧甜區與進攻威力',
    ],
    cons: ['14mm 較彈，放軟波穩定度略遜 Grasp 16mm'],
  },
  {
    id: 'warping-point-ascend-16',
    brand: 'Warping Point',
    model: 'Ascend 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.5"',
    face: 'Raw T700 碳纖維',
    priceHkd: 940,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 8.5, control: 8.8, spin: 8.8, agility: 8.8, forgiveness: 8.8 },
    tagline: 'HK$940 破風混合拍型配 16mm 全能厚芯與 5.5 吋長柄，攻守轉換流暢高性價比。',
    pros: [
      '千元內擁有 16mm 混合拍型＋5.5 吋長柄雙手反手支援',
      '破風弧形拍頭揮拍順暢，兼顧抽擊力度與甜區容錯',
      'T700 原碳纖維表面旋轉咬球不俗',
    ],
    cons: ['原廠手膠偏薄可按需要加厚'],
  },

  // --- 17. Onix (3) ---
  {
    id: 'onix-evoke-premier-16',
    brand: 'Onix',
    model: 'Evoke Premier 16mm',
    shape: 'Widebody',
    weightOz: 7.8,
    thicknessMm: 16,
    handleLength: '5.0"',
    face: 'DF Composite / Carbon 複合碳纖',
    priceHkd: 580,
    elbowFriendly: true,
    tier: 'value',
    stats: { power: 7.8, control: 9.0, spin: 8.2, agility: 9.0, forgiveness: 9.2 },
    tagline: 'HK$580 經典美國大牌 16mm 寬版控球拍！7.8oz 輕巧大甜區，入門實戰最抵玩。',
    pros: [
      '16mm 厚芯配寬版超大甜區，放網與擋波穩陣',
      '7.8oz 輕巧易揮，長時間雙打唔易疲勞',
      '價錢親民實惠，香港各大運動連鎖店最易買到',
    ],
    cons: ['拍面咬球旋轉比最新 Raw T700 碳纖略溫和'],
  },
  {
    id: 'onix-z5-graphite',
    brand: 'Onix',
    model: 'Z5 Graphite 13mm',
    shape: 'Widebody',
    weightOz: 7.9,
    thicknessMm: 13,
    handleLength: '5.0"',
    face: 'Graphite 石墨拍面 + Nomex 蜂巢',
    priceHkd: 490,
    elbowFriendly: false,
    tier: 'value',
    stats: { power: 8.5, control: 7.8, spin: 7.6, agility: 9.1, forgiveness: 8.9 },
    tagline: 'HK$490 全球銷量長青入門王！Nomex 蜂巢清脆彈力易借力，輕鬆打到深遠落點。',
    pros: [
      '五百蚊內經典入門拍，出波爽快極易借力',
      '寬版大甜區唔易打失，適合消遣娛樂',
      '香港各大運動用品店最容易買到',
    ],
    cons: ['Nomex 蜂巢拍芯擊球聲較響亮', '旋轉咬球力較基本'],
  },
  {
    id: 'onix-malice-db-16',
    brand: 'Onix',
    model: 'Malice DB 16mm',
    shape: 'Hybrid',
    weightOz: 8.0,
    thicknessMm: 16,
    handleLength: '5.25"',
    face: 'Raw Carbon 雙橋穩定結構',
    priceHkd: 1180,
    elbowFriendly: true,
    tier: 'carbon',
    stats: { power: 8.4, control: 8.9, spin: 8.7, agility: 8.7, forgiveness: 9.0 },
    tagline: '雙橋（Double Bridge）減震穩定結構 16mm 混合拍，擋重殺抗扭穩陣兼護手。',
    pros: [
      '專利雙橋減震結構大幅吸收擊球震動，護肘友善',
      '16mm 混合拍型兼顧甜區容錯與穩定出球',
      '香港大型運動連鎖店容易搵到實物試握',
    ],
    cons: ['破風外型較獨特'],
  },
];

const BRANDS = Array.from(new Set(PADDLES.map((p) => p.brand)));

// ============================================================================
// 3. 19 條地道廣東話實戰測試題 (第 1 題為性別)
// ============================================================================
const QUESTIONS = [
  {
    id: 'gender',
    cat: '基本資料',
    emoji: '👤',
    q: '你嘅性別係？',
    tip: '參考 2026 職業巡迴賽裝備分佈：男球手自然力量較大，主流多配 16mm 厚芯控制爆發力；女球手極重網前揮速與靈活彈力，輕量化混合拍及 14mm 快彈拍非常受歡迎！',
    options: [
      { v: 'male', label: '男性', sub: '自然力量與臂展通常較大，主流多配 16mm 厚芯控住爆發力與重抽穩定' },
      { v: 'female', label: '女性', sub: '追求更快網前揮速與靈活彈力，輕量化混合拍與 14mm 快彈拍亦非常受歡迎' },
      { v: 'other', label: '唔方便透露 / 純按技術與身型計算', sub: '不設性別權重調整，完全依據身型、打法與手感偏好計算' },
    ],
  },
  {
    id: 'height',
    cat: '身型尺寸',
    emoji: '📏',
    q: '你嘅身高範圍係？',
    tip: '身高與臂展會影響你嘅覆蓋範圍，決定係咪需要混合型或加長型幫手爭取救波距離與揮拍槓桿。',
    options: [
      { v: 'lt160', label: '< 160cm', sub: '身型嬌小靈活，偏重輕巧低揮重與良好甜區容錯' },
      { v: '160_170', label: '160–170cm', sub: '標準身型，混合型與寬版拍都非常容易駕馭' },
      { v: '171_180', label: '171–180cm', sub: '臂展較長，適合混合型或加長型增加延伸覆蓋' },
      { v: 'gt180', label: '> 180cm', sub: '高大臂長，可輕鬆駕馭加長型重炮拍發揮最大槓桿' },
    ],
  },
  {
    id: 'weight',
    cat: '身型尺寸',
    emoji: '⚖️',
    q: '你嘅體重範圍係？',
    tip: '體重會影響身體慣性同揮重承受力，幫你揀塊揮得最順手又唔會太墜或太飄嘅拍！',
    options: [
      { v: 'lt55', label: '< 55kg (輕盈敏捷)', sub: '建議 7.7–7.9 oz 低揮重球拍減輕手腕負擔' },
      { v: '55_68', label: '55–68kg (均勻靈活)', sub: '適合 7.8–8.0 oz 攻守平衡拍' },
      { v: '69_82', label: '69–82kg (力量均衡)', sub: '7.9–8.1 oz 抽擊與網前皆宜' },
      { v: 'gt83', label: '83kg+ (紮實重炮)', sub: '高揮重球拍能發揮最強擊球慣性' },
    ],
  },
  {
    id: 'handSize',
    cat: '身型尺寸',
    emoji: '✋',
    q: '你嘅手掌大細（由手腕橫紋量至中指指尖，八達通長約 8.5cm）？',
    tip: '兩張八達通長度約 17cm，幫你配對最就手嘅握把粗幼，防止發力滑拍或手腕勞損。',
    options: [
      { v: 'small', label: '偏細 (< 16.5cm)', sub: '建議 4.0"–4.125" 偏幼握把，轉腕發力更靈活' },
      { v: 'medium', label: '適中 (16.5–18.5cm)', sub: '主流 4.125"–4.25" 標準握把，加一層手膠剛剛好' },
      { v: 'large', label: '偏大 (> 18.5cm)', sub: '建議 4.25" 以上較粗握把或加雙層手膠，發力更穩固' },
    ],
  },
  {
    id: 'skill',
    cat: '球技經驗',
    emoji: '🏆',
    q: '你點形容自己目前嘅匹克球程度？',
    tip: '誠實自評可以避免推咗太難控嘅進階薄芯拍或者唔夠力量上限嘅入門拍俾你！',
    options: [
      { v: 'potato', label: '🍠 新手番薯（剛接觸，先求打得中波、過到網）', sub: '需要超大甜區高容錯幫手建立穩定信心' },
      { v: 'small_potato', label: '🥔 普通小薯仔（打咗幾個月，識基本規則同來回對打）', sub: '想減少打框失誤，同時開始練落點' },
      { v: 'intermediate', label: '🏸 進階波友（有穩定第三球落點、識 Dink 同基本戰術）', sub: '攻守技術成形，需要全能或進攻型球拍升級表現' },
      { v: 'parttime_pro', label: '⚡ 兼職高手（常打高強度波局，攻守轉換快、識拉上旋/Reset）', sub: '要求高旋轉咬球、低揮重手速與抽擊穿透力' },
      { v: 'tournament_pro', label: '👑 比賽級大神（公開賽常客，追求極致性能與精準手感）', sub: '需要旗艦級熱壓或碳管戰拍發揮最高競技上限' },
    ],
  },
  {
    id: 'frequency',
    cat: '球技經驗',
    emoji: '📅',
    q: '你平均一個月大概打幾多次匹克球？',
    tip: '打波頻率會影響你對拍面耐磨度、拍芯耐用度同埋性價比嘅考量。',
    options: [
      { v: '1_2', label: '1–2 次（佛系體驗）', sub: '偶爾娛樂消遣，輕鬆出下汗' },
      { v: '3_5', label: '3–5 次（穩定消遣）', sub: '每星期穩定落場，保持球感與進步' },
      { v: '6_10', label: '6–10 次（熱血常客）', sub: '積極練波打局，重視球拍穩定性與手感' },
      { v: '11plus', label: '11 次以上（球場常駐）', sub: '幾乎隔日落場，極重凱夫拉/全泡棉耐磨度與拍芯壽命' },
    ],
  },
  {
    id: 'racket',
    cat: '球技經驗',
    emoji: '🎾',
    q: '你以前有冇玩過其他拍類運動？',
    tip: '唔同拍類底子嘅揮拍習慣會影響你對拍型、手腕靈活度同旋轉嘅偏好；樣樣都玩過揀第 4 項就得！',
    options: [
      { v: 'tennis', label: '網球', sub: '習慣底線抽擊、拉上旋或雙手反手，啱加長或混合長柄拍' },
      { v: 'badminton', label: '羽毛球 / 壁球', sub: '習慣手腕閃動發力快、網前反應敏捷' },
      { v: 'pingpong', label: '乒乓波', sub: '重視摩擦製造旋轉、台內細膩控球' },
      { v: 'allround', label: '樣樣都玩過・拍類全能型', sub: '羽毛球、乒乓波、網球等都玩過，球感全面適應力強' },
      { v: 'none', label: '完全無底子', sub: '零拍類運動經驗，最需要大甜區高容錯建立信心' },
    ],
  },
  {
    id: 'power',
    cat: '體能發力',
    emoji: '💥',
    q: '你平時打波嘅發力力度屬於邊種？',
    tip: '參考職業巡迴賽邏輯：發力猛嘅重炮手多配加長型 (Elongated) 或混合型 (Hybrid) 發揮鞭打槓桿。',
    options: [
      { v: 'light', label: '偏柔和輕巧（靠落點、借力同節奏變化）', sub: '唔靠蠻力，鍾意借力控落點與放短波' },
      { v: 'medium', label: '適中流暢（攻守兼備，該拉就拉）', sub: '視乎波位主動加速或柔和卸力，均衡穩定' },
      { v: 'heavy', label: '偏大力（抽擊有分量，主動壓迫對手）', sub: '發力充沛，需要良好能量回饋與甜區穩定度' },
      { v: 'cannon', label: '暴力重炮手（鍾意底線重抽、全力殺波）', sub: '力量爆棚鍾意一板重抽得分，需要加長或混合拍發揮槓桿' },
    ],
  },
  {
    id: 'speed',
    cat: '體能發力',
    emoji: '🏃',
    q: '你喺場上跑得快唔快、靈唔靈活？',
    tip: '想追波但郁得偏慢嘅球友，低揮重配良好甜區與延伸感可以幫你救返好多慢半拍嘅波！',
    options: [
      { v: 'stationary', label: '佛系企位・唔想跑太多', sub: '以預判企位防守為主，需要寬版大甜區抗扭穩定' },
      { v: 'slow_chase', label: '想追波但郁得偏慢', sub: '有心救波但起步或反應偏慢，需要低揮重＋大甜區補救' },
      { v: 'average', label: '一般移動・攻守平均', sub: '正常跑動覆蓋，攻守節奏平均' },
      { v: 'fast', label: '滿場飛奔・靈活閃電型', sub: '啟動快滿場飛，適合破風混合或進攻拍搶攻' },
    ],
  },
  {
    id: 'courtRatio',
    cat: '打法習慣',
    emoji: '👥',
    q: '你平時打雙打定單打多？',
    tip: '雙打極重網前手速與 Dink Reset；單打則最需要加長型 (Elongated) 底線延伸覆蓋。',
    options: [
      { v: 'doubles', label: '雙打為主', sub: '香港波局主流，重視網前快擋、Dink 同 Reset 配合' },
      { v: 'mostly_doubles', label: '雙打較多，間中單打', sub: '雙打佔多數，偶爾單挑，需要靈活兼有底線延伸感' },
      { v: 'half_half', label: '單雙打各半', sub: '兩邊都常玩，需要攻守全面嘅混合全能拍' },
      { v: 'singles', label: '單打為主', sub: '享受底線大角度抽擊、長臂覆蓋與強勢進攻' },
    ],
  },
  {
    id: 'style',
    cat: '打法習慣',
    emoji: '🔥',
    q: '你最鍾意邊種打法風格？',
    tip: '揀選最令你打得最爽、最常得分嘅進攻或防守模式！',
    options: [
      { v: 'control', label: '控球軟波 Dink & Reset（像 Catherine Parenteau 般穩健控場）', sub: '最愛廚房區 Dink 戰、Drop Shot 磨死對手' },
      { v: 'allround', label: '全面均衡 All-Court（像 Federico Staksrud 般攻守兼備）', sub: '底線抽擊同網前截擊並重，視乎形勢轉攻守' },
      { v: 'fast_hands', label: '網前快擋搶攻（像 Anna Leigh Waters / Anna Bright 般閃電反擊）', sub: '近網搶點壓迫、連環快擋反擊一氣呵成' },
      { v: 'power_drive', label: '底線重炮抽擊（像 Ben Johns / Hayden Patriquin 般重抽壓制）', sub: '鍾意 Drive 重抽、拉強烈上旋與一板扣殺' },
    ],
  },
  {
    id: 'backhand',
    cat: '打法習慣',
    emoji: '🤲',
    q: '你嘅反手擊球習慣係？',
    tip: '雙手反手強烈需要 5.5 吋或以上長握把（主要分佈於加長型同混合型拍），先唔會頂住副手隻手指。',
    options: [
      { v: 'one', label: '單手反手為主', sub: '標準握把長度 4.9"–5.3" 已夠用，拍面更靈活' },
      { v: 'two', label: '雙手反手為主', sub: '需要加長手柄 5.5" 以上先夠位擺兩隻手發力' },
      { v: 'switch', label: '單雙手視情況切換', sub: '5.3"–5.5" 混合型長柄最順手' },
    ],
  },
  {
    id: 'feel',
    cat: '手感細節',
    emoji: '🫧',
    q: '你鍾意邊種擊球手感？',
    tip: '16mm 厚芯帶嚟柔和「食波感」幫你控住落點；14mm 薄芯則偏向爽脆「彈波感」提升出球初速。',
    options: [
      { v: 'soft', label: '柔和吸震「食波感」（Dwell time 長，控球準）', sub: '波停留喺拍面時間長啲，發力抽球同放短波更有信心' },
      { v: 'balanced', label: '適中平衡手感', sub: '軟硬適中，既有紮實回饋感又唔會太硬' },
      { v: 'pop', label: '爽脆清脆「彈波感」（Pop 感強，出球快）', sub: '一掂即彈、出波速度快，打擊感清脆利落' },
    ],
  },
  {
    id: 'stabilityVsSpeed',
    cat: '手感細節',
    emoji: '⚡',
    q: '網前快擋手速 vs 底線對抽穩定度，你點揀？',
    tip: '低揮重拍網前手速快；加長或厚實高扭重拍底線對抽抗震更穩。',
    options: [
      { v: 'speed', label: '極致網前手速（低揮重、揮拍快）', sub: '頭輕易揮，快速連環快擋反應快' },
      { v: 'balanced', label: '兩者平衡', sub: '網前手速同底線抽擊穿透力兼備' },
      { v: 'stability', label: '底線厚實穩定（抗扭性強、擋重炮唔震手）', sub: '底線重抽有分量、硬食重球穩如泰山' },
    ],
  },
  {
    id: 'injury',
    cat: '身體保護',
    emoji: '🩺',
    q: '手肘、手腕或肩膀有冇舊患或易疲勞？',
    tip: '如有網球肘或手腕痛，系統會大幅加權 ProKennex 減震拍及 16mm 柔順吸震拍。',
    options: [
      { v: 'healthy', label: '冇任何傷患，手腕手肘好強壯', sub: '可自由選擇各類熱壓或硬朗結構球拍' },
      { v: 'mild', label: '偶爾打耐咗會痠，想預防勞損', sub: '建議揀 16mm 吸震較好嘅球拍減少震盪' },
      { v: 'pain', label: '有網球肘或手腕舊患，極需護肘吸震', sub: '強烈需要 ProKennex 減震科技或頂級護肘厚芯拍' },
    ],
  },
  {
    id: 'sweetspot',
    cat: '手感細節',
    emoji: '🎯',
    q: '你對「甜區容錯率」有幾高要求？',
    tip: '需要超大甜區會優先推薦寬版拍；適中甜區會推薦現代職業主流混合型；追求爆發力則推薦加長型！',
    options: [
      { v: 'high', label: '需要超大甜區減少失誤', sub: '希望甜區大容錯高，就算打偏少少都穩穩過網' },
      { v: 'medium', label: '適中即可（追求靈活度與甜區平衡）', sub: '想要混合型 (Hybrid) 黃金甜區，同時保留進攻威力' },
      { v: 'low', label: '追求集中甜區爆發力', sub: '打點準確，想集中力量發揮加長拍最大爆發力' },
    ],
  },
  {
    id: 'court',
    cat: '場地預算',
    emoji: '🏟️',
    q: '你主要喺邊度打波？',
    tip: '室外硬地風大波快，重視上旋控線；室內場波較慢，講求手感與借力。',
    options: [
      { v: 'outdoor', label: '室外場為主・硬地風大', sub: '室外風大波快，需要較強出波力與高旋轉控線' },
      { v: 'indoor', label: '室內場為主', sub: '波速較慢、無風，適合細膩控球與手感' },
      { v: 'both', label: '室內外都有打', sub: '全天候通用規格' },
    ],
  },
  {
    id: 'brandPref',
    cat: '場地預算',
    emoji: '🏆',
    q: '你對球拍風格與職業球星同款有冇偏好？',
    tip: '揀選「鍾意職業球星同款旗艦」會為 Ben Johns、Anna Leigh Waters 等 2026 球星實戰拍額外加分！',
    options: [
      { v: 'value', label: '務實性價比優先（Six Zero、Vatic Pro、11SIX24 等）', sub: '玩家圈口碑爆棚，同價位配置最頂尖' },
      { v: 'carbon', label: '簡約型格碳纖風（CRBN、Gearbox、Paddletek 等）', sub: '專業工程結構與低調質感美學' },
      { v: 'pro', label: '鍾意職業球星同款旗艦（JOOLA Pro V、Franklin C45、Luzz Glider 等）', sub: '優先配對 2026 世界前十職業選手實戰戰拍' },
    ],
  },
  {
    id: 'budget',
    cat: '場地預算',
    emoji: '💰',
    q: '你嘅預算範圍（港幣參考價）係？',
    tip: '系統會按全球參考價折算港幣，幫你搵出預算內最抵玩或最頂級嘅神拍。',
    options: [
      { v: 'under800', label: 'HK$800 以下入門', sub: '高性價比入門首選' },
      { v: '800_1300', label: 'HK$800 – $1,300 進階抵玩', sub: '中階進階抵玩主力拍' },
      { v: '1300_1800', label: 'HK$1,300 – $1,800 中高階主流', sub: '高階主流性能戰拍' },
      { v: 'over1800', label: 'HK$1,800 以上頂級旗艦', sub: '追求職業賽級神拍上限' },
    ],
  },
];

// ============================================================================
// 4. 2026 職業巡迴賽裝備配對演算法 (性別影響 + 全類型實戰邏輯 + 100% 厚度一致性)
// ============================================================================
function runMatchingEngine(ans) {
  // --- A. 多維度拍型積分系統 (shapeScores) ---
  const shapeScores = {
    Elongated: 0,
    Hybrid: 0,
    Widebody: 0,
  };

  // 1. 性別對實戰裝備分佈嘅影響 (2026 男/女子職業巡迴賽趨勢)
  if (ans.gender === 'male') {
    shapeScores.Elongated += 8;
    shapeScores.Hybrid += 8;
  } else if (ans.gender === 'female') {
    shapeScores.Hybrid += 10;
    shapeScores.Widebody += 8;
  }

  // 2. 發力力度
  if (ans.power === 'cannon') {
    shapeScores.Elongated += 18;
    shapeScores.Hybrid += 15;
    shapeScores.Widebody -= 10;
  } else if (ans.power === 'heavy') {
    shapeScores.Elongated += 12;
    shapeScores.Hybrid += 14;
    shapeScores.Widebody -= 4;
  } else if (ans.power === 'medium') {
    shapeScores.Hybrid += 12;
    shapeScores.Widebody += 6;
  } else if (ans.power === 'light') {
    shapeScores.Widebody += 14;
    shapeScores.Hybrid += 8;
  }

  // 3. 主打打法風格 (對照 2026 Top 10 球星裝備配置)
  if (ans.style === 'power_drive') {
    // 像 Ben Johns / Hayden Patriquin
    shapeScores.Elongated += 18;
    shapeScores.Hybrid += 14;
    shapeScores.Widebody -= 10;
  } else if (ans.style === 'allround') {
    // 像 Federico Staksrud / Jorja Johnson
    shapeScores.Hybrid += 18;
    shapeScores.Elongated += 6;
    shapeScores.Widebody += 6;
  } else if (ans.style === 'fast_hands') {
    // 像 Anna Leigh Waters / Anna Bright
    shapeScores.Widebody += 14;
    shapeScores.Hybrid += 14;
    shapeScores.Elongated -= 6;
  } else if (ans.style === 'control') {
    // 像 Catherine Parenteau
    shapeScores.Widebody += 16;
    shapeScores.Hybrid += 10;
    shapeScores.Elongated -= 8;
  }

  // 4. 反手習慣
  if (ans.backhand === 'two') {
    shapeScores.Elongated += 16;
    shapeScores.Hybrid += 14;
    shapeScores.Widebody -= 12;
  } else if (ans.backhand === 'switch') {
    shapeScores.Hybrid += 12;
    shapeScores.Elongated += 8;
  } else if (ans.backhand === 'one') {
    shapeScores.Widebody += 8;
    shapeScores.Hybrid += 8;
  }

  // 5. 拍類底子
  if (ans.racket === 'tennis') {
    shapeScores.Elongated += 14;
    shapeScores.Hybrid += 10;
  } else if (ans.racket === 'badminton') {
    shapeScores.Hybrid += 12;
    shapeScores.Widebody += 8;
  } else if (ans.racket === 'pingpong') {
    shapeScores.Widebody += 8;
    shapeScores.Hybrid += 8;
  } else if (ans.racket === 'allround') {
    shapeScores.Hybrid += 12;
    shapeScores.Elongated += 6;
  } else if (ans.racket === 'none') {
    shapeScores.Widebody += 16;
    shapeScores.Hybrid += 4;
    shapeScores.Elongated -= 10;
  }

  // 6. 單雙打比例
  if (ans.courtRatio === 'singles') {
    shapeScores.Elongated += 15;
    shapeScores.Hybrid += 10;
    shapeScores.Widebody -= 12;
  } else if (ans.courtRatio === 'half_half') {
    shapeScores.Hybrid += 12;
    shapeScores.Elongated += 6;
  } else if (ans.courtRatio === 'mostly_doubles') {
    shapeScores.Hybrid += 10;
    shapeScores.Widebody += 6;
  } else if (ans.courtRatio === 'doubles') {
    shapeScores.Hybrid += 8;
    shapeScores.Widebody += 8;
  }

  // 7. 甜區容錯要求
  if (ans.sweetspot === 'high') {
    shapeScores.Widebody += 20;
    shapeScores.Hybrid += 6;
    shapeScores.Elongated -= 12;
  } else if (ans.sweetspot === 'medium') {
    shapeScores.Hybrid += 12;
  } else if (ans.sweetspot === 'low') {
    shapeScores.Elongated += 16;
    shapeScores.Hybrid += 10;
    shapeScores.Widebody -= 10;
  }

  // 8. 自評程度
  if (ans.skill === 'potato') {
    shapeScores.Widebody += 18;
    shapeScores.Hybrid += 6;
    shapeScores.Elongated -= 10;
  } else if (ans.skill === 'small_potato') {
    shapeScores.Hybrid += 10;
    shapeScores.Widebody += 10;
  } else if (ans.skill === 'intermediate') {
    shapeScores.Hybrid += 12;
    shapeScores.Elongated += 6;
  } else if (ans.skill === 'parttime_pro' || ans.skill === 'tournament_pro') {
    shapeScores.Elongated += 12;
    shapeScores.Hybrid += 12;
  }

  // 9. 移動速度
  if (ans.speed === 'stationary') {
    shapeScores.Widebody += 16;
    shapeScores.Hybrid += 6;
  } else if (ans.speed === 'slow_chase') {
    shapeScores.Hybrid += 10;
    shapeScores.Widebody += 8;
  } else if (ans.speed === 'fast') {
    shapeScores.Hybrid += 10;
    shapeScores.Elongated += 8;
  }

  // 10. 身高臂展微調
  if (ans.height === 'gt180') {
    shapeScores.Elongated += 6;
    shapeScores.Hybrid += 4;
  } else if (ans.height === 'lt160') {
    shapeScores.Hybrid += 4;
    shapeScores.Widebody += 4;
  }

  const sortedShapes = [
    { shape: 'Elongated', score: shapeScores.Elongated },
    { shape: 'Hybrid', score: shapeScores.Hybrid },
    { shape: 'Widebody', score: shapeScores.Widebody },
  ].sort((a, b) => b.score - a.score);

  const recommendedShape = sortedShapes[0].shape;

  let shapeReason = '';
  if (recommendedShape === 'Elongated') {
    shapeReason =
      '加長型 (Elongated) 拍身拉長揮拍力臂與鞭打槓桿（Ben Johns / Hayden Patriquin 同類配置），底線重抽貫穿力與延伸覆蓋全場最強。';
  } else if (recommendedShape === 'Hybrid') {
    shapeReason =
      '混合型 (Hybrid) 兼顧接近加長拍嘅重抽穿透力與破風揮速（Anna Leigh Waters / Federico Staksrud 同類配置），係現代實戰攻守兼備首選！';
  } else {
    shapeReason =
      '寬版型 (Widebody) 擁有全場最大甜蜜點與低揮重抗扭穩定性（Anna Bright / Catherine Parenteau 雙打愛用規格），網前快擋與控場極穩。';
  }

  // --- B. 五維需求雷達圖分數計算 (0-100) ---
  let power = 55;
  let control = 58;
  let spin = 58;
  let agility = 58;
  let forgiveness = 58;

  if (ans.gender === 'male') {
    power += 6;
    control += 5;
  } else if (ans.gender === 'female') {
    agility += 10;
    forgiveness += 4;
  }

  if (ans.height === 'lt160') { agility += 8; forgiveness += 4; }
  else if (ans.height === '171_180') { power += 4; spin += 3; }
  else if (ans.height === 'gt180') { power += 8; control += 4; }

  if (ans.weight === 'lt55') { agility += 14; forgiveness += 6; }
  else if (ans.weight === '55_68') { agility += 8; control += 4; }
  else if (ans.weight === '69_82') { power += 5; control += 4; }
  else if (ans.weight === 'gt83') { power += 10; control += 6; agility -= 4; }

  if (ans.handSize === 'small') agility += 5;
  if (ans.handSize === 'large') power += 4;

  if (ans.skill === 'potato') { forgiveness += 22; control += 10; spin -= 10; power -= 6; }
  else if (ans.skill === 'small_potato') { forgiveness += 14; control += 10; spin += 4; }
  else if (ans.skill === 'intermediate') { control += 8; spin += 12; power += 6; }
  else if (ans.skill === 'parttime_pro') { spin += 16; power += 12; agility += 6; forgiveness -= 4; }
  else if (ans.skill === 'tournament_pro') { spin += 20; power += 16; control += 8; forgiveness -= 10; }

  if (ans.frequency === '1_2') forgiveness += 6;
  else if (ans.frequency === '6_10') { spin += 6; control += 5; }
  else if (ans.frequency === '11plus') { spin += 10; power += 6; control += 6; }

  if (ans.racket === 'tennis') { spin += 12; power += 10; }
  else if (ans.racket === 'badminton') { agility += 14; spin += 6; }
  else if (ans.racket === 'pingpong') { spin += 16; control += 10; }
  else if (ans.racket === 'allround') { spin += 8; control += 8; power += 6; agility += 6; }
  else if (ans.racket === 'none') { forgiveness += 14; control += 6; }

  if (ans.power === 'light') { control += 10; forgiveness += 8; agility += 6; power -= 4; }
  else if (ans.power === 'medium') { control += 6; power += 4; }
  else if (ans.power === 'heavy') { power += 16; spin += 8; }
  else if (ans.power === 'cannon') { power += 24; spin += 12; forgiveness -= 4; }

  if (ans.speed === 'stationary') { forgiveness += 14; control += 10; }
  else if (ans.speed === 'slow_chase') { agility += 12; forgiveness += 12; control += 6; }
  else if (ans.speed === 'average') { control += 4; power += 4; agility += 4; }
  else if (ans.speed === 'fast') { agility += 14; power += 8; spin += 6; }

  if (ans.courtRatio === 'doubles') { agility += 12; control += 10; forgiveness += 6; }
  else if (ans.courtRatio === 'mostly_doubles') { agility += 8; control += 6; power += 4; }
  else if (ans.courtRatio === 'half_half') { power += 6; control += 6; }
  else if (ans.courtRatio === 'singles') { power += 16; spin += 10; agility -= 4; }

  if (ans.style === 'control') { control += 24; forgiveness += 14; power -= 10; }
  else if (ans.style === 'allround') { power += 8; control += 12; spin += 10; agility += 8; }
  else if (ans.style === 'fast_hands') { agility += 22; power += 12; spin += 8; }
  else if (ans.style === 'power_drive') { power += 24; spin += 14; control -= 4; }

  if (ans.stabilityVsSpeed === 'speed') agility += 18;
  else if (ans.stabilityVsSpeed === 'balanced') { agility += 6; power += 6; forgiveness += 4; }
  else if (ans.stabilityVsSpeed === 'stability') { power += 12; control += 10; forgiveness += 6; }

  if (ans.feel === 'soft') { control += 12; forgiveness += 6; }
  else if (ans.feel === 'pop') { power += 12; agility += 10; }
  else if (ans.feel === 'balanced') { control += 5; power += 5; }

  if (ans.sweetspot === 'high') { forgiveness += 20; control += 6; }
  else if (ans.sweetspot === 'medium') { forgiveness += 8; power += 4; }
  else if (ans.sweetspot === 'low') { power += 12; spin += 8; forgiveness -= 12; }

  if (ans.injury === 'pain') { forgiveness += 18; agility += 14; power -= 6; }
  else if (ans.injury === 'mild') { forgiveness += 10; agility += 6; }

  if (ans.court === 'outdoor') { spin += 8; power += 4; }
  else if (ans.court === 'indoor') { control += 6; }

  const clamp = (n) => Math.max(45, Math.min(98, Math.round(n)));
  const profile = {
    power: clamp(power),
    control: clamp(control),
    spin: clamp(spin),
    agility: clamp(agility),
    forgiveness: clamp(forgiveness),
  };

  // --- C. 球手類型徽章 (對照 2026 Top 10 球星模板) ---
  const isPowerDriver = ans.power === 'cannon' || ans.style === 'power_drive';
  let archetype;
  if (isPowerDriver) {
    archetype = {
      emoji: '💥',
      title: '底線重炮主攻手',
      en: 'Baseline Power & Spin Driver',
      proRef: 'Ben Johns / Hayden Patriquin 風格',
      desc: '你擅長主動發力壓制對手，底線重抽與強烈上旋穿透力驚人！系統已按職業裝備邏輯為你配對具備鞭打槓桿同穩定控線能力嘅加長或混合戰拍。',
    };
  } else if (ans.style === 'fast_hands' || (ans.stabilityVsSpeed === 'speed' && profile.agility >= 84)) {
    archetype = {
      emoji: '⚡',
      title: '網前閃電快攻手',
      en: 'Kitchen Hand-Speed & Counter Specialist',
      proRef: 'Anna Leigh Waters / Anna Bright 風格',
      desc: '你嘅網前反應快人一步，近網搶點壓迫與連環快擋反擊係你嘅強項！低揮重、破風靈活球拍令你手速與反擊球速再升一級。',
    };
  } else if (ans.style === 'control' || (profile.control >= 86 && profile.control >= profile.power + 10)) {
    archetype = {
      emoji: '🛡️',
      title: '控球節奏大師',
      en: 'Soft-Game Dink & Reset Tactician',
      proRef: 'Catherine Parenteau 風格',
      desc: '你深明匹克球「軟波贏天下」嘅道理！16mm 吸震控球厚芯與高抗扭甜區幫你將 Dink、Drop 同 Reset 推向職業級精準度。',
    };
  } else if (ans.skill === 'potato') {
    archetype = {
      emoji: '🌱',
      title: '穩健成長新星',
      en: 'Rising All-Round Rookie',
      proRef: '高容錯入門進階配置',
      desc: '你正處於建立球感同穩定基本功嘅黃金階段！大甜區、高容錯且易借力嘅球拍幫你大幅減少打框失誤，越打越有信心。',
    };
  } else {
    archetype = {
      emoji: '🎯',
      title: '現代全能六邊形戰士',
      en: 'Modern All-Court Aggressor',
      proRef: 'Federico Staksrud / Jorja Johnson 風格',
      desc: '你攻守兼備、進退自如，既打到細膩軟波又隨時加速抽擊！16mm 泡棉強化混合型球拍最能配合你嘅多變打法。',
    };
  }

  // --- D. 核心厚度處方 (100% 嚴格一致性) ---
  // 女性球手若同時偏向快彈手感或網前快攻（且無傷患/非純控球新手），會更傾向 14mm 快彈拍（如 ALW / Anna Bright）
  const femaleFastPop =
    ans.gender === 'female' &&
    ans.injury === 'healthy' &&
    ans.skill !== 'potato' &&
    ans.style !== 'control' &&
    ans.sweetspot !== 'high' &&
    (ans.feel === 'pop' || ans.style === 'fast_hands');

  const generalFastPop =
    ans.injury === 'healthy' &&
    ans.feel === 'pop' &&
    ans.sweetspot !== 'high' &&
    ans.style !== 'control' &&
    ans.skill !== 'potato';

  const wantsThin14 = femaleFastPop || generalFastPop;
  const prescribedThickness = wantsThin14 ? '14mm' : '16mm';
  const thicknessLabel =
    prescribedThickness === '16mm' ? '16mm 全能控球厚芯' : '14mm 快彈進攻薄芯';

  // --- E. 重量與握把處方 ---
  const wantsLight =
    ans.gender === 'female' ||
    ans.injury === 'pain' ||
    ans.weight === 'lt55' ||
    ans.weight === '55_68' ||
    ans.stabilityVsSpeed === 'speed' ||
    ans.speed === 'slow_chase';

  const wantsHeavy =
    ans.gender === 'male' &&
    (ans.weight === 'gt83' || (ans.weight === '69_82' && isPowerDriver)) &&
    ans.stabilityVsSpeed === 'stability' &&
    ans.injury === 'healthy';

  const recWeight = wantsLight
    ? '7.7 – 7.9 oz（輕盈低揮重）'
    : wantsHeavy
    ? '8.1 – 8.3 oz（紮實重炮穩定）'
    : '7.9 – 8.1 oz（黃金攻守均衡）';

  const needsLongHandle = ans.backhand === 'two' || ans.backhand === 'switch';
  const recGripLength = needsLongHandle
    ? '5.5 吋+（加長適合雙手反手）'
    : '4.9 – 5.4 吋（標準靈活）';

  const recGripCircumference =
    ans.handSize === 'small'
      ? '4.0 – 4.125 吋（偏幼易轉腕）'
      : ans.handSize === 'large'
      ? '4.25 吋+（偏粗穩固防滑）'
      : '4.125 – 4.25 吋（標準主流）';

  const recFace =
    ans.injury === 'pain' || ans.frequency === '11plus'
      ? 'Raw T700 / 凱夫拉 / 全泡棉（耐磨吸震）'
      : 'Raw T700 碳纖維（高旋轉主流）';

  const blueprint = [
    { label: '建議重量', value: recWeight, icon: '⚖️' },
    { label: '建議拍型', value: SHAPE_LABELS[recommendedShape], icon: '🏓' },
    { label: '核心厚度', value: thicknessLabel, icon: '🧱' },
    { label: '拍面材質', value: recFace, icon: '✨' },
    { label: '握把長度', value: recGripLength, icon: '📏' },
    { label: '握把粗幼', value: recGripCircumference, icon: '✋' },
  ];

  // --- F. 為全部 58 款球拍計分 ---
  const scored = PADDLES.map((p) => {
    const pPower = p.stats.power * 10;
    const pControl = p.stats.control * 10;
    const pSpin = p.stats.spin * 10;
    const pAgility = p.stats.agility * 10;
    const pForgive = p.stats.forgiveness * 10;

    const diff =
      (Math.abs(pPower - profile.power) +
        Math.abs(pControl - profile.control) +
        Math.abs(pSpin - profile.spin) +
        Math.abs(pAgility - profile.agility) +
        Math.abs(pForgive - profile.forgiveness)) /
      5;

    let score = Math.max(0, 46 - diff * 0.95);

    // 1. 實戰拍型積分加權 + 處方拍型獎勵
    score += shapeScores[p.shape] * 0.55;
    if (p.shape === recommendedShape) {
      score += 15;
    }

    // 2. 100% 嚴格核心厚度一致性 (+28 / -24)
    if (prescribedThickness === '16mm') {
      if (p.thicknessMm >= 15.5) score += 28;
      else score -= 24;
    } else {
      if (p.thicknessMm < 15.5) score += 28;
      else score -= 24;
    }

    // 3. 性別與重量配對
    if (ans.gender === 'female') {
      if (p.weightOz <= 7.9) score += 8;
      else if (p.weightOz >= 8.1) score -= 7;
    } else if (ans.gender === 'male') {
      if (p.weightOz >= 7.95) score += 5;
    }

    if (wantsLight) {
      if (p.weightOz <= 7.9) score += 10;
      else if (p.weightOz <= 8.0) score += 4;
      else score -= 8;
    } else if (wantsHeavy) {
      if (p.weightOz >= 8.05) score += 11;
      else if (p.weightOz <= 7.85) score -= 8;
    } else {
      if (p.weightOz >= 7.85 && p.weightOz <= 8.1) score += 7;
    }

    // 4. 握把長度配對
    const numGrip = parseFloat(p.handleLength);
    if (ans.backhand === 'two') {
      if (numGrip >= 5.5) score += 14;
      else if (numGrip < 5.3) score -= 14;
    } else if (ans.backhand === 'switch') {
      if (numGrip >= 5.25) score += 8;
    } else {
      score += 3;
    }

    // 5. 網球肘 / 護肘保護加權
    if (ans.injury === 'pain') {
      if (p.elbowFriendly) score += 24;
      else score -= 24;
      if (p.brand === 'ProKennex') score += 10;
    } else if (ans.injury === 'mild') {
      if (p.elbowFriendly) score += 10;
      else score -= 6;
    }

    // 6. 球星同款 / 品牌風格偏好
    if (ans.brandPref === 'pro') {
      if (p.proPlayer) score += 12;
      else if (p.tier === 'pro') score += 8;
    } else if (ans.brandPref === 'value') {
      if (p.tier === 'value') score += 8;
    } else if (ans.brandPref === 'carbon') {
      if (p.tier === 'carbon') score += 8;
    }

    // 7. 預算區間配對
    if (ans.budget === 'under800') {
      if (p.priceHkd <= 850) score += 16;
      else if (p.priceHkd <= 1100) score -= 6;
      else score -= 22;
    } else if (ans.budget === '800_1300') {
      if (p.priceHkd >= 800 && p.priceHkd <= 1350) score += 16;
      else if (p.priceHkd < 800) score += 7;
      else if (p.priceHkd <= 1650) score -= 4;
      else score -= 18;
    } else if (ans.budget === '1300_1800') {
      if (p.priceHkd >= 1300 && p.priceHkd <= 1850) score += 16;
      else if (p.priceHkd >= 1050 && p.priceHkd < 1300) score += 6;
      else if (p.priceHkd > 1850) score -= 6;
    } else {
      if (p.priceHkd >= 1750) score += 16;
      else if (p.priceHkd >= 1350) score += 8;
      else score += 2;
    }

    // --- 生成 3 點個人化廣東話「✅ 點解啱你？」---
    const reasons = [];
    if (p.proPlayer) {
      reasons.push(`🏆 2026 職業巡迴賽實戰同款（${p.proPlayer}），競技性能經過最高殿堂驗證。`);
    } else {
      reasons.push(
        `採用最適合你打法嘅「${SHAPE_LABELS[p.shape]}」設計，精準平衡場上攻守與走位需求。`
      );
    }

    if (prescribedThickness === '16mm' && p.thicknessMm >= 15.5) {
      reasons.push(
        `配備 ${p.thicknessMm}mm 控球厚芯，發力重抽時食波穩定唔易飛界，同時兼顧網前卸力手感。`
      );
    } else if (prescribedThickness === '14mm' && p.thicknessMm < 15.5) {
      reasons.push(
        `採用 ${p.thicknessMm}mm 快彈進攻薄芯，能量回饋極快，一掂即彈出波速度極具壓迫感。`
      );
    }

    if (ans.injury === 'pain' && p.elbowFriendly) {
      reasons.push(
        p.brand === 'ProKennex'
          ? '內置專利 Kinetic 動能吸震微珠系統，有效過濾擊球震動，網球肘同手腕痛首選救星！'
          : '高吸震柔順結構大幅減輕前臂與手腕震動負擔，長打長有唔易痠痛。'
      );
    } else if (ans.gender === 'female' && p.weightOz <= 7.9) {
      reasons.push(
        `${p.weightOz} oz 輕巧低揮重配重，大幅提升網前連環快擋手速與揮拍靈活度。`
      );
    } else if (ans.backhand === 'two' && numGrip >= 5.5) {
      reasons.push(`擁有 ${p.handleLength} 加長握把，雙手反手握拍空間充裕，副手發力完全唔頂手。`);
    }

    if (reasons.length < 3) reasons.push(`${p.pros[0]}。`);
    if (reasons.length < 3) reasons.push(`${p.pros[1]}。`);

    return {
      ...p,
      rawScore: score,
      matchReasons: reasons.slice(0, 3),
    };
  });

  scored.sort((a, b) => b.rawScore - a.rawScore);

  const topRaw = scored[0].rawScore;
  const ranked = scored.slice(0, 6).map((p, idx) => {
    const gap = Math.max(0, topRaw - p.rawScore);
    const base = Math.min(98, Math.max(92, Math.round(78 + topRaw * 0.13)));
    const matchPercent = Math.max(78, Math.round(base - gap * 0.75 - idx * 1.1));
    return { ...p, matchPercent };
  });

  return {
    profile,
    archetype,
    recommendedShape,
    shapeReason,
    blueprint,
    top3: ranked.slice(0, 3),
    ranks4to6: ranked.slice(3, 6),
  };
}

// ============================================================================
// 5. 內置 SVG 五維雷達圖
// ============================================================================
function RadarChart({ stats, theme }) {
  const axes = [
    { key: 'power', label: '力量 Power', val: stats.power },
    { key: 'spin', label: '旋轉 Spin', val: stats.spin },
    { key: 'control', label: '控制 Control', val: stats.control },
    { key: 'forgiveness', label: '容錯甜區', val: stats.forgiveness },
    { key: 'agility', label: '靈活手速', val: stats.agility },
  ];

  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const rMax = 84;

  const pt = (i, val, r = rMax) => {
    const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    return {
      x: cx + (val / 100) * r * Math.cos(a),
      y: cy + (val / 100) * r * Math.sin(a),
    };
  };

  const dataPts = axes.map((ax, i) => pt(i, ax.val));

  return (
    <div className="flex justify-center py-2">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[280px] h-auto overflow-visible">
        {[25, 50, 75, 100].map((lvl) => (
          <polygon
            key={lvl}
            points={axes
              .map((_, i) => {
                const p = pt(i, lvl);
                return `${p.x},${p.y}`;
              })
              .join(' ')}
            fill={lvl === 100 ? theme.softCardBg : 'none'}
            stroke={theme.border}
            strokeWidth="1.2"
          />
        ))}
        {axes.map((_, i) => {
          const p = pt(i, 100);
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={theme.border} strokeWidth="1.2" />;
        })}
        <polygon
          points={dataPts.map((p) => `${p.x},${p.y}`).join(' ')}
          fill={theme.radarFill}
          stroke={theme.radarStroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {axes.map((ax, i) => {
          const p = dataPts[i];
          const lp = pt(i, 130);
          return (
            <g key={ax.key}>
              <circle cx={p.x} cy={p.y} r="4.5" fill={theme.primary} stroke={theme.radarDot} strokeWidth="2" />
              <text
                x={lp.x}
                y={lp.y - 4}
                textAnchor="middle"
                style={{ fill: theme.textMain }}
                className="text-[10px] font-bold"
              >
                {ax.label}
              </text>
              <text
                x={lp.x}
                y={lp.y + 10}
                textAnchor="middle"
                style={{ fill: theme.primary }}
                className="text-[11px] font-black"
              >
                {ax.val}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================================
// 6. 球拍詳情彈窗 (PaddleModal)
// ============================================================================
function PaddleModal({ paddle, onClose, theme }) {
  if (!paddle) return null;
  const bars = [
    { label: '力量 Power', v: paddle.stats.power },
    { label: '控制 Control', v: paddle.stats.control },
    { label: '旋轉 Spin', v: paddle.stats.spin },
    { label: '靈活手速 Agility', v: paddle.stats.agility },
    { label: '容錯甜區 Forgiveness', v: paddle.stats.forgiveness },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="rounded-3xl max-w-xl w-full max-h-[86vh] overflow-y-auto shadow-2xl border"
        style={{ backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.textMain }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sticky top-0 px-6 py-5 flex items-start justify-between gap-4 rounded-t-3xl z-10 border-b"
          style={{ background: theme.heroGradient, borderColor: theme.border }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span
                className="text-xs font-black px-2.5 py-0.5 rounded-full text-white"
                style={{ backgroundColor: theme.primary }}
              >
                {paddle.brand}
              </span>
              <span
                className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border"
                style={{ borderColor: theme.border, color: theme.textMain }}
              >
                {SHAPE_LABELS[paddle.shape]}
              </span>
              {paddle.proPlayer && (
                <span
                  className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-white border"
                  style={{ color: theme.badgeText, borderColor: theme.border }}
                >
                  🏆 球星同款
                </span>
              )}
              {paddle.elbowFriendly && (
                <span
                  className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border"
                  style={{ color: theme.badgeText, borderColor: theme.border }}
                >
                  🛡️ 護肘友善
                </span>
              )}
            </div>
            <h3 className="text-xl font-black" style={{ color: theme.textMain }}>
              {paddle.model}
            </h3>
            {paddle.proPlayer && (
              <div className="text-xs font-bold mt-1" style={{ color: theme.badgeText }}>
                代言／實戰球星：{paddle.proPlayer}
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/90 hover:bg-white flex items-center justify-center font-bold text-lg shrink-0 shadow-sm"
            style={{ color: theme.textMain }}
            aria-label="關閉"
          >
            ✕
          </button>
        </div>

        <div className="p-6 pb-8 space-y-5">
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border"
            style={{ backgroundColor: theme.softCardBg, borderColor: theme.border }}
          >
            <p className="text-sm leading-relaxed" style={{ color: theme.textMain }}>
              {paddle.tagline}
            </p>
            <div className="sm:text-right shrink-0 sm:pl-4 sm:border-l" style={{ borderColor: theme.border }}>
              <div className="text-[11px] font-bold" style={{ color: theme.textMuted }}>
                參考售價
              </div>
              <div className="text-2xl font-black" style={{ color: theme.primary }}>
                HK${paddle.priceHkd.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            {[
              ['拍型', SHAPE_LABELS[paddle.shape]],
              ['重量', `${paddle.weightOz} oz`],
              ['核心厚度', `${paddle.thicknessMm} mm`],
              ['握把長度', paddle.handleLength],
              ['拍面材質', paddle.face],
              ['護肘評級', paddle.elbowFriendly ? '🛡️ 吸震護肘友善' : '⚡ 標準競技硬度'],
            ].map(([k, v]) => (
              <div
                key={k}
                className="rounded-xl p-3 border"
                style={{ backgroundColor: theme.softCardBg, borderColor: theme.border }}
              >
                <div className="text-[10px] font-bold" style={{ color: theme.textMuted }}>
                  {k}
                </div>
                <div className="font-extrabold mt-0.5" style={{ color: theme.textMain }}>
                  {v}
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="text-sm font-black mb-2.5" style={{ color: theme.textMain }}>
              五維性能評分（滿分 10 分）
            </div>
            <div className="space-y-2">
              {bars.map((b, idx) => (
                <div key={b.label} className="flex items-center gap-3 text-xs">
                  <span className="w-36 font-bold shrink-0" style={{ color: theme.textMuted }}>
                    {b.label}
                  </span>
                  <div className="flex-1 h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: theme.softBg }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${b.v * 10}%`,
                        backgroundColor: idx % 2 === 0 ? theme.primary : theme.secondary,
                      }}
                    />
                  </div>
                  <span className="w-9 text-right font-black" style={{ color: theme.textMain }}>
                    {b.v.toFixed(1)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div
              className="p-4 rounded-2xl border"
              style={{ backgroundColor: theme.softBg, borderColor: theme.border }}
            >
              <div className="font-black mb-1.5" style={{ color: theme.badgeText }}>
                👍 主要優點
              </div>
              <ul className="space-y-1.5" style={{ color: theme.textMain }}>
                {paddle.pros.map((x, i) => (
                  <li key={i}>• {x}</li>
                ))}
              </ul>
            </div>
            <div
              className="p-4 rounded-2xl border"
              style={{ backgroundColor: theme.softCardBg, borderColor: theme.border }}
            >
              <div className="font-black mb-1.5" style={{ color: theme.textMain }}>
                ⚠️ 注意事項
              </div>
              <ul className="space-y-1.5" style={{ color: theme.textMuted }}>
                {paddle.cons.map((c, i) => (
                  <li key={i}>• {c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. 互動球拍資料庫頁面 (DatabaseTab)
// ============================================================================
function DatabaseTab({ onSelectPaddle, onGoQuiz, theme }) {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('ALL');
  const [shape, setShape] = useState('ALL');
  const [thicknessFilter, setThicknessFilter] = useState('ALL');
  const [budgetFilter, setBudgetFilter] = useState('ALL');
  const [armOnly, setArmOnly] = useState(false);
  const [proOnly, setProOnly] = useState(false);

  const list = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PADDLES.filter((p) => {
      if (
        q &&
        !(p.brand + ' ' + p.model + ' ' + p.face + ' ' + p.tagline + ' ' + (p.proPlayer || ''))
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (brand !== 'ALL' && p.brand !== brand) return false;
      if (shape !== 'ALL' && p.shape !== shape) return false;
      if (thicknessFilter === '16plus' && p.thicknessMm < 15.5) return false;
      if (thicknessFilter === '14thin' && p.thicknessMm >= 15.5) return false;
      if (budgetFilter === 'under800' && p.priceHkd >= 800) return false;
      if (budgetFilter === '800to1300' && (p.priceHkd < 800 || p.priceHkd > 1300)) return false;
      if (budgetFilter === '1300to1800' && (p.priceHkd < 1300 || p.priceHkd > 1800)) return false;
      if (budgetFilter === 'over1800' && p.priceHkd <= 1800) return false;
      if (armOnly && !p.elbowFriendly) return false;
      if (proOnly && !p.proPlayer) return false;
      return true;
    });
  }, [search, brand, shape, thicknessFilter, budgetFilter, armOnly, proOnly]);

  const hasActiveFilter =
    search !== '' ||
    brand !== 'ALL' ||
    shape !== 'ALL' ||
    thicknessFilter !== 'ALL' ||
    budgetFilter !== 'ALL' ||
    armOnly ||
    proOnly;

  const clearAll = () => {
    setSearch('');
    setBrand('ALL');
    setShape('ALL');
    setThicknessFilter('ALL');
    setBudgetFilter('ALL');
    setArmOnly(false);
    setProOnly(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span
            className="inline-block text-xs font-extrabold px-3 py-1 rounded-full mb-2"
            style={{ backgroundColor: theme.softBg, color: theme.badgeText }}
          >
            📚 17 大品牌 × 收錄 2026 職業球星戰拍
          </span>
          <h2 className="text-2xl sm:text-3xl font-black" style={{ color: theme.textMain }}>
            全球 {PADDLES.length} 款匹克球拍資料庫
          </h2>
          <p className="text-sm mt-1" style={{ color: theme.textMuted }}>
            自由按品牌、拍型、厚度、價位、球星同款同護肘科技篩選，點擊卡片睇詳細評分同優缺點。
          </p>
        </div>
        <button
          onClick={onGoQuiz}
          className="px-5 py-3 rounded-xl text-white font-black text-sm shadow-sm transition-all shrink-0 self-start sm:self-auto whitespace-nowrap"
          style={{ backgroundColor: theme.primary }}
        >
          🎯 去做 {QUESTIONS.length} 題配對測試
        </button>
      </div>

      {/* Filters */}
      <div
        className="rounded-2xl p-4 sm:p-5 border shadow-sm mb-6 space-y-3"
        style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 搜尋品牌、型號或球星（如 Ben Johns, ALW, Coral, Glider...）"
            className="sm:col-span-2 lg:col-span-4 w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none"
            style={{ borderColor: theme.border, color: theme.textMain, backgroundColor: theme.softCardBg }}
          />

          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="lg:col-span-2 w-full px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-bold"
            style={{ borderColor: theme.border, backgroundColor: theme.softCardBg, color: theme.textMain }}
          >
            <option value="ALL">全部品牌 ({BRANDS.length})</option>
            {BRANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            value={shape}
            onChange={(e) => setShape(e.target.value)}
            className="lg:col-span-2 w-full px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-bold"
            style={{ borderColor: theme.border, backgroundColor: theme.softCardBg, color: theme.textMain }}
          >
            <option value="ALL">全部拍型</option>
            <option value="Elongated">加長型 Elongated</option>
            <option value="Hybrid">混合型 Hybrid</option>
            <option value="Widebody">寬版型 Widebody</option>
          </select>

          <select
            value={thicknessFilter}
            onChange={(e) => setThicknessFilter(e.target.value)}
            className="lg:col-span-2 w-full px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-bold"
            style={{ borderColor: theme.border, backgroundColor: theme.softCardBg, color: theme.textMain }}
          >
            <option value="ALL">全部厚度</option>
            <option value="16plus">16mm+ 控球厚芯</option>
            <option value="14thin">14mm 快彈薄芯</option>
          </select>

          <select
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value)}
            className="lg:col-span-2 w-full px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-bold"
            style={{ borderColor: theme.border, backgroundColor: theme.softCardBg, color: theme.textMain }}
          >
            <option value="ALL">全部預算</option>
            <option value="under800">HK$800 以下</option>
            <option value="800to1300">HK$800 – $1,300</option>
            <option value="1300to1800">HK$1,300 – $1,800</option>
            <option value="over1800">HK$1,800 以上</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setProOnly((v) => !v)}
              className="py-2 px-3.5 rounded-xl text-xs font-extrabold border transition-all whitespace-nowrap"
              style={
                proOnly
                  ? { backgroundColor: theme.primary, color: '#FFFFFF', borderColor: theme.primary }
                  : { backgroundColor: theme.softCardBg, color: theme.textMain, borderColor: theme.border }
              }
            >
              🏆 球星同款
            </button>
            <button
              onClick={() => setArmOnly((v) => !v)}
              className="py-2 px-3.5 rounded-xl text-xs font-extrabold border transition-all whitespace-nowrap"
              style={
                armOnly
                  ? { backgroundColor: theme.primary, color: '#FFFFFF', borderColor: theme.primary }
                  : { backgroundColor: theme.softCardBg, color: theme.textMain, borderColor: theme.border }
              }
            >
              🛡️ 護肘友善
            </button>
            <span className="text-xs ml-1" style={{ color: theme.textMuted }}>
              顯示 <strong style={{ color: theme.textMain }}>{list.length}</strong> / {PADDLES.length} 款球拍
            </span>
          </div>

          {hasActiveFilter && (
            <button
              onClick={clearAll}
              className="text-xs font-bold hover:underline"
              style={{ color: theme.primary }}
            >
              🔄 清除全部篩選
            </button>
          )}
        </div>
      </div>

      {/* Cards Grid */}
      {list.length === 0 ? (
        <div
          className="rounded-3xl p-10 text-center border"
          style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
        >
          <p className="font-bold mb-3" style={{ color: theme.textMain }}>
            搵唔到符合條件嘅球拍
          </p>
          <button
            onClick={clearAll}
            className="px-4 py-2 rounded-xl text-white text-sm font-bold"
            style={{ backgroundColor: theme.primary }}
          >
            重設全部篩選
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelectPaddle(p)}
              className="text-left rounded-2xl p-5 border hover:shadow-md transition-all flex flex-col justify-between"
              style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
            >
              <div className="w-full">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className="text-[11px] font-black px-2.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: theme.primary }}
                    >
                      {p.brand}
                    </span>
                    {p.proPlayer && (
                      <span
                        className="text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: theme.softBg, color: theme.badgeText }}
                      >
                        🏆 球星同款
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-black shrink-0" style={{ color: theme.textMain }}>
                    HK${p.priceHkd.toLocaleString()}
                  </span>
                </div>
                <h3 className="font-black text-base leading-snug mb-1" style={{ color: theme.textMain }}>
                  {p.model}
                </h3>
                <p className="text-xs line-clamp-2 mb-3 leading-relaxed" style={{ color: theme.textMuted }}>
                  {p.tagline}
                </p>

                <div className="grid grid-cols-3 gap-1.5 text-[11px] mb-3">
                  <div
                    className="rounded-lg px-2 py-1.5 border"
                    style={{ backgroundColor: theme.softCardBg, borderColor: theme.border }}
                  >
                    <span className="block text-[10px]" style={{ color: theme.textMuted }}>
                      拍型
                    </span>
                    <span className="font-bold" style={{ color: theme.textMain }}>
                      {p.shape}
                    </span>
                  </div>
                  <div
                    className="rounded-lg px-2 py-1.5 border"
                    style={{ backgroundColor: theme.softCardBg, borderColor: theme.border }}
                  >
                    <span className="block text-[10px]" style={{ color: theme.textMuted }}>
                      重 / 厚
                    </span>
                    <span className="font-bold" style={{ color: theme.textMain }}>
                      {p.weightOz}oz · {p.thicknessMm}mm
                    </span>
                  </div>
                  <div
                    className="rounded-lg px-2 py-1.5 border"
                    style={{ backgroundColor: theme.softCardBg, borderColor: theme.border }}
                  >
                    <span className="block text-[10px]" style={{ color: theme.textMuted }}>
                      柄長
                    </span>
                    <span className="font-bold" style={{ color: theme.textMain }}>
                      {p.handleLength}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 mb-3">
                  {[
                    ['力量', p.stats.power, theme.primary],
                    ['控制', p.stats.control, theme.secondary],
                    ['旋轉', p.stats.spin, theme.primary],
                    ['手速', p.stats.agility, theme.secondary],
                    ['容錯', p.stats.forgiveness, theme.primary],
                  ].map(([lbl, v, col]) => (
                    <div key={lbl} className="flex items-center gap-2 text-[11px]">
                      <span className="w-7 font-bold" style={{ color: theme.textMuted }}>
                        {lbl}
                      </span>
                      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: theme.softBg }}>
                        <div className="h-full rounded-full" style={{ width: `${v * 10}%`, backgroundColor: col }} />
                      </div>
                      <span className="w-7 text-right font-extrabold" style={{ color: theme.textMain }}>
                        {v.toFixed(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="w-full pt-3 border-t flex items-center justify-between text-xs"
                style={{ borderColor: theme.border }}
              >
                <span className="truncate max-w-[58%]" style={{ color: theme.textMuted }}>
                  {p.face}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {p.elbowFriendly && (
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: theme.softBg, color: theme.badgeText }}
                    >
                      🛡️ 護肘
                    </span>
                  )}
                  <span className="font-extrabold" style={{ color: theme.primary }}>
                    詳情 →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 8. 主應用程式元件 (App - 預設開啟即為「🌸 莫蘭迪粉紅」主題)
// ============================================================================
export default function App() {
  const [themeKey, setThemeKey] = useState('pink'); // 預設為莫蘭迪粉紅 ('pink')
  const theme = THEMES[themeKey];

  const [tab, setTab] = useState('quiz'); // 'quiz' | 'database'
  const [phase, setPhase] = useState('welcome'); // 'welcome' | 'questions' | 'results'
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showMore, setShowMore] = useState(false);
  const [modalPaddle, setModalPaddle] = useState(null);
  const [copied, setCopied] = useState(false);

  const toggleTheme = () => {
    setThemeKey((prev) => (prev === 'pink' ? 'teal' : 'pink'));
  };

  const startQuiz = () => {
    setAnswers({});
    setStep(0);
    setShowMore(false);
    setCopied(false);
    setTab('quiz');
    setPhase('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const chooseOption = (qId, val) => {
    const next = { ...answers, [qId]: val };
    setAnswers(next);
    setTimeout(() => {
      if (step < QUESTIONS.length - 1) {
        setStep((s) => s + 1);
      } else {
        setPhase('results');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 180);
  };

  const result = useMemo(() => {
    if (phase !== 'results' || Object.keys(answers).length < QUESTIONS.length) return null;
    return runMatchingEngine(answers);
  }, [phase, answers]);

  const copyShareText = () => {
    if (!result) return;
    const { archetype, profile, blueprint, top3 } = result;
    const lines = [
      `🏓 匹克球拍專屬配對測試結果 (${QUESTIONS.length}題 × ${PADDLES.length}款全球拍庫)`,
      `━━━━━━━━━━━━━━━━━━`,
      `${archetype.emoji} 球手類型：${archetype.title} (${archetype.proRef})`,
      `📊 五維需求：力量 ${profile.power}｜控制 ${profile.control}｜旋轉 ${profile.spin}｜手速 ${profile.agility}｜容錯 ${profile.forgiveness}`,
      ``,
      `📋 專屬規格處方：`,
      ...blueprint.map((b) => `${b.icon} ${b.label}：${b.value}`),
      ``,
      `🏆 全球 Top 3 推薦球拍：`,
      ...top3.map(
        (p, i) => `#${i + 1} ${p.brand} ${p.model}（配對度 ${p.matchPercent}%｜約 HK$${p.priceHkd.toLocaleString()}）`
      ),
    ].join('\n');

    const markCopied = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(lines)
        .then(markCopied)
        .catch(() => {
          const ta = document.createElement('textarea');
          ta.value = lines;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          markCopied();
        });
    } else {
      const ta = document.createElement('textarea');
      ta.value = lines;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      markCopied();
    }
  };

  return (
    <div
      className="min-h-screen font-sans flex flex-col transition-colors duration-300"
      style={{ backgroundColor: theme.bgPage, color: theme.textMain }}
    >
      {/* 頂部導覽列：手機版緊湊單行不換行 */}
      <header
        className="sticky top-0 z-30 backdrop-blur border-b"
        style={{ backgroundColor: theme.headerBg, borderColor: theme.border }}
      >
        <div className="max-w-6xl mx-auto px-2.5 sm:px-4 h-16 flex items-center justify-between gap-1.5 sm:gap-2">
          <button
            onClick={() => {
              setTab('quiz');
              if (phase !== 'results') setPhase('welcome');
            }}
            className="flex items-center gap-1.5 sm:gap-2 text-left min-w-0"
          >
            <div
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 text-white shadow-sm"
              style={{ backgroundColor: theme.primary }}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="6" y="2.5" width="12" height="13.5" rx="5" />
                <path d="M10.5 16v5.5h3V16" />
                <circle cx="10" cy="7.5" r="0.9" fill="currentColor" />
                <circle cx="14" cy="7.5" r="0.9" fill="currentColor" />
                <circle cx="12" cy="11" r="0.9" fill="currentColor" />
              </svg>
            </div>
            <div className="truncate">
              <div className="font-black text-xs sm:text-base leading-tight truncate" style={{ color: theme.textMain }}>
                匹克球拍專屬配對測試
              </div>
              <div
                className="hidden sm:block text-[10px] font-extrabold tracking-wider truncate"
                style={{ color: theme.primary }}
              >
                PICKLEBALL PADDLE FINDER
              </div>
            </div>
          </button>

          <nav className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              title={theme.switchHint}
              className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap shrink-0 bg-white border shadow-sm transition-all"
              style={{ borderColor: theme.border, color: theme.badgeText }}
            >
              {theme.buttonLabel}
            </button>
            <button
              onClick={startQuiz}
              className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all"
              style={
                tab === 'quiz'
                  ? { backgroundColor: theme.primary, color: '#FFFFFF' }
                  : { backgroundColor: '#FFFFFF', color: theme.textMain, border: `1px solid ${theme.border}` }
              }
            >
              🎯 開始測試
            </button>
            <button
              onClick={() => setTab('database')}
              className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all"
              style={
                tab === 'database'
                  ? { backgroundColor: theme.primary, color: '#FFFFFF' }
                  : { backgroundColor: '#FFFFFF', color: theme.textMain, border: `1px solid ${theme.border}` }
              }
            >
              📚 {PADDLES.length}款拍庫
            </button>
          </nav>
        </div>
      </header>

      {/* 主內容區：pb-28 確保手機底部懸浮列永不遮擋按鈕 */}
      <main className="flex-1 pb-28">
        {tab === 'database' && (
          <DatabaseTab onSelectPaddle={(p) => setModalPaddle(p)} onGoQuiz={startQuiz} theme={theme} />
        )}

        {tab === 'quiz' && phase === 'welcome' && (
          <div>
            <div
              className="px-4 py-14 sm:py-20 text-center border-b"
              style={{ background: theme.heroGradient, borderColor: theme.border }}
            >
              <div className="max-w-3xl mx-auto">
                <div
                  className="inline-block px-4 py-1.5 rounded-full bg-white/90 border text-xs sm:text-sm font-extrabold mb-5 shadow-sm"
                  style={{ borderColor: theme.border, color: theme.badgeText }}
                >
                  ✨ 參考 2026 職業球壇頭 10 位球星裝備配置 · {QUESTIONS.length} 條實戰測試 × {PADDLES.length} 款球拍庫
                </div>
                <h1 className="text-3xl sm:text-5xl font-black leading-tight" style={{ color: theme.textMain }}>
                  搵出你嘅本命匹克球拍
                </h1>
                <p className="mt-4 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed" style={{ color: theme.textMuted }}>
                  無論香港實體店有冇行貨，只要花 2 分鐘完成測試，演算法就會按照真實職業巡迴賽裝備邏輯綜合分析你嘅
                  <strong style={{ color: theme.textMain }}>
                    性別、身型尺寸、發力力度、移動速度、自評程度與打法風格
                  </strong>
                  ，精準配對最適合你嘅拍型與全球 Top 3 球拍！
                </p>

                <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs font-extrabold">
                  {[
                    `${QUESTIONS.length} 條實戰測試題`,
                    `${PADDLES.length} 款全球熱門球拍`,
                    '2026 球壇 Top 10 裝備邏輯',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="px-3.5 py-1.5 rounded-full bg-white/90 border shadow-sm"
                      style={{ borderColor: theme.border, color: theme.badgeText }}
                    >
                      ✓ {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                  <button
                    onClick={startQuiz}
                    className="px-8 py-4 rounded-2xl text-white font-black text-base shadow-md transition-all whitespace-nowrap"
                    style={{ backgroundColor: theme.primary }}
                  >
                    開始專屬配對測試 →
                  </button>
                  <button
                    onClick={() => setTab('database')}
                    className="px-6 py-4 rounded-2xl bg-white/90 hover:bg-white font-extrabold text-base border shadow-sm transition-all whitespace-nowrap"
                    style={{ borderColor: theme.border, color: theme.badgeText }}
                  >
                    瀏覽 {PADDLES.length} 款全球球拍庫
                  </button>
                </div>
              </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 -mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ['🏆', '2026 職業球壇邏輯', '參照 Ben Johns、ALW、Anna Bright 等頭 10 球星裝備配置分析各類打法。'],
                ['👤', '性別與體型揮重', '按性別、身高體重、手掌大細與移動反應計算最就手拍重與核心厚度。'],
                ['🩺', '護肘防傷加權', '網球肘或手腕痠痛？自動優先篩選 ProKennex 及吸震厚芯拍。'],
                ['🌍', `17 品牌 ${PADDLES.length} 款拍`, '收錄全球熱門系列，不論香港有冇行貨都可以參考配對。'],
              ].map(([em, title, desc]) => (
                <div
                  key={title}
                  className="rounded-2xl p-5 border shadow-sm"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
                >
                  <div className="text-2xl mb-2">{em}</div>
                  <h3 className="font-black mb-1" style={{ color: theme.textMain }}>
                    {title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: theme.textMuted }}>
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'quiz' && phase === 'questions' && (
          <div className="max-w-2xl mx-auto px-4 py-6 sm:py-8">
            {(() => {
              const q = QUESTIONS[step];
              const pct = ((step + 1) / QUESTIONS.length) * 100;
              const currentVal = answers[q.id];
              return (
                <>
                  {/* Progress Bar */}
                  <div className="mb-5">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-bold mb-2">
                      <span
                        className="px-3 py-1 rounded-full text-white font-extrabold"
                        style={{ backgroundColor: theme.secondary }}
                      >
                        {q.emoji} {q.cat}
                      </span>
                      <span style={{ color: theme.textMuted }}>
                        第 <strong style={{ color: theme.textMain }}>{step + 1}</strong> / {QUESTIONS.length} 題
                      </span>
                    </div>
                    <div
                      className="w-full h-2.5 bg-white rounded-full overflow-hidden border"
                      style={{ borderColor: theme.border }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: theme.primary }}
                      />
                    </div>
                  </div>

                  {/* Question Card */}
                  <div
                    className="rounded-3xl p-5 sm:p-8 border shadow-sm"
                    style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
                  >
                    <h2 className="text-xl sm:text-2xl font-black leading-snug" style={{ color: theme.textMain }}>
                      {q.q}
                    </h2>
                    <div
                      className="mt-3 text-xs sm:text-sm rounded-xl p-3 border"
                      style={{
                        backgroundColor: theme.softBg,
                        borderColor: theme.border,
                        color: theme.textMain,
                      }}
                    >
                      💡 {q.tip}
                    </div>

                    <div className="mt-5 space-y-2.5">
                      {q.options.map((opt) => {
                        const active = currentVal === opt.v;
                        return (
                          <button
                            key={String(opt.v)}
                            onClick={() => chooseOption(q.id, opt.v)}
                            className="w-full text-left p-3.5 sm:p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3"
                            style={
                              active
                                ? {
                                    borderColor: theme.primary,
                                    backgroundColor: theme.softBg,
                                  }
                                : {
                                    borderColor: theme.border,
                                    backgroundColor: theme.cardBg,
                                  }
                            }
                          >
                            <div>
                              <div className="font-extrabold text-sm sm:text-base" style={{ color: theme.textMain }}>
                                {opt.label}
                              </div>
                              <div className="text-xs sm:text-sm mt-0.5 leading-relaxed" style={{ color: theme.textMuted }}>
                                {opt.sub}
                              </div>
                            </div>
                            <div
                              className="w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 text-xs font-black"
                              style={
                                active
                                  ? {
                                      borderColor: theme.primary,
                                      backgroundColor: theme.primary,
                                      color: '#FFFFFF',
                                    }
                                  : { borderColor: theme.border }
                              }
                            >
                              {active ? '✓' : ''}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div
                      className="mt-6 pt-4 border-t flex items-center justify-between"
                      style={{ borderColor: theme.border }}
                    >
                      <button
                        onClick={() => (step > 0 ? setStep((s) => s - 1) : setPhase('welcome'))}
                        className="px-4 py-2.5 rounded-xl text-sm font-bold hover:opacity-80 whitespace-nowrap"
                        style={{ color: theme.textMuted }}
                      >
                        ← {step === 0 ? '返回首頁' : '上一題'}
                      </button>
                      {currentVal !== undefined && (
                        <button
                          onClick={() =>
                            step < QUESTIONS.length - 1 ? setStep((s) => s + 1) : setPhase('results')
                          }
                          className="px-5 py-2.5 rounded-xl text-sm font-black text-white shadow-sm whitespace-nowrap"
                          style={{ backgroundColor: theme.primary }}
                        >
                          {step === QUESTIONS.length - 1 ? '睇測試結果 →' : '下一題 →'}
                        </button>
                      )}
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {tab === 'quiz' && phase === 'results' && result && (
          <div className="max-w-5xl mx-auto px-4 py-8 space-y-7">
            {/* Archetype Hero Card */}
            <div
              className="rounded-3xl p-6 sm:p-8 border shadow-sm"
              style={{ background: theme.heroGradient, borderColor: theme.border }}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <div
                    className="inline-block px-3 py-1 rounded-full bg-white/90 text-xs font-extrabold mb-3 border"
                    style={{ color: theme.badgeText, borderColor: theme.border }}
                  >
                    🏅 你嘅專屬球手類型 · {result.archetype.proRef}
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-black" style={{ color: theme.textMain }}>
                    {result.archetype.emoji} {result.archetype.title}
                  </h1>
                  <div className="text-sm font-bold mt-1" style={{ color: theme.badgeText }}>
                    {result.archetype.en}
                  </div>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: theme.textMain }}>
                    {result.archetype.desc}
                  </p>
                </div>

                <div className="flex flex-wrap md:flex-col gap-2.5 shrink-0">
                  <button
                    onClick={copyShareText}
                    className="px-5 py-3 rounded-xl text-white font-black text-sm shadow-sm transition-all whitespace-nowrap"
                    style={{ backgroundColor: theme.primary }}
                  >
                    {copied ? '✅ 已複製測試結果！' : '📋 複製測試結果 Share 俾波友'}
                  </button>
                  <button
                    onClick={startQuiz}
                    className="px-5 py-3 rounded-xl bg-white hover:opacity-95 font-bold text-sm border transition-all whitespace-nowrap"
                    style={{ color: theme.badgeText, borderColor: theme.border }}
                  >
                    🔄 重新測試
                  </button>
                </div>
              </div>
            </div>

            {/* Radar + Prescription */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div
                className="lg:col-span-5 rounded-3xl p-6 border shadow-sm"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <h2 className="text-lg font-black mb-1" style={{ color: theme.textMain }}>
                  📊 五維需求雷達圖
                </h2>
                <p className="text-xs mb-2" style={{ color: theme.textMuted }}>
                  根據你嘅 {QUESTIONS.length} 題回覆計算出各項性能比重
                </p>
                <RadarChart stats={result.profile} theme={theme} />
                <div
                  className="mt-3 pt-3 border-t space-y-2 text-xs"
                  style={{ borderColor: theme.border }}
                >
                  {[
                    ['力量 Power', result.profile.power, theme.primary],
                    ['控制 Control', result.profile.control, theme.secondary],
                    ['旋轉 Spin', result.profile.spin, theme.primary],
                    ['靈活手速 Agility', result.profile.agility, theme.secondary],
                    ['容錯甜區 Forgiveness', result.profile.forgiveness, theme.primary],
                  ].map(([lbl, v, col]) => (
                    <div key={lbl} className="flex items-center gap-2">
                      <span className="w-40 font-bold" style={{ color: theme.textMain }}>
                        {lbl}
                      </span>
                      <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: theme.softBg }}>
                        <div className="h-full rounded-full" style={{ width: `${v}%`, backgroundColor: col }} />
                      </div>
                      <span className="w-7 text-right font-black" style={{ color: theme.textMain }}>
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="lg:col-span-7 rounded-3xl p-6 border shadow-sm flex flex-col justify-between"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <div>
                  <h2 className="text-lg font-black mb-1" style={{ color: theme.textMain }}>
                    📋 專屬球拍規格處方
                  </h2>
                  <p className="text-xs mb-4" style={{ color: theme.textMuted }}>
                    日後去實體舖試打其他牌子，跟住呢張規格表揀就唔會中伏！
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {result.blueprint.map((b) => (
                      <div
                        key={b.label}
                        className="p-4 rounded-2xl border"
                        style={{ backgroundColor: theme.softCardBg, borderColor: theme.border }}
                      >
                        <div className="text-xs font-bold" style={{ color: theme.textMuted }}>
                          {b.icon} {b.label}
                        </div>
                        <div className="text-sm sm:text-base font-black mt-1" style={{ color: theme.textMain }}>
                          {b.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="mt-4 p-3.5 rounded-2xl border text-xs leading-relaxed"
                  style={{ backgroundColor: theme.softBg, borderColor: theme.border, color: theme.textMain }}
                >
                  <strong>💡 拍型處方解析：</strong> {result.shapeReason}
                </div>
              </div>
            </div>

            {/* Top 3 */}
            <div>
              <h2 className="text-2xl font-black mb-1" style={{ color: theme.textMain }}>
                🏆 全球 Top 3 最佳配對球拍
              </h2>
              <p className="text-sm mb-4" style={{ color: theme.textMuted }}>
                從 17 大品牌 {PADDLES.length} 款球拍中精準篩選（點擊「查看詳情」睇完整評分同優缺點）
              </p>

              <div className="space-y-4">
                {result.top3.map((p, idx) => (
                  <div
                    key={p.id}
                    className="rounded-3xl p-6 border shadow-sm"
                    style={
                      idx === 0
                        ? {
                            backgroundColor: theme.cardBg,
                            borderColor: theme.primary,
                            boxShadow: `0 4px 20px -4px ${theme.softBg}`,
                          }
                        : {
                            backgroundColor: theme.cardBg,
                            borderColor: theme.border,
                          }
                    }
                  >
                    <div
                      className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b"
                      style={{ borderColor: theme.border }}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span
                            className="px-3 py-1 rounded-full text-xs font-black text-white"
                            style={{ backgroundColor: idx === 0 ? theme.primary : theme.secondary }}
                          >
                            {idx === 0 ? '🥇 最佳首選 #1' : idx === 1 ? '🥈 強勢亞軍 #2' : '🥉 精選季軍 #3'}
                          </span>
                          <span
                            className="px-3 py-1 rounded-full text-xs font-black"
                            style={{ backgroundColor: theme.softBg, color: theme.badgeText }}
                          >
                            配對度 {p.matchPercent}%
                          </span>
                          {p.proPlayer && (
                            <span
                              className="px-2.5 py-1 rounded-full text-xs font-extrabold border bg-white"
                              style={{ color: theme.badgeText, borderColor: theme.border }}
                            >
                              🏆 球星同款
                            </span>
                          )}
                          {p.elbowFriendly && (
                            <span
                              className="px-2.5 py-1 rounded-full text-xs font-bold border bg-white"
                              style={{ color: theme.badgeText, borderColor: theme.border }}
                            >
                              🛡️ 護肘友善
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black" style={{ color: theme.textMain }}>
                          {p.brand} {p.model}
                        </h3>
                        <p className="text-sm mt-1" style={{ color: theme.textMuted }}>
                          {p.tagline}
                        </p>
                      </div>

                      <div
                        className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 p-3 sm:p-0 rounded-xl"
                        style={{ backgroundColor: theme.softCardBg }}
                      >
                        <div className="sm:text-right">
                          <div className="text-[11px] font-bold" style={{ color: theme.textMuted }}>
                            參考售價
                          </div>
                          <div className="text-2xl font-black" style={{ color: theme.textMain }}>
                            HK${p.priceHkd.toLocaleString()}
                          </div>
                        </div>
                        <button
                          onClick={() => setModalPaddle(p)}
                          className="text-xs font-extrabold px-3.5 py-2 rounded-xl transition-all whitespace-nowrap"
                          style={{ backgroundColor: theme.softBg, color: theme.badgeText }}
                        >
                          查看詳情 →
                        </button>
                      </div>
                    </div>

                    <div
                      className="flex flex-wrap gap-2 py-3.5 border-b text-xs font-bold"
                      style={{ borderColor: theme.border }}
                    >
                      {[
                        `拍型：${SHAPE_LABELS[p.shape]}`,
                        `重量：${p.weightOz} oz`,
                        `厚度：${p.thicknessMm} mm`,
                        `握把長：${p.handleLength}`,
                        `拍面：${p.face}`,
                      ].map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-xl border"
                          style={{
                            backgroundColor: theme.softCardBg,
                            borderColor: theme.border,
                            color: theme.textMain,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4">
                      <div className="text-sm font-black mb-2" style={{ color: theme.textMain }}>
                        ✅ 點解啱你？
                      </div>
                      <ul className="space-y-1.5">
                        {p.matchReasons.map((r, rIdx) => (
                          <li
                            key={rIdx}
                            className="text-sm border rounded-xl px-3 py-2"
                            style={{
                              backgroundColor: theme.softCardBg,
                              borderColor: theme.border,
                              color: theme.textMain,
                            }}
                          >
                            <span className="font-black mr-1.5" style={{ color: theme.primary }}>
                              {rIdx + 1}.
                            </span>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ranks 4-6 Expandable */}
            <div
              className="rounded-3xl border shadow-sm overflow-hidden"
              style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
            >
              <button
                onClick={() => setShowMore((v) => !v)}
                className="w-full px-6 py-4 flex items-center justify-between text-left transition-colors"
              >
                <div>
                  <div className="font-black text-base" style={{ color: theme.textMain }}>
                    ✨ 查看第 4 – 6 名遺珠之選
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: theme.textMuted }}>
                    想多幾個品牌比較？點擊展開睇埋其餘高配對球拍
                  </div>
                </div>
                <span
                  className="text-sm font-black px-3 py-1.5 rounded-xl shrink-0 whitespace-nowrap"
                  style={{ backgroundColor: theme.softBg, color: theme.badgeText }}
                >
                  {showMore ? '收起 ▲' : '展開 ▼'}
                </span>
              </button>

              {showMore && (
                <div
                  className="px-6 pb-6 pt-3 border-t grid grid-cols-1 md:grid-cols-3 gap-4"
                  style={{ borderColor: theme.border }}
                >
                  {result.ranks4to6.map((p, i) => (
                    <button
                      key={p.id}
                      onClick={() => setModalPaddle(p)}
                      className="text-left p-4 rounded-2xl border transition-all flex flex-col justify-between hover:shadow-sm"
                      style={{ backgroundColor: theme.softCardBg, borderColor: theme.border }}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="text-xs font-black px-2.5 py-0.5 rounded-full text-white"
                            style={{ backgroundColor: theme.primary }}
                          >
                            #{i + 4}
                          </span>
                          <span
                            className="text-xs font-black px-2.5 py-0.5 rounded-full bg-white border"
                            style={{ color: theme.badgeText, borderColor: theme.border }}
                          >
                            配對度 {p.matchPercent}%
                          </span>
                        </div>
                        <div className="text-[11px] font-bold" style={{ color: theme.textMuted }}>
                          {p.brand} {p.proPlayer ? '· 🏆 球星同款' : ''}
                        </div>
                        <div className="font-black text-sm mb-1" style={{ color: theme.textMain }}>
                          {p.model}
                        </div>
                        <p className="text-xs leading-relaxed mb-3" style={{ color: theme.textMuted }}>
                          {p.matchReasons[0]}
                        </p>
                      </div>
                      <div
                        className="pt-2.5 border-t flex items-center justify-between text-xs"
                        style={{ borderColor: theme.border }}
                      >
                        <span className="font-black" style={{ color: theme.textMain }}>
                          HK${p.priceHkd.toLocaleString()}
                        </span>
                        <span className="font-bold" style={{ color: theme.primary }}>
                          睇詳情 →
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <footer
        className="border-t py-5 text-center text-xs px-4"
        style={{ backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.textMuted }}
      >
        匹克球拍專屬配對測試（{QUESTIONS.length} 題 × {PADDLES.length} 款全球拍庫 · 參照 2026 職業球壇裝備配置）· 價格與數據僅供參考，建議入手前如有試打機會先親身體驗手感。
      </footer>

      <PaddleModal paddle={modalPaddle} onClose={() => setModalPaddle(null)} theme={theme} />
    </div>
  );
}