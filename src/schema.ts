export type SignalModule =
  | "tech_trend"
  | "value_flow"
  | "competitor"
  | "policy_capital";

export type ImpactTag =
  | "tech_investment"
  | "product_matrix"
  | "financing"
  | "business_model"
  | "business_process";

export type SignalStrength = "strong" | "medium" | "weak";
export type SignalStatus = "active" | "archived";

export interface Signal {
  id: string;
  module: SignalModule;
  title: string;
  content: string;
  source: string;
  source_url: string;
  source_date: string;
  collected_date: string;
  impact_tags: ImpactTag[];
  strength: SignalStrength;
  implication?: string;
  status: SignalStatus;
}

export const MODULE_LABELS: Record<SignalModule, string> = {
  tech_trend: "AI 技术趋势",
  value_flow: "行业价值流向",
  competitor: "竞争对手情报",
  policy_capital: "政策与资本"
};

export const MODULE_DESCRIPTIONS: Record<SignalModule, string> = {
  tech_trend: "影响模型层、Agent 层、工具层和智能实验层的技术变化。",
  value_flow: "观察行业利润池、客户预算和价值捕获方式的迁移。",
  competitor: "跟踪 AI4S、材料软件和科研自动化相关公司的动作。",
  policy_capital: "汇总政策窗口、融资环境和资本市场对 AI4S 的定价变化。"
};

export const IMPACT_TAG_LABELS: Record<ImpactTag, string> = {
  tech_investment: "AI 技术投入",
  product_matrix: "AI 产品矩阵",
  financing: "融资计划",
  business_model: "商业模式",
  business_process: "业务流程"
};

export const STRENGTH_LABELS: Record<SignalStrength, string> = {
  strong: "强",
  medium: "中",
  weak: "弱"
};

export const STATUS_LABELS: Record<SignalStatus, string> = {
  active: "有效",
  archived: "归档"
};

export const SIGNAL_MODULES = Object.keys(MODULE_LABELS) as SignalModule[];

export const PENDING_SIGNAL_MODULES = ["自身能力与资源", "客户与需求侧"];

export const DECISION_DOMAIN_LABELS = [
  "AI 技术投入",
  "AI 产品矩阵",
  "融资计划",
  "商业模式",
  "业务流程"
];
