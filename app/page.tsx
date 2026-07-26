"use client";

import { useMemo, useState } from "react";

type HazardType = "滑坡" | "泥石流" | "崩塌" | "地面塌陷";
type RiskLevel = "极高" | "高" | "中" | "低";

type Site = {
  id: string;
  name: string;
  county: string;
  type: HazardType;
  level: RiskLevel;
  score: number;
  rainfall: number;
  slope: number;
  population: number;
  x: number;
  y: number;
  trend: string;
};

const sites: Site[] = [
  {
    id: "S-102",
    name: "青龙沟堆积体",
    county: "汶川县",
    type: "泥石流",
    level: "极高",
    score: 94,
    rainfall: 126,
    slope: 38,
    population: 1240,
    x: 70,
    y: 28,
    trend: "+18%",
  },
  {
    id: "S-087",
    name: "柏木坪后缘裂缝",
    county: "茂县",
    type: "滑坡",
    level: "高",
    score: 86,
    rainfall: 98,
    slope: 42,
    population: 860,
    x: 52,
    y: 42,
    trend: "+11%",
  },
  {
    id: "S-231",
    name: "龙门山危岩带",
    county: "彭州市",
    type: "崩塌",
    level: "高",
    score: 81,
    rainfall: 74,
    slope: 51,
    population: 420,
    x: 38,
    y: 58,
    trend: "+7%",
  },
  {
    id: "S-166",
    name: "岷江右岸滑移带",
    county: "都江堰市",
    type: "滑坡",
    level: "中",
    score: 67,
    rainfall: 62,
    slope: 31,
    population: 690,
    x: 58,
    y: 68,
    trend: "-3%",
  },
  {
    id: "S-304",
    name: "白沙河岸坡变形点",
    county: "北川县",
    type: "地面塌陷",
    level: "低",
    score: 42,
    rainfall: 35,
    slope: 17,
    population: 180,
    x: 25,
    y: 36,
    trend: "-8%",
  },
];

const levels: Array<RiskLevel | "全部"> = ["全部", "极高", "高", "中", "低"];
const types: Array<HazardType | "全部"> = [
  "全部",
  "滑坡",
  "泥石流",
  "崩塌",
  "地面塌陷",
];

const levelClass: Record<RiskLevel, string> = {
  极高: "critical",
  高: "high",
  中: "medium",
  低: "low",
};

const modelFactors = [
  { label: "24h 累计降雨", value: 34, color: "#1f78ff" },
  { label: "坡度与岩性", value: 24, color: "#12a77a" },
  { label: "历史灾情密度", value: 18, color: "#e3a008" },
  { label: "人口与道路暴露", value: 16, color: "#d94b4b" },
  { label: "遥感形变速率", value: 8, color: "#6f58c9" },
];

