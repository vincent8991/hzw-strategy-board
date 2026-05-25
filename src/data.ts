import type { Signal } from "./schema";

const DATA_URL = `${import.meta.env.BASE_URL}data/signals.json`;

export async function fetchSignals(): Promise<Signal[]> {
  const response = await fetch(DATA_URL, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`无法读取数据文件：${response.status}`);
  }

  return (await response.json()) as Signal[];
}
