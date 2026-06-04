# 模块名称(AI 技术发展趋势)｜本次检索日期：2026-06-04

## 信号1 · 科学Agent推理仍不稳

- **内容**:Helmholtz-Zentrum Berlin 于 2026-06-01 发布新闻，介绍 Corral 基准对 AI 科学 Agent 的评估。该研究分析了 25,000 多次 Agent 运行，覆盖分子模拟、材料数据分析、光谱结构解析和化学假设测试等 8 个科学领域，结论是部分系统能产出结果但不一定具备可靠科学推理。
- **来源**:Helmholtz-Zentrum Berlin
- **链接**:https://www.helmholtz-berlin.de/pubbin/news_seite?nid=34086&seitenid=&sprache=en
- **发布日期**:2026-06-01
- **影响标签**:技术投入、产品矩阵、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于鸿之微应自研，材料 Agent 的验证器、物理约束、仿真校验和人工复核机制不能外包给通用 Agent。

---

## 信号2 · Codex增强电脑操作能力

- **内容**:OpenAI 于 2026-05-29 在 ChatGPT Release Notes 中发布 Codex 更新，新增 Windows Computer Use、远程控制、Codex Profiles 和更好的浏览器稳定性。企业版说明中提到 Windows Computer Use 和远程控制默认关闭，需联系 OpenAI 开通。
- **来源**:OpenAI Help Center
- **链接**:https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- **发布日期**:2026-05-29
- **影响标签**:技术投入、业务流程
- **信号强度**:中
- **对鸿之微的启示**:属于可直接采购或调用，通用电脑操作和远程执行能力可外采，鸿之微应把自研集中在材料工具协议和实验/仿真结果可信闭环。

---

## 信号3 · Qwen强化并行Agent界面

- **内容**:Qwen Code 于 2026-05-28 发布周更新，新增 Parallel Agent Panel、默认自动记忆、Worktree Phase D 等功能。更新强调多个 Agent 并发运行时可在紧凑面板中显示状态、支持键盘导航和实时进度，并继续推进隔离 worktree 能力。
- **来源**:Qwen Code Docs
- **链接**:https://qwenlm.github.io/qwen-code-docs/en/blog/weekly-update-2026-05-28/
- **发布日期**:2026-05-28
- **影响标签**:技术投入、业务流程
- **信号强度**:中
- **对鸿之微的启示**:属于等待开源成熟，通用多 Agent 编排和隔离 worktree 可借鉴开源实现，鸿之微不宜重复造通用 harness。

---

## 信号4 · 双Agent生成物理模型

- **内容**:arXiv 于 2026-05-22 发布论文，提出用 Creator agent 生成材料本构模型，再由 Inspector agent 按九类物理约束审查并反馈修改。论文在脑组织、实验橡胶和合成橡胶数据上测试，显示加入 Inspector 后，导出的模型物理约束满足率提升。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.23754
- **发布日期**:2026-05-22
- **影响标签**:技术投入、产品矩阵、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于鸿之微应自研，材料 Agent 的物理约束审查器和仿真结果校验逻辑必须掌握在自己手里。

---

## 信号5 · Gemini 3.5强化长程Agent

- **内容**:Google 于 2026-05-19 发布 Gemini 3.5，称其面向复杂 agentic workflows、长程任务、代码和工具调用。官方称 Gemini 3.5 Flash 在 Terminal-Bench 2.1、GDPval-AA、MCP Atlas 等 Agent 和工具调用相关基准上较前代提升，并可通过 Gemini API、AI Studio、Antigravity 和 Gemini Enterprise 使用。
- **来源**:Google 官方博客
- **链接**:https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/
- **发布日期**:2026-05-19
- **影响标签**:技术投入、产品矩阵
- **信号强度**:强
- **对鸿之微的启示**:属于可直接采购或调用，通用模型大脑不宜自研，应把投入集中在材料任务分解、工具调用可靠性和结果验证上。

---

## 信号6 · Gemini托管Agent上线

