# 模块名称：AI 技术发展趋势｜本次检索日期：2026-05-25

## 信号1 · 双 Agent 生成本构模型

- **内容**:arXiv 于 2026-05-22 发布论文，提出用 Creator agent 生成材料本构模型，再由 Inspector agent 按九类物理约束审查并反馈修改。论文在脑组织、实验橡胶和合成橡胶数据上测试，显示加入 Inspector 后，导出的模型物理约束满足率提升。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.23754
- **发布日期**:2026-05-22
- **影响标签**:技术投入、产品矩阵、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于鸿之微应自研，材料 Agent 的物理约束审查器和仿真结果校验逻辑必须掌握在自己手里。

## 信号2 · Gemini 3.5 强化长程 Agent

- **内容**:Google 于 2026-05-19 发布 Gemini 3.5 Flash，强调面向复杂 agentic workflows、长程任务、代码和工具调用。官方称其可结合 Antigravity harness 执行多步工作流，并支持并行子 Agent 完成复杂任务。
- **来源**:Google 官方博客
- **链接**:https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/
- **发布日期**:2026-05-19
- **影响标签**:技术投入、产品矩阵
- **信号强度**:强
- **对鸿之微的启示**:属于可直接采购或调用，通用模型大脑不宜自研，应把投入集中在材料任务分解和工具调用可靠性上。

## 信号3 · Gemini 托管 Agent 沙箱上线

- **内容**:Google 于 2026-05-19 推出 Gemini API Managed Agents，允许开发者通过 API 启动可推理、调用工具、执行代码的隔离 Linux 环境。该能力支持持久文件状态、AGENTS.md 和 SKILL.md，用于定义可版本化的自定义 Agent。
- **来源**:Google 官方博客
- **链接**:https://blog.google/innovation-and-ai/technology/developers-tools/managed-agents-gemini-api/
- **发布日期**:2026-05-19
- **影响标签**:技术投入、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于可直接采购或调用，沙箱、会话状态和基础 harness 可外采，自研重点应放在 Nanodcal/RESCU/MOMAP 的工具协议层。

## 信号4 · Gemini for Science 发布

- **内容**:Google 于 2026-05-19 发布 Gemini for Science，包含 Hypothesis Generation、Computational Discovery、Literature Insights 等实验工具。其 Science Skills 集成 UniProt、AlphaFold Database、AlphaGenome API、InterPro 等科学数据库和工具，面向科研工作流加速。
- **来源**:Google 官方博客
- **链接**:https://blog.google/innovation-and-ai/technology/research/gemini-for-science-io-2026/
- **发布日期**:2026-05-19
- **影响标签**:技术投入、产品矩阵、商业模式
- **信号强度**:强
- **对鸿之微的启示**:属于等待开源成熟并局部自研，通用科学 Agent 可跟踪外部进展，但材料专用 Skill、数据源和评价函数必须自建。

## 信号5 · Co-Scientist 论文发布

- **内容**:Nature 于 2026-05-19 发布 Co-Scientist 论文，该系统是基于 Gemini 的多 Agent 科学假设生成系统。系统包含生成、批判、排序、演化等机制，并在药物再定位、靶点发现和抗菌耐药机制解释中做了实验验证。
- **来源**:Nature
- **链接**:https://www.nature.com/articles/s41586-026-10644-y
- **发布日期**:2026-05-19
- **影响标签**:技术投入、产品矩阵
- **信号强度**:强
- **对鸿之微的启示**:属于鸿之微应自研，材料 Agent 应形成“假设生成、仿真验证、排序、反思”的闭环，而不是只做聊天式助手。

## 信号6 · ERA 自动生成科研代码

- **内容**:Nature 于 2026-05-19 发布 ERA 论文，系统使用 LLM 和 Tree Search 创建专家级科研软件，以优化给定质量指标。Google Research 同日说明 ERA 已用于 Computational Discovery，并可搜索文献、写代码、组合方法和评估结果。
- **来源**:Nature / Google Research
- **链接**:https://www.nature.com/articles/s41586-026-10658-6
- **发布日期**:2026-05-19
- **影响标签**:技术投入、产品矩阵、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于等待开源成熟，鸿之微可先借鉴“代码生成 + 自动评估 + 搜索优化”的范式，用于仿真流程和材料筛选脚本生成。

## 信号7 · ColPackAgent 接入 MCP

