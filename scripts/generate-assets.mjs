import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(root, "public", "assets");

const portraits = [
  ["roland", "罗兰", "#c9c7bd", "#b85b35", "crown", "compass"],
  ["anna", "安娜", "#c9a271", "#ff7c3f", "flame", "gear"],
  ["nightingale", "夜莺", "#d7b36a", "#59b8c8", "mist", "dagger"],
  ["wendy", "温蒂", "#b58455", "#8aa768", "wind", "leaf"],
  ["tilly", "提莉", "#d5c6aa", "#6ea6d1", "star", "crown"],
  ["ashes", "灰烬", "#d6d2c7", "#9f4231", "sword", "ember"],
  ["lightning", "闪电", "#f0c85e", "#e5a947", "wing", "bolt"],
  ["maggie", "麦茜", "#f3e7cf", "#8aa768", "bird", "wing"],
  ["leaf", "叶子", "#8f6b42", "#79a85f", "leaf", "vine"],
  ["nanawa", "娜娜瓦", "#e5b48d", "#eaa2a2", "heal", "flower"],
  ["scroll", "书卷", "#7d5d48", "#d9c296", "book", "quill"],
  ["agatha", "爱葛莎", "#dfe9ed", "#87cde0", "ice", "rune"],
  ["edith", "伊蒂丝", "#b8a186", "#d0633c", "chess", "crown"],
  ["phyllis", "菲丽丝", "#c7b9a3", "#a88f6c", "armor", "rune"],
  ["celine", "赛琳", "#bda98d", "#59b8c8", "mind", "rune"],
  ["pasha", "帕莎", "#c0a978", "#e5a947", "memory", "rune"],
  ["lojia", "洛嘉", "#9f6a42", "#c65f3a", "claw", "moon"],
  ["zero", "洁萝", "#efe6d2", "#b84a4a", "halo", "lock"],
  ["vakiris", "瓦基里丝", "#8a6d8f", "#7b3d45", "horn", "mist"],
  ["lan", "岚", "#20222a", "#59b8c8", "ring", "fist"],
];

const factions = [
  ["neverwinter", "无冬", "#b85b35", "#e5a947", "city"],
  ["witch-union", "女巫", "#59b8c8", "#e5a947", "spark"],
  ["sleeping-island", "沉睡", "#6ea6d1", "#d9c296", "island"],
  ["taquila", "塔其拉", "#a88f6c", "#59b8c8", "tower"],
  ["church", "赫尔梅斯", "#ead8b5", "#b85b35", "spire"],
  ["first-army", "第一军", "#8a8d82", "#ff7c3f", "cannon"],
  ["devils", "魔鬼", "#7b3d45", "#c65f3a", "horns"],
  ["dream", "梦境", "#59b8c8", "#8aa768", "eye"],
];

await mkdir(outDir, { recursive: true });

for (const portrait of portraits) {
  const [id, name, hair, accent, symbol, extra] = portrait;
  await writeFile(join(outDir, `portrait-${id}.svg`), portraitSvg({ name, hair, accent, symbol, extra }));
}

for (const faction of factions) {
  const [id, name, primary, secondary, symbol] = faction;
  await writeFile(join(outDir, `faction-${id}.svg`), factionSvg({ name, primary, secondary, symbol }));
}