- **内容**:Google 于 2026-05-19 推出 Gemini API Managed Agents，可通过一次 API 调用启动能推理、调工具、执行代码的隔离临时 Linux 环境。该能力由 Antigravity agent 驱动，支持自定义 instructions、skills、data，并可用 AGENTS.md 和 SKILL.md 定义版本化 Agent。
- **来源**:Google 官方博客
- **链接**:https://blog.google/innovation-and-ai/technology/developers-tools/managed-agents-gemini-api/
- **发布日期**:2026-05-19
- **影响标签**:技术投入、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于可直接采购或调用，沙箱、会话状态和基础 harness 可外采，自研重点应放在 Nanodcal、RESCU、MOMAP 的工具协议层。

---

## 信号7 · Gemini for Science发布

- **内容**:Google 于 2026-05-19 发布 Gemini for Science，包含 Hypothesis Generation、Computational Discovery、Literature Insights 等实验工具。其 Science Skills 集成 UniProt、AlphaFold Database、AlphaGenome API、InterPro 等科学数据库和工具，面向科研工作流加速。
- **来源**:Google 官方博客
- **链接**:https://blog.google/innovation-and-ai/technology/research/gemini-for-science-io-2026/
- **发布日期**:2026-05-19
- **影响标签**:技术投入、产品矩阵、商业模式
- **信号强度**:强
- **对鸿之微的启示**:属于等待开源成熟并局部自研，通用科学 Agent 可跟踪外部进展，但材料专用 Skill、数据源和评价函数必须自建。

---

## 信号8 · Co-Scientist论文发表

- **内容**:Nature 于 2026-05-19 发布 Co-Scientist 论文，该系统是基于 Gemini 的多 Agent 科学假设生成系统。系统包含生成、批判、排序、演化等机制，并在药物再定位、靶点发现和抗菌耐药机制解释中做了实验验证。
- **来源**:Nature
- **链接**:https://www.nature.com/articles/s41586-026-10644-y
- **发布日期**:2026-05-19
- **影响标签**:技术投入、产品矩阵
- **信号强度**:强
- **对鸿之微的启示**:属于鸿之微应自研，材料 Agent 应形成“假设生成、仿真验证、排序、反思”的闭环，而不是只做聊天式助手。

---

## 信号9 · Qumus完成量子材料实验

- **内容**:arXiv 于 2026-05-18 发布 Qumus 论文，提出一个具身、多模态、多 Agent 的量子材料实验系统。系统在机器人迷你实验室中完成二维材料制备、纳米加工、石墨烯创造、范德华堆叠器件制备和场效应晶体管实验，并具备自动纠错和闭环实验能力。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.18407
- **发布日期**:2026-05-18
- **影响标签**:技术投入、产品矩阵、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于鸿之微应自研，若目标是“交付实验成果”，必须规划工具层到智能实验层的接口，而不只是把仿真软件包装成 Agent。

---

## 信号10 · Code作为Agent Harness

- **内容**:arXiv 于 2026-05-18 发布《Code as Agent Harness》，提出把代码视为 Agent 推理、行动、环境建模和执行验证的统一基础设施。论文将 harness 分为接口、机制和扩展三层，讨论规划、记忆、工具使用、反馈控制、多 Agent 协作和可验证执行。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.18747
- **发布日期**:2026-05-18
- **影响标签**:技术投入、业务流程
- **信号强度**:中
- **对鸿之微的启示**:属于等待开源成熟，harness 的通用工程模式可借鉴，但材料仿真执行、结果校验和异常恢复应自研成专用协议。

---

## 信号11 · ColPackAgent接入MCP

- **内容**:arXiv 于 2026-05-15 发布 ColPackAgent，提出用 MCP tool server 暴露 Monte Carlo 模拟工具，并用 agent skill 固化胶体堆积模拟流程。论文显示，通用 LLM Agent 若缺少领域工具和工作流约束，容易停留在描述流程而非实际执行。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.15625
- **发布日期**:2026-05-15
- **影响标签**:技术投入、产品矩阵、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于鸿之微应自研，Nanodcal、RESCU、MOMAP 应优先被封装成 MCP 工具和可复用 Skill。

