export interface BaseNode {
  _id: string;
  parentId?: string | null;
}

export type WithChildren<T, K extends string> = T & {
  [P in K]: WithChildren<T, K>[];
};

export function buildTree<T extends BaseNode, K extends string>(
  items: T[],
  childrenKey: K,
): WithChildren<T, K>[] {
  const nodeMap = new Map<string, any>();
  const rootItems: any[] = [];

  for (const item of items) {
    const currentNode = nodeMap.get(item._id)
      ? Object.assign(nodeMap.get(item._id), item)
      : { ...item, [childrenKey]: [] };

    nodeMap.set(item._id, currentNode);

    if (item.parentId) {
      let parent = nodeMap.get(item.parentId);
      if (!parent) {
        parent = { _id: item.parentId, [childrenKey]: [] };
        nodeMap.set(item.parentId, parent);
      }
      parent[childrenKey].push(currentNode);
    } else {
      rootItems.push(currentNode);
    }
  }

  return rootItems as WithChildren<T, K>[];
}
