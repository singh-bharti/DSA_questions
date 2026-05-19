// Generate Parentheses

// You are given an integer n. Return all well-formed parentheses strings that you can generate with n pairs of parentheses.

// Example 1:

// Input: n = 1
// Output: ["()"]

// Example 2:

// Input: n = 3
// Output: ["((()))","(()())","(())()","()(())","()()()"]
// You may return the answer in any order.

// Constraints:
// 1 <= n <= 7

class Solution {
  /**
   * @param {number} n
   * @return {string[]}
   */
  generateParenthesis(n) {
    const res = [];
    this.backtrack(0, 0, n, res, '');
  }

  backtrack(openN, closedN, n, res, stack) {
    if (openN === closedN && openN === n) {
      res.push(stack);
      return;
    }
    if (openN < n) {
      this.backtrack(openN + 1, closedN, n, res, stack);
    }
    if (closedN < openN) {
      this.backtrack(openN, closedN + 1, n, res, stack);
    }
  }
}

// Time complexity: O(4^n/sqrt{n})
// Space complexity: O(n)
