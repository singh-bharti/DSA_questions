//Maximum Depth of Binary Tree

// Given the root of a binary tree, return its depth.

// The depth of a binary tree is defined as the number of nodes along the longest path from the root node down to the farthest leaf node.

// Example 1:
// Input: root = [1,2,3,null,null,4]
// Output: 3

// Constraints:
// 0 <= The number of nodes in the tree <= 100.
// -100 <= Node.val <= 100

// Solution 1: Iterative DFS (Stack)

/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
  /**
   * @param {TreeNode} root
   * @return {number}
   */
  maxDepth(root) {
    const stack = [root, 1];
    let res = 0;
    while (stack.length > 0) {
      const curr = stack.pop();

      const node = curr[0];
      const depth = curr[1];

      if (node !== null) {
        res = Math.max(res, depth);
        stack.push([node.left, depth + 1]);
        stack.push([node.right, depth + 1]);
      }
    }
    return res;
  }
}

//Time Complexity: O(n)
//Space Complexity: O(n)

//Solution 2: Iterative DFS
class Solution2 {
  /**
   * @param {TreeNode} root
   * @return {number}
   */
  maxDepth(root) {
    if (root === null) return 0;
    return 1 + Math.max(this.maxDepth(root.left), this.maxDepth(root.right));
  }
}

//Time Complexity: O(n)
//Space Complexity: O(n)

//Solution 3: BFS
/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution3 {
  /**
   * @param {TreeNode} root
   * @return {number}
   */
  maxDepth(root) {
    if (root === null) return 0;
    const queue = new Queue();
    if (root !== null) {
      queue.push(root);
    }

    let level = 0;
    while (queue.size() > 0) {
      let size = queue.size();
      for (let i = 0; i < size; i++) {
        const node = queue.pop();
        if (node.left !== null) {
          queue.push(node.left);
        }
        if (node.right !== null) {
          queue.push(node.right);
        }
      }
      level++;
    }
    return level;
  }
}