function portraitSvg({ name, hair, accent, symbol, extra }) {
  const initials = name.slice(0, 2);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="720" height="792" viewBox="0 0 720 792" role="img" aria-label="${name} 原创档案肖像">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#3c2b21"/>
      <stop offset="0.55" stop-color="#18110d"/>
      <stop offset="1" stop-color="${accent}"/>
    </linearGradient>
    <radialGradient id="halo" cx="50%" cy="31%" r="44%">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.45"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="skin" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#f0c79b"/>
      <stop offset="0.55" stop-color="#d6a575"/>
      <stop offset="1" stop-color="#8a5638"/>
    </linearGradient>
    <linearGradient id="steel" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#d9e8ee"/>
      <stop offset="0.45" stop-color="#65727b"/>
      <stop offset="1" stop-color="#171b20"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000" flood-opacity="0.42"/>
    </filter>
  </defs>
  <rect width="720" height="792" fill="url(#bg)"/>
  <path d="M0 0 H360 V792 H0 Z" fill="#9ecfe0" opacity="0.07"/>
  <path d="M360 0 H720 V792 H360 Z" fill="#d84f2f" opacity="0.07"/>
  <path d="M0 520 C150 456 235 470 360 520 C500 576 594 520 720 470 L720 792 L0 792 Z" fill="#0f0b09" opacity="0.58"/>
  <path d="M82 86 H638 V704 H82 Z" fill="none" stroke="#ead8b5" stroke-opacity="0.22" stroke-width="2"/>
  <path d="M112 116 H608 V674 H112 Z" fill="none" stroke="${accent}" stroke-opacity="0.34" stroke-width="2"/>
  <circle cx="360" cy="278" r="210" fill="url(#halo)"/>
  <g opacity="0.18" stroke="#ead8b5" stroke-width="2">
    <path d="M144 612 H576"/>
    <path d="M168 638 H552"/>
    <path d="M202 664 H518"/>
    <circle cx="360" cy="322" r="245" fill="none"/>
  </g>
  <g filter="url(#shadow)">
    <path d="M258 312 C258 211 298 154 362 154 C426 154 466 211 466 312 C466 394 420 462 360 462 C300 462 258 394 258 312 Z" fill="url(#skin)"/>
    <path d="M258 316 C246 316 238 330 242 348 C246 368 258 376 268 366 C262 348 260 332 258 316 Z" fill="#c99062"/>
    <path d="M462 316 C474 316 482 330 478 348 C474 368 462 376 452 366 C458 348 460 332 462 316 Z" fill="#a86d49"/>
    <path d="M284 274 C310 258 338 258 360 270 C386 252 430 264 452 292 C444 206 404 146 360 146 C310 146 272 202 284 274 Z" fill="${hair}"/>
    <path d="M236 306 C230 224 258 158 310 122 C354 92 414 104 456 148 C490 184 505 240 492 310 C474 250 428 216 362 216 C304 216 266 248 236 306 Z" fill="${hair}" opacity="0.94"/>
    <path d="M272 288 C300 274 326 274 344 288" fill="none" stroke="#3b251b" stroke-width="7" stroke-linecap="round" opacity="0.72"/>
    <path d="M376 288 C402 274 430 276 448 292" fill="none" stroke="#3b251b" stroke-width="7" stroke-linecap="round" opacity="0.72"/>
    <ellipse cx="318" cy="318" rx="17" ry="10" fill="#f5d2aa" opacity="0.38"/>
    <ellipse cx="402" cy="318" rx="17" ry="10" fill="#f5d2aa" opacity="0.26"/>
    <circle cx="318" cy="320" r="8" fill="#19120e"/>
    <circle cx="402" cy="320" r="8" fill="#19120e"/>
    <circle cx="321" cy="317" r="2.4" fill="#f9efe2"/>
    <circle cx="405" cy="317" r="2.4" fill="#f9efe2"/>
    <path d="M360 322 C350 354 348 374 362 382 C372 378 376 374 376 368" fill="none" stroke="#8b573a" stroke-width="6" stroke-linecap="round"/>
    <path d="M314 394 C342 414 378 416 408 394" fill="none" stroke="#6f382d" stroke-width="8" stroke-linecap="round"/>
    <path d="M294 350 C318 358 342 358 360 350 C382 360 414 360 438 350" fill="none" stroke="#8a5638" stroke-opacity="0.28" stroke-width="10" stroke-linecap="round"/>
    <path d="M278 468 C305 500 330 514 360 514 C390 514 418 500 442 468 C508 490 552 548 574 650 H146 C168 548 212 490 278 468 Z" fill="#15191e"/>
    <path d="M190 650 C214 564 270 514 360 514 C450 514 506 564 530 650 Z" fill="url(#steel)" opacity="0.84"/>
    <path d="M214 552 C248 520 292 502 360 502 C428 502 472 520 506 552 L552 650 H168 Z" fill="${accent}" opacity="0.56"/>
    <path d="M242 650 L300 522 H420 L478 650 Z" fill="#0d1015" opacity="0.42"/>
    <path d="M302 534 H418 L394 650 H326 Z" fill="#ead8b5" opacity="0.13"/>
    <path d="M236 650 C276 604 316 584 360 584 C404 584 446 604 486 650" fill="none" stroke="#ead8b5" stroke-opacity="0.18" stroke-width="7"/>
  </g>
  <g transform="translate(94 94)" opacity="0.9">
    ${symbolSvg(symbol, accent)}
  </g>
  <g transform="translate(548 94)" opacity="0.72">
    ${symbolSvg(extra, "#ead8b5")}
  </g>
  <rect x="112" y="672" width="496" height="62" rx="6" fill="#0f0b09" opacity="0.76" stroke="#ead8b5" stroke-opacity="0.24"/>
  <text x="360" y="714" text-anchor="middle" font-family="Microsoft YaHei, Noto Sans CJK SC, sans-serif" font-size="34" font-weight="800" fill="#f7ebd0">${name}</text>
  <text x="360" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="22" letter-spacing="8" fill="#ead8b5" opacity="0.58">${initials}</text>
</svg>`;
}

function factionSvg({ name, primary, secondary, symbol }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="${name} 原创势力徽记">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#38281e"/>
      <stop offset="1" stop-color="#0f0b09"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="36" fill="url(#bg)"/>
  <path d="M80 70 H432 V442 H80 Z" fill="none" stroke="#ead8b5" stroke-opacity="0.25" stroke-width="4"/>
  <path d="M108 98 H404 V414 H108 Z" fill="none" stroke="${primary}" stroke-opacity="0.45" stroke-width="4"/>
  <circle cx="256" cy="236" r="132" fill="${primary}" opacity="0.14"/>
  <circle cx="256" cy="236" r="98" fill="none" stroke="${secondary}" stroke-opacity="0.72" stroke-width="8"/>
  <g transform="translate(176 156) scale(2.5)" stroke-linejoin="round" stroke-linecap="round">
    ${symbolSvg(symbol, secondary)}
  </g>
  <rect x="128" y="354" width="256" height="58" rx="6" fill="#0f0b09" opacity="0.76" stroke="#ead8b5" stroke-opacity="0.2"/>
  <text x="256" y="393" text-anchor="middle" font-family="Microsoft YaHei, Noto Sans CJK SC, sans-serif" font-size="30" font-weight="800" fill="#f7ebd0">${name}</text>
</svg>`;
}

