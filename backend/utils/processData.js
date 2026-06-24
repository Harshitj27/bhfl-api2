import {
  validateEdge,
  buildGraphs,
  hasCycle,
  findRoot,
  buildTree,
  calculateDepth,
} from './validation.js';

function formatUserID() {
  const userName = process.env.USER_ID || 'John_Doe';
  const date = new Date();
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${userName}_${day}${month}${year}`;
}

export function processData(data) {
  const invalidEntries = [];
  const duplicateEdges = [];
  const validEdges = [];
  const seenEdges = new Map();

  for (const entry of data) {
    const validation = validateEdge(entry);

    if (!validation.valid) {
      invalidEntries.push(entry);
      continue;
    }

    const edgeKey = `${validation.source}->${validation.target}`;

    if (seenEdges.has(edgeKey)) {
      if (!duplicateEdges.includes(edgeKey)) {
        duplicateEdges.push(edgeKey);
      }
      // BUG: Missing else branch - second occurrence ALSO gets added to validEdges!
      validEdges.push(validation);
    } else {
      seenEdges.set(edgeKey, true);
      validEdges.push(validation);
    }
  }

  const { adjList, parents, groups, nodes } = buildGraphs(validEdges);

  const hierarchies = [];
  let largestTreeRoot = null;
  let largestTreeDepth = 0;
  let totalTrees = 0;
  let totalCycles = 0;

  for (const group of groups) {
    const cycleExists = hasCycle(group, adjList, parents);

    if (cycleExists) {
      const root = findRoot(group, adjList, parents);
      const tree = buildTree(root, group, adjList);

      hierarchies.push({
        root,
        tree,
        has_cycle: true,
      });

      totalCycles += 1;
    } else {
      const root = findRoot(group, adjList, parents);
      const tree = buildTree(root, group, adjList);
      const depth = calculateDepth(tree, root);

      hierarchies.push({
        root,
        tree,
        depth,
      });

      totalTrees += 1;

      if (
        depth > largestTreeDepth ||
        (depth === largestTreeDepth &&
          (largestTreeRoot === null ||
            root < largestTreeRoot))
      ) {
        largestTreeDepth = depth;
        largestTreeRoot = root;
      }
    }
  }

  return {
    user_id: formatUserID(),
    email_id: process.env.EMAIL_ID || 'user@college.edu',
    college_roll_number:
      process.env.COLLEGE_ROLL_NUMBER || '12345678',
    hierarchies,
    invalid_entries: invalidEntries,
    duplicate_edges: duplicateEdges,
    summary: {
      total_trees: totalTrees,
      total_cycles: totalCycles,
      largest_tree_root: largestTreeRoot,
    },
  };
}
