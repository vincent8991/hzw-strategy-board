import { readFile, writeFile } from "node:fs/promises";

const [, , mdPath, moduleName, idPrefix] = process.argv;

if (!mdPath || !moduleName || !idPrefix) {
  throw new Error("Usage: node scripts/import-signals-from-md.mjs <markdown> <module> <id-prefix>");
}

const tagMap = {
  技术投入: "tech_investment",
  产品矩阵: "product_matrix",
  融资计划: "financing",
  商业模式: "business_model",
  业务流程: "business_process"
};

const strengthMap = {
  强: "strong",
  中: "medium",
  弱: "weak"
};

const md = await readFile(mdPath, "utf8");
const dataPath = "data/signals.json";
const data = JSON.parse(await readFile(dataPath, "utf8"));
const collectedDate = md.match(/本次检索日期[:：](\d{4}-\d{2}-\d{2})/)?.[1] ?? new Date().toISOString().slice(0, 10);
const blocks = md.split(/\n(?=## 信号\d+ · )/).filter((block) => block.startsWith("## 信号"));

function field(block, name) {
  const re = new RegExp(`- \\*\\*${name}\\*\\*[:：]([^\\n]+(?:\\n(?!- \\*\\*)[^\\n]+)*)`);
  const match = block.match(re);
  return match ? match[1].trim().replace(/\s+/g, " ") : "";
}

const imported = blocks.map((block, index) => {
  const title = block.match(/^## 信号\d+ ·\s*(.+)$/m)?.[1]?.trim() ?? `信号 ${index + 1}`;
  const impactTags = field(block, "影响标签")
    .split(/[、,，]/)
    .map((label) => tagMap[label.trim()])
    .filter(Boolean);

  return {
    id: `${idPrefix}-${String(index + 1).padStart(3, "0")}`,
    module: moduleName,
    title,
    content: field(block, "内容"),
    source: field(block, "来源"),
    source_url: field(block, "链接"),
    source_date: field(block, "发布日期"),
    collected_date: collectedDate,
    impact_tags: impactTags,
    strength: strengthMap[field(block, "信号强度")] ?? "medium",
    implication: field(block, "对鸿之微的启示"),
    status: "active"
  };
});

if (imported.length === 0) {
  throw new Error(`No signals parsed from ${mdPath}`);
}

const next = [...imported, ...data.filter((item) => item.module !== moduleName)];
await writeFile(dataPath, `${JSON.stringify(next, null, 2)}\n`, "utf8");

console.log(JSON.stringify({ module: moduleName, imported: imported.length, total: next.length }, null, 2));
