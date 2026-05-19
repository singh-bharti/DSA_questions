// Binary Tree Level Order Travasal

// Given a binary tree root, return the level order traversal of it as a nested list, where each sublist contains the values of nodes at a particular level in the tree, from left to right.

// Example 1:
// Input: root = [1,2,3,4,5,6,7]
// Output: [[1],[2,3],[4,5,6,7]]

// Example 2:
// Input: root = [1]
// Output: [[1]]

// Example 3:
// Input: root = []
// Output: []

// Constraints:
// 0 <= The number of nodes in the tree <= 1000.
// -1000 <= Node.val <= 1000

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
   * @return {number[][]}
   */
  levelOrder(root) {
    let res = [];
    if (!root) return res;
    this.dfs(root, 0, res);
    return res;
  }

  dfs(node, depth, res) {
    if (!node) return res;
    if (res.length === depth) {
      res.push([]);
    }
    res[depth].push(node.val);
    this.dfs(node.left, depth + 1, res);
    this.dfs(node.right, depth + 1, res);
  }
}

//Time Complexity: O(n)
//Space Complexity: O(n)
