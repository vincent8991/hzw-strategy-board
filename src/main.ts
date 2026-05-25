import "./styles.css";
import { fetchSignals } from "./data";
import {
  IMPACT_TAG_LABELS,
  DECISION_DOMAIN_LABELS,
  MODULE_DESCRIPTIONS,
  MODULE_LABELS,
  PENDING_SIGNAL_MODULES,
  SIGNAL_MODULES,
  STRENGTH_LABELS,
  type ImpactTag,
  type Signal,
  type SignalModule,
  type SignalStrength,
  type SignalStatus
} from "./schema";
import { NAV_ITEMS } from "./navigation";

type SortOrder = "desc" | "asc";
type StrengthFilter = "all" | SignalStrength;
type TagFilter = "all" | ImpactTag;

interface ModuleFilterState {
  sort: SortOrder;
  strength: StrengthFilter;
  tag: TagFilter;
  status: SignalStatus;
}

interface AppState {
  signals: Signal[];
  filters: Record<SignalModule, ModuleFilterState>;
  expandedSignalId?: string;
  error?: string;
}

const defaultFilter: ModuleFilterState = {
  sort: "desc",
  strength: "all",
  tag: "all",
  status: "active"
};

const state: AppState = {
  signals: [],
  filters: {
    tech_trend: { ...defaultFilter },
    value_flow: { ...defaultFilter },
    competitor: { ...defaultFilter },
    policy_capital: { ...defaultFilter }
  }
};

const app = document.querySelector<HTMLDivElement>("#app");

function getRoute(): string {
  return window.location.hash || "#/";
}