export default function Home() {
  const [activeLevel, setActiveLevel] = useState<RiskLevel | "全部">("全部");
  const [activeType, setActiveType] = useState<HazardType | "全部">("全部");
  const [selectedId, setSelectedId] = useState("S-102");

  const filteredSites = useMemo(() => {
    return sites.filter((site) => {
      const levelMatch = activeLevel === "全部" || site.level === activeLevel;
      const typeMatch = activeType === "全部" || site.type === activeType;
      return levelMatch && typeMatch;
    });
  }, [activeLevel, activeType]);

  const selectedSite =
    filteredSites.find((site) => site.id === selectedId) ?? filteredSites[0] ?? sites[0];

  const highRiskCount = sites.filter((site) =>
    ["极高", "高"].includes(site.level),
  ).length;

  return (
    <main className="platform-shell">
      <aside className="sidebar" aria-label="平台导航">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            G
          </div>
          <div>
            <p>GeoRisk</p>
            <span>WebGIS 指挥平台</span>
          </div>
        </div>

        <nav className="nav-stack" aria-label="功能模块">
          {["风险总览", "监测预警", "隐患点库", "模型分析", "应急调度"].map(
            (item, index) => (
              <button
                className={index === 0 ? "nav-item active" : "nav-item"}
                key={item}
                type="button"
              >
                <span aria-hidden="true" />
                {item}
              </button>
            ),
          )}
        </nav>

        <section className="sidebar-panel">
          <p className="panel-kicker">今日任务</p>
          <strong>完成 4 个高风险点复核</strong>
          <span>优先核查雨量超过 80mm 且靠近居民点的监测单元。</span>
        </section>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">四川龙门山片区 · 2026 汛期样例数据</p>
            <h1>地质灾害风险分析与 WebGIS 可视化平台</h1>
          </div>
          <div className="topbar-actions" aria-label="快捷操作">
            <button type="button">导入雨量</button>
            <button type="button" className="primary-action">
              生成预警单
            </button>
          </div>
        </header>

        <section className="metric-grid" aria-label="风险核心指标">
          <article>
            <span>综合风险指数</span>
            <strong>82.6</strong>
            <p>较昨日上升 9.4%</p>
          </article>
          <article>
            <span>高风险隐患点</span>
            <strong>{highRiskCount}</strong>
            <p>3 个进入橙红预警</p>
          </article>
          <article>
            <span>雨量站在线率</span>
            <strong>97%</strong>
            <p>156 / 161 正常回传</p>
          </article>
          <article>
            <span>影响人口</span>
            <strong>3,390</strong>
            <p>覆盖 12 个村社</p>
          </article>
        </section>

        <section className="main-grid">
          <article className="map-panel">
            <div className="section-head">
              <div>
                <p className="panel-kicker">WebGIS 风险图层</p>
                <h2>隐患点空间分布与分级预警</h2>
              </div>
              <div className="layer-toggles" aria-label="地图图层">
                <span>坡度</span>
                <span>雨量</span>
                <span>人口</span>
              </div>
            </div>

            <div className="filter-row" aria-label="风险筛选">
              {levels.map((level) => (
                <button
                  className={activeLevel === level ? "chip active" : "chip"}
                  key={level}
                  onClick={() => setActiveLevel(level)}
                  type="button"
                >
                  {level}
                </button>
              ))}
            </div>

            <div className="risk-map" role="img" aria-label="龙门山片区风险热区模拟地图">
              <div className="contour contour-a" />
              <div className="contour contour-b" />
              <div className="river-line" />
              <div className="road-line" />
              <div className="map-scale">0 5 10 km</div>
              {filteredSites.map((site) => (
                <button
                  aria-label={`${site.name}，${site.level}风险`}
                  className={`map-marker ${levelClass[site.level]} ${
                    selectedSite.id === site.id ? "selected" : ""
                  }`}
                  key={site.id}
                  onClick={() => setSelectedId(site.id)}
                  style={{ left: `${site.x}%`, top: `${site.y}%` }}
                  type="button"
                >
                  <span>{site.score}</span>
                </button>
              ))}
            </div>
          </article>

          <aside className="detail-panel">
            <div className="section-head compact">
              <div>
                <p className="panel-kicker">当前选中</p>
                <h2>{selectedSite.name}</h2>
              </div>
              <span className={`risk-badge ${levelClass[selectedSite.level]}`}>
                {selectedSite.level}
              </span>
            </div>

            <dl className="detail-list">
              <div>
                <dt>行政区</dt>
                <dd>{selectedSite.county}</dd>
              </div>
              <div>
                <dt>灾害类型</dt>
                <dd>{selectedSite.type}</dd>
              </div>
              <div>
                <dt>风险得分</dt>
                <dd>{selectedSite.score}</dd>
              </div>
              <div>
                <dt>趋势</dt>
                <dd>{selectedSite.trend}</dd>
              </div>
            </dl>

            <div className="gauge-block">
              <div>
                <span>降雨阈值</span>
                <strong>{selectedSite.rainfall}mm</strong>
              </div>
              <div className="gauge-track">
                <span style={{ width: `${Math.min(selectedSite.rainfall, 140) / 1.4}%` }} />
              </div>
            </div>

            <div className="response-card">
              <p className="panel-kicker">处置建议</p>
              <strong>启动乡镇巡查与临灾叫应</strong>
              <span>
                对坡脚居民点、桥涵口和施工便道开展 2 小时一次巡查，必要时转移
                {selectedSite.population} 人。
              </span>
            </div>
          </aside>
        </section>

        <section className="lower-grid">
          <article className="analysis-panel">
            <div className="section-head compact">
              <div>
                <p className="panel-kicker">多因子模型</p>
                <h2>风险贡献权重</h2>
              </div>
              <span className="model-score">AUC 0.91</span>
            </div>
            <div className="factor-list">
              {modelFactors.map((factor) => (
                <div className="factor-row" key={factor.label}>
                  <div>
                    <span>{factor.label}</span>
                    <strong>{factor.value}%</strong>
                  </div>
                  <div className="factor-track">
                    <span
                      style={{
                        width: `${factor.value}%`,
                        backgroundColor: factor.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="event-panel">
            <div className="section-head compact">
              <div>
                <p className="panel-kicker">预警事件</p>
                <h2>待处置清单</h2>
              </div>
              <span className="live-dot">实时</span>
            </div>
            <div className="event-list">
              {sites.slice(0, 4).map((site) => (
                <button
                  className={selectedSite.id === site.id ? "event-row active" : "event-row"}
                  key={site.id}
                  onClick={() => setSelectedId(site.id)}
                  type="button"
                >
                  <span className={`severity ${levelClass[site.level]}`} />
                  <span>
                    <strong>{site.name}</strong>
                    <small>
                      {site.county} · {site.type} · {site.rainfall}mm
                    </small>
                  </span>
                  <em>{site.level}</em>
                </button>
              ))}
            </div>
          </article>

          <article className="type-panel">
            <div className="section-head compact">
              <div>
                <p className="panel-kicker">灾种筛选</p>
                <h2>快速定位</h2>
              </div>
            </div>
            <div className="type-grid">
              {types.map((type) => (
                <button
                  className={activeType === type ? "type-card active" : "type-card"}
                  key={type}
                  onClick={() => setActiveType(type)}
                  type="button"
                >
                  <strong>{type}</strong>
                  <span>
                    {type === "全部"
                      ? `${sites.length} 个点位`
                      : `${sites.filter((site) => site.type === type).length} 个点位`}
                  </span>
                </button>
              ))}
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
