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
    public int diameterOfBinaryTree(TreeNode root) {
        int [] res = new int [1];
        this.dfs(root, res);
        return res[0];
    }

    private int dfs(TreeNode root, int [] res) {
        if (root === null) return 0;
        int left = dfs(root.left, res);
        int right = dfs(root.right, res);
        res[0] = Math.max(res[0], (left + right));
        return 1 + Math.max(left, right);
    }
}
