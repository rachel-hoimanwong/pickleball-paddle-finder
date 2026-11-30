import React, { useState, useMemo } from 'react';

// ============================================================================
// 1. 莫蘭迪雙主題配色系統（預設：🌸 莫蘭迪粉紅 · 一鍵切換 🌊 莫蘭迪藍綠）
// ============================================================================
const THEMES = {
  pink: {
    id: 'pink',
    label: '🌸 莫蘭迪粉紅',
    switchHint: '切換至莫蘭迪藍綠',
    bg: '#FDF8F8',
    headerBg: 'rgba(253, 248, 248, 0.96)',
    card: '#FFFFFF',
    tint: '#F9ECEE',
    tintDeep: '#F2D7D9',
    primary: '#B56576',
    accent: '#E5989B',
    border: '#F2D7D9',
    text: '#3D2C2E',
    muted: '#7D6668',
    heroGradient: 'linear-gradient(135deg, #F9ECEE 0%, #FDF8F8 60%, #EBF3F3 100%)',
    radarFill: 'rgba(181, 101, 118, 0.24)',
    radarStroke: '#B56576',
    radarDot: '#52797A',
  },
  teal: {
    id: 'teal',
    label: '🌊 莫蘭迪藍綠',
    switchHint: '切換至莫蘭迪粉紅',
    bg: '#F4F8F8',
    headerBg: 'rgba(244, 248, 248, 0.96)',
    card: '#FFFFFF',
    tint: '#E7F0F0',
    tintDeep: '#D2E2E2',
    primary: '#52797A',
    accent: '#84A5A6',
    border: '#D2E2E2',
    text: '#243637',
    muted: '#5B7273',
    heroGradient: 'linear-gradient(135deg, #E7F0F0 0%, #F4F8F8 60%, #F9ECEE 100%)',
    radarFill: 'rgba(82, 121, 122, 0.24)',
    radarStroke: '#52797A',
    radarDot: '#B56576',
  },
};

const SHAPE_LABELS = {
  Elongated: '加長型 (Elongated)',
  Hybrid: '混合型 (Hybrid)',
  Standard: '標準型 (Standard)',
  Widebody: '寬版型 (Widebody)',
};