- **内容**:arXiv 于 2026-05-15 发布 ColPackAgent，提出用 MCP tool server 暴露 Monte Carlo 模拟工具，并用 agent skill 固化胶体堆积模拟流程。论文显示，通用 LLM Agent 若缺少领域工具和工作流约束，容易停留在描述流程而非实际执行。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.15625
- **发布日期**:2026-05-15
- **影响标签**:技术投入、产品矩阵、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于鸿之微应自研，Nanodcal、RESCU、MOMAP 应优先被封装成 MCP 工具和可复用 Skill。

## 信号8 · ML 势函数指导超高温陶瓷

- **内容**:arXiv 于 2026-05-15 发布论文，提出用机器学习原子间势函数指导超难熔多组分陶瓷共晶点判断。该方法在 Ti-B-C 体系中验证，核心是用接近 ab initio 精度的神经网络势函数处理液相场景。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.16091
- **发布日期**:2026-05-15
- **影响标签**:技术投入、产品矩阵
- **信号强度**:中
- **对鸿之微的启示**:属于等待开源成熟，鸿之微应观察特定材料体系的 ML 势函数应用，把自研工具用于校准和验证。

## 信号9 · Rongzai Agent 自动精修中子衍射

- **内容**:arXiv 于 2026-05-13 发布 Rongzai Agent，系统结合 LLM、专门知识库和 GSAS-II 精修引擎，自动完成中子衍射 Rietveld 精修。论文称该 Agent 已部署在中国散裂中子源，并开放外部注册。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.13911
- **发布日期**:2026-05-13
- **影响标签**:技术投入、产品矩阵、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于鸿之微应自研，这是“专业软件 + 知识库 + Agent 调度”的直接范例，适合映射到自研仿真引擎。

## 信号10 · MatterSim-MT 多任务材料模型

- **内容**:Microsoft Research 于 2026-05-12 介绍 MatterSim-MT，arXiv 论文发布日期为 2026-05-08。该模型预训练于 3500 万个第一性原理标注结构，覆盖能量、力、应力、Bader 电荷、磁矩、Born 有效电荷和介电矩阵等多类性质。
- **来源**:Microsoft Research
- **链接**:https://www.microsoft.com/en-us/research/blog/advancing-ai-for-materials-with-mattersim-experimental-synthesis-faster-simulation-and-multi-task-models/
- **发布日期**:2026-05-12
- **影响标签**:技术投入、产品矩阵、融资计划
- **信号强度**:强
- **对鸿之微的启示**:属于等待开源成熟并自研适配，通用材料基础模型可外部跟踪，但高精度数据、微调和验证闭环要靠自研仿真引擎。

## 信号11 · SLayerGen 生成层状晶体

- **内容**:arXiv 于 2026-05-07 发布 SLayerGen，用于生成满足任意空间群或层群约束的晶体结构。论文重点面向二维超导、薄膜半导体、催化表面等 diperiodic materials，并提出层群对称性的表示和评估方法。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.08262
- **发布日期**:2026-05-07
- **影响标签**:技术投入、产品矩阵
- **信号强度**:中
- **对鸿之微的启示**:属于等待开源成熟，若鸿之微切入二维材料、薄膜和表面催化，应把层群约束纳入生成模型评估体系。

## 信号12 · 电子描述符进入逆向设计

- **内容**:arXiv 于 2026-05-02 发布论文，提出联合生成晶体结构和局域电子描述符的扩散框架。论文使用 Bader 电荷和 atomic DOS 作为代表性描述符，在带隙和形成能条件生成任务上提升结构有效性和目标命中。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.01286
- **发布日期**:2026-05-02
- **影响标签**:技术投入、产品矩阵
- **信号强度**:中
- **对鸿之微的启示**:属于鸿之微应自研，电子结构描述符正好来自第一性原理计算，应作为鸿之微材料生成 Agent 的差异化数据资产。

## 信号13 · DeepSeek 缓存命中价格下调

- **内容**:DeepSeek API 文档显示，V4 系列支持 1M 上下文、384K 最大输出、JSON Output 和 Tool Calls。其定价页注明，所有模型的输入缓存命中价格自 2026-04-26 12:15 UTC 起降至发布价的十分之一。
- **来源**:DeepSeek API Docs
- **链接**:https://api-docs.deepseek.com/quick_start/pricing
- **发布日期**:2026-04-26
- **影响标签**:技术投入、业务流程、商业模式
- **信号强度**:强
- **对鸿之微的启示**:属于可直接采购或调用，长文献、仿真日志和客户资料分析应优先使用低成本模型路由，而不是自研通用大模型。
