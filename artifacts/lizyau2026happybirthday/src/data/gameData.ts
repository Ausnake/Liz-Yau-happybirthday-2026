import img1 from "@assets/liz_1781688830844.jpg";
import img2 from "@assets/2_1781102979533.jpg";
import img3 from "@assets/b_1781688248663.jpg";
import img4 from "@assets/4_1781102979533.jpg";
import img5 from "@assets/5_1781102979534.jpg";
import img6 from "@assets/1_1781267234113.jpg";
import img7 from "@assets/2_1781267234114.jpg";
import img8 from "@assets/3_1781267234115.jpg";
import img9 from "@assets/4_1781267234115.jpg";
import img10 from "@assets/5_1781267234115.jpg";
import imgGem from "@assets/1_1781186247542.jpg";
import imgChip from "@assets/2_1781186247543.jpg";
import imgTicket from "@assets/3_1781186247544.jpg";
import imgKoala from "@assets/4_1781186247544.jpg";
import imgSkirt from "@assets/sk_1781689080462.jpg";
import imgBroom from "@assets/LINE_ALBUM_Liz的可愛小島_260702_1_1782990088306.jpg";
import imgBinoculars from "@assets/LINE_ALBUM_Liz的可愛小島_260702_2_1782990194322.jpg";

export interface Character {
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  image: string;
  stats: { label: string; eng: string; value: number; max: number; color: string }[];
  class: string;
  title: string;
}

export interface Creature {
  id: string;
  name: string;
  image: string;
  isGif: boolean;
  type: string;
  desc: string;
}

export interface Item {
  id: string;
  name: string;
  image: string;
  isGif: boolean;
  rarity: string;
  desc: string;
}

export const character: Character = {
  name: "Liz Yau",
  level: 29,
  hp: 100,
  maxHp: 100,
  image: img1,
  class: "冒險者",
  title: "★ 毛茸茸夥伴收藏家 ★",
  stats: [
    { label: "治癒", eng: "HEAL", value: 99, max: 100, color: "#e87e7e" },
    { label: "勇氣", eng: "BRAV", value: 85, max: 100, color: "#7ec87e" },
    { label: "智慧", eng: "WIS",  value: 90, max: 100, color: "#7eaee8" },
    { label: "創意", eng: "CREA", value: 85, max: 100, color: "#f4a7c7" },
    { label: "幸運", eng: "LUCK", value: 95, max: 100, color: "#f5d76e" },
  ],
};

export const mounts: Creature[] = [
  {
    id: "qiuqiu",
    name: "球球",
    image: img2,
    isGif: false,
    type: "精靈",
    desc: "圓滾滾的雪枝妖精，載著主人飛翔於天際",
  },
  {
    id: "baobao",
    name: "包包",
    image: img3,
    isGif: false,
    type: "精靈",
    desc: "黑白花紋的豚鼠夥伴，奔跑速度出乎意料地快",
  },
];

export const companions: Creature[] = [
  {
    id: "chefcat",
    name: "大廚貓貓",
    image: img5,
    isGif: false,
    type: "精靈",
    desc: "身穿白色廚師服的灰色貓貓，料理技術一流，擁有神秘的肉球魔法",
  },
];

export const items: Item[] = [
  {
    id: "car-license",
    name: "汽車駕照",
    image: img6,
    isGif: false,
    rarity: "稀有",
    desc: "機動車輛駕駛許可證，授權駕駛各種普通汽車",
  },
  {
    id: "forklift-license",
    name: "叉車駕照",
    image: img7,
    isGif: false,
    rarity: "史詩",
    desc: "叉車操作員特殊執照，能操控神奇的叉車機械",
  },
  {
    id: "koala-photo",
    name: "抱無尾熊的照片",
    image: img8,
    isGif: false,
    rarity: "傳說",
    desc: "2025.12.17 珍貴回憶——Liz 抱著可愛無尾熊的珍藏照片",
  },
  {
    id: "sydney-fireworks",
    name: "雪梨跨年煙火照片",
    image: img9,
    isGif: false,
    rarity: "傳說",
    desc: "2026.01.01 雪梨跨年煙火的絢爛夜景",
  },
  {
    id: "camera",
    name: "鼻嘎機",
    image: img10,
    isGif: false,
    rarity: "罕見",
    desc: "淡紫色迷你相機，記錄生命中每個美好的瞬間",
  },
  {
    id: "gem",
    name: "南十字寶石",
    image: imgGem,
    isGif: false,
    rarity: "史詩",
    desc: "探索南半球地圖有機率獲得的限定道具，寶石裡的南十字星閃閃發光",
  },
  {
    id: "chip",
    name: "幸運籌碼",
    image: imgChip,
    isGif: false,
    rarity: "史詩",
    desc: "在賭場中進行遊戲時 幸運值增強5%",
  },
  {
    id: "ticket",
    name: "郵輪船票 2 張",
    image: imgTicket,
    isGif: false,
    rarity: "罕見",
    desc: "通往豪華郵輪旅行的雙人船票",
  },
  {
    id: "koala-baby",
    name: "無尾熊寶寶",
    image: imgKoala,
    isGif: false,
    rarity: "史詩",
    desc: "解鎖「抱無尾熊」成就後，有極小機率獲得",
  },
  {
    id: "skirt-coupon",
    name: "漂亮裙裙兌換券",
    image: imgSkirt,
    isGif: false,
    rarity: "稀有",
    desc: "憑此券可免費在服裝商店兌換一套漂亮裙裙套裝",
  },
  {
    id: "magic-broom",
    name: "魔法掃把",
    image: imgBroom,
    isGif: false,
    rarity: "稀有",
    desc: "用心感受，也許就能飛起來！",
  },
  {
    id: "whale-binoculars",
    name: "鯨魚望遠鏡",
    image: imgBinoculars,
    isGif: false,
    rarity: "罕見",
    desc: "解鎖「眺望鯨魚」成就後，有機率獲得",
  },
];