function symbolSvg(symbol, color) {
  const stroke = `stroke="${color}" stroke-width="8" fill="none"`;
  const fill = `fill="${color}"`;
  const symbols = {
    crown: `<path ${stroke} d="M8 50 L18 26 L34 44 L50 18 L66 44 L82 26 L92 50 Z"/><path ${stroke} d="M16 66 H84"/>`,
    compass: `<circle ${stroke} cx="50" cy="50" r="34"/><path ${fill} d="M50 18 L60 52 L50 82 L40 52 Z"/>`,
    flame: `<path ${fill} d="M52 8 C78 40 78 68 52 88 C22 69 26 42 44 26 C43 44 55 50 60 36 C63 25 58 16 52 8 Z"/>`,
    gear: `<circle ${stroke} cx="50" cy="50" r="18"/><path ${stroke} d="M50 10 V24 M50 76 V90 M10 50 H24 M76 50 H90 M22 22 L32 32 M68 68 L78 78 M78 22 L68 32 M32 68 L22 78"/>`,
    mist: `<path ${stroke} d="M10 34 C28 24 42 44 58 34 C70 28 80 28 92 34 M8 56 C28 46 42 66 60 56 C72 50 82 50 94 56 M18 76 H82"/>`,
    dagger: `<path ${fill} d="M50 8 L62 52 L50 88 L38 52 Z"/><path ${stroke} d="M28 54 H72"/>`,
    wind: `<path ${stroke} d="M10 36 H68 C88 36 88 12 68 14 M20 56 H86 M14 74 H58 C76 74 76 94 58 94"/>`,
    leaf: `<path ${fill} d="M16 72 C30 20 70 12 92 16 C88 54 64 84 16 72 Z"/><path ${stroke} d="M22 68 C42 58 58 44 80 22"/>`,
    star: `<path ${fill} d="M50 10 L62 38 L92 40 L68 58 L76 88 L50 72 L24 88 L32 58 L8 40 L38 38 Z"/>`,
    sword: `<path ${fill} d="M50 6 L62 54 L50 88 L38 54 Z"/><path ${stroke} d="M24 58 H76 M38 88 H62"/>`,
    ember: `<circle ${fill} cx="50" cy="50" r="28"/><circle fill="#0f0b09" cx="50" cy="50" r="12"/>`,
    wing: `<path ${fill} d="M10 70 C28 28 62 16 94 18 C72 34 62 48 58 72 C42 60 26 64 10 70 Z"/>`,
    bolt: `<path ${fill} d="M58 8 L22 56 H48 L38 94 L80 40 H54 Z"/>`,
    bird: `<path ${fill} d="M10 58 C32 22 58 22 92 50 C64 44 52 58 44 78 C38 62 24 58 10 58 Z"/>`,
    vine: `<path ${stroke} d="M20 86 C48 62 42 28 80 14"/><path ${fill} d="M24 48 C10 36 12 22 34 20 C40 34 36 44 24 48 Z"/><path ${fill} d="M58 58 C76 50 90 58 88 80 C72 82 62 74 58 58 Z"/>`,
    heal: `<path ${fill} d="M38 12 H62 V38 H88 V62 H62 V88 H38 V62 H12 V38 H38 Z"/>`,
    flower: `<circle ${fill} cx="50" cy="50" r="11"/><circle ${fill} cx="50" cy="22" r="14"/><circle ${fill} cx="50" cy="78" r="14"/><circle ${fill} cx="22" cy="50" r="14"/><circle ${fill} cx="78" cy="50" r="14"/>`,
    book: `<path ${stroke} d="M18 20 H46 C54 20 58 26 58 34 V88 C58 80 52 76 44 76 H18 Z M58 34 C58 26 64 20 72 20 H96 V76 H70 C62 76 58 80 58 88 Z"/>`,
    quill: `<path ${fill} d="M82 12 C46 18 24 42 20 84 C46 70 76 46 82 12 Z"/><path ${stroke} d="M22 82 C40 60 58 42 76 20"/>`,
    ice: `<path ${stroke} d="M50 8 V92 M14 30 L86 70 M86 30 L14 70"/><circle ${fill} cx="50" cy="50" r="8"/>`,
    rune: `<path ${stroke} d="M24 80 L50 14 L76 80 M34 56 H66"/>`,
    chess: `<path ${fill} d="M34 24 C34 14 66 14 66 24 C66 32 58 38 58 50 H42 C42 38 34 32 34 24 Z M30 58 H70 L78 86 H22 Z"/>`,
    armor: `<path ${fill} d="M50 10 L86 28 C82 62 70 82 50 94 C30 82 18 62 14 28 Z"/><path fill="#0f0b09" d="M50 26 L68 36 C64 58 58 70 50 78 C42 70 36 58 32 36 Z"/>`,
    mind: `<circle ${stroke} cx="50" cy="50" r="32"/><path ${stroke} d="M28 50 H72 M50 28 V72 M32 32 L68 68 M68 32 L32 68"/>`,
    memory: `<path ${stroke} d="M22 20 H78 V80 H22 Z M34 32 H66 M34 48 H66 M34 64 H56"/>`,
    claw: `<path ${fill} d="M28 12 C38 38 36 62 24 88 C50 68 56 42 52 14 C62 38 64 62 58 90 C82 66 86 38 76 16 C82 22 88 32 92 44 C88 70 70 90 48 94 C28 90 12 74 8 50 C12 34 18 22 28 12 Z"/>`,
    moon: `<path ${fill} d="M64 12 C42 20 28 42 34 64 C40 84 62 94 84 84 C72 98 48 98 30 84 C8 66 8 32 30 14 C42 4 56 4 64 12 Z"/>`,
    halo: `<circle ${stroke} cx="50" cy="22" r="18"/><path ${stroke} d="M50 42 V90 M28 60 H72"/>`,
    lock: `<rect ${stroke} x="24" y="44" width="52" height="42" rx="4"/><path ${stroke} d="M34 44 V32 C34 12 66 12 66 32 V44"/>`,
    horn: `<path ${fill} d="M20 18 C38 24 48 38 48 58 C34 48 22 36 20 18 Z M80 18 C62 24 52 38 52 58 C66 48 78 36 80 18 Z"/><circle ${stroke} cx="50" cy="64" r="22"/>`,
    ring: `<circle ${stroke} cx="50" cy="50" r="34"/><circle ${stroke} cx="50" cy="50" r="18"/>`,
    fist: `<path ${fill} d="M24 42 C24 30 40 30 40 42 V34 C40 22 56 22 56 34 V42 C56 30 72 30 72 42 V52 C80 54 84 62 82 72 C78 88 62 94 48 92 C32 90 22 78 22 62 Z"/>`,
    city: `<path ${fill} d="M18 86 V40 H32 V24 H46 V44 H56 V18 H72 V40 H86 V86 Z"/>`,
    spark: `<path ${fill} d="M50 8 L60 40 L92 50 L60 60 L50 92 L40 60 L8 50 L40 40 Z"/>`,
    island: `<path ${fill} d="M18 72 C34 56 66 56 82 72 C66 84 34 84 18 72 Z"/><path ${stroke} d="M50 60 V18 M50 18 C70 22 72 40 54 44 M50 18 C28 24 30 42 48 44"/>`,
    tower: `<path ${fill} d="M32 88 V30 L50 12 L68 30 V88 Z"/><path fill="#0f0b09" d="M44 42 H56 V88 H44 Z"/>`,
    spire: `<path ${fill} d="M50 8 L74 88 H26 Z"/><path fill="#0f0b09" d="M44 42 H56 V88 H44 Z"/>`,
    cannon: `<path ${fill} d="M18 58 L72 34 L80 50 L26 74 Z"/><circle ${stroke} cx="34" cy="76" r="12"/><path ${stroke} d="M70 32 L88 24"/>`,
    horns: `<path ${fill} d="M22 14 C44 24 46 46 44 68 C30 56 20 38 22 14 Z M78 14 C56 24 54 46 56 68 C70 56 80 38 78 14 Z"/><path ${stroke} d="M30 80 H70"/>`,
    eye: `<path ${stroke} d="M8 50 C28 24 72 24 92 50 C72 76 28 76 8 50 Z"/><circle ${fill} cx="50" cy="50" r="12"/>`,
  };

  return symbols[symbol] ?? symbols.spark;
}