---

## 信号12 · PRISMat生成晶体表面

- **内容**:arXiv 于 2026-05-15 发布 PRISMat，提出一种面向晶体 slab 生成的 policy-driven、permutation-invariant 自回归模型。论文称该模型比 LLM 更低成本、更适合高通量材料生成任务，并在 cleavage energy 与 work function 目标上降低误差。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.16612
- **发布日期**:2026-05-15
- **影响标签**:技术投入、产品矩阵
- **信号强度**:中
- **对鸿之微的启示**:属于等待开源成熟，材料生成不必完全依赖通用大模型，鸿之微应关注轻量专用模型与自研仿真引擎的组合。

---

## 信号13 · Lang2MLIP自动开发势函数

- **内容**:arXiv 于 2026-05-14 发布 Lang2MLIP，提出用多 Agent 框架把自然语言输入转化为端到端机器学习原子间势函数开发流程。系统让决策 Agent 根据数据集、模型、评估结果和执行日志自动选择下一步动作，并在 SEI 多组分界面体系上进行评估。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.14527
- **发布日期**:2026-05-14
- **影响标签**:技术投入、产品矩阵、业务流程
- **信号强度**:强
- **对鸿之微的启示**:属于鸿之微应自研，自动势函数开发直接贴近材料计算产品升级，应成为工具层与 Agent 层结合的重点方向。

---

## 信号14 · MatterSim-MT多任务材料模型

- **内容**:Microsoft Research 于 2026-05-12 介绍 MatterSim-MT，并同步说明 MatterSim-v1 推理加速与 LAMMPS 集成。MatterSim-MT 预训练于 3500 万个第一性原理标注结构，覆盖能量、力、应力、Bader 电荷、磁矩、Born 有效电荷和介电矩阵等多类性质。
- **来源**:Microsoft Research
- **链接**:https://www.microsoft.com/en-us/research/blog/advancing-ai-for-materials-with-mattersim-experimental-synthesis-faster-simulation-and-multi-task-models/
- **发布日期**:2026-05-12
- **影响标签**:技术投入、产品矩阵、融资计划
- **信号强度**:强
- **对鸿之微的启示**:属于等待开源成熟并自研适配，通用材料基础模型可外部跟踪，但高精度数据、微调和验证闭环要依赖自研仿真引擎。

---

## 信号15 · Qwen开放Agent Skills

- **内容**:Qwen Code Docs 于 2026-05-06 更新 Agent Skills 文档，说明 Skill 可通过 SKILL.md 扩展 Agent 能力，并支持个人、项目和扩展 Skill。文档强调 Skill 可按路径触发、包含支持文件、被团队共享和调试。
- **来源**:Qwen Code Docs
- **链接**:https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/
- **发布日期**:2026-05-06
- **影响标签**:技术投入、业务流程
- **信号强度**:中
- **对鸿之微的启示**:属于等待开源成熟，通用 Skill 机制可借鉴，但鸿之微应自研材料计算 Skill 的结构、权限和验证标准。

---

## 信号16 · LLM-ADAM筛查打印异常

- **内容**:arXiv 于 2026-05-05 发布 LLM-ADAM，用于增材制造打印前 G-code 异常检测。系统将任务拆成 Extractor-LLM、Reference-LLM 和 Judge-LLM 三个角色，并在 200 个 FFF G-code 样本上达到高于单 LLM 基线的准确率。
- **来源**:arXiv
- **链接**:https://arxiv.org/abs/2605.03328
- **发布日期**:2026-05-05
- **影响标签**:技术投入、产品矩阵、业务流程
- **信号强度**:中
- **对鸿之微的启示**:属于鸿之微应自研，材料 Agent 的可靠性来自任务拆解、规则参照和证据判定，适合迁移到仿真输入检查与实验方案审查。