function getCurrentModule(): SignalModule | null {
  const match = getRoute().match(/^#\/signals\/(.+)$/);
  const module = match?.[1] as SignalModule | undefined;
  return module && SIGNAL_MODULES.includes(module) ? module : null;
}

function escapeHtml(value = ""): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(date: string): string {
  return date || "未标注";
}

function getModuleSignals(module: SignalModule): Signal[] {
  const filters = state.filters[module];

  return state.signals
    .filter((signal) => signal.module === module)
    .filter((signal) => signal.status === filters.status)
    .filter((signal) => filters.strength === "all" || signal.strength === filters.strength)
    .filter((signal) => filters.tag === "all" || signal.impact_tags.includes(filters.tag))
    .sort((a, b) => {
      const diff = new Date(a.source_date).getTime() - new Date(b.source_date).getTime();
      return filters.sort === "desc" ? -diff : diff;
    });
}

function renderTag(tag: ImpactTag): string {
  return `<span class="signal-tag">${IMPACT_TAG_LABELS[tag]}</span>`;
}

function renderSidebar(): string {
  const route = getRoute();

  const navHtml = NAV_ITEMS.map((item) => {
    if (item.kind === "link") {
      const active = route === item.route ? "is-active" : "";
      return `<a class="nav-link ${active}" href="${item.route}">${item.label}</a>`;
    }

    if (item.kind === "group") {
      const children = item.children
        .map((child) => {
          const active = route === child.route ? "is-active" : "";
          return `<a class="nav-link nav-child ${active}" href="${child.route}">${child.label}</a>`;
        })
        .join("");

      return `
        <div class="nav-group">
          <div class="nav-group-title">${item.label}</div>
          ${children}
        </div>
      `;
    }

    return `
      <div class="nav-disabled">
        <span>${item.label}</span>
        <span>${item.note}</span>
      </div>
    `;
  }).join("");

  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-main">HZW</div>
        <div class="brand-sub">战略看板</div>
      </div>
      <nav class="nav">${navHtml}</nav>
      <div class="sidebar-foot">
        <div>数据文件</div>
        <div>data/signals.json</div>
      </div>
    </aside>
  `;
}

function renderOverview(): string {
  const onlineSignals = SIGNAL_MODULES.map((module) => {
    const count = state.signals.filter(
      (signal) => signal.module === module && signal.status === "active"
    ).length;

    return `
      <a class="map-node map-node-link" href="#/signals/${module}">
        <span class="map-node-title">${MODULE_LABELS[module]}</span>
        <span class="map-node-meta">${count} 条有效信号</span>
      </a>
    `;
  }).join("");

  const pendingSignals = PENDING_SIGNAL_MODULES.map((label) => `
    <div class="map-node is-pending">
      <span class="map-node-title">${label}</span>
      <span class="map-node-meta">待上线</span>
    </div>
  `).join("");

  const decisionDomains = DECISION_DOMAIN_LABELS.map((label) => `
    <div class="map-node is-pending">
      <span class="map-node-title">${label}</span>
      <span class="map-node-meta">待上线</span>
    </div>
  `).join("");

  return `
    <section class="page-head">
      <p class="kicker">STRATEGIC MAP</p>
      <h1>鸿之微 战略看板</h1>
      <p class="lead">外部信号经研判加工后，支撑 AI 技术投入、产品矩阵、融资计划、商业模式和业务流程设计。</p>
    </section>
    <section class="strategy-map" aria-label="信号到研判再到决策的战略地图">
      <div class="map-column">
        <div class="map-column-head">
          <span>01</span>
          <h2>信号层</h2>
          <p>已上线四个外部信号模块，内部和客户侧信号待扩展。</p>
        </div>
        <div class="map-node-list">
          ${onlineSignals}
          ${pendingSignals}
        </div>
      </div>
      <div class="map-flow" aria-hidden="true">
        <span></span>
      </div>
      <div class="map-column">
        <div class="map-column-head">
          <span>02</span>
          <h2>研判层</h2>
          <p>把离散信号加工为战略判断、风险提示和优先级排序。</p>
        </div>
        <div class="map-node-list">
          <div class="map-node map-node-large is-pending">
            <span class="map-node-title">战略研判</span>
            <span class="map-node-meta">待上线</span>
          </div>
        </div>
      </div>
      <div class="map-flow" aria-hidden="true">
        <span></span>
      </div>
      <div class="map-column">
        <div class="map-column-head">
          <span>03</span>
          <h2>决策层</h2>
          <p>把研判结果落到可执行的战略决策域。</p>
        </div>
        <div class="map-node-list">
          ${decisionDomains}
        </div>
      </div>
    </section>
  `;
}

function renderFilters(module: SignalModule): string {
  const filters = state.filters[module];
  const archivedCount = state.signals.filter(
    (signal) => signal.module === module && signal.status === "archived"
  ).length;

  const strengthOptions = [
    ["all", "全部强度"],
    ["strong", "强"],
    ["medium", "中"],
    ["weak", "弱"]
  ] as const;

  const tagOptions = [
    ["all", "全部影响标签"],
    ...Object.entries(IMPACT_TAG_LABELS)
  ] as Array<[TagFilter, string]>;

  return `
    <div class="module-toolbar" aria-label="信号筛选">
      <label>
        <span>排序</span>
        <select data-filter="sort">
          <option value="desc" ${filters.sort === "desc" ? "selected" : ""}>发布日期新到旧</option>
          <option value="asc" ${filters.sort === "asc" ? "selected" : ""}>发布日期旧到新</option>
        </select>
      </label>
      <label>
        <span>强度</span>
        <select data-filter="strength">
          ${strengthOptions
            .map(([value, label]) => `<option value="${value}" ${filters.strength === value ? "selected" : ""}>${label}</option>`)
            .join("")}
        </select>
      </label>
      <label>
        <span>影响</span>
        <select data-filter="tag">
          ${tagOptions
            .map(([value, label]) => `<option value="${value}" ${filters.tag === value ? "selected" : ""}>${label}</option>`)
            .join("")}
        </select>
      </label>
      <button class="archive-toggle" type="button" data-action="toggle-archive">
        ${filters.status === "archived" ? "查看有效信号" : `查看已归档 ${archivedCount}`}
      </button>
    </div>
  `;
}

function renderSignalRow(signal: Signal): string {
  const isExpanded = state.expandedSignalId === signal.id;
  const tags = signal.impact_tags.map(renderTag).join("");

  return `
    <article class="signal-row ${isExpanded ? "is-expanded" : ""}">
      <button class="signal-summary" type="button" data-action="toggle-signal" data-id="${signal.id}">
        <span class="signal-title">${escapeHtml(signal.title)}</span>
        <span class="signal-source">${escapeHtml(signal.source)}</span>
        <span class="signal-date">${formatDate(signal.source_date)}</span>
        <span class="signal-strength strength-${signal.strength}">${STRENGTH_LABELS[signal.strength]}</span>
        <span class="signal-tags">${tags}</span>
      </button>
      ${
        isExpanded
          ? `
            <div class="signal-detail">
              <div>
                <p class="detail-label">内容</p>
                <p>${escapeHtml(signal.content)}</p>
              </div>
              <div>
                <p class="detail-label">对鸿之微的启示</p>
                <p>${escapeHtml(signal.implication || "暂无")}</p>
              </div>
              <a class="source-link" href="${escapeHtml(signal.source_url)}" target="_blank" rel="noreferrer">查看来源</a>
            </div>
          `
          : ""
      }
    </article>
  `;
}

function renderModulePage(module: SignalModule): string {
  const filters = state.filters[module];
  const signals = getModuleSignals(module);
  const totalForStatus = state.signals.filter(
    (signal) => signal.module === module && signal.status === filters.status
  ).length;

  const rows = signals.length
    ? signals.map(renderSignalRow).join("")
    : `<div class="empty-state">当前筛选条件下没有信号。</div>`;

  return `
    <section class="page-head module-head">
      <div>
        <p class="kicker">SIGNAL LAYER</p>
        <h1>${MODULE_LABELS[module]}</h1>
        <p class="lead">${MODULE_DESCRIPTIONS[module]}</p>
      </div>
      <div class="module-count">
        <span>${filters.status === "archived" ? "归档信号" : "有效信号"}</span>
        <strong>${totalForStatus}</strong>
      </div>
    </section>
    ${renderFilters(module)}
    <section class="signal-list" aria-label="${MODULE_LABELS[module]}信号列表">
      <div class="signal-list-head">
        <span>标题</span>
        <span>来源</span>
        <span>发布日期</span>
        <span>强度</span>
        <span>影响标签</span>
      </div>
      ${rows}
    </section>
  `;
}

function renderMain(): string {
  if (state.error) {
    return `
      <main class="content">
        <section class="page-head">
          <p class="kicker">DATA ERROR</p>
          <h1>数据读取失败</h1>
          <p class="lead">${escapeHtml(state.error)}</p>
        </section>
      </main>
    `;
  }

  const module = getCurrentModule();
  const page = module ? renderModulePage(module) : renderOverview();

  return `
    <main class="content">
      <div class="masthead">
        <span>HZW STRATEGY BOARD</span>
        <span>${new Date().toLocaleDateString("zh-CN")}</span>
      </div>
      ${page}
    </main>
  `;
}

function bindInteractions(): void {
  const module = getCurrentModule();
  if (!module || !app) return;

  app.querySelectorAll<HTMLSelectElement>("[data-filter]").forEach((select) => {
    select.addEventListener("change", () => {
      const key = select.dataset.filter as keyof ModuleFilterState;
      state.filters[module] = {
        ...state.filters[module],
        [key]: select.value
      };
      state.expandedSignalId = undefined;
      render();
    });
  });

  app.querySelector<HTMLButtonElement>("[data-action='toggle-archive']")?.addEventListener("click", () => {
    state.filters[module] = {
      ...state.filters[module],
      status: state.filters[module].status === "active" ? "archived" : "active"
    };
    state.expandedSignalId = undefined;
    render();
  });

  app.querySelectorAll<HTMLButtonElement>("[data-action='toggle-signal']").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      state.expandedSignalId = state.expandedSignalId === id ? undefined : id;
      render();
    });
  });
}

function render(): void {
  if (!app) return;
  app.innerHTML = `<div class="app-shell">${renderSidebar()}${renderMain()}</div>`;
  bindInteractions();
}

async function bootstrap(): Promise<void> {
  try {
    state.signals = await fetchSignals();
  } catch (error) {
    state.error = error instanceof Error ? error.message : "未知错误";
  }

  render();
}

window.addEventListener("hashchange", () => {
  state.expandedSignalId = undefined;
  render();
});

void bootstrap();
