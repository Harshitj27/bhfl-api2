export function validateEdge(edge) {
  if (typeof edge !== 'string') {
    return { valid: false, reason: 'not a string' };
  }

  const trimmed = edge.trim();

  if (trimmed.length === 0) {
    return { valid: false, reason: 'empty string' };
  }

  const arrowIndex = trimmed.indexOf('->');

  if (arrowIndex === -1) {
    return { valid: false, reason: 'no arrow separator' };
  }

  const source = trimmed.substring(0, arrowIndex).trim();
  const target = trimmed.substring(arrowIndex + 2).trim();

  if (source.length !== 1 || target.length !== 1) {
    return {
      valid: false,
      reason: 'source or target not single character',
    };
  }

  if (!/^[A-Z]$/.test(source) || !/^[A-Z]$/.test(target)) {
    return {
      valid: false,
      reason: 'source or target not uppercase letter A-Z',
    };
  }

  if (source === target) {
    return { valid: false, reason: 'self-loop not allowed' };
  }

  return { valid: true, source, target, original: edge };
}

export function buildGraphs(validEdges) {
  const nodes = new Set();
  const adjList = {};
  const parents = {};

  for (const edge of validEdges) {
    const { source, target } = edge;

    if (!adjList[source]) adjList[source] = [];
    if (!parents[target]) parents[target] = [];

    adjList[source].push(target);
    parents[target].push(source);
    nodes.add(source);
    nodes.add(target);
  }

  for (const node of nodes) {
    if (!adjList[node]) adjList[node] = [];
    if (!parents[node]) parents[node] = [];
  }

  const visited = new Set();
  const groups = [];

  for (const node of nodes) {
    if (!visited.has(node)) {
      const group = new Set();
      const stack = [node];

      while (stack.length > 0) {
        const current = stack.pop();
        if (group.has(current)) continue;

        group.add(current);
        visited.add(current);

        for (const neighbor of adjList[current]) {
          if (!group.has(neighbor)) stack.push(neighbor);
        }

        for (const parent of parents[current]) {
          if (!group.has(parent)) stack.push(parent);
        }
      }

      groups.push(group);
    }
  }

  return { adjList, parents, groups, nodes };
}

export function hasCycle(group, adjList, parents) {
  const recursionStack = new Set();

  function dfs(node) {
    recursionStack.add(node);

    for (const neighbor of adjList[node] || []) {
      if (!group.has(neighbor)) continue;

      if (!recursionStack.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else {
        return true;
      }
    }

    recursionStack.delete(node);
    return false;
  }

  for (const node of group) {
    if (dfs(node)) return true;
  }

  return false;
}

export function findRoot(group, adjList, parents) {
  for (const node of group) {
    if (parents[node].length === 0) {
      return node;
    }
  }

  const sortedNodes = Array.from(group).sort();
  return sortedNodes[0];
}

export function buildTree(root, group, adjList) {
  const tree = {};
  const visited = new Set();

  function dfs(node) {
    if (visited.has(node)) return {};
    visited.add(node);

    const children = {};
    for (const child of adjList[node] || []) {
      if (!group.has(child)) continue;
      children[child] = dfs(child);
    }

    return children;
  }

  tree[root] = dfs(root);
  return tree;
}

export function calculateDepth(tree, root) {
  if (!tree[root]) return 0;

  let maxDepth = 0;
  const stack = [[tree[root], 0]];

  while (stack.length > 0) {
    const [node, depth] = stack.pop();
    maxDepth = Math.max(maxDepth, depth);

    for (const child of Object.keys(node)) {
      stack.push([node[child], depth]);
    }
  }

  return maxDepth;
}
