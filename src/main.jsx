import { StrictMode, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Archive,
  BookOpen,
  Factory,
  Filter,
  Flame,
  Landmark,
  Lock,
  Map,
  Shield,
  Sparkles,
  Swords,
  Unlock,
  Users,
  Home,
  ScrollText,
} from "lucide-react";
import {
  characterGroups,
  characters,
  factions,
  factionGroups,
  timeline,
  values,
  worldSystems,
  techShowcase,
} from "./data/archive.js";
import "./styles.css";

const asset = (file) => `/assets/${file}`;
const portraitSrc = (portrait) => {
  const pm = portrait.replace(".svg", "-popmart.svg");
  return { pm, original: asset(portrait) };
};

const TABS = [
  { id: "home", label: "首页", icon: <Home size={16} /> },
  { id: "timeline", label: "时间线", icon: <ScrollText size={16} /> },
  { id: "world", label: "世界观", icon: <Sparkles size={16} /> },
  { id: "characters", label: "人物馆", icon: <Users size={16} /> },
  { id: "factions", label: "势力谱系", icon: <Shield size={16} /> },
  { id: "tech", label: "技术产物", icon: <Factory size={16} /> },
  { id: "values", label: "价值观", icon: <Landmark size={16} /> },
];

const magicProfiles = {
  罗兰: ["mandate", "王权齿轮", "把工程知识、行政命令与军工生产压成同一套国家机器。"],
  安娜: ["flame", "高温焰核", "火焰呈稳定锋刃与熔炉核心形态，适合精密加工和冶金。"],
  夜莺: ["mist", "迷雾裂隙", "能力像折叠的灰雾走廊，用于潜行、侦察和近卫压制。"],
  温蒂: ["wind", "风环", "气流绕身成环，偏向保护、托举、缓冲与队伍协调。"],
  提莉: ["star", "星轨感知", "魔力呈星盘轨迹，强调学习、感知与女巫组织能力。"],
  灰烬: ["blade", "超凡剑弧", "力量凝成近身斩击的轨迹，突出冲锋、护卫和牺牲。"],
  闪电: ["bolt", "空域电弧", "魔力像金色航线，连接侦察、速度与天空开拓。"],
  麦茜: ["wing", "变形羽影", "能力以轻盈羽影和动物轮廓展开，适合隐蔽协同。"],
  叶子: ["leaf", "绿脉林冠", "魔力像根系和叶脉扩散，作用于作物、森林和生态承载。"],
  娜娜瓦: ["heal", "愈合水膜", "能力呈柔软的生命薄膜，包裹伤口并促成组织复原。"],
  书卷: ["book", "记忆书页", "魔力像翻动的档案页，保存、整理和再分发知识。"],
  爱葛莎: ["ice", "冰晶方程", "冰晶结构像研究公式，连接古代知识与现代实验。"],
  伊蒂丝: ["chess", "北地棋盘", "政治判断像战局棋盘，拆解贵族、军队与风险。"],
  菲丽丝: ["armor", "神罚残甲", "力量表现为沉重甲胄轮廓，承载塔其拉遗民的战争代价。"],
  赛琳: ["mind", "意识星图", "魔力像精神坐标网，用于记忆、研究和古代情报。"],
  帕莎: ["memory", "历史环廊", "能力呈环形档案库，保存上古失败与未完成的答案。"],
  洛嘉: ["claw", "兽化月爪", "魔力像月下爪痕，强化突击、追踪和野外生存。"],
  洁萝: ["halo", "灵魂圣环", "能力围绕意识战场展开，像圣环也像牢笼。"],
  瓦基里丝: ["horn", "红雾角冠", "魔力带有高阶魔鬼的红雾脉冲，展示异文明指挥逻辑。"],
  岚: ["ring", "梦境武环", "能力像武道圆环，强调身体、意志和梦境规则的同步。"],
  梅姬: ["alchemy", "炼金方程", "把化学反应压成可重复的工艺流程，用于材料处理和化工生产。"],
  卡尔文: ["gear", "蒸汽齿轮", "把机械图纸转化为可维护的工业系统，强调工程制图和细节精度。"],
  蜜雪儿: ["ink", "印刷印记", "能力像扩散的墨迹，作用于知识传播、印刷和公共舆论。"],
  南希: ["logistics", "后勤网脉", "能力像物资流动的网络，用于统筹、调度和高效分配。"],
  伊凡: ["intel", "情报之眼", "能力像精密分析图，把细节、数据和异常信号编织成判断。"],
  莫里斯: ["treasury", "财政天平", "能力像货币与资源的平衡，用于财政模型、税制设计和流通管理。"],
  希达: ["reform", "改革星火", "能力从内部瓦解旧信仰的叙事逻辑，重建更真实的信仰框架。"],
  塔娅: ["memory-fragment", "记忆碎片", "能力像拼图一样收集和重组古代记忆碎片，帮助还原历史真相。"],
  熔炉: ["forge", "熔炉之心", "能力像高温熔炼，把原料精准加工成可量产的工业兵器。"],
  星织: ["star-weave", "星织感知", "能力像梦境中的星盘网络，捕捉预警信号并传递到现实。"],
  红桃: ["trade", "商路红线", "能力像无形的贸易网络，把物资、情报和外交机会连接起来。"],
  卡莉: ["enchant", "附魔印记", "能力像注入武器的符文，把女巫能量固化在金属中用于强化。"],
};

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [spoilerUnlocked, setSpoilerUnlocked] = useState(false);
  const [activeCharacterGroup, setActiveCharacterGroup] = useState("全部");
  const [activeFactionGroup, setActiveFactionGroup] = useState("全部");
  const [openEra, setOpenEra] = useState(timeline[0]?.id);

  const visibleCharacters = useMemo(() => {
    return characters.filter((character) => {
      const groupMatch =
        activeCharacterGroup === "全部" ||
        character.groups.includes(activeCharacterGroup);
      const spoilerMatch = spoilerUnlocked || !character.spoiler;
      return groupMatch && spoilerMatch;
    });
  }, [activeCharacterGroup, spoilerUnlocked]);

  const visibleFactions = useMemo(() => {
    return factions.filter((faction) => {
      const groupMatch =
        activeFactionGroup === "全部" ||
        faction.groups.includes(activeFactionGroup);
      const spoilerMatch = spoilerUnlocked || !faction.spoiler;
      return groupMatch && spoilerMatch;
    });
  }, [activeFactionGroup, spoilerUnlocked]);

  return (
    <div className="app">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        spoilerUnlocked={spoilerUnlocked}
        setSpoilerUnlocked={setSpoilerUnlocked}
        tabs={TABS}
      />

      <div className="page-layers">
        <div className={`page-layer layer-home ${activeTab === "home" ? "is-active" : ""}`}>
          <div className="layer-bg" />
          <div className="layer-content">
            <HomePage spoilerUnlocked={spoilerUnlocked} setSpoilerUnlocked={setSpoilerUnlocked} setActiveTab={setActiveTab} />
          </div>
        </div>

        <div className={`page-layer ${activeTab === "timeline" ? "is-active" : ""}`}>
          <div className="layer-bg" />
          <div className="layer-content">
            <TimelinePage spoilerUnlocked={spoilerUnlocked} openEra={openEra} setOpenEra={setOpenEra} />
          </div>
        </div>

        <div className={`page-layer ${activeTab === "world" ? "is-active" : ""}`}>
          <div className="layer-bg" />
          <div className="layer-content">
            <WorldPage spoilerUnlocked={spoilerUnlocked} />
          </div>
        </div>

        <div className={`page-layer ${activeTab === "characters" ? "is-active" : ""}`}>
          <div className="layer-bg" />
          <div className="layer-content">
            <CharactersPage
              activeGroup={activeCharacterGroup}
              setActiveGroup={setActiveCharacterGroup}
              characters={visibleCharacters}
              spoilerUnlocked={spoilerUnlocked}
            />
          </div>
        </div>

        <div className={`page-layer ${activeTab === "factions" ? "is-active" : ""}`}>
          <div className="layer-bg" />
          <div className="layer-content">
            <FactionsPage
              activeGroup={activeFactionGroup}
              setActiveGroup={setActiveFactionGroup}
              factions={visibleFactions}
              spoilerUnlocked={spoilerUnlocked}
            />
          </div>
        </div>

        <div className={`page-layer ${activeTab === "tech" ? "is-active" : ""}`}>
          <div className="layer-bg" />
          <div className="layer-content">
            <TechPage spoilerUnlocked={spoilerUnlocked} />
          </div>
        </div>

        <div className={`page-layer ${activeTab === "values" ? "is-active" : ""}`}>
          <div className="layer-bg" />
          <div className="layer-content">
            <ValuesPage />
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({ activeTab, setActiveTab, spoilerUnlocked, setSpoilerUnlocked, tabs }) {
  return (
    <header className="tab-header">
      <div className="tab-header-inner">
        <a className="brand" aria-label="无冬档案馆">
          <span className="brand-mark">
            <Archive size={16} />
          </span>
          <span>无冬档案馆</span>
        </a>

        <nav className="tab-nav" aria-label="页面导航">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? "is-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
              type="button"
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <button
          className={`spoiler-toggle ${spoilerUnlocked ? "is-unlocked" : ""}`}
          type="button"
          onClick={() => setSpoilerUnlocked((v) => !v)}
        >
          {spoilerUnlocked ? <Unlock size={15} /> : <Lock size={15} />}
          <span>{spoilerUnlocked ? "已解锁" : "解锁"}</span>
        </button>
      </div>
    </header>
  );
}

function HomePage({ spoilerUnlocked, setSpoilerUnlocked, setActiveTab }) {
  return (
    <div className="home-page">
      <div className="home-hero">
        <p className="section-code">Neverwinter Archive / Witch & Industry</p>
        <h1>无冬档案馆</h1>
        <p className="home-sub">从边陲镇到文明战争的世界观档案</p>
        <p className="home-desc">
          把《放开那个女巫》的时间推进、魔力系统、工业组织、势力冲突与价值观转向整理成可切换浏览的档案站。
        </p>
      </div>

      <div className="home-cards">
        {[
          { tab: "timeline", icon: <ScrollText size={28} />, title: "时间线", desc: "按卷分期，从边陲镇求生到文明战争", color: "#caa45d" },
          { tab: "world", icon: <Sparkles size={28} />, title: "世界观", desc: "3D交互地图 + 魔力体系、神罚石、工业与政治", color: "#8fd2e8" },
          { tab: "characters", icon: <Users size={28} />, title: "人物馆", desc: "32位角色的泡泡玛特风格档案", color: "#e88898" },
          { tab: "factions", icon: <Shield size={28} />, title: "势力谱系", desc: "无冬城、教会、塔其拉、魔鬼等", color: "#9bcf76" },
          { tab: "tech", icon: <Factory size={28} />, title: "技术产物", desc: "蒸汽机、火炮、铁路与异文明遗产", color: "#c6e4ef" },
          { tab: "values", icon: <Landmark size={28} />, title: "价值观", desc: "理性实证、反迫害与技术为人民服务", color: "#d0a0c0" },
        ].map((card) => (
          <button
            key={card.tab}
            className="home-card"
            type="button"
            onClick={() => setActiveTab(card.tab)}
            style={{ "--card-color": card.color }}
          >
            <span className="home-card-icon" style={{ color: card.color }}>{card.icon}</span>
            <strong>{card.title}</strong>
            <small>{card.desc}</small>
          </button>
        ))}
      </div>

      <div className="home-stats">
        <div className="stat-item">
          <strong>4</strong>
          <span>卷轴阶段</span>
        </div>
        <div className="stat-item">
          <strong>32</strong>
          <span>人物肖像</span>
        </div>
        <div className="stat-item">
          <strong>6</strong>
          <span>势力派系</span>
        </div>
        <div className="stat-item">
          <strong>20+</strong>
          <span>地图城邦</span>
        </div>
        <div className="stat-item">
          <strong>{spoilerUnlocked ? "ON" : "LOCK"}</strong>
          <span>后期档案</span>
        </div>
      </div>

      <button className="home-unlock-btn" type="button" onClick={() => setSpoilerUnlocked(true)}>
        <Sparkles size={16} />
        {spoilerUnlocked ? "后期档案已开放" : "开放塔其拉后期档案"}
      </button>
    </div>
  );
}

function TimelinePage({ spoilerUnlocked, openEra, setOpenEra }) {
  return (
    <div className="page-scroll">
      <div className="page-title-bar">
        <h2>时间发展进度</h2>
        <p>按阅读体验分层：前期先看边陲镇如何活下来，后期解锁文明战争与世界真相。</p>
      </div>
      <div className="timeline">
        {timeline.map((era) => {
          const locked = era.spoiler && !spoilerUnlocked;
          const open = openEra === era.id && !locked;
          return (
            <div className={`era-node ${open ? "is-open" : ""} ${locked ? "is-locked" : ""}`} key={era.id}>
              <article className={`era-card ${open ? "is-open" : ""} ${locked ? "is-locked" : ""}`}>
                <button className="era-button" type="button" onClick={() => !locked && setOpenEra(open ? "" : era.id)}>
                  <span className="era-index">{era.index}</span>
                  <span>
                    <strong>{era.title}</strong>
                    <small>{era.volume}</small>
                  </span>
                  {locked ? <Lock size={18} /> : <span className="era-arrow">{open ? "▲" : "▼"}</span>}
                </button>
                {locked ? (
                  <div className="spoiler-panel"><Lock size={16} /><span>后期档案已折叠</span></div>
                ) : (
                  <div className="era-detail" hidden={!open}>
                    <p>{era.summary}</p>
                    <div className="era-columns">
                      <InfoList title="关键事件" items={era.events} />
                      <InfoList title="制度与技术变化" items={era.shifts} />
                    </div>
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   COMPLETE REDESIGN: 3D Interactive World Map
   Accurate geography + detailed terrain + proper 3D effect
   ────────────────────────────────────────────────────────── */
function WorldPage({ spoilerUnlocked }) {
  const [hoverLoc, setHoverLoc] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  useEffect(() => { setMapLoaded(true); }, []);

  // ── MAP DATA ──────────────────────────────────────────────
  // 坐标: viewBox 920×640, W在左 E在右
  // 绝境山脉 NW-SE: (310,70)→(460,510), 山以东=王国, 山以西=沃土平原+魔鬼
  // 山脉线上: y=150→x≈325, y=300→x≈375, y=450→x≈427

  const locations = [
    // ── 灰堡王国 (EAST of mountains) ──
    { id:"neverwinter", x:435, y:315, n:"无冬城", e:"Neverwinter",
      d:"罗兰在边陲镇基础上建立的新兴工业之城。位于绝境山脉东麓，赤水河北岸，迷藏森林以东。安娜的火焰驱动着工厂与冶金业，蒸汽机、铁路、印刷机皆诞生于此。",
      t:"雄城" },
    { id:"longsong", x:475, y:370, n:"长歌要塞", e:"Longsong Stronghold",
      d:"西境最关键的军事要塞。距无冬城陆地行军约三天，横跨赤水河中游。莱恩公爵驻地，近两百年经营，人口过万。",
      t:"要塞" },
    { id:"redwater-city", x:515, y:385, n:"赤水城", e:"Redwater City",
      d:"赤水河畔的渡口城市，连接西境与王都的水路枢纽。从无冬城到王都水路约1300公里，船程约6天。",
      t:"渡口" },
    { id:"dawn-capital", x:575, y:305, n:"晨光城", e:"City of Dawn",
      d:"灰堡王国王都，温布顿王室权力中心。王宫宏伟、大剧院闻名，城墙石材取自坠龙岭。罗兰在此加冕为王。",
      t:"王都" },
    { id:"silver", x:565, y:335, n:"银光城", e:"Silver City",
      d:"四公主提莉封地，盛产银矿。夜莺与温蒂的故乡，位于王都西南。",
      t:"银矿" },
    { id:"clearwater", x:605, y:415, n:"碧水港", e:"Port of Clearwater",
      d:"三公主嘉西亚封地，灰堡最大海港。黑帆舰队母港，邪月影响较小。",
      t:"海港" },
    { id:"valencia", x:615, y:240, n:"金穗城", e:"Valencia",
      d:"二王子提费科封地，灰堡最富饶的城市。盛产粮食，仓廪充实。",
      t:"粮仓" },
    { id:"coldwind", x:455, y:165, n:"寒风岭", e:"Coldwind Ridge",
      d:"大王子戈隆封地，灰堡北境苦寒之地。与教会暗中有联系。",
      t:"险地" },
    { id:"eagle", x:525, y:390, n:"雄鹰城", e:"Eagle City",
      d:"南境腹地和平之城，几乎不设防。周边农田广袤。",
      t:"城镇" },
    { id:"seawind", x:640, y:315, n:"海风郡", e:"Seawindshire",
      d:"东境沿海郡城，温蒂与书卷出身地。海风习习渔业发达。",
      t:"城镇" },
    { id:"fallen-dragon", x:555, y:400, n:"坠龙岭", e:"Fallen Dragon Ridge",
      d:"灰堡南境石料产地。王都城墙石材来于此，地貌嶙峋。",
      t:"矿场" },
    { id:"festive-harbor", x:500, y:460, n:"新月港", e:"Festive Harbor",
      d:"罗兰在南境建立的新港，海上丝路枢纽，连接灰堡与极南境。",
      t:"港口" },

    // ── 永冬王国 (far north) ──
    { id:"everwinter", x:420, y:75, n:"永冬城", e:"Everwinter City",
      d:"永冬王国首都，大陆最北端。常年冰雪覆盖，以巨石寒铁筑城。",
      t:"王都" },
    { id:"frost", x:385, y:105, n:"霜语镇", e:"Frost Town",
      d:"永冬王国南部边境小镇，与外界的贸易前哨。",
      t:"城镇" },

    // ── 狼心王国 (northeast) ──
    { id:"wolfheart", x:635, y:138, n:"狼心城", e:"Wolfheart City",
      d:"狼心王国首都，以狼骑兵闻名。城市粗犷雄浑，崇尚武力。",
      t:"王都" },
    { id:"broken-tooth", x:605, y:185, n:"断齿堡", e:"Broken Tooth Castle",
      d:"狼心王国南境要塞，曾阻击教会军队。",
      t:"要塞" },

    // ── 晨曦王国 (far east) ──
    { id:"dawn-kingdom", x:730, y:285, n:"晨曦城", e:"City of Glow",
      d:"晨曦王国首都，大陆最东端。蛇身权杖为徽记。",
      t:"王都" },
    { id:"northshire", x:690, y:240, n:"北郡", e:"Northshire",
      d:"晨曦王国北部富饶农业郡。",
      t:"粮仓" },

    // ── 教会圣城 (in the mountain gap) ──
    { id:"hermes", x:370, y:205, n:"赫尔梅斯", e:"Hermes",
      d:"教会新圣城，建于绝境山脉之巅的赫尔梅斯高原上。与四大王国接壤，审判军与神罚军的指挥中枢。",
      t:"圣城" },

    // ── 沃土平原 WEST of mountains ──
    { id:"taquila", x:255, y:455, n:"塔其拉", e:"Taquila",
      d:"古代女巫帝国圣城遗址，位于沃土平原南端。保存着前两次神意之战的技术遗存。",
      t:"遗址" },
    { id:"plains", x:230, y:340, n:"沃土平原", e:"Fertile Plains",
      d:"古代女巫联合会的故土，物产丰饶的原野。如今被魔鬼占据，是第三次神意之战主战场。",
      t:"平原" },
    { id:"demon", x:180, y:280, n:"魔鬼营地", e:"Demon Camp",
      d:"魔鬼在沃土平原上的前进据点。黑石尖塔高耸，红雾弥漫。",
      t:"禁地" },

    // ── 极南境 ──
    { id:"iron-city", x:470, y:515, n:"铁砂城", e:"Ironsand City",
      d:"极南境工业重镇，以丰富的铁矿和莫金沙民的人力为核心。",
      t:"工业" },

    // ── 岛屿 ──
    { id:"sleeping", x:850, y:420, n:"沉睡岛", e:"Sleeping Island",
      d:"提莉的女巫避难所，位于大陆东南海域。曾有三百余名女巫聚居。",
      t:"岛屿" },
    { id:"fjord", x:860, y:70, n:"峡湾群岛", e:"Fjord Islands",
      d:"东北海域群岛，闪电的故乡。岛民以航海和贸易为生。",
      t:"群岛" },

    // ── 绝境山隘 ──
    { id:"gap", x:335, y:195, n:"绝境山隘", e:"Mountain Gap",
      d:"绝境山脉北方长达十余里的豁口。邪兽入侵主通道，罗兰在此构筑防线。",
      t:"险地" },
  ];

  const mtChain = (() => {
    const pts = [];
    for (let i = 0; i < 22; i++) {
      const t = i / 21;
      pts.push([Math.round(310 + t * 150), Math.round(70 + t * 440)]);
    }
    return pts;
  })();

  const redwaterPath = "M400 320 Q435 335 475 365 Q515 385 555 375 Q595 365 640 380 Q680 395 710 388";
  const silverPath = "M565 375 Q590 405 620 425 Q640 435 660 425";

  const typeColors = {
    "王都":"#f0d060","圣城":"#e8c050","雄城":"#60a8d8","要塞":"#d09050",
    "海港":"#50a0c0","港口":"#50a0c0","银矿":"#c0c080","粮仓":"#80b060",
    "险地":"#d06050","遗址":"#a090c0","工业":"#b08060","平原":"#70a858",
    "禁地":"#e04040","城堡":"#a09070","城镇":"#90a8b0","矿场":"#b08858","山脉":"#809098"
  };

  return (
    <div className="page-scroll">
      <div className="page-title-bar">
        <h2>世界观构建</h2>
        <p>交互式世界地图 — 鼠标悬停查看各地档案。大陆地理、王国分布、山川河流尽览。</p>
      </div>

      {/* ════ 3D Map Container ════ */}
      <div className={`world-map-wrap ${mapLoaded ? "is-loaded" : ""}`}
        onMouseLeave={() => setHoverLoc(null)}>
        <div className="map-3d-stage">

          <svg viewBox="0 0 920 640" className="world-map-svg">

            <defs>
              {/* Ocean - deep navy */}
              <radialGradient id="oceanG" cx="70%" cy="45%" r="65%">
                <stop offset="0%" stop-color="#1a3870"/>
                <stop offset="30%" stop-color="#142c58"/>
                <stop offset="70%" stop-color="#0c2040"/>
                <stop offset="100%" stop-color="#061428"/>
              </radialGradient>
              {/* Land - green/brown earth */}
              <linearGradient id="landG" x1="0" y1="0" x2="0.55" y2="0.6">
                <stop offset="0%" stop-color="#587840"/>
                <stop offset="25%" stop-color="#688850"/>
                <stop offset="60%" stop-color="#486030"/>
                <stop offset="100%" stop-color="#304818"/>
              </linearGradient>
              {/* Plains - yellow-green */}
              <linearGradient id="plainsG" x1="0" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stop-color="#98b870"/>
                <stop offset="100%" stop-color="#789840"/>
              </linearGradient>
              {/* Mountains - rocky gray */}
              <linearGradient id="mtG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#9098a8"/>
                <stop offset="40%" stop-color="#687080"/>
                <stop offset="100%" stop-color="#485058"/>
              </linearGradient>
              {/* Snow caps */}
              <linearGradient id="snowG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f8fcf8"/>
                <stop offset="30%" stop-color="#e0e8f0"/>
                <stop offset="70%" stop-color="#a0a8b8"/>
                <stop offset="100%" stop-color="#687880"/>
              </linearGradient>
              {/* River */}
              <linearGradient id="riverG" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#58a0d8" stop-opacity="0.75"/>
                <stop offset="50%" stop-color="#4088b8" stop-opacity="0.5"/>
                <stop offset="100%" stop-color="#3070a0" stop-opacity="0.3"/>
              </linearGradient>
              {/* Glow */}
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="6"/>
              </filter>
            </defs>

            {/* ─── OCEAN ─── */}
            <rect width="920" height="640" fill="url(#oceanG)"/>

            {/* Ocean wave lines */}
            <g opacity="0.04" stroke="#60a8d0" strokeWidth="0.5" fill="none">
              <path d="M600 20 Q620 18 640 20 Q660 22 680 20 M630 60 Q650 58 670 60 M700 100 Q720 98 740 100"/>
              <path d="M720 400 Q740 398 760 400 M700 440 Q720 438 740 440 M680 480 Q700 478 720 480"/>
              <path d="M580 520 Q600 518 620 520 M560 560 Q580 558 600 560 M540 600 Q560 598 580 600"/>
              <path d="M50 100 Q70 98 90 100 M30 140 Q50 138 70 140 M20 180 Q40 178 60 180"/>
            </g>

            {/* ─── CONTINENT (smaller, ocean on all sides) ─── */}
            <path d="M80 55 Q120 35 180 30 Q250 22 350 25 Q450 28 530 24
                     Q620 22 700 40 Q760 58 800 95 Q830 140 838 210
                     Q845 300 830 380 Q815 445 780 480 Q730 525 660 545
                     Q580 558 500 555 Q420 552 340 535 Q250 515 180 480
                     Q120 445 85 390 Q58 330 50 250 Q44 170 55 100 Z"
                  fill="url(#landG)"/>
            {/* Coastal shelf glow */}
            <path d="M80 55 Q120 35 180 30 Q250 22 350 25 Q450 28 530 24
                     Q620 22 700 40 Q760 58 800 95 Q830 140 838 210
                     Q845 300 830 380 Q815 445 780 480 Q730 525 660 545
                     Q580 558 500 555 Q420 552 340 535 Q250 515 180 480
                     Q120 445 85 390 Q58 330 50 250 Q44 170 55 100 Z"
                  fill="none" stroke="#4890c0" strokeWidth="16" opacity="0.12" filter="url(#softGlow)"/>

            {/* ─── TERRAIN ZONES ─── */}
            {/* 沃土平原 (WEST of mountains) */}
            <path d="M120 210 Q190 200 280 225 Q300 275 295 365 Q290 445 240 505
                     Q190 545 135 525 Q100 480 95 385 Q88 275 120 210 Z"
                  fill="url(#plainsG)" opacity="0.25"/>
            <text x="195" y="368" textAnchor="middle" fill="#98c870" fontSize="14" fontFamily="serif" fontWeight="700" letterSpacing="6" opacity="0.5" transform="rotate(-90,195,368)">沃 土 平 原</text>

            {/* 极南荒漠 */}
            <path d="M280 520 Q360 508 460 515 Q530 518 570 505 Q560 535 510 548
                     Q440 560 360 552 Q300 545 280 520 Z"
                  fill="#c8b080" opacity="0.28"/>
            <text x="430" y="543" textAnchor="middle" fill="#b09860" fontSize="12" fontFamily="serif" fontWeight="700" letterSpacing="5" opacity="0.45">极 南 荒 漠</text>

            {/* 永冬冰雪带 - Northern Frost */}
            <path d="M300 42 Q350 33 420 30 Q480 32 520 48 Q540 65 525 88
                     Q510 108 480 115 Q445 120 405 118 Q365 115 335 100
                     Q318 80 305 58 Z"
                  fill="#d0e4f4" opacity="0.2"/>
            <text x="415" y="82" textAnchor="middle" fill="#a0c8e0" fontSize="13" fontFamily="serif" fontWeight="700" letterSpacing="5" opacity="0.42">永 冬 冰 原</text>

            {/* ─── KINGDOMS ─── */}
            <path d="M400 160 Q470 142 550 172 Q620 205 620 310 Q610 380 565 415
                     Q510 440 450 435 Q400 430 370 395 Q345 355 345 300
                     Q345 235 370 190 Z"
                  fill="#8a6848" opacity="0.08"/>
            {/* Bold text with dark shadow for readability */}
            <text x="495" y="308" textAnchor="middle" fill="#d09868" fontSize="18" fontFamily="serif" fontWeight="900" letterSpacing="6" opacity="0.45">灰 堡 王 国</text>

            <path d="M320 40 Q360 35 420 33 Q480 35 510 55 Q530 75 510 110
                     Q490 135 460 145 Q420 152 380 145 Q340 135 320 115
                     Q305 90 310 60 Z"
                  fill="#90b0c8" opacity="0.1"/>
            <text x="415" y="98" textAnchor="middle" fill="#a0c8e0" fontSize="13" fontFamily="serif" fontWeight="800" letterSpacing="5" opacity="0.4">永 冬 王 国</text>

            <path d="M530 70 Q570 60 610 62 Q650 66 675 90 Q688 115 672 140
                     Q652 165 620 172 Q588 175 558 162 Q528 150 520 128
                     Q515 102 530 70 Z"
                  fill="#988860" opacity="0.08"/>
            <text x="615" y="125" textAnchor="middle" fill="#c0a878" fontSize="13" fontFamily="serif" fontWeight="800" letterSpacing="5" opacity="0.4">狼 心 王 国</text>

            <path d="M645 170 Q685 165 720 178 Q748 198 758 238 Q768 275 755 310
                     Q738 348 702 362 Q668 372 640 358 Q615 340 605 312
                     Q598 278 608 245 Q620 208 645 170 Z"
                  fill="#78a8b8" opacity="0.08"/>
            <text x="695" y="272" textAnchor="middle" fill="#88c0d0" fontSize="13" fontFamily="serif" fontWeight="800" letterSpacing="5" opacity="0.4">晨 曦 王 国</text>

            {/* ─── MOUNTAIN RANGES ─── */}
            {/* Mountain shadow on terrain (3D effect) */}
            {mtChain.map(([x, y], i) => (
              <ellipse key={i} cx={x+2} cy={y+4} rx="14" ry="6" fill="#000" opacity="0.12" filter="url(#softGlow)"/>
            ))}

            {/* Mountain shadow */}
            {mtChain.map(([x, y], i) => (
              <ellipse key={i} cx={x+3} cy={y+5} rx="13" ry="5" fill="#000" opacity="0.1" filter="url(#softGlow)"/>
            ))}
            {/* Mountain base (dark rock) */}
            <g opacity="0.4">
              {mtChain.map(([x, y], i) => (
                <polygon key={i} points={`${x},${y+18} ${x-15},${y-10} ${x+15},${y-10}`}
                  fill="#303840" stroke="#485058" strokeWidth="0.5"/>
              ))}
            </g>
            {/* Mountain mid (rock) */}
            <g opacity="0.55">
              {mtChain.map(([x, y], i) => (
                <polygon key={i} points={`${x},${y+13} ${x-12},${y-8} ${x+12},${y-8}`}
                  fill="url(#mtG)" stroke="#607080" strokeWidth="0.5"/>
              ))}
            </g>
            {/* Snow caps */}
            <g>
              {mtChain.map(([x, y], i) => (
                <polygon key={i} points={`${x},${y+8} ${x-9},${y-7} ${x+9},${y-7}`}
                  fill="url(#snowG)" stroke="#b0b8c8" strokeWidth="0.5"/>
              ))}
            </g>
            {/* Snow sparkle on peaks */}
            <g opacity="0.3">
              {mtChain.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y-8} r="1.5" fill="#fff"/>
              ))}
            </g>

            {/* Northern snow mountains (永冬 border) */}
            {[[395,50],[415,45],[435,48],[455,55],[475,62]].map(([x, y], i) => (
              <g key={i}>
                <polygon points={`${x},${y+10} ${x-10},${y-6} ${x+10},${y-6}`} fill="#486878" opacity="0.4"/>
                <polygon points={`${x},${y+7} ${x-7},${y-5} ${x+7},${y-5}`} fill="url(#snowG)" opacity="0.5"/>
              </g>
            ))}
            {/* Eastern mountains (coastal) */}
            {[[660,265],[675,258],[690,254],[705,252],[720,254]].map(([x, y], i) => (
              <polygon key={i} points={`${x},${y+12} ${x-9},${y-6} ${x+9},${y-6}`} fill="#485868" opacity="0.35"/>
            ))}

            {/* ─── FORESTS ─── */}
            {/* 迷藏森林 (between mountains and Neverwinter, x 380-420) */}
            <g opacity="0.2">
              {[380,395,410].map((x,i) => (
                <circle key={i} cx={x} cy={295+i*12} r="12" fill="#2a4a30"/>
              ))}
              {[370,385,400,415].map((x,i) => (
                <circle key={i} cx={x} cy={315+i*8} r="10" fill="#3a5840"/>
              ))}
              {[378,392,408,422].map((x,i) => (
                <circle key={i} cx={x} cy={338+i*6} r="8" fill="#2a4830"/>
              ))}
            </g>

            {/* Eastern forests (Dawn) */}
            <g opacity="0.12">
              {[660,675,690,705,720].map((x,i) => (
                <circle key={i} cx={x} cy={215+i*10} r="8" fill="#3a5840"/>
              ))}
            </g>

            {/* ─── RIVERS ─── */}
            {/* Redwater River - main body */}
            <path d={redwaterPath} fill="none" stroke="url(#riverG)" strokeWidth="4" strokeLinecap="round"/>
            {/* Glow overlay */}
            <path d={redwaterPath} fill="none" stroke="#70c0e8" strokeWidth="1.5" opacity="0.3" strokeDasharray="10 6"/>
            {/* Silver Stream */}
            <path d={silverPath} fill="none" stroke="#5098b8" strokeWidth="2" opacity="0.35" strokeLinecap="round"/>

            {/* ─── ROADS ─── */}
            <g fill="none" stroke="#e8dcc8" strokeWidth="0.5" opacity="0.08" strokeDasharray="3 5">
              <path d="M435 315 Q455 340 475 370"/>
              <path d="M475 370 Q495 378 515 385"/>
              <path d="M515 385 Q545 340 575 305"/>
              <path d="M575 305 Q570 320 565 335"/>
              <path d="M575 305 Q590 365 605 415"/>
              <path d="M575 305 Q595 272 615 240"/>
              <path d="M575 305 Q605 220 635 138"/>
              <path d="M575 305 Q650 295 730 285"/>
              <path d="M435 315 Q440 220 455 165"/>
            </g>

            {/* ─── DEMON TERRITORY (on Fertile Plains, west of mountains) ─── */}
            <ellipse cx="200" cy="300" rx="70" ry="100" fill="#381020" opacity="0.2"/>
            <ellipse cx="180" cy="310" rx="50" ry="80" fill="#482030" opacity="0.14"/>
            {[
              [160,240,20,8,-15],[200,270,25,8,10],[150,340,18,7,-20],
              [180,370,22,8,8],[170,250,15,5,-10],[210,230,12,5,15]
            ].map(([cx,cy,w,h,rot],i) => (
              <ellipse key={i} cx={cx} cy={cy} rx={w} ry={h} fill="#683040" opacity={0.06+i*0.01}
                transform={`rotate(${rot},${cx},${cy})`}/>
            ))}
            <text x="190" y="205" textAnchor="middle" fill="#e06050" fontSize="13" fontFamily="serif" fontWeight="900" letterSpacing="5" opacity="0.65">魔 鬼 营 地</text>

            {/* ─── GREAT WALL (at mountain gap 山隘) ─── */}
            <g>
              <path d="M318 203 L358 203" fill="none" stroke="#b09858" strokeWidth="2" strokeDasharray="5 4" opacity="0.5"/>
              {[328,343,355].map((x,i) => (
                <g key={i}>
                  <rect x={x-5} y={200} width="10" height="10" rx="2" fill="#8a7040" stroke="#c0a060" strokeWidth="0.8"/>
                  <rect x={x-3} y={202} width="6" height="6" rx="1" fill="#b08848"/>
                </g>
              ))}
              <text x="340" y="218" textAnchor="middle" fill="#b09858" fontSize="7" opacity="0.5">绝境防线</text>
            </g>

            {/* ─── CITIES ─── */}
            {locations.map((loc) => {
              const isBig = loc.t==="王都"||loc.t==="圣城";
              const dotColor = typeColors[loc.t] || "#60a8d8";
              return (
                <g key={loc.id} className="city-marker" transform={`translate(${loc.x},${loc.y})`}
                  onMouseEnter={() => setHoverLoc(loc)}>
                  {/* Pulse ring */}
                  <circle cx="0" cy="0" r={isBig?14:10} fill={dotColor} opacity="0.12" className="city-pulse"/>
                  {/* City icon */}
                  {isBig ? (
                    <g filter="url(#glow)" className="city-dot">
                      <rect x="-5" y="-6" width="10" height="12" rx="2" fill={dotColor} opacity="0.85"/>
                      <rect x="-7" y="-9" width="14" height="5" rx="1.5" fill={dotColor} opacity="0.5"/>
                      <path d="M-5 -9 L0 -13 L5 -9" fill={dotColor} opacity="0.6"/>
                    </g>
                  ) : loc.t==="圣城" ? (
                    <g filter="url(#glow)" className="city-dot">
                      <circle cx="0" cy="0" r="6" fill={dotColor} opacity="0.85"/>
                      <circle cx="0" cy="0" r="10" fill="none" stroke={dotColor} strokeWidth="1.2" opacity="0.5"/>
                      <circle cx="0" cy="0" r="14" fill="none" stroke={dotColor} strokeWidth="0.6" opacity="0.25"/>
                    </g>
                  ) : (
                    <circle cx="0" cy="0" r="4" fill={dotColor} stroke="#e8dcc8" strokeWidth="0.8" className="city-dot" filter="url(#glow)"/>
                  )}
                  {/* Label background */}
                  <rect x={isBig?10:10} y={isBig?-9:-7} width={String(loc.n).length*13+6} height="15" rx="3" fill="#0a0a0a" opacity="0.85" pointer-events="none"/>
                  <text x={isBig?13:13} y={isBig?4:4} fill="#ffffff" fontSize={isBig?10:9} fontFamily="sans-serif" fontWeight="700" className="city-label" pointer-events="none">{loc.n}</text>
                </g>
              );
            })}

            {/* ─── ISLANDS ─── */}
            <ellipse cx="855" cy="425" rx="26" ry="16" fill="#3a5a30" stroke="#588848" strokeWidth="0.8" opacity="0.8"/>
            <ellipse cx="855" cy="422" rx="20" ry="11" fill="#486840" opacity="0.4"/>
            <text x="855" y="447" textAnchor="middle" fill="#f0e8d8" fontSize="9" fontWeight="700" opacity="0.8">沉睡岛</text>

            <g opacity="0.6">
              <ellipse cx="865" cy="68" rx="18" ry="10" fill="#2a4848"/>
              <ellipse cx="877" cy="62" rx="13" ry="8" fill="#2a4850"/>
              <ellipse cx="853" cy="73" rx="11" ry="7" fill="#2a4850"/>
            </g>
            <text x="870" y="60" textAnchor="middle" fill="#f0e8d8" fontSize="8" fontWeight="700" opacity="0.7">峡湾诸岛</text>

            {/* ─── LEGEND ─── */}
            <g transform="translate(18, 505)">
              <rect x="0" y="0" width="148" height="88" rx="5" fill="#0a1018" opacity="0.8" stroke="#e8dcc8" strokeWidth="0.5" strokeOpacity="0.2"/>
              <text x="8" y="16" fill="#e8dcc8" fontSize="10" fontWeight="800" opacity="0.9">图 例</text>
              <polygon points="10,26 14,22 18,26" fill="url(#mtG)"/>
              <text x="24" y="27" fill="#d8d0b8" fontSize="8" fontWeight="600" opacity="0.7">绝境山脉</text>
              <ellipse cx="13" cy="37" rx="6" ry="4" fill="#98c870" opacity="0.6"/>
              <text x="24" y="39" fill="#d8d0b8" fontSize="8" fontWeight="600" opacity="0.7">沃土平原</text>
              <circle cx="13" cy="49" r="3.5" fill="#f0d060" stroke="#f0e8d8" strokeWidth="0.5" opacity="0.8"/>
              <text x="24" y="51" fill="#d8d0b8" fontSize="8" fontWeight="600" opacity="0.7">王都/圣城</text>
              <rect x="9" y="60" width="7" height="7" rx="1" fill="#c0a870" opacity="0.6"/>
              <text x="24" y="66" fill="#d8d0b8" fontSize="8" fontWeight="600" opacity="0.7">极南荒漠</text>
              <rect x="9" y="70" width="7" height="7" rx="1" fill="#d0e4f4" opacity="0.5"/>
              <text x="24" y="76" fill="#d8d0b8" fontSize="8" fontWeight="600" opacity="0.7">永冬冰原</text>
            </g>

            {/* ─── SCALE ─── */}
            <g transform="translate(20, 615)">
              <line x1="0" y1="0" x2="100" y2="0" stroke="#e8dcc8" strokeWidth="0.8" opacity="0.4"/>
              <line x1="0" y1="-5" x2="0" y2="5" stroke="#e8dcc8" strokeWidth="0.6" opacity="0.4"/>
              <line x1="100" y1="-5" x2="100" y2="5" stroke="#e8dcc8" strokeWidth="0.6" opacity="0.4"/>
              <text x="50" y="15" textAnchor="middle" fill="#d0c8a0" fontSize="9" fontWeight="700" opacity="0.7">~ 500 km</text>
            </g>

            {/* ─── COMPASS ─── */}
            <g transform="translate(48, 48)">
              <circle cx="0" cy="0" r="28" fill="#0a1018" opacity="0.7" stroke="#e8dcc8" strokeWidth="0.5" strokeOpacity="0.2"/>
              <circle cx="0" cy="0" r="23" fill="none" stroke="#e8dcc8" strokeWidth="0.4" opacity="0.1"/>
              <path d="M0 -22 L4 -6 L0 -2 L-4 -6 Z" fill="#f0d860" opacity="0.8"/>
              <path d="M0 22 L4 6 L0 2 L-4 6 Z" fill="#d0c8a0" opacity="0.2"/>
              <path d="M-22 0 L-6 4 L-2 0 L-6 -4 Z" fill="#d0c8a0" opacity="0.2"/>
              <path d="M22 0 L6 4 L2 0 L6 -4 Z" fill="#d0c8a0" opacity="0.2"/>
              <text x="0" y="-30" textAnchor="middle" fill="#f0d860" fontSize="11" fontWeight="800" opacity="0.75">N</text>
              <text x="0" y="34" textAnchor="middle" fill="#d0c8a0" fontSize="7" opacity="0.3">S</text>
            </g>

          </svg>
        </div>

        {/* ════ Info Panel (appears on hover) ════ */}
        <div className={`map-info-panel ${hoverLoc ? "is-visible" : ""}`}>
          {hoverLoc && (
            <>
              <button className="map-info-close" onClick={() => setHoverLoc(null)}>✕</button>
              <h3>{hoverLoc.n}</h3>
              <p className="map-info-eng">{hoverLoc.e}</p>
              <span className={`map-info-type type-${hoverLoc.t}`}
                style={{background:`${typeColors[hoverLoc.t]}22`, color:typeColors[hoverLoc.t]}}>{hoverLoc.t}</span>
              <p className="map-info-desc">{hoverLoc.d}</p>
            </>
          )}
        </div>
      </div>

      {/* ════ Existing World Systems Grid ════ */}
      <div className="system-grid">
        {worldSystems.map((system) => {
          const locked = system.spoiler && !spoilerUnlocked;
          return (
            <article className={`system-card ${locked ? "is-locked" : ""}`} key={system.title}>
              <div className="system-icon">{iconFor(system.icon)}</div>
              <h3>{system.title}</h3>
              {locked ? (
                <div className="spoiler-panel"><Lock size={16} /><span>后期世界观档案</span></div>
              ) : (
                <>
                  <p>{system.summary}</p>
                  <div className="tag-row">
                    {system.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function CharactersPage({ activeGroup, setActiveGroup, characters, spoilerUnlocked }) {
  const [flippedCards, setFlippedCards] = useState(() => new Set());
  const toggleCard = (name) => {
    setFlippedCards((current) => {
      const next = new Set(current);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };

  return (
    <div className="page-scroll">
      <div className="page-title-bar">
        <h2>人物肖像馆</h2>
        <p>泡泡玛特风格的3D盲盒角色，点击卡片翻转查看档案与魔力纹章。</p>
      </div>
      <FilterBar groups={characterGroups} activeGroup={activeGroup} setActiveGroup={setActiveGroup} />
      <div className="popmart-grid">
        {characters.map((character) => {
          const profile = magicProfiles[character.name] ?? ["spark", "魔力印记", character.ability];
          const flipped = flippedCards.has(character.name);
          return (
            <div
              className={`popmart-card-wrap ${flipped ? "is-flipped" : ""}`}
              key={character.name}
              onClick={() => toggleCard(character.name)}
            >
              <div className="popmart-card">
                <div className="popmart-front">
                  <div className="popmart-figure">
                    <img
                      src={asset(character.portrait.replace(".svg", "-popmart.svg"))}
                      alt={character.name}
                      onError={(e) => {
                        e.currentTarget.src = asset(character.portrait);
                        e.currentTarget.onError = (ev) => {
                          ev.currentTarget.style.display = "none";
                          ev.currentTarget.nextSibling.style.display = "flex";
                        };
                      }}
                    />
                    <div className="popmart-figure-fallback" style={{ display: "none" }}>
                      <span className="popmart-icon">{iconFor(profile[0])}</span>
                    </div>
                    <div className={`popmart-glow glow-${profile[0]}`} />
                  </div>
                  <div className="popmart-info">
                    <strong>{character.name}</strong>
                    <span>{character.role}</span>
                  </div>
                  {character.spoiler && spoilerUnlocked && <span className="spoiler-dot" />}
                </div>
                <div className="popmart-back">
                  <div className="popmart-sigil">
                    <MagicSigil type={profile[0]} />
                  </div>
                  <div className="popmart-back-info">
                    <p className="role">{profile[1]}</p>
                    <p>{profile[2]}</p>
                    <small>点击返回正面</small>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FactionsPage({ activeGroup, setActiveGroup, factions, spoilerUnlocked }) {
  return (
    <div className="page-scroll">
      <div className="page-title-bar">
        <h2>势力谱系</h2>
        <p>阵营不是静态名词，而是不同资源、合法性叙事和生存策略的集合。</p>
      </div>
      <FilterBar groups={factionGroups} activeGroup={activeGroup} setActiveGroup={setActiveGroup} />
      <div className="faction-grid">
        {factions.map((faction) => (
          <article className="faction-card" key={faction.name}>
            <img src={asset(faction.emblem)} alt={faction.name} />
            <div>
              <p className="role">{faction.type}</p>
              <h3>{faction.name}</h3>
              <p>{faction.summary}</p>
              <dl>
                <div><dt>目标</dt><dd>{faction.goal}</dd></div>
                <div><dt>矛盾</dt><dd>{faction.conflict}</dd></div>
              </dl>
              {faction.spoiler && spoilerUnlocked && <span className="spoiler-badge">后期档案</span>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function TechPage({ spoilerUnlocked }) {
  return (
    <div className="page-scroll">
      <div className="page-title-bar">
        <h2>技术产物与文明建筑</h2>
        <p>无冬城的崛起不靠口号，靠蒸汽机、火炮、铁路和印刷机。其他势力也各有压箱底的技术遗产。</p>
      </div>
      <div className="tech-grid">
        {techShowcase.map((group) => {
          const isSpoiler = group.faction === "魔鬼文明" || group.faction === "塔其拉遗民";
          if (isSpoiler && !spoilerUnlocked) return null;
          return (
            <article className="tech-faction" key={group.faction}>
              <h3 className="tech-faction-title" style={{ color: group.color }}>{group.faction}</h3>
              <div className="tech-items">
                {group.items.map((item) => (
                  <div className="tech-item" key={item.name}>
                    <div className="tech-icon" style={{ borderColor: `${group.color}66`, color: group.color }}>
                      {iconFor(item.icon)}
                    </div>
                    <div>
                      <h4>{item.name}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function ValuesPage() {
  return (
    <div className="page-scroll">
      <div className="page-title-bar">
        <h2>价值观剖面</h2>
        <p>故事的推进并不只靠新技术取胜，更靠把人从恐惧、迷信和身份压迫中重新组织起来。</p>
      </div>
      <div className="value-grid">
        {values.map((item) => (
          <article className="value-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function MagicSigil({ type }) {
  return (
    <span className={`sigil sigil-${type}`} aria-hidden="true">
      <span className="sigil-core" />
      <span className="sigil-ring ring-one" />
      <span className="sigil-ring ring-two" />
      <span className="sigil-mark mark-one" />
      <span className="sigil-mark mark-two" />
      <span className="sigil-mark mark-three" />
    </span>
  );
}

function FilterBar({ groups, activeGroup, setActiveGroup }) {
  return (
    <div className="filter-bar" aria-label="筛选">
      <Filter size={16} />
      {groups.map((group) => (
        <button
          className={activeGroup === group ? "is-active" : ""}
          type="button"
          key={group}
          onClick={() => setActiveGroup(group)}
        >
          {group}
        </button>
      ))}
    </div>
  );
}

function InfoList({ title, items }) {
  return (
    <div className="info-list">
      <h4>{title}</h4>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

function iconFor(name) {
  const icons = {
    magic: <Sparkles size={22} />,
    stone: <Shield size={22} />,
    winter: <Flame size={22} />,
    industry: <Factory size={22} />,
    politics: <Landmark size={22} />,
    war: <Swords size={22} />,
    factory: <Factory size={22} />,
    book: <BookOpen size={22} />,
    map: <Map size={22} />,
    landmark: <Landmark size={22} />,
    spark: <Sparkles size={22} />,
    flame: <Flame size={22} />,
    shield: <Shield size={22} />,
    users: <Users size={22} />,
    mandate: <Landmark size={22} />,
    mist: <Sparkles size={22} />,
    wind: <Sparkles size={22} />,
    star: <Sparkles size={22} />,
    blade: <Swords size={22} />,
    bolt: <Sparkles size={22} />,
    wing: <Sparkles size={22} />,
    leaf: <Sparkles size={22} />,
    heal: <Sparkles size={22} />,
    book2: <BookOpen size={22} />,
    ice: <Flame size={22} />,
    chess: <Sparkles size={22} />,
    armor: <Shield size={22} />,
    mind: <Sparkles size={22} />,
    memory: <Archive size={22} />,
    claw: <Swords size={22} />,
    halo: <Sparkles size={22} />,
    horn: <Sparkles size={22} />,
    ring: <Sparkles size={22} />,
    alchemy: <Factory size={22} />,
    gear: <Factory size={22} />,
    ink: <BookOpen size={22} />,
    logistics: <Map size={22} />,
    intel: <Sparkles size={22} />,
    treasury: <Landmark size={22} />,
    reform: <Sparkles size={22} />,
    "memory-fragment": <Archive size={22} />,
    forge: <Flame size={22} />,
    "star-weave": <Sparkles size={22} />,
    trade: <Map size={22} />,
    enchant: <Sparkles size={22} />,
  };
  return icons[name] ?? <Archive size={22} />;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
