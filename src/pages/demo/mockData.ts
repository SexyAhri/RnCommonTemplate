export type DemoItem = {
  id: string;
  title: string;
  description: string;
  time: string;
};

const allItems: DemoItem[] = Array.from({ length: 26 }).map((_, index) => ({
  id: String(index + 1),
  title: `通用列表项 ${index + 1}`,
  description: '这里可以替换成真实接口返回的标题、摘要、状态或操作入口。',
  time: `2026-05-${String((index % 22) + 1).padStart(2, '0')}`,
}));

export async function fetchDemoItems(page: number, pageSize = 8) {
  await new Promise((resolve) => setTimeout(resolve, 420));

  const start = (page - 1) * pageSize;
  const list = allItems.slice(start, start + pageSize);

  return {
    list,
    page,
    pageSize,
    total: allItems.length,
  };
}

export function getDemoItem(id: string) {
  return allItems.find((item) => item.id === id);
}
