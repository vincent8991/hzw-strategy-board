import type { SignalModule } from "./schema";
import { MODULE_LABELS } from "./schema";

export type NavItem =
  | {
      kind: "link";
      label: string;
      route: string;
      module?: SignalModule;
    }
  | {
      kind: "group";
      label: string;
      children: Array<{
        label: string;
        route: string;
        module: SignalModule;
      }>;
    }
  | {
      kind: "disabled";
      label: string;
      note: string;
    };

export const NAV_ITEMS: NavItem[] = [
  { kind: "link", label: "战略地图总览", route: "#/" },
  {
    kind: "group",
    label: "信号层",
    children: [
      { label: MODULE_LABELS.tech_trend, route: "#/signals/tech_trend", module: "tech_trend" },
      { label: MODULE_LABELS.value_flow, route: "#/signals/value_flow", module: "value_flow" },
      { label: MODULE_LABELS.competitor, route: "#/signals/competitor", module: "competitor" },
      { label: MODULE_LABELS.policy_capital, route: "#/signals/policy_capital", module: "policy_capital" }
    ]
  },
  { kind: "disabled", label: "研判层", note: "待上线" },
  { kind: "disabled", label: "决策层", note: "待上线" }
];