// ============================================================================
// 2. 27 大全球及香港熱賣品牌 × 172 款球拍資料庫（43 加長 + 43 混合 + 43 標準 + 43 寬版）
// ============================================================================
const PADDLES = [
  // ==========================================================================
  // A. 加長型 Elongated (43 支)
  // ==========================================================================
  { id: 'joola-perseus-pro-v-16', brand: 'JOOLA', model: 'Perseus Pro V 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 2450, power: 9.4, control: 8.6, spin: 9.5, forgiveness: 8.0, speed: 8.1, feel: 'balanced', styleLook: 'vibrant', armFriendly: false, tag: '底線重抽旗艦戰拍，彈性邊框兼顧穿透力與上旋' },
  { id: 'joola-agassi-pro-v-14', brand: 'JOOLA', model: 'Agassi Pro V 14mm', shape: 'Elongated', coreMm: 14, weightG: 224, handleIn: '5.5"', priceHkd: 2380, power: 9.2, control: 8.1, spin: 9.3, forgiveness: 8.2, speed: 8.6, feel: 'pop', styleLook: 'stealth', armFriendly: false, tag: '延伸拍頭擴大中上部甜區，14mm 快彈抽擊極具壓迫感' },
  { id: 'joola-agassi-edge-16', brand: 'JOOLA', model: 'Agassi Edge 16mm', shape: 'Elongated', coreMm: 16, weightG: 224, handleIn: '5.5"', priceHkd: 880, power: 8.6, control: 8.8, spin: 9.0, forgiveness: 8.5, speed: 8.4, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '千元內體驗 Agassi 延伸拍頭設計，擴大中上部甜區進階性價比首選' },
  { id: 'joola-magnus-3s-16', brand: 'JOOLA', model: 'Magnus 3S 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.25"', priceHkd: 2280, power: 9.3, control: 8.5, spin: 9.4, forgiveness: 8.2, speed: 8.3, feel: 'balanced', styleLook: 'vibrant', armFriendly: false, tag: '加長拍面配標準握把，進一步放大上端重擊區域' },
  { id: 'selkirk-power-air-invikta', brand: 'Selkirk', model: 'Vanguard Power Air Invikta 14mm', shape: 'Elongated', coreMm: 14, weightG: 227, handleIn: '5.25"', priceHkd: 1980, power: 9.3, control: 8.0, spin: 9.4, forgiveness: 8.0, speed: 8.8, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '無框破風加長重炮，底線暴力拉抽同上旋壓制力極強' },
  { id: 'selkirk-amped-pro-invikta', brand: 'Selkirk', model: 'Amped Pro Air Invikta 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.25"', priceHkd: 1650, power: 8.7, control: 9.0, spin: 9.0, forgiveness: 8.5, speed: 8.5, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '破風開孔加長控球拍，16mm 厚芯兼顧延伸覆蓋與護肘吸震' },
  { id: 'selkirk-halo-power-xl', brand: 'Selkirk', model: 'SLK Halo Power XL 14mm', shape: 'Elongated', coreMm: 14, weightG: 224, handleIn: '5.75"', priceHkd: 1180, power: 9.0, control: 8.2, spin: 9.0, forgiveness: 8.1, speed: 8.5, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '5.75 吋超長柄高性價比加長進攻拍，雙手反手抽擊爽脆' },
  { id: 'selkirk-slk-evo-power-xl', brand: 'Selkirk', model: 'SLK Evo Power XL 13mm', shape: 'Elongated', coreMm: 13, weightG: 221, handleIn: '5.75"', priceHkd: 850, power: 8.8, control: 8.3, spin: 8.9, forgiveness: 8.2, speed: 8.8, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '850 蚊內 Selkirk 加長進攻拍，5.75 吋超長柄兼顧輕快揮速與爽脆殺波' },
  { id: 'crbn-1x-16', brand: 'CRBN', model: 'CRBN 1X Power 16mm', shape: 'Elongated', coreMm: 16, weightG: 230, handleIn: '5.5"', priceHkd: 1750, power: 9.2, control: 8.4, spin: 9.3, forgiveness: 8.1, speed: 8.1, feel: 'balanced', styleLook: 'stealth', armFriendly: false, tag: '純黑極簡 230g 加長重炮，5.5 吋長柄底線抽殺力度十足' },
  { id: 'crbn-trufoam-barrage-14', brand: 'CRBN', model: 'TruFoam Barrage 14mm', shape: 'Elongated', coreMm: 14, weightG: 224, handleIn: '5.5"', priceHkd: 1850, power: 9.1, control: 8.5, spin: 9.4, forgiveness: 8.3, speed: 8.7, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '100% 全泡棉核心兼顧 14mm 快彈球速、超長食波旋轉與耐用度' },
  { id: 'franklin-c45-dynasty-16', brand: 'Franklin', model: 'C45 Dynasty 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.6"', priceHkd: 1850, power: 9.2, control: 8.6, spin: 9.3, forgiveness: 8.3, speed: 8.2, feel: 'balanced', styleLook: 'vibrant', armFriendly: false, tag: '45° 斜紋碳纖雙重構造 16mm 加長拍，重抽旋轉兼備' },
  { id: 'franklin-c45-dynasty-14', brand: 'Franklin', model: 'C45 Dynasty 14mm', shape: 'Elongated', coreMm: 14, weightG: 224, handleIn: '5.6"', priceHkd: 1850, power: 9.4, control: 8.2, spin: 9.3, forgiveness: 8.0, speed: 8.6, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '14mm 快彈加長競技旗艦，底線抽殺出球速度與爆發力極強' },
  { id: 'franklin-fs-tour-dynasty-16', brand: 'Franklin', model: 'FS Tour Dynasty 16mm', shape: 'Elongated', coreMm: 16, weightG: 229, handleIn: '5.6"', priceHkd: 1220, power: 8.9, control: 8.7, spin: 9.0, forgiveness: 8.3, speed: 8.1, feel: 'balanced', styleLook: 'pastel', armFriendly: true, tag: '高性價比 16mm 加長競技拍，紮實穩定底線對拉表現突出' },
  { id: 'franklin-signature-pro-16', brand: 'Franklin', model: 'Pro Signature Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.6"', priceHkd: 820, power: 8.6, control: 8.7, spin: 8.9, forgiveness: 8.3, speed: 8.2, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '經典 5.6 吋長柄加長競技拍，820 蚊內即可擁有穩陣底線抽擊與控球表現' },
  { id: 'vatic-prism-v7-16', brand: 'Vatic Pro', model: 'Prism V7 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.3"', priceHkd: 780, power: 8.4, control: 9.0, spin: 9.0, forgiveness: 8.5, speed: 8.3, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '780 蚊內加長控攻神拍，兼顧底線延伸覆蓋與柔和吸震手感' },
  { id: 'vatic-saga-v7-16', brand: 'Vatic Pro', model: 'Saga V7 16mm', shape: 'Elongated', coreMm: 16, weightG: 228, handleIn: '5.5"', priceHkd: 1120, power: 9.0, control: 8.8, spin: 9.1, forgiveness: 8.4, speed: 8.3, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '加長型 16mm 重抽戰拍，線性發力穩定且護手吸震' },
  { id: '11six24-hurache-x-16', brand: '11SIX24', model: 'Hurache-X Control 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.75"', priceHkd: 880, power: 8.5, control: 9.0, spin: 9.0, forgiveness: 8.6, speed: 8.0, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '罕見 5.75 吋超長柄配 16mm 控球厚芯，網球底子高性價比首選' },
  { id: '11six24-hurache-alpha1-16', brand: '11SIX24', model: 'Hurache-X Alpha1 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.75"', priceHkd: 1180, power: 9.1, control: 8.8, spin: 9.2, forgiveness: 8.5, speed: 8.2, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '全泡棉升級版超長柄加長戰拍，底線抽殺與雙手反手爆發力強' },
  { id: 'bnb-filth-16', brand: 'Bread & Butter', model: 'Filth 16mm', shape: 'Elongated', coreMm: 16, weightG: 230, handleIn: '5.5"', priceHkd: 1320, power: 9.2, control: 8.2, spin: 9.0, forgiveness: 8.0, speed: 8.0, feel: 'balanced', styleLook: 'stealth', armFriendly: false, tag: '230g 街頭潮牌加長戰拍，紮實一體結構底線重抽威力十足' },
  { id: 'bnb-shogun-16', brand: 'Bread & Butter', model: 'Shogun 16mm', shape: 'Elongated', coreMm: 16, weightG: 230, handleIn: '5.5"', priceHkd: 1450, power: 9.0, control: 8.7, spin: 9.3, forgiveness: 8.4, speed: 8.1, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '鈦絲碳纖編織加長戰拍，柔順食波手感與浮世繪潮牌美學' },
  { id: 'proton-flamingo-15', brand: 'Proton', model: 'Series Three Project Flamingo 15mm', shape: 'Elongated', coreMm: 15, weightG: 227, handleIn: '5.5"', priceHkd: 2180, power: 9.1, control: 8.7, spin: 9.5, forgiveness: 8.3, speed: 8.5, feel: 'balanced', styleLook: 'pastel', armFriendly: true, tag: '航太級粗糙表面加長戰拍，超長咬球旋轉與高顏值粉紅美學兼備' },
  { id: 'proton-series-one-15', brand: 'Proton', model: 'Series One Type A Elongated 15mm', shape: 'Elongated', coreMm: 15, weightG: 230, handleIn: '5.375"', priceHkd: 2150, power: 9.3, control: 8.5, spin: 9.6, forgiveness: 8.0, speed: 8.2, feel: 'pop', styleLook: 'stealth', armFriendly: false, tag: '230g 頂級粗糙度咬波重炮，底線暴力上旋抽擊令對手極難接殺' },
  { id: 'proton-series-four-elongated-15', brand: 'Proton', model: 'Series Four Project Roadrunner 15mm', shape: 'Elongated', coreMm: 15, weightG: 227, handleIn: '5.5"', priceHkd: 2180, power: 9.4, control: 8.6, spin: 9.4, forgiveness: 8.2, speed: 8.4, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '雙層泡棉核心加長重炮旗艦，底線爆抽球速與高轉速壓迫力極強' },
  { id: 'engage-pursuit-pro1-16', brand: 'Engage', model: 'Pursuit Pro1 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.75"', priceHkd: 2050, power: 9.0, control: 8.8, spin: 9.2, forgiveness: 8.2, speed: 8.4, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '5.75 吋超長握把配 16mm 專利吸震核心，美製競技旗艦' },
  { id: 'engage-x2-elongated-16', brand: 'Engage', model: 'X2 Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.75"', priceHkd: 1950, power: 8.9, control: 9.0, spin: 9.2, forgiveness: 8.4, speed: 8.4, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '5.75 吋超長柄配 16mm 減震吸能核心，護手同時兼顧底線重抽' },
  { id: 'luzz-tornado-14', brand: 'Luzz', model: 'Tornado 14mm', shape: 'Elongated', coreMm: 14, weightG: 224, handleIn: '5.5"', priceHkd: 980, power: 9.1, control: 8.2, spin: 9.0, forgiveness: 8.2, speed: 8.8, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '香港高人氣 14mm 加長進攻拍，爽脆彈力底線抽殺極具威脅' },
  { id: 'rpm-friction-pro-elongated-16', brand: 'RPM', model: 'Friction Pro Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 1480, power: 9.0, control: 8.7, spin: 9.4, forgiveness: 8.3, speed: 8.4, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '主打高轉速摩擦咬球碳纖拍面，加長拍身底線上旋抽擊極具壓制力' },
  { id: 'everyday-ace-elongated-16', brand: 'Everyday', model: 'Ace Pro Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 226, handleIn: '5.5"', priceHkd: 1180, power: 8.8, control: 8.8, spin: 9.0, forgiveness: 8.4, speed: 8.4, feel: 'balanced', styleLook: 'pastel', armFriendly: true, tag: '簡約質感加長全能戰拍，5.5 吋長柄兼顧抽擊延伸與日常耐打' },
  { id: 'social-club-pro-elongated-16', brand: 'Social', model: 'Club Pro Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 225, handleIn: '5.5"', priceHkd: 1150, power: 8.7, control: 8.7, spin: 9.0, forgiveness: 8.4, speed: 8.5, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '潮玩配色加長進攻拍，225g 適中揮重令單雙打底線抽擊更順手' },
  { id: 'enhance-echo-elongated-16', brand: 'Enhance', model: 'Echo ArmorGrit+ Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.7"', priceHkd: 1680, power: 9.3, control: 8.7, spin: 9.5, forgiveness: 8.4, speed: 8.3, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '懸浮 MPP 泡棉空腔核心配嵌入式 ArmorGrit+ 表面，柔彈爆發力與超耐久旋轉兼備' },
  { id: 'enhance-mpp-turbo-elongated-16', brand: 'Enhance', model: 'MPP Turbo Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 225, handleIn: '5.7"', priceHkd: 860, power: 9.1, control: 8.6, spin: 9.2, forgiveness: 8.4, speed: 8.4, feel: 'pop', styleLook: 'stealth', armFriendly: true, tag: '千元內全泡棉加長重炮神拍！5.7 吋超長柄配高彈性 MPP 泡棉，底線抽殺爽彈有力' },
  { id: 'enhance-theorem-elongated-16', brand: 'Enhance', model: 'Theorem Pro Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 1380, power: 9.0, control: 8.8, spin: 9.2, forgiveness: 8.4, speed: 8.4, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '結構強化一體加長戰拍，穩定抗扭兼備紮實底線重抽威力' },
  { id: 'arronax-cyclone-t700-16', brand: 'Arronax', model: 'Cyclone T700 Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 226, handleIn: '5.5"', priceHkd: 760, power: 8.7, control: 8.6, spin: 8.9, forgiveness: 8.3, speed: 8.5, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '香港熱賣高性價比 T700 原碳纖加長拍，760 蚊內進攻超抵玩' },
  { id: 'honolulu-j7k-pro-16', brand: 'Honolulu Sword & Shield', model: 'J7K Pro 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 1580, power: 9.0, control: 8.8, spin: 9.3, forgiveness: 8.4, speed: 8.4, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '加長型 16mm 控攻戰拍，兼顧底線抽擊延伸感與細膩食波手感' },
  { id: 'friday-fever-16', brand: 'Friday', model: 'Fever Pro Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 226, handleIn: '5.5"', priceHkd: 980, power: 8.9, control: 8.6, spin: 9.1, forgiveness: 8.4, speed: 8.5, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '高人氣潮牌加長進攻旗艦，不到千元即可享受一體熱壓抽擊爆發力' },
  { id: 'ronbus-quanta-r1-16', brand: 'Ronbus', model: 'Quanta R1.16 Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 222, handleIn: '5.5"', priceHkd: 780, power: 8.8, control: 8.7, spin: 9.1, forgiveness: 8.4, speed: 8.8, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '780 蚊內超輕全泡棉加長拍，222g 揮速輕快且 5.5 吋長柄雙手反手順手' },
  { id: 'ronbus-r3-16', brand: 'Ronbus', model: 'R3.16 Pulsar Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 950, power: 8.9, control: 8.8, spin: 9.2, forgiveness: 8.4, speed: 8.3, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '千元內熱壓一體加長碳纖拍，底線重抽紮實穩定且旋轉咬球力強' },
  { id: 'neonic-force-16', brand: 'Neonic', model: 'Force Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 880, power: 9.0, control: 8.6, spin: 9.1, forgiveness: 8.3, speed: 8.3, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '北美高人氣高性價比熱壓加長拍，880 蚊內享受旗艦級底線抽擊爆發力' },
  { id: 'mark-onex-16', brand: 'Mark Pickleball', model: 'Mark OneX Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 1380, power: 9.0, control: 8.8, spin: 9.2, forgiveness: 8.4, speed: 8.4, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '克維拉混合碳纖加長旗艦，食波深且底線抽擊穿透力極強' },
  { id: 'apes-pro-line-energy-16', brand: 'Pickleball Apes', model: 'Pro Line Energy 16mm', shape: 'Elongated', coreMm: 16, weightG: 228, handleIn: '5.75"', priceHkd: 1580, power: 9.1, control: 8.8, spin: 9.4, forgiveness: 8.3, speed: 8.2, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '芳綸（Aramid）編織加長重炮，5.75 吋超長柄雙手反手旋轉極強' },
  { id: 'paddletek-phoenix-g6-14', brand: 'Paddletek', model: 'Phoenix G6 Elongated 14mm', shape: 'Elongated', coreMm: 14, weightG: 224, handleIn: '5.25"', priceHkd: 790, power: 8.7, control: 8.4, spin: 8.8, forgiveness: 8.2, speed: 8.6, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '美製高性價比加長快彈拍，790 蚊內出波爽脆有力適合進階練習' },
  { id: 'paddletek-honeyfoam-tkox-16', brand: 'Paddletek', model: 'Honeyfoam TKO-X 16mm', shape: 'Elongated', coreMm: 16, weightG: 230, handleIn: '5.75"', priceHkd: 2050, power: 9.4, control: 8.5, spin: 9.3, forgiveness: 8.1, speed: 8.0, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '蜂巢泡棉 16mm 加長重炮，5.75 吋超長柄雙手反手爆發力驚人' },
  { id: 'gearbox-pro-ultimate-16', brand: 'Gearbox', model: 'Pro Ultimate Elongated 16mm', shape: 'Elongated', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 2150, power: 8.8, control: 9.1, spin: 9.1, forgiveness: 8.4, speed: 8.4, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: 'SST 全碳管無蜂巢結構永不塌芯，16mm 柔順食波與精準重抽' },

  // ==========================================================================
  // B. 混合型 Hybrid (43 支)
  // ==========================================================================
  { id: 'joola-kosmos-pro-v-16', brand: 'JOOLA', model: 'Kosmos Pro V 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 2380, power: 8.9, control: 8.8, spin: 9.3, forgiveness: 8.6, speed: 8.5, feel: 'balanced', styleLook: 'vibrant', armFriendly: false, tag: '破風弧形拍頭混合型旗艦，兼顧重抽火力與寬容甜區' },
  { id: 'joola-hyperion-c2-16', brand: 'JOOLA', model: 'Hyperion C2 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 1880, power: 8.7, control: 8.9, spin: 9.2, forgiveness: 8.8, speed: 8.4, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '經典破風弧頂 16mm 全能戰拍，全碳纖包邊穩定控球' },
  { id: 'joola-ben-johns-blue-lightning', brand: 'JOOLA', model: 'Ben Johns Blue Lightning 14mm', shape: 'Hybrid', coreMm: 14, weightG: 224, handleIn: '5.25"', priceHkd: 780, power: 8.4, control: 8.7, spin: 8.7, forgiveness: 8.9, speed: 8.9, feel: 'pop', styleLook: 'vibrant', armFriendly: true, tag: '780 蚊內入門進階全能混合拍，玻璃纖維混編拍面輕鬆借力超易上手' },
  { id: 'selkirk-power-air-hybrid', brand: 'Selkirk', model: 'Vanguard Power Air Hybrid 14mm', shape: 'Hybrid', coreMm: 14, weightG: 224, handleIn: '5.35"', priceHkd: 1980, power: 9.1, control: 8.1, spin: 9.3, forgiveness: 8.3, speed: 9.3, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '無框破風混合進攻拍，揮速極快兼容易拉出強烈上旋' },
  { id: 'selkirk-slk-evo-hybrid-16', brand: 'Selkirk', model: 'SLK Evo Hybrid 2.0 16mm', shape: 'Hybrid', coreMm: 16, weightG: 222, handleIn: '5.25"', priceHkd: 850, power: 8.3, control: 9.0, spin: 8.9, forgiveness: 9.0, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '850 蚊內 Selkirk 混合型控攻拍，222g 輕快揮速兼顧吸震護手與寬容甜區' },
  { id: 'crbn-3x-16', brand: 'CRBN', model: 'CRBN 3X Power 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.25"', priceHkd: 1750, power: 9.0, control: 8.6, spin: 9.2, forgiveness: 8.6, speed: 8.4, feel: 'balanced', styleLook: 'stealth', armFriendly: false, tag: '一體熱壓混合進攻旗艦，16mm 厚芯兼顧重抽穿透力與寬容甜區' },
  { id: 'crbn-trufoam-3-16', brand: 'CRBN', model: 'TruFoam Genesis 3 16mm', shape: 'Hybrid', coreMm: 16, weightG: 226, handleIn: '5.35"', priceHkd: 1850, power: 8.9, control: 9.0, spin: 9.4, forgiveness: 8.9, speed: 8.7, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '全泡棉混合型旗艦，食波深且永不塌芯，攻守旋轉極度均衡' },
  { id: 'sixzero-dbd-16', brand: 'Six Zero', model: 'Double Black Diamond (DBD) 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 1480, power: 8.8, control: 9.0, spin: 9.3, forgiveness: 8.9, speed: 8.8, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '全球混合拍型標杆神拍，16mm 熱壓一體結構攻守旋轉極度均衡' },
  { id: 'sixzero-ruby-16', brand: 'Six Zero', model: 'Ruby 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 1650, power: 8.9, control: 9.1, spin: 9.5, forgiveness: 9.0, speed: 8.7, feel: 'soft', styleLook: 'vibrant', armFriendly: true, tag: '100% 紅色克維拉（Kevlar）拍面混合旗艦，食波深且旋轉咬球頂級' },
  { id: 'sixzero-coral-hybrid-16', brand: 'Six Zero', model: 'Coral Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 224, handleIn: '5.5"', priceHkd: 1580, power: 8.7, control: 9.2, spin: 9.3, forgiveness: 9.1, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '雙層複合拍面混合型控攻戰拍，224g 輕快揮速兼顧細膩控球' },
  { id: 'sixzero-black-opal-14', brand: 'Six Zero', model: 'Black Opal 14mm', shape: 'Hybrid', coreMm: 14, weightG: 227, handleIn: '5.5"', priceHkd: 1780, power: 9.5, control: 8.1, spin: 9.4, forgiveness: 8.1, speed: 8.7, feel: 'pop', styleLook: 'stealth', armFriendly: false, tag: '14mm 航太泡棉混合重炮拍，底線抽殺球速與旋轉爆發力極強' },
  { id: 'sixzero-infinity-dbd-16', brand: 'Six Zero', model: 'Infinity Edgeless DBD 16mm', shape: 'Hybrid', coreMm: 16, weightG: 224, handleIn: '5.5"', priceHkd: 1620, power: 8.6, control: 9.0, spin: 9.2, forgiveness: 8.7, speed: 9.2, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '無框破風版 DBD 混合戰拍，224g 網前快擋揮速更敏捷' },
  { id: 'franklin-c45-alw-14', brand: 'Franklin', model: 'C45 ALW Aurelius 14mm', shape: 'Hybrid', coreMm: 14, weightG: 221, handleIn: '5.3"', priceHkd: 1920, power: 9.1, control: 8.2, spin: 9.2, forgiveness: 8.7, speed: 9.5, feel: 'pop', styleLook: 'pastel', armFriendly: false, tag: '221g 超快揮速配 14mm 快彈拍芯，網前連環快擋快狠準' },
  { id: 'franklin-fs-tour-feather-14', brand: 'Franklin', model: 'FS Tour Featherweight 14mm', shape: 'Hybrid', coreMm: 14, weightG: 218, handleIn: '5.3"', priceHkd: 1220, power: 8.5, control: 8.6, spin: 8.9, forgiveness: 8.8, speed: 9.5, feel: 'pop', styleLook: 'pastel', armFriendly: true, tag: '218g 超輕量破風混合拍，手細或追求極速網前反應首選' },
  { id: 'vatic-vsol-tour-16', brand: 'Vatic Pro', model: 'V-SOL Tour 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 1150, power: 8.9, control: 8.9, spin: 9.2, forgiveness: 9.0, speed: 8.9, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '競技級全泡棉 16mm 混合拍，兼顧線性抽擊、吸震控球與長柄' },
  { id: 'vatic-vsol-pro-flash-16', brand: 'Vatic Pro', model: 'V-SOL Pro Flash 16mm', shape: 'Hybrid', coreMm: 16, weightG: 225, handleIn: '5.3"', priceHkd: 980, power: 8.8, control: 9.0, spin: 9.2, forgiveness: 9.1, speed: 9.0, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '千元內全泡棉混合競技拍，線性抽擊彈力與護手吸震兼備性價比極高' },
  { id: 'vatic-prism-flash-16', brand: 'Vatic Pro', model: 'Prism Flash 16mm', shape: 'Hybrid', coreMm: 16, weightG: 224, handleIn: '5.3"', priceHkd: 780, power: 8.0, control: 9.2, spin: 9.0, forgiveness: 9.2, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '全球公認入門進階混合神王，780 蚊內攻守兼備高容錯首選' },
  { id: 'vatic-oni-flash-16', brand: 'Vatic Pro', model: 'Oni Flash 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.3"', priceHkd: 1180, power: 8.9, control: 8.7, spin: 9.1, forgiveness: 8.9, speed: 8.9, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '雙層泡棉浮動核心 16mm 混合進攻拍，兼顧炸裂彈力與護手' },
  { id: 'vatic-saga-flash-16', brand: 'Vatic Pro', model: 'Saga Flash 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.3"', priceHkd: 1120, power: 8.7, control: 9.0, spin: 9.1, forgiveness: 9.1, speed: 8.9, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '柔和可控版進攻混合拍，既有充裕底線彈力又保留細膩放短手感' },
  { id: '11six24-hurache-jelly-hybrid-16', brand: '11SIX24', model: 'Hurache-X Jelly Bean Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 225, handleIn: '5.5"', priceHkd: 790, power: 8.2, control: 9.1, spin: 9.0, forgiveness: 9.1, speed: 8.9, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '790 蚊內長柄混合控攻神拍，柔和吸震高容錯兼顧雙手反手空間' },
  { id: '11six24-monarch-16', brand: '11SIX24', model: 'Monarch All Court 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 1080, power: 8.8, control: 8.8, spin: 9.0, forgiveness: 9.1, speed: 8.9, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '混合型 16mm 全能進攻拍，5.5 吋長柄配寬容甜區與充裕彈力' },
  { id: '11six24-vapor-allcourt-16', brand: '11SIX24', model: 'Vapor All Court 16mm', shape: 'Hybrid', coreMm: 16, weightG: 226, handleIn: '5.5"', priceHkd: 1180, power: 9.0, control: 8.9, spin: 9.2, forgiveness: 9.0, speed: 8.9, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '升級版混合拍王，兼顧加長拍進攻火力同寬版拍容錯率' },
  { id: 'bnb-loco-2-16', brand: 'Bread & Butter', model: 'Loco 2 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.3"', priceHkd: 1350, power: 8.9, control: 8.8, spin: 9.1, forgiveness: 9.0, speed: 8.9, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '高人氣 16mm 雙密度泡棉混合進攻神拍，兼顧穿透力與潮牌外型' },
  { id: 'proton-series-two-hybrid-15', brand: 'Proton', model: 'Series Two Hybrid 15mm', shape: 'Hybrid', coreMm: 15, weightG: 225, handleIn: '5.5"', priceHkd: 2150, power: 8.9, control: 9.0, spin: 9.5, forgiveness: 8.9, speed: 8.8, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '航太超粗糙表面混合旗艦，咬球旋轉頂級同時兼顧網前靈活度' },
  { id: 'engage-pursuit-pro1-hybrid-16', brand: 'Engage', model: 'Pursuit Pro1 Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 226, handleIn: '5.5"', priceHkd: 1980, power: 8.8, control: 9.0, spin: 9.2, forgiveness: 8.9, speed: 8.8, feel: 'soft', styleLook: 'vibrant', armFriendly: true, tag: '美製混合型吸震旗艦，護肘減震表現優秀兼備充裕反擊彈力' },
  { id: 'luzz-glider-16', brand: 'Luzz', model: 'Glider 16mm', shape: 'Hybrid', coreMm: 16, weightG: 224, handleIn: '5.5"', priceHkd: 1280, power: 8.2, control: 9.5, spin: 9.1, forgiveness: 9.4, speed: 9.1, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '16mm 柔順控球混合拍，網前搓軟波同卸力擋殺極度精準護手' },
  { id: 'luzz-pro-cannon-16', brand: 'Luzz', model: 'Pro Cannon 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 790, power: 9.0, control: 8.6, spin: 9.0, forgiveness: 8.8, speed: 8.8, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '香港高人氣 16mm 混合重炮拍，5.5 吋長柄配紮實彈力超抵玩' },
  { id: 'rpm-friction-pro-hybrid-16', brand: 'RPM', model: 'Friction Pro Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 225, handleIn: '5.5"', priceHkd: 1480, power: 8.8, control: 9.0, spin: 9.4, forgiveness: 8.9, speed: 8.9, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '破風混合輪廓配高摩擦咬球拍面，拉上旋吊球與網前變線俱佳' },
  { id: 'everyday-allcourt-hybrid-16', brand: 'Everyday', model: 'All-Court Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 224, handleIn: '5.4"', priceHkd: 1120, power: 8.5, control: 9.0, spin: 8.9, forgiveness: 9.0, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '清雅文青設計全能混合拍，224g 輕快好控日常打局最易適應' },
  { id: 'social-rally-hybrid-16', brand: 'Social', model: 'Rally Pro Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 224, handleIn: '5.4"', priceHkd: 1150, power: 8.6, control: 8.9, spin: 9.0, forgiveness: 9.0, speed: 8.9, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '亮眼雙色設計混合全能拍，兼顧高顏值與攻守均衡實戰手感' },
  { id: 'enhance-echo-hybrid-16', brand: 'Enhance', model: 'Echo ArmorGrit+ Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 226, handleIn: '5.5"', priceHkd: 1680, power: 9.1, control: 9.0, spin: 9.5, forgiveness: 8.9, speed: 8.8, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '平頂混合型懸浮泡棉旗艦，嵌入式 ArmorGrit+ 表面兼具加長延伸感與寬容甜區' },
  { id: 'enhance-epp-turbo-hybrid-16', brand: 'Enhance', model: 'EPP Turbo Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 225, handleIn: '5.7"', priceHkd: 860, power: 8.9, control: 8.9, spin: 9.2, forgiveness: 9.0, speed: 8.9, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '千元內全泡棉混合全能神拍！5.7 吋長柄配穩定 EPP 泡棉核心，甜區寬大攻守兼備' },
  { id: 'enhance-banger-edgeless-14', brand: 'Enhance', model: 'The Banger Edgeless Hybrid 14mm', shape: 'Hybrid', coreMm: 14, weightG: 220, handleIn: '5.4"', priceHkd: 690, power: 8.8, control: 8.5, spin: 9.0, forgiveness: 8.7, speed: 9.4, feel: 'pop', styleLook: 'stealth', armFriendly: false, tag: '690 蚊內無框破風混合快手拍！220g 超低揮重網前快擋轉向極靈活' },
  { id: 'enhance-duo-hybrid-16', brand: 'Enhance', model: 'Duo Carbon Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 225, handleIn: '5.5"', priceHkd: 1320, power: 8.8, control: 8.9, spin: 9.1, forgiveness: 8.9, speed: 8.8, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '雙層複合碳纖混合戰拍，發力線性穩定且網前過渡手感細膩' },
  { id: 'arronax-ace-aero-hybrid-16', brand: 'Arronax', model: 'Ace Aero Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 224, handleIn: '5.4"', priceHkd: 780, power: 8.5, control: 8.9, spin: 8.9, forgiveness: 9.0, speed: 9.0, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '香港波友高性價比混合拍，破風拍頭揮速流暢780蚊內極抵玩' },
  { id: 'honolulu-j2cr-16', brand: 'Honolulu Sword & Shield', model: 'J2CR 16mm', shape: 'Hybrid', coreMm: 16, weightG: 224, handleIn: '5.5"', priceHkd: 1550, power: 8.6, control: 9.3, spin: 9.4, forgiveness: 9.2, speed: 9.1, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '混合拍型全能王者，224g 輕快揮速配全泡棉 16mm 核心全能頂班' },
  { id: 'honolulu-j2ti-hybrid-16', brand: 'Honolulu Sword & Shield', model: 'J2Ti+ Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 225, handleIn: '5.5"', priceHkd: 1520, power: 8.7, control: 9.2, spin: 9.3, forgiveness: 9.2, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '鈦絲碳纖混合拍，食波柔和、容錯極高同時保留充裕進攻彈力' },
  { id: 'friday-challenger-16', brand: 'Friday', model: 'Challenger Carbon Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 225, handleIn: '5.4"', priceHkd: 850, power: 8.6, control: 8.8, spin: 9.0, forgiveness: 8.9, speed: 8.9, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '高顏值原碳纖熱壓混合拍，850 蚊內享受全能攻守平衡表現' },
  { id: 'ronbus-r1-16', brand: 'Ronbus', model: 'R1.16 Aero Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 224, handleIn: '5.5"', priceHkd: 890, power: 8.5, control: 9.1, spin: 9.2, forgiveness: 9.0, speed: 9.0, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '破風弧頂 T700 原碳纖混合拍，890 蚊內揮速流暢兼備細膩控球手感' },
  { id: 'neonic-flow-16', brand: 'Neonic', model: 'Flow Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 225, handleIn: '5.5"', priceHkd: 880, power: 8.8, control: 9.0, spin: 9.1, forgiveness: 9.0, speed: 8.9, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '千元內混合型全能黑馬！破風弧形拍頭配 16mm 熱壓厚芯，攻守旋轉極度均衡' },
  { id: 'mark-kinetic-hybrid-16', brand: 'Mark Pickleball', model: 'Mark Kinetic Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 225, handleIn: '5.5"', priceHkd: 1350, power: 8.8, control: 9.0, spin: 9.2, forgiveness: 9.0, speed: 8.9, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '克維拉碳纖混編混合戰拍，兼顧高旋轉咬球與寬容甜區' },
  { id: 'apes-pulse-s-16', brand: 'Pickleball Apes', model: 'Pulse S Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 226, handleIn: '5.5"', priceHkd: 1580, power: 8.9, control: 9.1, spin: 9.3, forgiveness: 9.0, speed: 8.9, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '芳綸混編混合型旗艦，食波極深、甜區寬大且抽擊穩定' },
  { id: 'gearbox-gx2-power-hybrid-16', brand: 'Gearbox', model: 'GX2 Power Hybrid 16mm', shape: 'Hybrid', coreMm: 16, weightG: 227, handleIn: '5.5"', priceHkd: 1980, power: 9.0, control: 8.8, spin: 9.0, forgiveness: 8.8, speed: 8.6, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '新一代 16mm 混合型碳管重炮全能拍，永不塌芯高耐用度' },

  // ==========================================================================
  // C. 標準型 Standard (43 支 — 經典 16"×8" 黃金比例、甜區正中、平衡全能)
  // ==========================================================================
  { id: 'selkirk-vanguard-control-epic', brand: 'Selkirk', model: 'Vanguard Control Epic 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 1780, power: 8.0, control: 9.5, spin: 9.1, forgiveness: 9.2, speed: 9.0, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '經典標準型拍框配原碳纖與 16mm 厚芯，網前搓波手感極致細膩' },
  { id: 'selkirk-luxx-control-air-16', brand: 'Selkirk', model: 'LUXX Control Air Epic 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 2180, power: 7.8, control: 9.6, spin: 9.0, forgiveness: 9.2, speed: 9.1, feel: 'soft', styleLook: 'vibrant', armFriendly: true, tag: '標準比例頂級控球神拍，破風開孔配 16mm 厚芯網前卸力精準' },
  { id: 'selkirk-amped-pro-epic-16', brand: 'Selkirk', model: 'Amped Pro Air Epic 16mm', shape: 'Standard', coreMm: 16, weightG: 225, handleIn: '5.25"', priceHkd: 1650, power: 8.4, control: 9.2, spin: 9.0, forgiveness: 9.1, speed: 8.9, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '經典標準型破風吸震拍，甜區正中易控且非常保護手肘關節' },
  { id: 'selkirk-slk-evo-control-xl', brand: 'Selkirk', model: 'SLK Evo Control 2.0 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 850, power: 8.1, control: 9.2, spin: 8.9, forgiveness: 9.1, speed: 9.0, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '850 蚊內 16mm 控球厚芯標準拍，甜區正中紮實，網前搓波卸力極順手' },
  { id: 'selkirk-slk-latitude-2', brand: 'Selkirk', model: 'SLK Latitude 2.0 Standard 13mm', shape: 'Standard', coreMm: 13, weightG: 221, handleIn: '5.25"', priceHkd: 680, power: 8.2, control: 8.9, spin: 8.6, forgiveness: 9.1, speed: 9.1, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '680 蚊內國際大牌經典標準拍，221g 輕巧易揮，新手入門進階穩陣之選' },
  { id: 'joola-radius-cgs-14', brand: 'JOOLA', model: 'Radius CGS 14mm', shape: 'Standard', coreMm: 14, weightG: 221, handleIn: '5.0"', priceHkd: 1380, power: 8.3, control: 9.0, spin: 9.2, forgiveness: 9.0, speed: 9.3, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '乒乓球拍靈感標準圓弧拍型，221g 手腕轉向極快搓拉俱佳' },
  { id: 'joola-solaire-cfs-14', brand: 'JOOLA', model: 'Solaire CFS 14mm', shape: 'Standard', coreMm: 14, weightG: 224, handleIn: '5.25"', priceHkd: 1480, power: 8.5, control: 8.9, spin: 9.1, forgiveness: 8.9, speed: 9.0, feel: 'balanced', styleLook: 'pastel', armFriendly: true, tag: '經典標準拍框配碳纖摩擦拍面，攻守平衡最易建立穩定擊球節奏' },
  { id: 'joola-essentials-12', brand: 'JOOLA', model: 'Essentials Standard 12mm', shape: 'Standard', coreMm: 12, weightG: 224, handleIn: '4.75"', priceHkd: 650, power: 8.2, control: 8.8, spin: 8.6, forgiveness: 9.0, speed: 9.0, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '650 蚊內 JOOLA 入門經典拍，寬容正中甜區配輕鬆回彈，休閒打局超抵玩' },
  { id: 'joola-journey-12', brand: 'JOOLA', model: 'Journey Standard 12mm', shape: 'Standard', coreMm: 12, weightG: 221, handleIn: '5.0"', priceHkd: 620, power: 8.1, control: 8.8, spin: 8.6, forgiveness: 9.1, speed: 9.2, feel: 'balanced', styleLook: 'pastel', armFriendly: true, tag: '620 蚊內輕巧標準全能拍，清雅撞色設計兼顧靈活手速與穩定過網' },
  { id: 'crbn-3-classic-16', brand: 'CRBN', model: 'CRBN 3 Classic 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 1380, power: 8.2, control: 9.3, spin: 9.0, forgiveness: 9.1, speed: 8.9, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '純黑經典標準型控球拍，甜區正中紮實，控落點極之穩陣' },
  { id: 'crbn-trufoam-1-16', brand: 'CRBN', model: 'TruFoam Genesis 1 Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 225, handleIn: '5.25"', priceHkd: 1850, power: 8.6, control: 9.2, spin: 9.3, forgiveness: 9.1, speed: 8.9, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '全泡棉標準型競技戰拍，永不塌芯兼備正中甜點與超長食波感' },
  { id: 'sixzero-quartz-15', brand: 'Six Zero', model: 'Quartz 15mm', shape: 'Standard', coreMm: 15, weightG: 221, handleIn: '5.0"', priceHkd: 820, power: 8.0, control: 9.1, spin: 8.9, forgiveness: 9.1, speed: 9.1, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '820 蚊內標準型高性價比原碳纖拍，輕巧易上手粉嫩配色耐看' },
  { id: 'franklin-jet-carbon-16', brand: 'Franklin', model: 'Pro Carbon Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.0"', priceHkd: 980, power: 8.1, control: 9.0, spin: 8.8, forgiveness: 9.0, speed: 8.9, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '經典標準比例 16mm 碳纖拍，重心平衡好控適合進階穩定練習' },
  { id: 'franklin-aura-standard-16', brand: 'Franklin', model: 'Aura All-Court Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 222, handleIn: '5.125"', priceHkd: 1120, power: 8.2, control: 9.1, spin: 8.9, forgiveness: 9.1, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '222g 輕巧標準型全能拍，甜區位置正中易找，雙打網前順手' },
  { id: 'franklin-pilot-poly-13', brand: 'Franklin', model: 'Pilot Polypropylene Standard 13mm', shape: 'Standard', coreMm: 13, weightG: 221, handleIn: '5.0"', priceHkd: 520, power: 8.0, control: 8.8, spin: 8.5, forgiveness: 9.0, speed: 9.1, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '520 蚊內高性價比入門標準拍，輕盈好控適合初學波友掌握基本對拉' },
  { id: 'vatic-prism-standard-16', brand: 'Vatic Pro', model: 'Prism Classic Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.125"', priceHkd: 780, power: 8.0, control: 9.3, spin: 9.0, forgiveness: 9.2, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '780 蚊內標準比例控球拍，吸震柔和、放短波與對拉極度穩定' },
  { id: 'vatic-saga-standard-16', brand: 'Vatic Pro', model: 'Saga Classic Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 225, handleIn: '5.25"', priceHkd: 1120, power: 8.5, control: 9.1, spin: 9.1, forgiveness: 9.1, speed: 8.9, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '標準比例全能進攻拍，兼顧正中甜區穩定度與充裕底線反擊彈力' },
  { id: '11six24-monarch-jelly-16', brand: '11SIX24', model: 'Monarch Jelly Bean Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 222, handleIn: '5.25"', priceHkd: 790, power: 8.0, control: 9.2, spin: 8.9, forgiveness: 9.2, speed: 9.1, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '790 蚊內超抵玩標準型神拍，手感柔和護手且攻守轉換極平衡' },
  { id: '11six24-vapor-jelly-16', brand: '11SIX24', model: 'Vapor Jelly Bean Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 850, power: 8.2, control: 9.2, spin: 9.0, forgiveness: 9.2, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '經典標準比例升級版，高容錯正中甜區幫助波友穩定提升勝率' },
  { id: 'bnb-drip-16', brand: 'Bread & Butter', model: 'Drip Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 225, handleIn: '5.25"', priceHkd: 1320, power: 8.5, control: 9.1, spin: 9.1, forgiveness: 9.1, speed: 8.9, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '潮牌標準比例全能戰拍，甜區正中紮實且網前變線反應靈敏' },
  { id: 'proton-series-one-square-15', brand: 'Proton', model: 'Series One Type A Square 15mm', shape: 'Standard', coreMm: 15, weightG: 225, handleIn: '5.25"', priceHkd: 2150, power: 8.7, control: 9.2, spin: 9.5, forgiveness: 9.1, speed: 8.9, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '經典方正標準拍面配航太超粗糙表層，正中甜點咬球旋轉極致' },
  { id: 'engage-encore-pro-16', brand: 'Engage', model: 'Encore Pro Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.0"', priceHkd: 1480, power: 8.2, control: 9.3, spin: 8.9, forgiveness: 9.2, speed: 9.0, feel: 'soft', styleLook: 'vibrant', armFriendly: true, tag: '美製經典標準控球拍，軟彈吸震核心非常適合網前細膩搓波' },
  { id: 'engage-poach-icon-16', brand: 'Engage', model: 'Poach Icon Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.0"', priceHkd: 1580, power: 8.4, control: 9.2, spin: 9.0, forgiveness: 9.1, speed: 9.0, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '雙打網前攔截利器，標準黃金比例揮拍重心極平衡' },
  { id: 'luzz-control-classic-16', brand: 'Luzz', model: 'Control Classic Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 890, power: 8.2, control: 9.2, spin: 9.0, forgiveness: 9.1, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: 'Luzz 標準型控球戰拍，甜區正中好找且 890 蚊內性價比極高' },
  { id: 'luzz-fusion-standard-16', brand: 'Luzz', model: 'Fusion All-Court Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 225, handleIn: '5.25"', priceHkd: 1150, power: 8.6, control: 9.1, spin: 9.1, forgiveness: 9.1, speed: 8.9, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '熱壓一體標準型全能拍，底線抽擊與網前截擊表現平均無短板' },
  { id: 'rpm-control-core-16', brand: 'RPM', model: 'Control Core Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 1380, power: 8.4, control: 9.2, spin: 9.3, forgiveness: 9.1, speed: 9.0, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '高摩擦咬球拍面配標準平衡拍框，控球落點精準兼備強烈旋轉' },
  { id: 'rpm-allcourt-standard-14', brand: 'RPM', model: 'All-Court Standard 14mm', shape: 'Standard', coreMm: 14, weightG: 222, handleIn: '5.25"', priceHkd: 1380, power: 8.7, control: 8.7, spin: 9.3, forgiveness: 8.8, speed: 9.2, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '14mm 快彈標準型全能拍，出波爽脆且正中甜區容易發力' },
  { id: 'everyday-classic-standard-16', brand: 'Everyday', model: 'Classic Everyday Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 223, handleIn: '5.25"', priceHkd: 980, power: 8.2, control: 9.1, spin: 8.9, forgiveness: 9.1, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: 'Everyday 主打入門至進階標準全能拍，清雅外型日常打波百搭順手' },
  { id: 'everyday-studio-standard-14', brand: 'Everyday', model: 'Studio Pop Standard 14mm', shape: 'Standard', coreMm: 14, weightG: 221, handleIn: '5.25"', priceHkd: 1050, power: 8.6, control: 8.7, spin: 8.9, forgiveness: 8.9, speed: 9.2, feel: 'pop', styleLook: 'pastel', armFriendly: true, tag: '221g 輕巧快彈標準拍，輕鬆借力適合追求爽脆手感嘅波友' },
  { id: 'social-court-classic-16', brand: 'Social', model: 'Court Classic Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 1080, power: 8.3, control: 9.1, spin: 8.9, forgiveness: 9.1, speed: 9.0, feel: 'soft', styleLook: 'vibrant', armFriendly: true, tag: '經典標準比例配時尚撞色塗裝，攻守平衡好上手極具話題性' },
  { id: 'social-vibe-standard-14', brand: 'Social', model: 'Vibe Speed Standard 14mm', shape: 'Standard', coreMm: 14, weightG: 221, handleIn: '5.25"', priceHkd: 1120, power: 8.6, control: 8.7, spin: 9.0, forgiveness: 8.9, speed: 9.3, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '221g 輕量快彈標準拍，網前雙打連環快擋節奏明快' },
  { id: 'enhance-sweetspot-pro-16', brand: 'Enhance', model: 'SweetSpot Pro Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 222, handleIn: '5.25"', priceHkd: 650, power: 8.0, control: 9.3, spin: 8.8, forgiveness: 9.3, speed: 9.1, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '650 蚊內高容錯控球神拍！正中超大甜區與柔和吸震手感，新手與雙打控場首選' },
  { id: 'enhance-sweetspot-team-16', brand: 'Enhance', model: 'SweetSpot Team Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 221, handleIn: '5.25"', priceHkd: 560, power: 7.9, control: 9.1, spin: 8.7, forgiveness: 9.2, speed: 9.1, feel: 'soft', styleLook: 'vibrant', armFriendly: true, tag: '560 蚊內超抵玩入門全能拍，輕巧平衡好控，零門檻建立擊球信心' },
  { id: 'enhance-prime-standard-16', brand: 'Enhance', model: 'Prime Control Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 1250, power: 8.4, control: 9.2, spin: 9.0, forgiveness: 9.1, speed: 9.0, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '高穩定度標準型碳纖戰拍，強化拍框抗扭力令正中甜區更紮實' },
  { id: 'enhance-core-standard-14', brand: 'Enhance', model: 'Core Response Standard 14mm', shape: 'Standard', coreMm: 14, weightG: 222, handleIn: '5.25"', priceHkd: 1250, power: 8.7, control: 8.7, spin: 9.0, forgiveness: 8.9, speed: 9.2, feel: 'pop', styleLook: 'stealth', armFriendly: false, tag: '14mm 高回饋標準型進攻拍，適合喜歡清脆手感與快速反擊波友' },
  { id: 'arronax-performance-standard-16', brand: 'Arronax', model: 'Performance Classic Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 720, power: 8.2, control: 9.0, spin: 8.8, forgiveness: 9.1, speed: 9.0, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '香港新手進階熱選標準型原碳纖拍，720 蚊內性價比極高' },
  { id: 'arronax-swift-standard-14', brand: 'Arronax', model: 'Swift Carbon Standard 14mm', shape: 'Standard', coreMm: 14, weightG: 221, handleIn: '5.25"', priceHkd: 750, power: 8.5, control: 8.6, spin: 8.8, forgiveness: 8.9, speed: 9.2, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '221g 輕巧爽彈標準拍，750 蚊內輕鬆享受快節奏網前對攻' },
  { id: 'honolulu-j3k-standard-16', brand: 'Honolulu Sword & Shield', model: 'J3K Classic Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 1520, power: 8.5, control: 9.3, spin: 9.3, forgiveness: 9.2, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: 'Honolulu 經典標準比例旗艦，食波極深、甜區正中控球一流' },
  { id: 'friday-original-16', brand: 'Friday', model: 'Original Thermoformed Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 780, power: 8.4, control: 9.0, spin: 8.9, forgiveness: 9.1, speed: 9.0, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '風靡北美與香港嘅原碳纖熱壓標準拍，780 蚊內全能超抵玩' },
  { id: 'mark-one-16', brand: 'Mark Pickleball', model: 'Mark One Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 225, handleIn: '5.25"', priceHkd: 1280, power: 8.6, control: 9.1, spin: 9.2, forgiveness: 9.1, speed: 9.0, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: 'Mark 成名標準比例克維拉混編拍，正中甜區穩定度極高' },
  { id: 'apes-harmony-standard-16', brand: 'Pickleball Apes', model: 'Harmony Standard 16mm', shape: 'Standard', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 1480, power: 8.4, control: 9.3, spin: 9.2, forgiveness: 9.2, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '芳綸纖維標準控球旗艦，柔和減震護手同時保持細膩落點控制' },
  { id: 'paddletek-bantam-exl-13', brand: 'Paddletek', model: 'Bantam EX-L Standard 13mm', shape: 'Standard', coreMm: 13, weightG: 224, handleIn: '5.0"', priceHkd: 850, power: 8.6, control: 8.8, spin: 8.8, forgiveness: 9.0, speed: 9.0, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '美製經典標準比例全能拍，850 蚊內兼顧正中甜點穩定度與清脆回饋' },
  { id: 'diadem-hero-standard-14', brand: 'Diadem', model: 'Hero Standard 14mm', shape: 'Standard', coreMm: 14, weightG: 222, handleIn: '5.0"', priceHkd: 690, power: 8.2, control: 8.9, spin: 8.7, forgiveness: 9.1, speed: 9.1, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '690 蚊內美國品牌標準全能拍，222g 輕快揮速與平衡重心令雙打轉向輕鬆' },

  // ==========================================================================
  // D. 寬版型 Widebody (43 支 — 超大好打甜區、最高容錯率、網前轉向極靈活)
  // ==========================================================================
  { id: 'joola-scorpeus-pro-v-14', brand: 'JOOLA', model: 'Scorpeus Pro V 14mm', shape: 'Widebody', coreMm: 14, weightG: 221, handleIn: '5.25"', priceHkd: 2380, power: 8.9, control: 8.3, spin: 9.1, forgiveness: 9.2, speed: 9.5, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '221g 輕快寬版配 14mm 快彈芯，網前快擋手速頂尖' },
  { id: 'joola-scorpeus-pro-v-16', brand: 'JOOLA', model: 'Scorpeus Pro V 16mm', shape: 'Widebody', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 2380, power: 8.5, control: 9.1, spin: 9.2, forgiveness: 9.5, speed: 9.2, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '16mm 控球版寬版旗艦，超大好打甜區兼顧網前卸力擋殺' },
  { id: 'joola-rally-tl-wide-12', brand: 'JOOLA', model: 'Rally TL Widebody 12mm', shape: 'Widebody', coreMm: 12, weightG: 221, handleIn: '4.75"', priceHkd: 590, power: 8.0, control: 8.9, spin: 8.5, forgiveness: 9.4, speed: 9.2, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '590 蚊內寬版大甜區入門拍，成塊拍面容錯率極高，雙打網前輕鬆擋過網' },
  { id: 'selkirk-luxx-control-air-s2', brand: 'Selkirk', model: 'LUXX Control Air S2 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '4.5"', priceHkd: 2180, power: 7.7, control: 9.7, spin: 9.0, forgiveness: 9.7, speed: 9.3, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '極致大甜區寬版控球王，221g 輕巧零門檻減震護手' },
  { id: 'selkirk-slk-halo-max-16', brand: 'Selkirk', model: 'SLK Halo Control Max 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '4.85"', priceHkd: 1180, power: 7.9, control: 9.3, spin: 8.9, forgiveness: 9.5, speed: 9.1, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '高性價比 16mm 寬版控球拍，成塊拍面都好打極適合雙打' },
  { id: 'selkirk-slk-omega-max-14', brand: 'Selkirk', model: 'SLK Omega Max 14mm', shape: 'Widebody', coreMm: 14, weightG: 221, handleIn: '4.85"', priceHkd: 1280, power: 8.5, control: 8.8, spin: 9.0, forgiveness: 9.3, speed: 9.3, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '221g 輕快寬版快彈拍，大甜區兼備爽脆出波與網前搶攻速度' },
  { id: 'selkirk-slk-neo-widebody', brand: 'Selkirk', model: 'SLK Neo 2.0 Widebody 13mm', shape: 'Widebody', coreMm: 13, weightG: 218, handleIn: '4.85"', priceHkd: 580, power: 7.8, control: 9.0, spin: 8.5, forgiveness: 9.4, speed: 9.3, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '580 蚊內 218g 超輕量寬版入門拍，成塊拍面都好打完全唔會手攰' },
  { id: 'crbn-2-classic-16', brand: 'CRBN', model: 'CRBN 2 Classic 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '4.75"', priceHkd: 1380, power: 7.5, control: 9.4, spin: 8.8, forgiveness: 9.6, speed: 9.2, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '221g 經典 16mm 寬版控球神拍，成塊拍面都好打穩如泰山' },
  { id: 'crbn-2x-16', brand: 'CRBN', model: 'CRBN 2X Power 16mm', shape: 'Widebody', coreMm: 16, weightG: 224, handleIn: '5.0"', priceHkd: 1750, power: 8.7, control: 9.0, spin: 9.2, forgiveness: 9.4, speed: 9.1, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '一體熱壓寬版進攻控球旗艦，既有大甜區又具備紮實反擊彈力' },
  { id: 'crbn-trufoam-2-14', brand: 'CRBN', model: 'TruFoam Genesis 2 14mm', shape: 'Widebody', coreMm: 14, weightG: 224, handleIn: '5.0"', priceHkd: 1850, power: 8.9, control: 8.7, spin: 9.3, forgiveness: 9.3, speed: 9.3, feel: 'pop', styleLook: 'stealth', armFriendly: true, tag: '全泡棉寬版快彈旗艦，網前快擋手速與強烈上旋兼備' },
  { id: 'sixzero-coral-widebody-16', brand: 'Six Zero', model: 'Coral Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '5.3"', priceHkd: 1580, power: 8.4, control: 9.4, spin: 9.2, forgiveness: 9.6, speed: 9.3, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '221g 輕巧寬版雙層複合控球拍，超大好打甜區極易上手' },
  { id: 'sixzero-sapphire-16', brand: 'Six Zero', model: 'Sapphire 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '5.25"', priceHkd: 880, power: 7.9, control: 9.2, spin: 8.8, forgiveness: 9.5, speed: 9.2, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '高性價比 16mm 寬版神拍，880 蚊內超好控易上手' },
  { id: 'franklin-fs-tour-tempo-16', brand: 'Franklin', model: 'FS Tour Tempo 16mm', shape: 'Widebody', coreMm: 16, weightG: 224, handleIn: '5.0"', priceHkd: 1220, power: 7.9, control: 9.2, spin: 8.8, forgiveness: 9.3, speed: 8.9, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '16mm 寬版競技系列，成塊拍面都好打穩定控球高性價比' },
  { id: 'franklin-fs-tour-tempo-14', brand: 'Franklin', model: 'FS Tour Tempo 14mm', shape: 'Widebody', coreMm: 14, weightG: 221, handleIn: '5.0"', priceHkd: 1220, power: 8.5, control: 8.7, spin: 8.9, forgiveness: 9.2, speed: 9.3, feel: 'pop', styleLook: 'pastel', armFriendly: false, tag: '14mm 爽彈寬版競技拍，網前雙打快速平抽擋殺反應極快' },
  { id: 'franklin-activ-select-wide', brand: 'Franklin', model: 'Activ Select Widebody 13mm', shape: 'Widebody', coreMm: 13, weightG: 221, handleIn: '4.75"', priceHkd: 550, power: 7.9, control: 9.0, spin: 8.5, forgiveness: 9.4, speed: 9.2, feel: 'soft', styleLook: 'vibrant', armFriendly: true, tag: '550 蚊內高性價比寬版控球拍，輕巧好控大幅減少初學打框失誤' },
  { id: 'vatic-prism-bloom-16', brand: 'Vatic Pro', model: 'Prism Bloom 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '5.3"', priceHkd: 780, power: 7.8, control: 9.4, spin: 9.0, forgiveness: 9.6, speed: 9.3, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '221g 寬版控球神王！罕有 5.3 吋長柄配超大甜區，780 蚊內無敵' },
  { id: 'vatic-prism-bloom-14', brand: 'Vatic Pro', model: 'Prism Bloom 14mm', shape: 'Widebody', coreMm: 14, weightG: 220, handleIn: '5.3"', priceHkd: 780, power: 8.4, control: 8.9, spin: 9.0, forgiveness: 9.4, speed: 9.5, feel: 'pop', styleLook: 'pastel', armFriendly: true, tag: '780 蚊內快彈版寬版神拍，220g 超輕揮重配 5.3 吋長柄，網前手速極快' },
  { id: 'vatic-vsol-bloom-16', brand: 'Vatic Pro', model: 'V-SOL Pro Bloom 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '5.3"', priceHkd: 1150, power: 8.4, control: 9.3, spin: 9.1, forgiveness: 9.5, speed: 9.3, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '全泡棉 16mm 寬版競技拍，吸震護手同時保留充裕反擊彈力' },
  { id: '11six24-jelly-bean-16', brand: '11SIX24', model: 'Pegasus Jelly Bean 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '5.3"', priceHkd: 790, power: 7.9, control: 9.2, spin: 8.8, forgiveness: 9.6, speed: 9.2, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '221g 輕巧 16mm 寬版神拍，成塊拍面都好打零門檻超抵玩' },
  { id: '11six24-pegasus-alpha1-wide-16', brand: '11SIX24', model: 'Pegasus Alpha1 Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 223, handleIn: '5.3"', priceHkd: 980, power: 8.5, control: 9.2, spin: 9.1, forgiveness: 9.5, speed: 9.2, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '千元內全泡棉寬版進攻控球拍，超大甜區配充裕反擊彈力雙打神兵' },
  { id: '11six24-pegasus-allcourt-16', brand: '11SIX24', model: 'Pegasus All-Court 16mm', shape: 'Widebody', coreMm: 16, weightG: 224, handleIn: '5.3"', priceHkd: 1080, power: 8.5, control: 9.1, spin: 9.0, forgiveness: 9.5, speed: 9.1, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '寬版全能進攻拍，兼顧超大好打甜區與充裕網前反擊彈力' },
  { id: 'bnb-fat-boy-16', brand: 'Bread & Butter', model: 'Fat Boy 16mm', shape: 'Widebody', coreMm: 16, weightG: 227, handleIn: '5.3"', priceHkd: 1450, power: 8.5, control: 9.2, spin: 9.1, forgiveness: 9.6, speed: 9.0, feel: 'soft', styleLook: 'vibrant', armFriendly: true, tag: '全球大熱潮牌寬版神拍！極高抗扭穩定度與超大甜區，擋重殺穩如泰山' },
  { id: 'proton-series-one-widebody-15', brand: 'Proton', model: 'Series One Type A Widebody 15mm', shape: 'Widebody', coreMm: 15, weightG: 224, handleIn: '5.25"', priceHkd: 2150, power: 8.7, control: 9.2, spin: 9.5, forgiveness: 9.4, speed: 9.1, feel: 'balanced', styleLook: 'stealth', armFriendly: true, tag: '224g 航太超粗糙寬版咬球控球拍，大甜區配頂級上旋摩擦表現' },
  { id: 'engage-pursuit-pro-ex-16', brand: 'Engage', model: 'Pursuit Pro EX 16mm', shape: 'Widebody', coreMm: 16, weightG: 224, handleIn: '5.0"', priceHkd: 1980, power: 8.0, control: 9.4, spin: 9.0, forgiveness: 9.6, speed: 9.0, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '224g 輕量 16mm 寬版控球旗艦，成塊拍面都好打擋重波穩陣' },
  { id: 'luzz-aero-wide-16', brand: 'Luzz', model: 'Aero Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '5.25"', priceHkd: 950, power: 8.1, control: 9.3, spin: 8.9, forgiveness: 9.5, speed: 9.3, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '221g 輕巧寬版控球拍，超大甜區大幅減少打偏失誤極適合雙打' },
  { id: 'luzz-cloud-soft-wide-16', brand: 'Luzz', model: 'Cloud Soft Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 220, handleIn: '5.25"', priceHkd: 680, power: 7.9, control: 9.2, spin: 8.7, forgiveness: 9.5, speed: 9.3, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '680 蚊內 220g 超輕柔順寬版拍，吸震護手且甜區超大雙打零門檻首選' },
  { id: 'rpm-widebody-16', brand: 'RPM', model: 'Friction Pro Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 222, handleIn: '5.25"', priceHkd: 1450, power: 8.4, control: 9.3, spin: 9.4, forgiveness: 9.5, speed: 9.2, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '寬版大甜區配高摩擦咬球表層，網前放短波與拉旋轉吊球極佳' },
  { id: 'everyday-sweetspot-wide-16', brand: 'Everyday', model: 'Sweetspot Max Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 220, handleIn: '5.125"', priceHkd: 980, power: 7.9, control: 9.3, spin: 8.8, forgiveness: 9.6, speed: 9.3, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '220g 超輕量寬版入門進階神拍，成塊拍面都好打完全唔易手攰' },
  { id: 'social-chill-widebody-16', brand: 'Social', model: 'Chill & Dink Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '5.125"', priceHkd: 1050, power: 8.0, control: 9.3, spin: 8.9, forgiveness: 9.5, speed: 9.2, feel: 'soft', styleLook: 'vibrant', armFriendly: true, tag: '高顏值寬版控球拍，大甜區容錯率高，休閒同競技雙打都輕鬆駕馭' },
  { id: 'enhance-echo-widebody-16', brand: 'Enhance', model: 'Echo ArmorGrit+ Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 224, handleIn: '5.3"', priceHkd: 1680, power: 8.8, control: 9.3, spin: 9.5, forgiveness: 9.6, speed: 9.2, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '寬版懸浮泡棉核心配嵌入式 ArmorGrit+ 表面，超大甜區兼備爆炸反擊與頂級旋轉' },
  { id: 'enhance-mpp-turbo-widebody-16', brand: 'Enhance', model: 'MPP Turbo Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 223, handleIn: '5.3"', priceHkd: 860, power: 8.6, control: 9.2, spin: 9.2, forgiveness: 9.5, speed: 9.2, feel: 'pop', styleLook: 'stealth', armFriendly: true, tag: '千元內全泡棉寬版神拍！223g 輕快揮速配超大好打甜區，網前快擋反擊極具威力' },
  { id: 'enhance-shield-widebody-16', brand: 'Enhance', model: 'Shield Pro Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 223, handleIn: '5.25"', priceHkd: 1280, power: 8.3, control: 9.3, spin: 9.0, forgiveness: 9.6, speed: 9.2, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '防禦護盾級抗扭寬版拍，面對對手重殺時拍面極穩唔易震歪' },
  { id: 'arronax-guardian-widebody-16', brand: 'Arronax', model: 'Guardian Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '5.125"', priceHkd: 720, power: 7.9, control: 9.2, spin: 8.8, forgiveness: 9.5, speed: 9.2, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '香港新手高性價比寬版原碳纖拍，720 蚊內大甜區建立信心首選' },
  { id: 'honolulu-j2k-widebody-16', brand: 'Honolulu Sword & Shield', model: 'J2K+ Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '5.3"', priceHkd: 1520, power: 8.3, control: 9.4, spin: 9.2, forgiveness: 9.6, speed: 9.3, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '221g 輕巧寬版全泡棉控球神拍，超大好打甜區極易上手' },
  { id: 'friday-wide-16', brand: 'Friday', model: 'Widebody Control 16mm', shape: 'Widebody', coreMm: 16, weightG: 222, handleIn: '5.125"', priceHkd: 780, power: 8.0, control: 9.2, spin: 8.9, forgiveness: 9.5, speed: 9.2, feel: 'soft', styleLook: 'vibrant', armFriendly: true, tag: '高顏值寬版原碳纖控球拍，780 蚊內超大甜區性價比極高' },
  { id: 'friday-fever-wide-16', brand: 'Friday', model: 'Fever Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 223, handleIn: '5.25"', priceHkd: 950, power: 8.4, control: 9.2, spin: 9.1, forgiveness: 9.5, speed: 9.2, feel: 'balanced', styleLook: 'vibrant', armFriendly: true, tag: '千元內一體熱壓寬版全能拍，超大容錯甜區配亮眼塗裝攻守俱佳' },
  { id: 'mark-wide-control-16', brand: 'Mark Pickleball', model: 'Mark Wide Control 16mm', shape: 'Widebody', coreMm: 16, weightG: 223, handleIn: '5.25"', priceHkd: 1280, power: 8.3, control: 9.3, spin: 9.1, forgiveness: 9.5, speed: 9.2, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '克維拉碳纖寬版控球拍，大甜區配高咬球度，防守轉進攻極流暢' },
  { id: 'apes-pulse-v-16', brand: 'Pickleball Apes', model: 'Pulse V Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 1580, power: 8.5, control: 9.4, spin: 9.3, forgiveness: 9.7, speed: 9.2, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '芳綸混編寬版天花板！超高抗扭穩定與柔和食波，護肘控場首選' },
  { id: 'gearbox-pro-control-widebody', brand: 'Gearbox', model: 'Pro Control Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 224, handleIn: '5.25"', priceHkd: 2150, power: 8.2, control: 9.5, spin: 9.1, forgiveness: 9.5, speed: 9.1, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: 'SST 全碳管寬版控球旗艦，永不塌芯兼備超大好打甜區與護手吸震' },
  { id: 'volair-mach-2-forza-16', brand: 'Volair', model: 'Mach 2 Forza 16mm', shape: 'Widebody', coreMm: 16, weightG: 224, handleIn: '5.5"', priceHkd: 1480, power: 8.1, control: 9.5, spin: 9.3, forgiveness: 9.6, speed: 9.2, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '寬版控球天花板！稀有 5.5 吋長柄配超大甜區與頂級咬球旋轉' },
  { id: 'volair-ctrl-2-forza-14', brand: 'Volair', model: 'CTRL 2 Forza 14mm', shape: 'Widebody', coreMm: 14, weightG: 221, handleIn: '5.5"', priceHkd: 1420, power: 8.6, control: 8.7, spin: 9.1, forgiveness: 9.3, speed: 9.4, feel: 'pop', styleLook: 'vibrant', armFriendly: false, tag: '221g 超敏捷寬版快彈拍，網前雙打連環搶攻反應快人一步' },
  { id: 'ronbus-r2-widebody-16', brand: 'Ronbus', model: 'R2.16 Widebody 16mm', shape: 'Widebody', coreMm: 16, weightG: 221, handleIn: '5.25"', priceHkd: 950, power: 8.0, control: 9.3, spin: 9.0, forgiveness: 9.5, speed: 9.2, feel: 'soft', styleLook: 'stealth', armFriendly: true, tag: '221g 輕巧寬版原碳纖控球拍，950 蚊內細膩控球性價比極高' },
  { id: 'diadem-hush-14', brand: 'Diadem', model: 'Hush 14mm', shape: 'Widebody', coreMm: 14, weightG: 221, handleIn: '5.25"', priceHkd: 1480, power: 8.6, control: 8.8, spin: 8.7, forgiveness: 9.2, speed: 9.2, feel: 'soft', styleLook: 'pastel', armFriendly: true, tag: '低噪吸震設計配 221g 輕快寬版，屋苑室內場打波舒適又護手' },
];

const BRANDS = Array.from(new Set(PADDLES.map((p) => p.brand)));

// ============================================================================
// 3. 2026 職業球壇頭 10 位球星裝備配置 (結果頁最底獨立欄目展示)
// ============================================================================
const TOP_10_PROS = [
  {
    id: 'ben-johns',
    name: 'Ben Johns',
    role: '男球手 · 男子單／雙打長期世界第一',
    styleTag: '底線重抽與全面控場之王',
    paddle: 'JOOLA Perseus Pro V · 16mm 厚芯 · 原廠約 227g',
    specs: '加長型 (Elongated) · 5.5" 長柄 · 16mm 控球厚芯',
    tip: '職業球手會喺拍框兩側貼鉛片加重至約 242g 增強擋殺穩定度；業餘波友建議先用原廠 227g 重量，避免過重整傷手腕。',
    tags: ['male', 'power', 'baseline', 'two_hand', 'singles', 'high_spin'],
  },
  {
    id: 'anna-leigh-waters',
    name: 'Anna Leigh Waters',
    role: '女球手 · 女子三冠王世界第一',
    styleTag: '網前閃電反擊與快節奏進攻',
    paddle: 'Franklin C45 ALW Aurelius · 14mm 薄芯 · 原廠約 221g',
    specs: '混合型 (Hybrid) · 5.3" 柄長 · 14mm 快彈薄芯',
    tip: '14mm 薄芯出波極快、好打甜區較集中；業餘波友如果間中會打偏或放輕波易彈高，建議先揀 16mm 版本會更易控制。',
    tags: ['female', 'power', 'kitchen', 'doubles_90', 'fast', 'agile'],
  },
  {
    id: 'anna-bright',
    name: 'Anna Bright',
    role: '女球手 · 女雙世界頂尖高手',
    styleTag: '雙打網前暴風快擋型',
    paddle: 'JOOLA Scorpeus Pro V · 14mm 薄芯 · 原廠約 221g',
    specs: '寬版型 (Widebody) · 5.25" 柄長 · 14mm 快彈薄芯',
    tip: '寬版 221g 拍好適合雙打網前搶攻，但因為拍身較短、握把偏標準，習慣雙手反手大力拉抽嘅波友可能覺得副手位置略緊。',
    tags: ['female', 'kitchen', 'doubles_90', 'speed', 'fast', 'agile'],
  },
  {
    id: 'federico-staksrud',
    name: 'Federico Staksrud',
    role: '男球手 · 男單世界頂尖球星',
    styleTag: '底線重炮對抽與全場推進',
    paddle: 'JOOLA Kosmos Pro V · 16mm 厚芯 · 原廠約 227g',
    specs: '破風混合型 (Hybrid) · 5.5" 長柄 · 16mm 控球厚芯',
    tip: '破風弧形拍頭比傳統方頭加長拍更易揮動，好適合想由寬版拍進階去進攻拍嘅波友過渡使用，建議先用原廠 227g 熟習揮速。',
    tags: ['male', 'power', 'allround', 'singles', 'half_half', 'high_spin'],
  },
  {
    id: 'jw-johnson',
    name: 'JW Johnson',
    role: '男球手 · 男子雙打／混雙世界前三名將',
    styleTag: '全能重置防守與極速反擊大師',
    paddle: 'Franklin C45 Dynasty · 16mm 厚芯 · 原廠約 227g',
    specs: '加長型 (Elongated) · 5.6" 長柄 · 16mm 控球厚芯',
    tip: '16mm 加長拍能喺被動防守時輕鬆卸力將重殺波「Reset」落廚房區，業餘波友唔使額外加配重，原廠 227g 已相當平衡。',
    tags: ['male', 'defense', 'control', 'allround', 'doubles_mostly', 'accurate'],
  },
  {
    id: 'jorja-johnson',
    name: 'Jorja Johnson',
    role: '女球手 · 混雙／女雙世界頂尖球星',
    styleTag: '靈活破風攻守轉換型',
    paddle: 'Selkirk Vanguard Power Air Hybrid · 14mm 薄芯 · 原廠約 224g',
    specs: '混合型 (Hybrid) · 破風開孔設計 · 14mm 快彈薄芯',
    tip: '無框破風拍出波爽脆、揮速快，但打偏拍邊時穩定度相對有框厚芯拍略低，業餘波友建議先用原廠 224g 配重熟習擊球甜點。',
    tags: ['female', 'allround', 'kitchen', 'badminton_squash', 'half_half', 'agile'],
  },
  {
    id: 'chris-haworth',
    name: 'Chris Haworth',
    role: '男球手 · 男子單打巡迴賽冠軍重炮',
    styleTag: '網球式雙手反手底線重炮手',
    paddle: 'Babolat / 16mm 加長碳纖戰拍 · 原廠約 227g – 230g',
    specs: '加長型 (Elongated) · 5.5"+ 長柄 · 16mm 控球厚芯',
    tip: '網球底子波友用加長型 16mm 拍最易適應大動作抽擊同雙手反手，但業餘打雙打為主時建議揀 224g–227g 保持網前靈活度。',
    tags: ['male', 'power', 'tennis', 'two_hand', 'singles', 'baseline'],
  },
  {
    id: 'hayden-patriquin',
    name: 'Hayden Patriquin',
    role: '男球手 · 男雙世界前五新星',
    styleTag: '暴力上旋與雙手反手重炮',
    paddle: 'Franklin C45 Dynasty · 16mm 厚芯 · 原廠約 227g',
    specs: '加長型 (Elongated) · 5.6" 超長柄 · 16mm 控球厚芯',
    tip: '加長拍重心較靠前，連續打多場雙打會較考驗前臂耐力，業餘波友建議先用原廠 227g 重量並配合身體轉動發力。',
    tags: ['male', 'power', 'two_hand', 'tennis', 'high_spin', 'accurate'],
  },
  {
    id: 'christian-alshon',
    name: 'Christian Alshon',
    role: '男球手 · 男單／男雙世界前五重炮手',
    styleTag: '高爆發力單雙打全能重炮',
    paddle: 'Paddletek Honeyfoam TKO-X · 16mm 泡棉厚芯 · 原廠約 230g',
    specs: '加長型 (Elongated) · 5.75" 超長柄 · 16mm 泡棉厚芯',
    tip: '230g 加長拍本身揮拍慣性已經好足，職業球手會再加鉛片提升貫穿力，但業餘波友切勿再加重，以免前臂疲勞或引發手肘痠痛。',
    tags: ['male', 'power', 'two_hand', 'singles', 'tournament', 'heavy'],
  },
  {
    id: 'catherine-parenteau',
    name: 'Catherine Parenteau',
    role: '女球手 · 女單／女雙世界前五名將',
    styleTag: '控球節奏與卸力防守大師',
    paddle: 'Luzz Glider · 16mm 柔順厚芯 · 原廠約 224g',
    specs: '混合型 (Hybrid) · 5.5" 長柄 · 16mm 柔順厚芯',
    tip: '呢類配置非常親民實用，原廠 224g 重量已極之平衡，無論新手進階定雙打控場型波友都可以直接上手，唔使額外改裝。',
    tags: ['female', 'control', 'defense', 'soft', 'mild_pain', 'severe_pain', 'rookie', 'potato'],
  },
];

// ============================================================================
// 4. 20 條零劇透、零艱深術語廣東話實戰測試題
// ============================================================================
const QUESTIONS = [
  {
    id: 'gender',
    cat: '基本資料',
    q: '1. 你的性別是？',
    tip: '男女球手喺自然發力力度、揮重承受力同網前手速比重上各有特點，幫你微調最就手嘅球拍配重。',
    options: [
      { v: 'male', label: '男', sub: '自然力量與揮重承受力通常較高，著重控住發力穩定度與重抽表現' },
      { v: 'female', label: '女', sub: '著重揮拍輕巧靈活、網前快擋手速與輕鬆借力' },
      { v: 'other', label: '唔方便透露', sub: '不設性別比重調整，完全依據身型、打法與手感計算' },
    ],
  },
  {
    id: 'weight',
    cat: '身型尺寸',
    q: '2. 你的體重範圍大概係？',
    tip: '評估揮拍負擔，幫你揀塊揮得最順手又唔會太墜或太飄嘅球拍！',
    options: [
      { v: 'lt50', label: '50 kg 以下', sub: '身型輕盈敏捷，建議偏輕球拍減輕手腕負擔' },
      { v: '50_62', label: '50 – 62 kg', sub: '輕巧靈活體格，適合中輕量級攻守平衡拍' },
      { v: '63_75', label: '63 – 75 kg', sub: '力量充裕均衡，大部分主流重量都容易駕馭' },
      { v: '76_88', label: '76 – 88 kg', sub: '紮實力量體格，具分量嘅球拍能發揮穩定擊球慣性' },
      { v: 'gt88', label: '88 kg 以上', sub: '重炮級力量體格，能輕鬆駕馭高揮重進攻型球拍' },
    ],
  },
  {
    id: 'handSize',
    cat: '身型尺寸',
    q: '3. 你的手掌大細？（由手掌底橫紋開始度起去到中指指尖）',
    tip: '量度手掌底橫紋至中指指尖高度，幫你配對最防滑就手嘅握把粗幼。',
    options: [
      { v: 'xs', label: 'XS 碼（細過 15.5 cm）', sub: '適合最幼身握把，手細波友轉腕發力最靈活就手' },
      { v: 's', label: 'S 碼（約 15.5 – 16.5 cm）', sub: '適合偏幼握把，加薄手膠控球更細膩' },
      { v: 'm', label: 'M 碼（約 16.5 – 18 cm）', sub: '主流標準握把粗幼，加一層手膠剛剛好' },
      { v: 'l', label: 'L 碼或以上（大過 18 cm）', sub: '適合較粗握把或加雙層手膠，發力更穩固防滑' },
    ],
  },
  {
    id: 'skill',
    cat: '球技經驗',
    q: '4. 你點評價自己而家嘅匹克球程度？',
    tip: '誠實自評可以避免推咗太難控嘅進階戰拍或者唔夠力量上限嘅入門拍俾你！',
    options: [
      { v: 'rookie', label: '🍠 新手番薯（啱啱接觸 / 學緊發球計分）', sub: '最需要好打範圍大、唔易打失嘅球拍建立信心' },
      { v: 'potato', label: '🥔 普遍小薯仔（識計分同基本對拉，間中會打失）', sub: '想減少打框失誤，同時開始練習控制落點' },
      { v: 'advanced', label: '⚡ 進階波友（識打網前搓波、第三球吊球同截擊）', sub: '攻守技術成形，需要全能或進攻型球拍升級表現' },
      { v: 'high_rank', label: '🔥 高階玩家（攻守節奏成熟，常打公開賽）', sub: '要求高旋轉咬球、敏捷手速與抽擊穿透力' },
      { v: 'tournament', label: '👑 比賽級大神（公開賽常客 / 高強度對抗）', sub: '需要旗艦級競技戰拍發揮最高實戰上限' },
    ],
  },
  {
    id: 'frequency',
    cat: '球技經驗',
    q: '5. 你平均每個月打幾多次波？',
    tip: '打波頻率會影響你對拍面耐磨度、內部耐用壽命同埋性價比嘅考量。',
    options: [
      { v: 'freq_1_2', label: '1 – 2 次（休閒玩吓）', sub: '偶爾約朋友輕鬆出下汗' },
      { v: 'freq_3_6', label: '3 – 6 次（每星期約一次）', sub: '每星期穩定落場，保持球感與進步' },
      { v: 'freq_7_12', label: '7 – 12 次（每星期兩三次）', sub: '積極練波打局，重視球拍穩定性與手感' },
      { v: 'freq_13plus', label: '13 次或以上（幾乎隔日打）', sub: '高頻率落場，極重拍面耐磨度與長期耐用性' },
    ],
  },
  {
    id: 'racketBg',
    cat: '運動底子',
    q: '6. 以前有冇玩開其他拍類運動？',
    tip: '唔同拍類底子嘅揮拍習慣會影響你對揮拍槓桿、手腕靈活度同旋轉嘅偏好。',
    options: [
      { v: 'none', label: '冇特別拍類底子', sub: '純匹克球起步，最需要好上手、唔易打失嘅球拍' },
      { v: 'badminton_squash', label: '羽毛球或壁球底子（手腕發力快）', sub: '習慣手腕閃動發力與網前快速攔截' },
      { v: 'tennis', label: '網球底子（習慣大動作抽擊同雙手反手）', sub: '習慣底線大動作揮拍抽擊或雙手反手發力' },
      { v: 'table_tennis', label: '乒乓球底子（習慣手腕摩擦轉波）', sub: '習慣細膩手腕摩擦制造強烈旋轉與快節奏對攻' },
    ],
  },
  {
    id: 'backhand',
    cat: '技術習慣',
    q: '7. 你打反手波時多數用單手定雙手？',
    tip: '雙手反手需要較長嘅握把空間先擺得落兩隻手，唔會頂住副手隻手指。',
    options: [
      { v: 'one_hand', label: '單手反手為主', sub: '標準握把長度已夠用，拍面轉向更靈活' },
      { v: 'two_hand', label: '雙手反手為主', sub: '需要加長握把先夠位擺兩隻手發力抽擊' },
      { v: 'both', label: '兩樣都會用', sub: '底線偶爾雙手抽擊、網前單手截擊，需要適中偏長握把' },
    ],
  },
  {
    id: 'movement',
    cat: '體能步伐',
    q: '8. 你喺場上嘅移動同反應速度點樣？',
    tip: '移動速度同反應快慢會影響你需要高包容度救波拍定係主動搶攻拍。',
    options: [
      { v: 'buddha', label: '🧘‍♂️ 佛系企位 — 唔太鍾意跑動，主要企定定靠預判防守', sub: '企定定預判為主，最需要成塊拍面都好打、唔易打失嘅球拍' },
      { v: 'slow_legs', label: '🐢 有心追波但對腳郁得慢 — 想救波但步法未夠快，需要高包容度幫手', sub: '伸盡手救波時容易打偏，需要輕巧易揮又高容錯嘅拍補救' },
      { v: 'normal', label: '🏃‍♂️ 正常步伐 — 穩步推進，跑動覆蓋平均', sub: '正常跑動覆蓋，攻守節奏平均' },
      { v: 'agile', label: '⚡ 敏捷靈活 — 補位快，跟得上快速對攻', sub: '腳步勤快補位及時，能配合主動進攻節奏' },
      { v: 'fast', label: '🚀 極速反應 — 全場飛奔救波，主動搶攻', sub: '啟動快滿場飛，適合輕快敏捷型球拍搶攻' },
    ],
  },
  {
    id: 'courtFormat',
    cat: '場上習慣',
    q: '9. 你平時打雙打定單打多？',
    tip: '雙打極重網前快手與細膩軟波配合；單打則更依賴底線抽擊與覆蓋範圍。',
    options: [
      { v: 'doubles_90', label: '幾乎全部雙打（90% 以上）', sub: '香港波局主流，重視網前快擋、搓軟波與配合' },
      { v: 'doubles_mostly', label: '雙打為主，間中單打', sub: '雙打佔多數，偶爾單挑，需要靈活兼有底線延伸感' },
      { v: 'half_half', label: '單雙打各半', sub: '兩邊都常玩，需要攻守全面嘅全能拍' },
      { v: 'singles', label: '單打為主', sub: '享受底線大角度抽擊、長臂覆蓋與強勢進攻' },
    ],
  },
  {
    id: 'bestStyle',
    cat: '打法風格',
    q: '10. 你目前「最擅長」邊種打法？',
    tip: '揀你而家喺場上最有信心、最拿手嘅打法風格。',
    options: [
      { v: 'defense', label: '🛡️ 穩陣防守型 — 救波穩、少失誤，靠耐性磨贏對手', sub: '防守反擊穩如泰山，唔輕易主動失誤送分' },
      { v: 'control', label: '🎯 控球節奏型 — 擅長網前搓波（Dink）同落點調動', sub: '細膩放短波與精準落點調動，控制全場節奏' },
      { v: 'allround', label: '⚖️ 全能平衡型 — 攻守兼備，底線網前都應付自如', sub: '能守能攻、進退自如，技術全面無明顯短板' },
      { v: 'power', label: '💥 暴力重炮型 — 發力猛，最拿手底線抽擊同大力殺波', sub: '天生力量充沛，底線重抽同殺波最具威脅' },
    ],
  },
  {
    id: 'improveStyle',
    cat: '打法進化',
    q: '11. 你最想用新球拍「加強」邊種打法？',
    tip: '最擅長嘅唔一定係最想加強嘅！揀你最想補強或推高上限嘅一環。',
    options: [
      { v: 'defense', label: '🛡️ 加強防守穩定度 — 減少打偏失誤，接殺波更穩陣', sub: '希望面對對手重殺時更易卸力擋過網' },
      { v: 'control', label: '🎯 提升控球手感 — 網前搓波同第三球吊球更精準', sub: '希望食波更深、放網落點更貼近對方腳邊' },
      { v: 'speed', label: '⚡ 加快網前手速 — 網前快擋對攻反應更靈活', sub: '希望網前近距離快抽快擋轉向更快人一步' },
      { v: 'power', label: '💥 加強進攻殺傷力 — 提升底線抽擊穿透力同殺波威力', sub: '保留原有底子同時，想抽波更有力、更有壓迫感' },
    ],
  },
  {
    id: 'injury',
    cat: '護具健康',
    q: '12. 手腕、手肘或膊頭有冇舊患／容易痠痛？',
    tip: '如有網球肘或手腕痠痛，系統會大幅加權吸震減震科技球拍，保護關節長打長有。',
    options: [
      { v: 'no_pain', label: '完全冇，關節好健康', sub: '手腕手肘健康強壯，可自由選擇各類結構球拍' },
      { v: 'mild_pain', label: '偶爾打耐咗會少少痠軟', sub: '建議揀吸震較好、重量輕巧嘅球拍減少連續震盪' },
      { v: 'severe_pain', label: '有網球肘或手腕舊患，好需要減震保護', sub: '強烈需要專利減震科技或頂級護肘吸震球拍' },
    ],
  },
  {
    id: 'topspin',
    cat: '技術習慣',
    q: '13. 你打波時會唔會刻意「擦波」令個波向前急墜旋轉（即係上旋 Topspin）？',
    tip: '唔識咩係「上旋」完全唔緊要！簡單講就係揮拍時向上擦波，令個波過網後更快跌落對方場內，無咁易打出界。',
    options: [
      { v: 'unsure', label: '🤷‍♂️ 唔太清楚咩係上旋 / 唔肯定自己有冇用到（主要想穩穩陣陣將個波打過網先）', sub: '唔使擔心技術細節，優先推薦容易上手、穩定過網嘅拍面' },
      { v: 'casual_spin', label: '🌱 偶爾會試下擦波，順其自然（基本拍面摩擦力已經夠用）', sub: '正常平擊同自然揮拍為主，講求穩定流暢' },
      { v: 'regular_spin', label: '🌀 經常會擦波抽擊，想加強旋轉落點（希望拍面更咬波）', sub: '習慣向上刷波制造弧線，希望加強過網安全度與壓迫感' },
      { v: 'heavy_spin', label: '🔥 極度依賴強烈上旋壓制對手（追求頂級磨砂咬球感）', sub: '靠高轉速上旋令波急墜壓線，需要頂級粗糙碳纖或克維拉拍面' },
    ],
  },
  {
    id: 'feel',
    cat: '手感細節',
    q: '14. 你鍾意邊種「擊球手感」？',
    tip: '唔同內部結構會帶嚟「食波控球」或者「一掂即彈」兩種截然不同嘅打擊回饋。',
    options: [
      { v: 'soft', label: '柔和吸震（食波深、穩陣控球）', sub: '波停留喺拍面時間較長，放輕波同控落點更有信心' },
      { v: 'balanced', label: '軟硬適中（既有手感又有回彈）', sub: '軟硬適中，既有紮實回饋感又唔會太硬' },
      { v: 'pop', label: '清脆爽彈（一掂波即刻彈走，省力爆發）', sub: '一掂即彈、出波速度快，打擊感清脆利落' },
    ],
  },
  {
    id: 'offCenter',
    cat: '實戰細節',
    q: '15. 你打波成唔成日「打偏」（打唔中拍面正中間）？',
    tip: '每個人擊球準繩度唔同，幫你揀返最就手、唔易打失嘅拍面設計。',
    options: [
      { v: 'often', label: '成日打偏，好需要成塊拍面都好打、唔易失誤', sub: '就算唔中正中間都穩穩過網，大幅減少失誤' },
      { v: 'sometimes', label: '間中打偏，希望穩定度同威力平衡', sub: '揮拍順手之餘，亦有一定包容度' },
      { v: 'accurate', label: '打點幾準，想集中力量發揮最大爆發力', sub: '擊球點準確，想將力量集中喺一點打出最強球速' },
    ],
  },
  {
    id: 'scoringZone',
    cat: '實戰細節',
    q: '16. 你平時多數喺邊個位置主導得分？',
    tip: '唔同得分位置對球拍重心與揮拍靈活度有唔同要求。',
    options: [
      { v: 'baseline', label: '底線抽擊對拉', sub: '習慣喺後場大角度抽擊、拉上旋壓制對手' },
      { v: 'kitchen', label: '網前廚區（Kitchen）快攻截擊', sub: '企穩廚房線靠快手截擊、變線同封網得分' },
      { v: 'allcourt', label: '全場靈活走位找機會', sub: '由底線推進至網前，全場捕捉空位進攻' },
    ],
  },
  {
    id: 'weightPref',
    cat: '手感細節',
    q: '17. 你對球拍重量有咩偏好？',
    tip: '系統會將你嘅偏好換算為精準克數（g）重量區間，確保揮得最就手！',
    options: [
      { v: 'light', label: '輕巧靈活（揮拍快、唔易手攰）', sub: '追求極速網前反應，連續打幾粒鐘都輕鬆' },
      { v: 'medium', label: '適中均衡（最標準順手）', sub: '兼顧揮拍速度與擊球分量，最易適應' },
      { v: 'heavy', label: '偏重紮實（擊球更重、抗震穩陣）', sub: '鍾意實淨手感，擋殺波唔易被震歪拍面' },
    ],
  },
  {
    id: 'courtEnv',
    cat: '場地環境',
    q: '18. 你平時多數喺室內場定室外場打波？',
    tip: '室外風勢與較硬戶外波會影響球拍穩定度與吸震需求。',
    options: [
      { v: 'indoor', label: '室內場為主（無風、球速穩定）', sub: '室內體育館或場地為主，講求細膩控球與節奏' },
      { v: 'outdoor', label: '室外場為主（有風、要用較硬戶外波）', sub: '室外硬地場為主，需要較高抗風穩定度與吸震' },
      { v: 'both_env', label: '室內外都會打', sub: '兩邊場地都常去，需要全天候適應力' },
    ],
  },
  {
    id: 'designStyle',
    cat: '外觀風格',
    q: '19. 你希望新球拍外觀設計偏邊種風格？',
    tip: '外型順眼打波都特別有自信，作為微調參考幫你揀出最啱心水嘅戰拍。',
    options: [
      { v: 'stealth', label: '低調專業純碳黑', sub: '經典純黑碳纖紋理，沉穩專業競技感' },
      { v: 'pastel', label: '柔和文青配色', sub: '溫柔耐看粉嫩或清雅配色，斯文有質感' },
      { v: 'vibrant', label: '亮眼競技撞色', sub: '搶眼撞色與動感線條，球場上極具辨識度' },
      { v: 'any_style', label: '無所謂，最緊要好打', sub: '完全以實戰性能與手感行先' },
    ],
  },
  {
    id: 'budget',
    cat: '購拍預算',
    q: '20. 你嘅購拍預算大概係幾多（港幣 HKD）？',
    tip: '如選「無預算上限」，系統會完全撇除價錢限制，純粹按最佳實戰匹配度為你揀拍！',
    options: [
      { v: 'under800', label: '💵 HK$800 以下 — 高性價比入門首選', sub: '八百蚊內超抵玩高質入門與進階拍' },
      { v: '800_1300', label: '💴 HK$800 – $1,300 — 進階主流黃金價位', sub: '性價比最高嘅中階至高階主力戰拍' },
      { v: '1300_1800', label: '💶 HK$1,300 – $1,800 — 高階競賽級配置', sub: '配備頂級碳纖、克維拉或全泡棉核心科技' },
      { v: '1800_2300', label: '💷 HK$1,800 – $2,300 — 旗艦職業級戰拍', sub: '職業選手同款頂級旗艦規格' },
      { v: 'unlimited', label: '💎 無預算上限 — 價錢唔係首要考慮，最緊要最啱打', sub: '不受任何價位限制，從全部 160 款球拍中選出最完美配對' },
    ],
  },
];

// ============================================================================
// 5. 貼近現實實戰裝備的配對演算法（多維度拍型積分 + 克數處方 + 100% 厚度一致）
// ============================================================================
function runMatchingEngine(ans) {
  // --- A. 多維度實戰拍型積分系統 ---
  const shapeScores = {
    Elongated: 0,
    Hybrid: 0,
    Standard: 0,
    Widebody: 0,
  };

  // 1. 性別對揮重承受與靈活比重校準
  if (ans.gender === 'male') {
    shapeScores.Elongated += 6;
    shapeScores.Hybrid += 8;
    shapeScores.Standard += 6;
  } else if (ans.gender === 'female') {
    shapeScores.Hybrid += 10;
    shapeScores.Standard += 8;
    shapeScores.Widebody += 6;
  }

  // 2. 目前「最擅長」打法 (Q10)
  if (ans.bestStyle === 'power') {
    shapeScores.Elongated += 20;
    shapeScores.Hybrid += 14;
    shapeScores.Widebody -= 14;
  } else if (ans.bestStyle === 'allround') {
    shapeScores.Standard += 18;
    shapeScores.Hybrid += 17;
    shapeScores.Elongated += 5;
    shapeScores.Widebody += 5;
  } else if (ans.bestStyle === 'control') {
    shapeScores.Standard += 16;
    shapeScores.Widebody += 14;
    shapeScores.Hybrid += 12;
  } else if (ans.bestStyle === 'defense') {
    shapeScores.Widebody += 18;
    shapeScores.Standard += 12;
    shapeScores.Hybrid += 10;
    shapeScores.Elongated -= 10;
  }

  // 3. 最想「加強」打法 (Q11 — 特別處理：防守/控球底子想加強殺傷力 -> Hybrid 進攻控球拍!)
  if (ans.improveStyle === 'power') {
    if (ans.bestStyle === 'defense' || ans.bestStyle === 'control') {
      // 保留原有控球底子同時推高殺傷力 -> Hybrid 係實戰黃金解法
      shapeScores.Hybrid += 24;
      shapeScores.Elongated += 10;
      shapeScores.Widebody -= 12;
    } else {
      shapeScores.Elongated += 18;
      shapeScores.Hybrid += 14;
      shapeScores.Widebody -= 12;
    }
  } else if (ans.improveStyle === 'speed') {
    shapeScores.Widebody += 14;
    shapeScores.Hybrid += 14;
    shapeScores.Standard += 10;
    shapeScores.Elongated -= 8;
  } else if (ans.improveStyle === 'control') {
    shapeScores.Standard += 16;
    shapeScores.Hybrid += 14;
    shapeScores.Widebody += 12;
  } else if (ans.improveStyle === 'defense') {
    shapeScores.Widebody += 18;
    shapeScores.Standard += 12;
    shapeScores.Hybrid += 10;
    shapeScores.Elongated -= 12;
  }

  // 4. 拍類運動底子 (Q6)
  if (ans.racketBg === 'tennis') {
    shapeScores.Elongated += 18;
    shapeScores.Hybrid += 10;
  } else if (ans.racketBg === 'badminton_squash') {
    shapeScores.Hybrid += 14;
    shapeScores.Standard += 12;
    shapeScores.Widebody += 10;
  } else if (ans.racketBg === 'table_tennis') {
    shapeScores.Standard += 15;
    shapeScores.Hybrid += 14;
    shapeScores.Widebody += 8;
  } else if (ans.racketBg === 'none') {
    shapeScores.Widebody += 14;
    shapeScores.Standard += 12;
    shapeScores.Hybrid += 6;
    shapeScores.Elongated -= 10;
  }

  // 5. 反手習慣 (Q7)
  if (ans.backhand === 'two_hand') {
    shapeScores.Elongated += 16;
    shapeScores.Hybrid += 15;
    shapeScores.Widebody -= 14;
  } else if (ans.backhand === 'both') {
    shapeScores.Hybrid += 12;
    shapeScores.Standard += 10;
    shapeScores.Elongated += 6;
  } else {
    shapeScores.Standard += 10;
    shapeScores.Widebody += 6;
    shapeScores.Hybrid += 6;
  }

  // 6. 移動反應速度 (Q8)
  if (ans.movement === 'buddha') {
    shapeScores.Widebody += 16;
    shapeScores.Standard += 8;
    shapeScores.Hybrid += 6;
    shapeScores.Elongated -= 10;
  } else if (ans.movement === 'slow_legs') {
    shapeScores.Widebody += 14;
    shapeScores.Standard += 10;
    shapeScores.Hybrid += 10;
    shapeScores.Elongated -= 8;
  } else if (ans.movement === 'normal') {
    shapeScores.Standard += 14;
    shapeScores.Hybrid += 10;
  } else if (ans.movement === 'agile' || ans.movement === 'fast') {
    shapeScores.Hybrid += 10;
    shapeScores.Elongated += 6;
  }

  // 7. 單雙打比例 (Q9)
  if (ans.courtFormat === 'singles') {
    shapeScores.Elongated += 18;
    shapeScores.Hybrid += 10;
    shapeScores.Widebody -= 14;
  } else if (ans.courtFormat === 'half_half') {
    shapeScores.Hybrid += 14;
    shapeScores.Standard += 12;
    shapeScores.Elongated += 6;
  } else if (ans.courtFormat === 'doubles_mostly') {
    shapeScores.Standard += 14;
    shapeScores.Hybrid += 12;
    shapeScores.Widebody += 6;
  } else if (ans.courtFormat === 'doubles_90') {
    shapeScores.Widebody += 10;
    shapeScores.Standard += 10;
    shapeScores.Hybrid += 10;
  }

  // 8. 打偏容錯需求 (Q15)
  if (ans.offCenter === 'often') {
    shapeScores.Widebody += 18;
    shapeScores.Standard += 8;
    shapeScores.Hybrid += 6;
    shapeScores.Elongated -= 14;
  } else if (ans.offCenter === 'sometimes') {
    shapeScores.Standard += 15;
    shapeScores.Hybrid += 12;
  } else if (ans.offCenter === 'accurate') {
    shapeScores.Elongated += 18;
    shapeScores.Hybrid += 10;
    shapeScores.Widebody -= 12;
  }

  // 9. 主要得分位置 (Q16) & 球技程度 (Q4)
  if (ans.scoringZone === 'baseline') {
    shapeScores.Elongated += 12;
    shapeScores.Hybrid += 8;
  } else if (ans.scoringZone === 'kitchen') {
    shapeScores.Widebody += 10;
    shapeScores.Standard += 10;
    shapeScores.Hybrid += 10;
  } else {
    shapeScores.Standard += 14;
    shapeScores.Hybrid += 12;
  }

  if (ans.skill === 'rookie' || ans.skill === 'potato') {
    shapeScores.Widebody += 12;
    shapeScores.Standard += 10;
    shapeScores.Hybrid += 6;
    shapeScores.Elongated -= 8;
  } else if (ans.skill === 'high_rank' || ans.skill === 'tournament') {
    shapeScores.Elongated += 8;
    shapeScores.Hybrid += 8;
  }

  const sortedShapes = [
    { shape: 'Elongated', score: shapeScores.Elongated },
    { shape: 'Hybrid', score: shapeScores.Hybrid },
    { shape: 'Standard', score: shapeScores.Standard },
    { shape: 'Widebody', score: shapeScores.Widebody },
  ].sort((a, b) => b.score - a.score);

  const recommendedShape = sortedShapes[0].shape;

  const shapeReason =
    recommendedShape === 'Elongated'
      ? '加長型 (Elongated) 拍身較修長，揮拍力臂與鞭打槓桿最強，底線重抽貫穿力同延伸救波距離全場最佳。'
      : recommendedShape === 'Hybrid'
      ? '混合型 (Hybrid) 結合加長拍嘅抽擊延伸感同寬版拍嘅好打包容度，破風揮拍流暢，係現代職業與業餘攻守兼備主流首選！'
      : recommendedShape === 'Standard'
      ? '標準型 (Standard) 擁有最經典黃金比例（約 16" × 8"），甜區位置正中、重心平衡極佳，底線對拉同網前截擊都最易掌握節奏！'
      : '寬版型 (Widebody) 拍面較闊，成塊拍面有效好打範圍最大、轉向最輕快，網前快擋與穩守反擊極唔易打失。';

  // --- B. 五維能力雷達圖分數 (力量爆發、控球精準、旋轉咬球、拍面容錯、網前手速) ---
  let power = 56;
  let control = 58;
  let spin = 58;
  let forgiveness = 58;
  let speed = 58;

  if (ans.gender === 'male') { power += 6; control += 3; }
  else if (ans.gender === 'female') { speed += 9; forgiveness += 4; }

  if (ans.weight === 'lt50') { speed += 12; forgiveness += 6; }
  else if (ans.weight === '50_62') { speed += 7; control += 4; }
  else if (ans.weight === '63_75') { power += 5; control += 4; }
  else if (ans.weight === '76_88') { power += 9; control += 5; }
  else if (ans.weight === 'gt88') { power += 13; control += 5; speed -= 4; }

  if (ans.skill === 'rookie') { forgiveness += 20; control += 10; spin -= 8; power -= 6; }
  else if (ans.skill === 'potato') { forgiveness += 14; control += 8; spin -= 4; }
  else if (ans.skill === 'advanced') { spin += 10; power += 8; speed += 6; }
  else if (ans.skill === 'high_rank') { spin += 15; power += 13; speed += 8; forgiveness -= 4; }
  else if (ans.skill === 'tournament') { spin += 18; power += 16; control += 8; forgiveness -= 8; }

  if (ans.racketBg === 'tennis') { spin += 12; power += 12; }
  else if (ans.racketBg === 'badminton_squash') { speed += 14; spin += 8; }
  else if (ans.racketBg === 'table_tennis') { spin += 16; speed += 10; }
  else if (ans.racketBg === 'none') { forgiveness += 12; control += 6; }

  if (ans.movement === 'buddha') { forgiveness += 16; control += 10; speed -= 4; }
  else if (ans.movement === 'slow_legs') { forgiveness += 14; speed += 8; control += 6; }
  else if (ans.movement === 'agile') { speed += 10; power += 4; }
  else if (ans.movement === 'fast') { speed += 16; power += 8; }

  if (ans.courtFormat === 'doubles_90') { speed += 10; control += 10; forgiveness += 6; }
  else if (ans.courtFormat === 'doubles_mostly') { speed += 8; control += 6; power += 4; }
  else if (ans.courtFormat === 'half_half') { power += 6; control += 6; }
  else if (ans.courtFormat === 'singles') { power += 16; spin += 10; speed -= 4; }

  // Q10 最擅長打法
  if (ans.bestStyle === 'defense') { forgiveness += 14; control += 16; }
  else if (ans.bestStyle === 'control') { control += 18; forgiveness += 10; spin += 6; }
  else if (ans.bestStyle === 'allround') { power += 8; control += 10; spin += 8; speed += 8; }
  else if (ans.bestStyle === 'power') { power += 18; spin += 10; }

  // Q11 最想加強打法
  if (ans.improveStyle === 'defense') { forgiveness += 14; control += 10; }
  else if (ans.improveStyle === 'control') { control += 14; forgiveness += 6; }
  else if (ans.improveStyle === 'speed') { speed += 16; power += 4; }
  else if (ans.improveStyle === 'power') { power += 16; spin += 8; }

  // Q13 上旋
  if (ans.topspin === 'heavy_spin') { spin += 20; power += 6; }
  else if (ans.topspin === 'regular_spin') { spin += 12; control += 4; }
  else if (ans.topspin === 'casual_spin') { spin += 4; control += 4; }
  else if (ans.topspin === 'unsure') { forgiveness += 10; control += 8; spin -= 8; }

  // Q14 手感
  if (ans.feel === 'soft') { control += 12; forgiveness += 8; }
  else if (ans.feel === 'pop') { power += 12; speed += 10; }
  else if (ans.feel === 'balanced') { control += 5; power += 5; }

  // Q15 打偏
  if (ans.offCenter === 'often') { forgiveness += 20; control += 6; }
  else if (ans.offCenter === 'sometimes') { forgiveness += 8; power += 4; }
  else if (ans.offCenter === 'accurate') { power += 12; spin += 8; forgiveness -= 10; }

  // Q16 得分位置 & Q17 重量偏好
  if (ans.scoringZone === 'baseline') { power += 8; spin += 6; }
  else if (ans.scoringZone === 'kitchen') { speed += 10; control += 6; }

  if (ans.weightPref === 'light') { speed += 10; forgiveness += 4; }
  else if (ans.weightPref === 'heavy') { power += 10; control += 4; }

  if (ans.injury === 'severe_pain') { forgiveness += 16; speed += 8; power -= 6; }
  else if (ans.injury === 'mild_pain') { forgiveness += 8; speed += 4; }

  const clamp = (n) => Math.max(45, Math.min(98, Math.round(n)));
  const profile = {
    power: clamp(power),
    control: clamp(control),
    spin: clamp(spin),
    forgiveness: clamp(forgiveness),
    speed: clamp(speed),
  };

  // --- C. 專屬球手類型稱號（同時融合「最擅長」與「最想加強」兩條題目） ---
  const BEST_NAMES = {
    defense: '穩陣防守',
    control: '控球節奏',
    allround: '全能平衡',
    power: '暴力重炮',
  };
  const IMPROVE_NAMES = {
    defense: '防守穩定度',
    control: '控球手感',
    speed: '網前手速',
    power: '進攻殺傷力',
  };

  let archetype;
  if ((ans.bestStyle === 'defense' || ans.bestStyle === 'control') && ans.improveStyle === 'power') {
    archetype = {
      emoji: '⚔️',
      title: '控守兼備進攻進化型球手',
      en: 'Control-First Power Evolver',
      desc: `你本身擁有紮實嘅「${BEST_NAMES[ans.bestStyle]}」底子，同時希望透過新球拍重點加強「${IMPROVE_NAMES[ans.improveStyle]}」。系統特別為你配對保留控球穩定度、同時能釋放強勁抽擊貫穿力嘅進攻型配置！`,
    };
  } else if (ans.bestStyle === 'power' || ans.improveStyle === 'power') {
    archetype = {
      emoji: '💥',
      title: '全場主宰暴力重炮手',
      en: 'Baseline Power & Spin Driver',
      desc: `你具備「${BEST_NAMES[ans.bestStyle]}」基因，並以推高「${IMPROVE_NAMES[ans.improveStyle]}」為目標！系統按真實職業實戰裝備邏輯，為你配對具備揮拍槓桿同穩定控線能力嘅進攻戰拍。`,
    };
  } else if (ans.improveStyle === 'speed' || ans.scoringZone === 'kitchen') {
    archetype = {
      emoji: '⚡',
      title: '網前閃電快手搶攻手',
      en: 'Kitchen-Line Hand-Speed Aggressor',
      desc: `你結合「${BEST_NAMES[ans.bestStyle]}」基礎並重點強化「${IMPROVE_NAMES[ans.improveStyle]}」，輕快揮速與靈活轉向係你主宰廚房線對攻節奏嘅最大武器！`,
    };
  } else if (ans.bestStyle === 'defense' || ans.bestStyle === 'control') {
    archetype = {
      emoji: '🎯',
      title: '網前細膩控球節奏大師',
      en: 'Soft-Game Dink & Reset Specialist',
      desc: `你擅長「${BEST_NAMES[ans.bestStyle]}」並希望進一步強化「${IMPROVE_NAMES[ans.improveStyle]}」，高容錯與柔順吸震結構幫你將放短波、卸力擋殺同落點調動推向極致。`,
    };
  } else {
    archetype = {
      emoji: '🛡️',
      title: '攻守兼備六邊形全能戰士',
      en: 'Modern All-Court Tactician',
      desc: `你具備「${BEST_NAMES[ans.bestStyle]}」技術並瞄準「${IMPROVE_NAMES[ans.improveStyle]}」再作突破，全能平衡規格最能配合你底線與網前無縫切換。`,
    };
  }

  // --- D. 核心厚度與克數 (g) 處方 ---
  const wantsThin14 =
    ans.injury === 'no_pain' &&
    ans.feel === 'pop' &&
    ans.offCenter !== 'often' &&
    ans.bestStyle !== 'defense' &&
    ans.skill !== 'rookie';

  const prescribedThickness = wantsThin14 ? '14mm' : '16mm';
  const thicknessPrescriptionLabel =
    prescribedThickness === '16mm'
      ? '16mm 全能控球厚芯（柔順吸震、落點穩）'
      : '14mm 快彈進攻薄芯（一掂即彈、出波快）';

  // 重量區間嚴格使用克數 (g)
  const wantsLightG =
    ans.weightPref === 'light' ||
    ans.injury === 'severe_pain' ||
    ans.weight === 'lt50' ||
    (ans.gender === 'female' && ans.weightPref !== 'heavy');

  const wantsHeavyG =
    ans.weightPref === 'heavy' &&
    ans.injury === 'no_pain' &&
    (ans.weight === '76_88' || ans.weight === 'gt88' || ans.weight === '63_75');

  const idealWeightG = wantsLightG
    ? '208g – 222g（輕巧靈活易揮）'
    : wantsHeavyG
    ? '226g – 235g（紮實重炮穩定）'
    : '220g – 228g（黃金攻守均衡）';

  const needsLongHandle = ans.backhand === 'two_hand' || ans.backhand === 'both';
  const gripThickText =
    ans.handSize === 'xs'
      ? '4.0" – 4.125" 極幼握把（XS 碼手型最就手）'
      : ans.handSize === 's'
      ? '4.125" 偏幼握把（S 碼手型加薄手膠）'
      : ans.handSize === 'l'
      ? '4.375" 較粗握把或加雙層手膠（L+ 手型）'
      : '4.25" 標準握把（M 碼手型加一層手膠）';
  const idealGrip = needsLongHandle ? `${gripThickText} · 5.5 吋+ 加長柄` : gripThickText;

  const blueprint = [
    { label: '推薦拍型', value: SHAPE_LABELS[recommendedShape], icon: '🏓' },
    { label: '拍芯厚度', value: thicknessPrescriptionLabel, icon: '🧱' },
    { label: '建議重量區間', value: idealWeightG, icon: '⚖️' },
    { label: '握把長度與周長建議', value: idealGrip, icon: '📏' },
  ];

  // --- E. 為全部 58 款球拍計分並保證 100% 厚度一致性 ---
  const scored = PADDLES.map((p) => {
    const diff =
      (Math.abs(p.power * 10 - profile.power) +
        Math.abs(p.control * 10 - profile.control) +
        Math.abs(p.spin * 10 - profile.spin) +
        Math.abs(p.forgiveness * 10 - profile.forgiveness) +
        Math.abs(p.speed * 10 - profile.speed)) /
      5;

    let score = Math.max(0, 48 - diff * 0.9);

    // 1. 實戰拍型積分加權
    score += shapeScores[p.shape] * 0.55;
    if (p.shape === recommendedShape) score += 16;

    // 2. 100% 拍芯厚度一致性 (+60 / -60)
    const isThick16 = p.coreMm >= 15;
    const matchesThickness = prescribedThickness === '16mm' ? isThick16 : !isThick16;
    if (matchesThickness) score += 60;
    else score -= 60;

    // 3. 重量配對 (g)
    if (wantsLightG) {
      if (p.weightG <= 222) score += 11;
      else if (p.weightG <= 225) score += 4;
      else score -= 9;
    } else if (wantsHeavyG) {
      if (p.weightG >= 227) score += 11;
      else score -= 8;
    } else {
      if (p.weightG >= 221 && p.weightG <= 228) score += 8;
    }

    // 4. 握把長度配對
    const numHandle = parseFloat(p.handleIn);
    if (ans.backhand === 'two_hand') {
      if (numHandle >= 5.5) score += 15;
      else if (numHandle < 5.3) score -= 14;
    } else if (ans.backhand === 'both') {
      if (numHandle >= 5.25) score += 8;
    } else {
      score += 3;
    }

    // 5. 護肘減震保護
    if (ans.injury === 'severe_pain') {
      if (p.armFriendly) score += 28;
      else score -= 28;
    } else if (ans.injury === 'mild_pain') {
      if (p.armFriendly) score += 10;
      else score -= 6;
    }

    // 6. 外觀風格微調 (Q19)
    if (ans.designStyle && ans.designStyle !== 'any_style') {
      if (p.styleLook === ans.designStyle) score += 4;
    }

    // 7. 預算區間配對 (Q20 — 支援「無預算上限」unlimited)
    if (ans.budget === 'under800') {
      if (p.priceHkd < 800) score += 22;
      else if (p.priceHkd <= 1080) score -= 6;
      else score -= 28;
    } else if (ans.budget === '800_1300') {
      if (p.priceHkd >= 800 && p.priceHkd <= 1300) score += 22;
      else if (p.priceHkd < 800) score += 8;
      else if (p.priceHkd <= 1550) score -= 5;
      else score -= 24;
    } else if (ans.budget === '1300_1800') {
      if (p.priceHkd >= 1300 && p.priceHkd <= 1800) score += 22;
      else if (p.priceHkd >= 1080 && p.priceHkd < 1300) score += 7;
      else if (p.priceHkd > 1800) score -= 5;
    } else if (ans.budget === '1800_2300') {
      if (p.priceHkd >= 1800 && p.priceHkd <= 2350) score += 22;
      else if (p.priceHkd >= 1450 && p.priceHkd < 1800) score += 8;
      else if (p.priceHkd > 2350) score += 12;
    } else if (ans.budget === 'unlimited') {
      // 無預算上限：純粹按最佳實戰性能匹配度計分，不扣任何價錢分
      score += 10;
    }

    // --- 生成個人化「點解啱你」原因 ---
    const reasons = [];
    reasons.push(
      `採用最適合你「${BEST_NAMES[ans.bestStyle]} × 強化${IMPROVE_NAMES[ans.improveStyle]}」配置嘅「${SHAPE_LABELS[p.shape]}」輪廓。`
    );
    if (prescribedThickness === '16mm') {
      reasons.push(
        `配備 ${p.coreMm}mm 全能控球厚芯（${p.weightG}g），符合你對穩定吸震手感嘅處方要求。`
      );
    } else {
      reasons.push(
        `配備 ${p.coreMm}mm 快彈進攻薄芯（${p.weightG}g），符合你對爽脆出球與快節奏反擊嘅處方要求。`
      );
    }
    if (ans.injury === 'severe_pain' && p.armFriendly) {
      reasons.push('針對你提到嘅網球肘或手腕舊患，高吸震緩震結構能有效過濾擊球震盪，保護關節。');
    } else if (ans.backhand === 'two_hand' && numHandle >= 5.5) {
      reasons.push(`針對你習慣雙手反手抽擊，${p.handleIn} 加長握把空間充裕，副手發力完全唔頂手。`);
    } else {
      reasons.push(p.tag);
    }

    return {
      ...p,
      matchesThickness,
      rawScore: score,
      reasons: reasons.slice(0, 3),
    };
  });

  scored.sort((a, b) => {
    if (a.matchesThickness !== b.matchesThickness) return a.matchesThickness ? -1 : 1;
    return b.rawScore - a.rawScore;
  });

  const topRaw = scored[0].rawScore;
  const ranked = scored.slice(0, 6).map((p, idx) => {
    const gap = Math.max(0, topRaw - p.rawScore);
    const base = Math.min(98, Math.max(92, Math.round(78 + topRaw * 0.1)));
    const matchPercent = Math.max(78, Math.round(base - gap * 0.65 - idx * 1.1));
    return { ...p, matchPercent };
  });

  // --- F. 配對 2026 職業球壇頭 10 位球星裝備配置 ---
  const userValues = new Set(Object.values(ans));
  const proScored = TOP_10_PROS.map((pro, idx) => {
    let pts = 0;
    pro.tags.forEach((t) => {
      if (userValues.has(t)) pts += 10;
    });
    if (ans.gender === 'male' && pro.tags.includes('male')) pts += 8;
    if (ans.gender === 'female' && pro.tags.includes('female')) pts += 10;
    return { ...pro, pts, idx };
  }).sort((a, b) => b.pts - a.pts || a.idx - b.idx);

  return {
    profile,
    archetype,
    shapeReason,
    blueprint,
    top3: ranked.slice(0, 3),
    ranks4to6: ranked.slice(3, 6),
    matchedPros: proScored.slice(0, 3),
    allPros: proScored,
  };
}

// ============================================================================
// 6. 純內聯 SVG 五維能力雷達圖（力量爆發、控球精準、旋轉咬球、拍面容錯、網前手速）
// ============================================================================
function RadarChart({ stats, theme }) {
  const axes = [
    { key: 'power', label: '力量爆發', val: stats.power },
    { key: 'control', label: '控球精準', val: stats.control },
    { key: 'spin', label: '旋轉咬球', val: stats.spin },
    { key: 'forgiveness', label: '拍面容錯', val: stats.forgiveness },
    { key: 'speed', label: '網前手速', val: stats.speed },
  ];

  const size = 290;
  const cx = size / 2;
  const cy = size / 2;
  const rMax = 82;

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
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[290px] h-auto overflow-visible">
        {[25, 50, 75, 100].map((lvl) => (
          <polygon
            key={lvl}
            points={axes
              .map((_, i) => {
                const p = pt(i, lvl);
                return `${p.x},${p.y}`;
              })
              .join(' ')}
            fill={lvl === 100 ? theme.tint : 'none'}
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
          const lp = pt(i, 134);
          return (
            <g key={ax.key}>
              <circle cx={p.x} cy={p.y} r="4.5" fill={theme.primary} stroke={theme.radarDot} strokeWidth="2" />
              <text
                x={lp.x}
                y={lp.y - 4}
                textAnchor="middle"
                style={{ fill: theme.text }}
                className="text-[11px] font-bold"
              >
                {ax.label}
              </text>
              <text
                x={lp.x}
                y={lp.y + 11}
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
// 7. 球拍詳情彈窗（全部顯示克數 g 與毫米 mm）
// ============================================================================
function PaddleModal({ paddle, onClose, theme }) {
  if (!paddle) return null;
  const bars = [
    { label: '力量爆發', v: paddle.power },
    { label: '控球精準', v: paddle.control },
    { label: '旋轉咬球', v: paddle.spin },
    { label: '拍面容錯', v: paddle.forgiveness },
    { label: '網前手速', v: paddle.speed },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl border"
        style={{ backgroundColor: theme.card, borderColor: theme.border, color: theme.text }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sticky top-0 px-6 py-4 flex items-start justify-between gap-3 rounded-t-3xl z-10 border-b"
          style={{ background: theme.heroGradient, borderColor: theme.border }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className="text-xs font-black px-2.5 py-0.5 rounded-full text-white"
                style={{ backgroundColor: theme.primary }}
              >
                {paddle.brand}
              </span>
              <span
                className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border"
                style={{ borderColor: theme.border, color: theme.text }}
              >
                {SHAPE_LABELS[paddle.shape]}
              </span>
              {paddle.armFriendly && (
                <span
                  className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border"
                  style={{ color: theme.primary, borderColor: theme.border }}
                >
                  🛡️ 護肘友善
                </span>
              )}
            </div>
            <h3 className="text-xl font-black" style={{ color: theme.text }}>
              {paddle.model}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/90 hover:bg-white flex items-center justify-center font-bold text-base shrink-0 shadow-sm"
            style={{ color: theme.text }}
            aria-label="關閉"
          >
            ✕
          </button>
        </div>

        <div className="p-6 pb-8 space-y-5">
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border"
            style={{ backgroundColor: theme.tint, borderColor: theme.border }}
          >
            <p className="text-sm leading-relaxed" style={{ color: theme.text }}>
              {paddle.tag}
            </p>
            <div className="sm:text-right shrink-0 sm:pl-4 sm:border-l" style={{ borderColor: theme.border }}>
              <div className="text-[11px] font-bold" style={{ color: theme.muted }}>
                參考港幣價錢
              </div>
              <div className="text-2xl font-black" style={{ color: theme.primary }}>
                HK${paddle.priceHkd.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            {[
              ['拍型', SHAPE_LABELS[paddle.shape]],
              ['拍芯厚度', `${paddle.coreMm} mm`],
              ['球拍重量', `${paddle.weightG} g`],
              ['握把長度', paddle.handleIn],
              ['擊球手感', paddle.feel === 'soft' ? '柔和吸震' : paddle.feel === 'pop' ? '清脆爽彈' : '軟硬適中'],
              ['護肘評級', paddle.armFriendly ? '🛡️ 吸震護肘友善' : '⚡ 標準競技硬度'],
            ].map(([k, v]) => (
              <div
                key={k}
                className="rounded-xl p-3 border"
                style={{ backgroundColor: theme.bg, borderColor: theme.border }}
              >
                <div className="text-[10px] font-bold" style={{ color: theme.muted }}>
                  {k}
                </div>
                <div className="font-extrabold mt-0.5" style={{ color: theme.text }}>
                  {v}
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="text-sm font-black mb-2.5" style={{ color: theme.text }}>
              五維實戰性能數值（滿分 10 分）
            </div>
            <div className="space-y-2">
              {bars.map((b, idx) => (
                <div key={b.label} className="flex items-center gap-3 text-xs">
                  <span className="w-16 font-bold shrink-0" style={{ color: theme.muted }}>
                    {b.label}
                  </span>
                  <div className="flex-1 h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: theme.tint }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${b.v * 10}%`,
                        backgroundColor: idx % 2 === 0 ? theme.primary : theme.accent,
                      }}
                    />
                  </div>
                  <span className="w-8 text-right font-black" style={{ color: theme.text }}>
                    {b.v.toFixed(1)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. 58 款全球球拍資料庫頁面 (catalog)
// ============================================================================
function CatalogView({ onSelectPaddle, onGoQuiz, theme }) {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('ALL');
  const [shape, setShape] = useState('ALL');
  const [thickness, setThickness] = useState('ALL');
  const [budget, setBudget] = useState('ALL');
  const [armOnly, setArmOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PADDLES.filter((p) => {
      if (q && !(p.brand + ' ' + p.model + ' ' + p.tag).toLowerCase().includes(q)) return false;
      if (brand !== 'ALL' && p.brand !== brand) return false;
      if (shape !== 'ALL' && p.shape !== shape) return false;
      if (thickness === '16plus' && p.coreMm < 15) return false;
      if (thickness === '14thin' && p.coreMm > 14) return false;
      if (budget === 'under800' && p.priceHkd >= 800) return false;
      if (budget === 'under1000' && p.priceHkd > 1000) return false;
      if (budget === '800_1300' && (p.priceHkd < 800 || p.priceHkd > 1300)) return false;
      if (budget === '1300_1800' && (p.priceHkd < 1300 || p.priceHkd > 1800)) return false;
      if (budget === 'over1800' && p.priceHkd <= 1800) return false;
      if (armOnly && !p.armFriendly) return false;
      return true;
    });
  }, [search, brand, shape, thickness, budget, armOnly]);

  const hasFilter =
    search.trim() !== '' ||
    brand !== 'ALL' ||
    shape !== 'ALL' ||
    thickness !== 'ALL' ||
    budget !== 'ALL' ||
    armOnly;

  const resetFilters = () => {
    setSearch('');
    setBrand('ALL');
    setShape('ALL');
    setThickness('ALL');
    setBudget('ALL');
    setArmOnly(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
      {/* 拍庫頁頂部標題橫幅 */}
      <div
        className="rounded-3xl p-5 sm:p-6 border mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{ background: theme.heroGradient, borderColor: theme.border }}
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-black" style={{ color: theme.text }}>
            📚 {BRANDS.length} 大全球及香港熱賣品牌 · {PADDLES.length} 款實戰球拍資料庫
          </h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: theme.muted }}>
            涵蓋加長型、混合型、標準型與寬版型 1:1:1:1 平衡拍庫，點擊任何球拍卡片可查看完整五維數值
          </p>
        </div>
        <button
          onClick={onGoQuiz}
          className="px-4 py-2.5 rounded-2xl text-white text-xs sm:text-sm font-black shadow-sm self-start sm:self-center shrink-0 whitespace-nowrap"
          style={{ backgroundColor: theme.primary }}
        >
          🎯 去做 20 題配對測試 →
        </button>
      </div>

      {/* 拍型快速統計切換標籤 */}
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { id: 'ALL', label: `全部球拍 (${PADDLES.length})` },
          { id: 'Elongated', label: `加長型 (${PADDLES.filter((p) => p.shape === 'Elongated').length})` },
          { id: 'Hybrid', label: `混合型 (${PADDLES.filter((p) => p.shape === 'Hybrid').length})` },
          { id: 'Standard', label: `標準型 (${PADDLES.filter((p) => p.shape === 'Standard').length})` },
          { id: 'Widebody', label: `寬版型 (${PADDLES.filter((p) => p.shape === 'Widebody').length})` },
        ].map((tab) => {
          const active = shape === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setShape(tab.id)}
              className="px-3.5 py-2 rounded-full text-xs font-extrabold border transition-all whitespace-nowrap"
              style={
                active
                  ? { backgroundColor: theme.primary, color: '#FFFFFF', borderColor: theme.primary }
                  : { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 搜尋及多條件篩選卡片 */}
      <div
        className="rounded-2xl p-4 sm:p-5 border mb-6 space-y-3"
        style={{ backgroundColor: theme.card, borderColor: theme.border }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 搜尋品牌、型號或特點..."
            className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none"
            style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
          />
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none"
            style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
          >
            <option value="ALL">全部品牌（{BRANDS.length} 大品牌）</option>
            {BRANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <select
            value={thickness}
            onChange={(e) => setThickness(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none"
            style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
          >
            <option value="ALL">全部拍芯厚度</option>
            <option value="16plus">15mm – 16mm 控球厚芯</option>
            <option value="14thin">14mm 快彈進攻薄芯</option>
          </select>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none"
            style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
          >
            <option value="ALL">全部港幣預算</option>
            <option value="under800">HK$800 以下</option>
            <option value="under1000">HK$1,000 以下（千元內高性價比）</option>
            <option value="800_1300">HK$800 – $1,300</option>
            <option value="1300_1800">HK$1,300 – $1,800</option>
            <option value="over1800">HK$1,800 以上</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setArmOnly((v) => !v)}
              className="py-2 px-3.5 rounded-xl text-xs font-extrabold border transition-all whitespace-nowrap"
              style={
                armOnly
                  ? { backgroundColor: theme.primary, color: '#FFFFFF', borderColor: theme.primary }
                  : { backgroundColor: theme.bg, color: theme.text, borderColor: theme.border }
              }
            >
              🛡️ 護肘減震友好
            </button>
            <span className="text-xs ml-1" style={{ color: theme.muted }}>
              顯示 <strong style={{ color: theme.text }}>{filtered.length}</strong> / {PADDLES.length} 款球拍
            </span>
          </div>

          {hasFilter && (
            <button
              onClick={resetFilters}
              className="text-xs font-bold hover:underline"
              style={{ color: theme.primary }}
            >
              🔄 清除全部篩選
            </button>
          )}
        </div>
      </div>

      {/* 球拍網格 */}
      {filtered.length === 0 ? (
        <div
          className="rounded-3xl p-10 text-center border"
          style={{ backgroundColor: theme.card, borderColor: theme.border }}
        >
          <p className="font-bold mb-3" style={{ color: theme.text }}>
            搵唔到符合條件嘅球拍
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl text-white text-sm font-bold"
            style={{ backgroundColor: theme.primary }}
          >
            重設篩選條件
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelectPaddle(p)}
              className="text-left rounded-2xl p-5 border hover:shadow-md transition-all flex flex-col justify-between"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              <div className="w-full">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span
                    className="text-[11px] font-black px-2.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: theme.primary }}
                  >
                    {p.brand}
                  </span>
                  <span className="text-sm font-black shrink-0" style={{ color: theme.text }}>
                    HK${p.priceHkd.toLocaleString()}
                  </span>
                </div>
                <h3 className="font-black text-base leading-snug mb-1" style={{ color: theme.text }}>
                  {p.model}
                </h3>
                <p className="text-xs line-clamp-2 mb-3 leading-relaxed" style={{ color: theme.muted }}>
                  {p.tag}
                </p>

                <div className="grid grid-cols-3 gap-1.5 text-[11px] mb-3">
                  <div
                    className="rounded-lg px-2 py-1.5 border"
                    style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  >
                    <span className="block text-[10px]" style={{ color: theme.muted }}>
                      拍型
                    </span>
                    <span className="font-bold" style={{ color: theme.text }}>
                      {p.shape}
                    </span>
                  </div>
                  <div
                    className="rounded-lg px-2 py-1.5 border"
                    style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  >
                    <span className="block text-[10px]" style={{ color: theme.muted }}>
                      厚 / 重
                    </span>
                    <span className="font-bold" style={{ color: theme.text }}>
                      {p.coreMm}mm · {p.weightG}g
                    </span>
                  </div>
                  <div
                    className="rounded-lg px-2 py-1.5 border"
                    style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  >
                    <span className="block text-[10px]" style={{ color: theme.muted }}>
                      握把
                    </span>
                    <span className="font-bold" style={{ color: theme.text }}>
                      {p.handleIn}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 mb-3">
                  {[
                    ['力量', p.power, theme.primary],
                    ['控制', p.control, theme.accent],
                    ['旋轉', p.spin, theme.primary],
                    ['容錯', p.forgiveness, theme.accent],
                    ['手速', p.speed, theme.primary],
                  ].map(([lbl, v, col]) => (
                    <div key={lbl} className="flex items-center gap-2 text-[11px]">
                      <span className="w-8 font-bold" style={{ color: theme.muted }}>
                        {lbl}
                      </span>
                      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: theme.tint }}>
                        <div className="h-full rounded-full" style={{ width: `${v * 10}%`, backgroundColor: col }} />
                      </div>
                      <span className="w-7 text-right font-extrabold" style={{ color: theme.text }}>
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
                <span style={{ color: theme.muted }}>
                  {p.feel === 'soft' ? '柔和吸震' : p.feel === 'pop' ? '清脆爽彈' : '軟硬適中'}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {p.armFriendly && (
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: theme.tint, color: theme.primary }}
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
// 9. 主應用程式元件 (App — 預設為「🌸 莫蘭迪粉紅」主題)
// ============================================================================
export default function App() {
  const [themeKey, setThemeKey] = useState('pink');
  const theme = THEMES[themeKey];

  const [view, setView] = useState('quiz'); // 'quiz' | 'result' | 'catalog'
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showAllPros, setShowAllPros] = useState(false);
  const [modalPaddle, setModalPaddle] = useState(null);
  const [toast, setToast] = useState('');

  const toggleTheme = () => {
    setThemeKey((prev) => (prev === 'pink' ? 'teal' : 'pink'));
  };

  const resetQuiz = () => {
    setAnswers({});
    setStep(0);
    setShowAllPros(false);
    setToast('');
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectAnswer = (qId, val) => {
    const next = { ...answers, [qId]: val };
    setAnswers(next);
    setTimeout(() => {
      if (step < QUESTIONS.length - 1) {
        setStep((s) => s + 1);
      } else {
        setView('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 150);
  };

  const result = useMemo(() => {
    if (view !== 'result' || Object.keys(answers).length < QUESTIONS.length) return null;
    return runMatchingEngine(answers);
  }, [view, answers]);

  const handleCopyShare = () => {
    if (!result) return;
    const { archetype, profile, blueprint, top3, matchedPros } = result;
    const text = [
      `🏓 匹克球拍專屬配對測試結果 (${QUESTIONS.length}題 × ${PADDLES.length}款全球拍庫)`,
      `━━━━━━━━━━━━━━━━━━`,
      `${archetype.emoji} 專屬球手類型：${archetype.title}`,
      `📊 五維能力：力量爆發 ${profile.power}｜控球精準 ${profile.control}｜旋轉咬球 ${profile.spin}｜拍面容錯 ${profile.forgiveness}｜網前手速 ${profile.speed}`,
      ``,
      `📋 專屬規格處方：`,
      ...blueprint.map((b) => `${b.icon} ${b.label}：${b.value}`),
      ``,
      `🏆 Top 3 最佳配對戰拍：`,
      ...top3.map(
        (p, i) => `#${i + 1} ${p.brand} ${p.model}（${p.weightG}g · 匹配度 ${p.matchPercent}%｜HK$${p.priceHkd.toLocaleString()}）`
      ),
      ``,
      `🌟 風格相近球星參考：${matchedPros.map((pro) => `${pro.name} (${pro.paddle})`).join(' / ')}`,
    ].join('\n');

    const showCopied = () => {
      setToast('✅ 已複製測試結果！可直接貼上 WhatsApp 群組分享討論');
      setTimeout(() => setToast(''), 3200);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(showCopied)
        .catch(() => {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          showCopied();
        });
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showCopied();
    }
  };

  return (
    <div
      className="min-h-screen font-sans flex flex-col transition-colors duration-300"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {/* 複製提示橫幅 */}
      {toast && (
        <div
          className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl text-white text-xs sm:text-sm font-black shadow-lg whitespace-nowrap"
          style={{ backgroundColor: theme.primary }}
        >
          {toast}
        </div>
      )}

      {/* 手機端雙行防截斷頂部導覽列 (Sticky Header) */}
      <header
        className="sticky top-0 z-30 backdrop-blur border-b"
        style={{ backgroundColor: theme.headerBg, borderColor: theme.border }}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 sm:py-0 sm:h-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          {/* 第一行：球拍 SVG 圖示 + 完整標題「匹克球拍專屬配對測試」（永不截斷） */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setView('quiz')}
              className="flex items-center gap-2.5 text-left"
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white shadow-sm"
                style={{ backgroundColor: theme.primary }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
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
              <div>
                <div className="font-black text-base leading-tight" style={{ color: theme.text }}>
                  匹克球拍專屬配對測試
                </div>
                <div
                  className="hidden sm:block text-[10px] font-extrabold tracking-wider"
                  style={{ color: theme.primary }}
                >
                  PICKLEBALL PADDLE FINDER
                </div>
              </div>
            </button>
          </div>

          {/* 第二行：三個並排圓角膠囊按鈕 */}
          <nav className="grid grid-cols-3 sm:flex sm:items-center gap-1.5 sm:gap-2">
            <button
              onClick={toggleTheme}
              className="px-2 sm:px-3.5 py-2 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap transition-all text-center bg-white border shadow-sm"
              style={{ borderColor: theme.border, color: theme.primary }}
              title={theme.switchHint}
            >
              {theme.label}
            </button>
            <button
              onClick={resetQuiz}
              className="px-2 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap transition-all text-center"
              style={
                view === 'quiz' || view === 'result'
                  ? { backgroundColor: theme.primary, color: '#FFFFFF' }
                  : { backgroundColor: '#FFFFFF', color: theme.text, border: `1px solid ${theme.border}` }
              }
            >
              🎯 開始測試
            </button>
            <button
              onClick={() => setView('catalog')}
              className="px-2 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-extrabold whitespace-nowrap transition-all text-center"
              style={
                view === 'catalog'
                  ? { backgroundColor: theme.primary, color: '#FFFFFF' }
                  : { backgroundColor: '#FFFFFF', color: theme.text, border: `1px solid ${theme.border}` }
              }
            >
              📚 {PADDLES.length}款拍庫
            </button>
          </nav>
        </div>
      </header>

      {/* 主內容區域：加入 pb-36 確保手機底部懸浮列唔會遮擋按鈕 */}
      <main className="flex-1 pb-36">
        {view === 'catalog' && (
          <CatalogView onSelectPaddle={(p) => setModalPaddle(p)} onGoQuiz={resetQuiz} theme={theme} />
        )}

        {view === 'quiz' && (
          <div className="max-w-2xl mx-auto px-4 py-5 sm:py-7 space-y-4">
            {/* 精簡介紹橫幅（打開即見第一題，同時一目了然測試特色） */}
            <div
              className="rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
              style={{ background: theme.heroGradient, borderColor: theme.border }}
            >
              <div>
                <div className="text-xs sm:text-sm font-black" style={{ color: theme.text }}>
                  🏓 專為香港波友設計 · {QUESTIONS.length} 題零劇透實戰測試 × {PADDLES.length} 款全球拍庫
                </div>
                <p className="text-[11px] sm:text-xs mt-0.5 leading-relaxed" style={{ color: theme.muted }}>
                  無拍型或厚度術語引導，按你嘅打球習慣與手感作答，即出克數（g）規格處方與球星裝備參考！
                </p>
              </div>
              {Object.keys(answers).length > 0 && (
                <button
                  onClick={resetQuiz}
                  className="text-[11px] font-extrabold px-3 py-1.5 rounded-xl bg-white border self-start sm:self-center shrink-0 whitespace-nowrap"
                  style={{ borderColor: theme.border, color: theme.primary }}
                >
                  🔄 由第 1 題重來
                </button>
              )}
            </div>

            {(() => {
              const q = QUESTIONS[step];
              const pct = ((step + 1) / QUESTIONS.length) * 100;
              const currentVal = answers[q.id];
              return (
                <>
                  {/* 進度條 */}
                  <div>
                    <div className="flex items-center justify-between text-xs sm:text-sm font-bold mb-2">
                      <span
                        className="px-3 py-1 rounded-full text-white font-extrabold"
                        style={{ backgroundColor: theme.accent }}
                      >
                        {q.cat}
                      </span>
                      <span style={{ color: theme.muted }}>
                        第 <strong style={{ color: theme.text }}>{step + 1}</strong> / {QUESTIONS.length} 題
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

                  {/* 題目卡片 */}
                  <div
                    className="rounded-3xl p-5 sm:p-7 border shadow-sm"
                    style={{ backgroundColor: theme.card, borderColor: theme.border }}
                  >
                    <h2 className="text-lg sm:text-2xl font-black leading-snug" style={{ color: theme.text }}>
                      {q.q}
                    </h2>
                    <div
                      className="mt-3 text-xs sm:text-sm rounded-xl p-3 border leading-relaxed"
                      style={{
                        backgroundColor: theme.tint,
                        borderColor: theme.border,
                        color: theme.text,
                      }}
                    >
                      💡 {q.tip}
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {q.options.map((opt) => {
                        const active = currentVal === opt.v;
                        return (
                          <button
                            key={String(opt.v)}
                            onClick={() => selectAnswer(q.id, opt.v)}
                            className="w-full text-left p-3.5 sm:p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3"
                            style={
                              active
                                ? {
                                    borderColor: theme.primary,
                                    backgroundColor: theme.tint,
                                  }
                                : {
                                    borderColor: theme.border,
                                    backgroundColor: theme.card,
                                  }
                            }
                          >
                            <div>
                              <div className="font-extrabold text-sm sm:text-base" style={{ color: theme.text }}>
                                {opt.label}
                              </div>
                              <div className="text-xs sm:text-sm mt-0.5 leading-relaxed" style={{ color: theme.muted }}>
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
                      {step > 0 ? (
                        <button
                          onClick={() => setStep((s) => s - 1)}
                          className="px-4 py-2.5 rounded-xl text-sm font-bold hover:opacity-80 whitespace-nowrap"
                          style={{ color: theme.muted }}
                        >
                          ← 上一題
                        </button>
                      ) : (
                        <span className="text-xs font-bold" style={{ color: theme.muted }}>
                          點擊選項自動進入下一題
                        </span>
                      )}

                      {currentVal !== undefined && (
                        <button
                          onClick={() =>
                            step < QUESTIONS.length - 1 ? setStep((s) => s + 1) : setView('result')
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

        {view === 'result' && result && (
          <div className="max-w-5xl mx-auto px-4 py-8 space-y-7">
            {/* 1. Archetype Hero Card */}
            <div
              className="rounded-3xl p-6 sm:p-8 border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5"
              style={{ background: theme.heroGradient, borderColor: theme.border }}
            >
              <div>
                <div
                  className="inline-block px-3 py-1 rounded-full bg-white/90 text-xs font-extrabold mb-3 border"
                  style={{ color: theme.primary, borderColor: theme.border }}
                >
                  🏅 你嘅專屬球手類型稱號
                </div>
                <h1 className="text-3xl sm:text-4xl font-black" style={{ color: theme.text }}>
                  {result.archetype.emoji} {result.archetype.title}
                </h1>
                <div className="text-sm font-bold mt-1" style={{ color: theme.primary }}>
                  {result.archetype.en}
                </div>
                <p className="mt-3 text-sm sm:text-base leading-relaxed max-w-2xl" style={{ color: theme.text }}>
                  {result.archetype.desc}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0">
                <button
                  onClick={handleCopyShare}
                  className="px-5 py-3 rounded-2xl text-white font-black text-xs sm:text-sm shadow-sm transition-all whitespace-nowrap text-center"
                  style={{ backgroundColor: theme.primary }}
                >
                  📋 一鍵複製測試結果分享給波友
                </button>
                <button
                  onClick={resetQuiz}
                  className="px-5 py-2.5 rounded-2xl bg-white/90 hover:bg-white font-extrabold text-xs sm:text-sm border transition-all whitespace-nowrap text-center"
                  style={{ color: theme.primary, borderColor: theme.border }}
                >
                  🔄 重新測試
                </button>
              </div>
            </div>

            {/* 2. 5-Axis SVG Radar Chart & 3. Spec Prescription Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div
                className="lg:col-span-5 rounded-3xl p-6 border shadow-sm"
                style={{ backgroundColor: theme.card, borderColor: theme.border }}
              >
                <h2 className="text-lg font-black mb-1" style={{ color: theme.text }}>
                  📊 五維能力雷達圖
                </h2>
                <p className="text-xs mb-2" style={{ color: theme.muted }}>
                  根據你嘅 {QUESTIONS.length} 題實戰作答計算出各項性能比重
                </p>
                <RadarChart stats={result.profile} theme={theme} />
                <div
                  className="mt-3 pt-3 border-t space-y-2 text-xs"
                  style={{ borderColor: theme.border }}
                >
                  {[
                    ['力量爆發', result.profile.power, theme.primary],
                    ['控球精準', result.profile.control, theme.accent],
                    ['旋轉咬球', result.profile.spin, theme.primary],
                    ['拍面容錯', result.profile.forgiveness, theme.accent],
                    ['網前手速', result.profile.speed, theme.primary],
                  ].map(([lbl, v, col]) => (
                    <div key={lbl} className="flex items-center gap-2">
                      <span className="w-16 font-bold" style={{ color: theme.text }}>
                        {lbl}
                      </span>
                      <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: theme.tint }}>
                        <div className="h-full rounded-full" style={{ width: `${v}%`, backgroundColor: col }} />
                      </div>
                      <span className="w-7 text-right font-black" style={{ color: theme.text }}>
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="lg:col-span-7 rounded-3xl p-6 border shadow-sm flex flex-col justify-between"
                style={{ backgroundColor: theme.card, borderColor: theme.border }}
              >
                <div>
                  <h2 className="text-lg font-black mb-1" style={{ color: theme.text }}>
                    📋 專屬規格處方
                  </h2>
                  <p className="text-xs mb-4" style={{ color: theme.muted }}>
                    日後去實體舖試打其他牌子，跟住呢張規格處方揀就唔會中伏！
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {result.blueprint.map((b) => (
                      <div
                        key={b.label}
                        className="p-4 rounded-2xl border"
                        style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                      >
                        <div className="text-xs font-bold" style={{ color: theme.muted }}>
                          {b.icon} {b.label}
                        </div>
                        <div className="text-sm sm:text-base font-black mt-1" style={{ color: theme.text }}>
                          {b.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="mt-4 p-4 rounded-2xl border text-xs leading-relaxed"
                  style={{ backgroundColor: theme.tint, borderColor: theme.border, color: theme.text }}
                >
                  <strong>💡 拍型處方解析：</strong> {result.shapeReason}
                </div>
              </div>
            </div>

            {/* 4. Top 3 Best Matched Paddles */}
            <div>
              <h2 className="text-2xl font-black mb-1" style={{ color: theme.text }}>
                🏆 Top 3 最佳配對戰拍
              </h2>
              <p className="text-sm mb-4" style={{ color: theme.muted }}>
                從 {BRANDS.length} 大全球品牌 {PADDLES.length} 款球拍中精準配對（拍芯厚度與規格處方 100% 吻合）
              </p>

              <div className="space-y-4">
                {result.top3.map((p, idx) => (
                  <div
                    key={p.id}
                    className="rounded-3xl p-6 border shadow-sm"
                    style={
                      idx === 0
                        ? {
                            backgroundColor: theme.card,
                            borderColor: theme.primary,
                            boxShadow: `0 4px 20px -4px ${theme.tintDeep}`,
                          }
                        : {
                            backgroundColor: theme.card,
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
                            style={{ backgroundColor: idx === 0 ? theme.primary : theme.accent }}
                          >
                            {idx === 0 ? '🥇 最佳首選 #1' : idx === 1 ? '🥈 強勢亞軍 #2' : '🥉 精選季軍 #3'}
                          </span>
                          <span
                            className="px-3 py-1 rounded-full text-xs font-black"
                            style={{ backgroundColor: theme.tint, color: theme.primary }}
                          >
                            匹配度 {p.matchPercent}%
                          </span>
                          {p.armFriendly && (
                            <span
                              className="px-2.5 py-1 rounded-full text-xs font-bold border bg-white"
                              style={{ color: theme.primary, borderColor: theme.border }}
                            >
                              🛡️ 護肘減震友善
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black" style={{ color: theme.text }}>
                          {p.brand} {p.model}
                        </h3>
                        <p className="text-sm mt-1" style={{ color: theme.muted }}>
                          {p.tag}
                        </p>
                      </div>

                      <div
                        className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 p-3 sm:p-0 rounded-xl"
                        style={{ backgroundColor: theme.bg }}
                      >
                        <div className="sm:text-right">
                          <div className="text-[11px] font-bold" style={{ color: theme.muted }}>
                            參考港幣價錢
                          </div>
                          <div className="text-2xl font-black" style={{ color: theme.text }}>
                            HK${p.priceHkd.toLocaleString()}
                          </div>
                        </div>
                        <button
                          onClick={() => setModalPaddle(p)}
                          className="text-xs font-extrabold px-3.5 py-2 rounded-xl transition-all whitespace-nowrap"
                          style={{ backgroundColor: theme.tint, color: theme.primary }}
                        >
                          查看詳情 →
                        </button>
                      </div>
                    </div>

                    {/* 規格標籤與五維進度條 */}
                    <div
                      className="py-3.5 border-b space-y-3"
                      style={{ borderColor: theme.border }}
                    >
                      <div className="flex flex-wrap gap-2 text-xs font-bold">
                        {[
                          `拍型：${SHAPE_LABELS[p.shape]}`,
                          `拍芯厚度：${p.coreMm} mm`,
                          `重量：${p.weightG} g`,
                          `握把長：${p.handleIn}`,
                        ].map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 rounded-xl border"
                            style={{
                              backgroundColor: theme.bg,
                              borderColor: theme.border,
                              color: theme.text,
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-1">
                        {[
                          ['力量爆發', p.power, theme.primary],
                          ['控球精準', p.control, theme.accent],
                          ['旋轉咬球', p.spin, theme.primary],
                          ['拍面容錯', p.forgiveness, theme.accent],
                          ['網前手速', p.speed, theme.primary],
                        ].map(([lbl, v, col]) => (
                          <div
                            key={lbl}
                            className="px-2.5 py-2 rounded-xl border text-xs"
                            style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                          >
                            <div className="flex justify-between font-bold mb-1">
                              <span style={{ color: theme.muted }}>{lbl}</span>
                              <span style={{ color: theme.text }}>{v.toFixed(1)}</span>
                            </div>
                            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: theme.tint }}>
                              <div className="h-full rounded-full" style={{ width: `${v * 10}%`, backgroundColor: col }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4">
                      <div className="text-sm font-black mb-2" style={{ color: theme.text }}>
                        ✅ 點解啱你
                      </div>
                      <ul className="space-y-1.5">
                        {p.reasons.map((r, rIdx) => (
                          <li
                            key={rIdx}
                            className="text-sm border rounded-xl px-3 py-2"
                            style={{
                              backgroundColor: theme.bg,
                              borderColor: theme.border,
                              color: theme.text,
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

            {/* 5. Ranks 4–6 Hidden Gems */}
            <div
              className="rounded-3xl p-6 border shadow-sm space-y-4"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              <div>
                <h2 className="text-xl font-black" style={{ color: theme.text }}>
                  🏅 第 4 – 6 名滄海遺珠之選
                </h2>
                <p className="text-xs sm:text-sm mt-0.5" style={{ color: theme.muted }}>
                  同樣高度符合你嘅規格處方，點擊卡片可比較詳細五維數值
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {result.ranks4to6.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => setModalPaddle(p)}
                    className="text-left p-4 rounded-2xl border transition-all flex flex-col justify-between hover:shadow-sm"
                    style={{ backgroundColor: theme.bg, borderColor: theme.border }}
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
                          style={{ color: theme.primary, borderColor: theme.border }}
                        >
                          匹配度 {p.matchPercent}%
                        </span>
                      </div>
                      <div className="text-[11px] font-bold" style={{ color: theme.muted }}>
                        {p.brand}
                      </div>
                      <div className="font-black text-base mb-1" style={{ color: theme.text }}>
                        {p.model}
                      </div>
                      <div className="text-[11px] font-bold mb-2" style={{ color: theme.primary }}>
                        {SHAPE_LABELS[p.shape]} · {p.coreMm}mm · {p.weightG}g
                      </div>
                      <p className="text-xs leading-relaxed mb-3" style={{ color: theme.muted }}>
                        {p.reasons[0]}
                      </p>
                    </div>
                    <div
                      className="pt-2.5 border-t flex items-center justify-between text-xs"
                      style={{ borderColor: theme.border }}
                    >
                      <span className="font-black" style={{ color: theme.text }}>
                        HK${p.priceHkd.toLocaleString()}
                      </span>
                      <span className="font-bold" style={{ color: theme.primary }}>
                        睇詳情 →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Bottom Standalone Section: 🌟 可參考球星嘅裝備配置 */}
            <div
              className="rounded-3xl p-6 sm:p-8 border shadow-sm space-y-5"
              style={{ backgroundColor: theme.card, borderColor: theme.border }}
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span
                    className="inline-block text-xs font-extrabold px-3 py-1 rounded-full mb-2"
                    style={{ backgroundColor: theme.tint, color: theme.primary }}
                  >
                    🌟 2026 職業球壇頭 10 位球星實戰裝備配置
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black" style={{ color: theme.text }}>
                    🌟 可參考球星嘅裝備配置
                  </h2>
                  <p className="text-xs sm:text-sm mt-1" style={{ color: theme.muted }}>
                    自動配對 3 位與你打法風格最相近嘅頂尖球星，並附上業餘波友實用參考貼士：
                  </p>
                </div>

                <button
                  onClick={() => setShowAllPros((v) => !v)}
                  className="px-4 py-2 rounded-xl text-xs font-extrabold border self-start sm:self-auto whitespace-nowrap transition-all"
                  style={{
                    backgroundColor: theme.tint,
                    color: theme.primary,
                    borderColor: theme.border,
                  }}
                >
                  {showAllPros ? '收起其餘球星 ▲' : '展開睇晒全部 10 位世界頂尖球星配置 ▼'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(showAllPros ? result.allPros : result.matchedPros).map((pro, idx) => (
                  <div
                    key={pro.id}
                    className="rounded-2xl p-5 border flex flex-col justify-between space-y-3"
                    style={{
                      backgroundColor: idx < 3 ? theme.bg : theme.card,
                      borderColor: idx < 3 ? theme.accent : theme.border,
                    }}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-bold" style={{ color: theme.muted }}>
                            {pro.role}
                          </div>
                          <h3 className="text-lg font-black" style={{ color: theme.text }}>
                            {pro.name}
                          </h3>
                        </div>
                        {idx < 3 && (
                          <span
                            className="text-[10px] font-black px-2.5 py-1 rounded-full text-white shrink-0"
                            style={{ backgroundColor: theme.primary }}
                          >
                            打法相近 #{idx + 1}
                          </span>
                        )}
                      </div>

                      <div
                        className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-lg"
                        style={{ backgroundColor: theme.tint, color: theme.primary }}
                      >
                        🎯 {pro.styleTag}
                      </div>

                      <div
                        className="p-3 rounded-xl bg-white border text-xs space-y-1"
                        style={{ borderColor: theme.border }}
                      >
                        <div className="font-black" style={{ color: theme.text }}>
                          🏓 {pro.paddle}
                        </div>
                        <div style={{ color: theme.muted }}>{pro.specs}</div>
                      </div>
                    </div>

                    <div
                      className="p-3 rounded-xl border text-xs leading-relaxed"
                      style={{
                        backgroundColor: theme.tint,
                        borderColor: theme.border,
                        color: theme.text,
                      }}
                    >
                      <strong>💡 業餘波友參考貼士：</strong>
                      {pro.tip}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 7. Bottom Share & Restart Actions */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <button
                onClick={handleCopyShare}
                className="px-6 py-3.5 rounded-2xl text-white font-black text-sm sm:text-base shadow-sm transition-all whitespace-nowrap text-center"
                style={{ backgroundColor: theme.primary }}
              >
                📋 一鍵複製測試結果分享給波友
              </button>
              <button
                onClick={resetQuiz}
                className="px-6 py-3.5 rounded-2xl bg-white hover:opacity-95 font-extrabold text-sm sm:text-base border transition-all whitespace-nowrap text-center"
                style={{ color: theme.primary, borderColor: theme.border }}
              >
                🔄 重新測試
              </button>
            </div>
          </div>
        )}
      </main>

      <footer
        className="border-t py-5 text-center text-xs px-4"
        style={{ backgroundColor: theme.card, borderColor: theme.border, color: theme.muted }}
      >
        匹克球拍專屬配對測試（{QUESTIONS.length} 題 × {PADDLES.length} 款全球拍庫）· 價格與數據僅供參考，建議入手前如有試打機會先親身體驗手感。
      </footer>

      <PaddleModal paddle={modalPaddle} onClose={() => setModalPaddle(null)} theme={theme} />
    </div>
  );
}
