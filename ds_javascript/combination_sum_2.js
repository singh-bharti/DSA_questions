// Combination Sum II

// You are given an array of integers candidates, which may contain duplicates, and a target integer target. Your task is to return a list of all unique combinations of candidates where the chosen numbers sum to target.

// Each element from candidates may be chosen at most once within a combination. The solution set must not contain duplicate combinations.
// You may return the combinations in any order and the order of the numbers in each combination can be in any order.

// Example 1:
// Input: candidates = [9,2,2,4,6,1,5], target = 8
// Output: [
//   [1,2,5],
//   [2,2,4],
//   [2,6]
// ]

// Example 2:
// Input: candidates = [1,2,3,4,5], target = 7
// Output: [
//   [1,2,4],
//   [2,5],
//   [3,4]
// ]

// Constraints:
// 1 <= candidates.length <= 100
// 1 <= candidates[i] <= 50
// 1 <= target <= 30

class Solution {
  constructor() {
    this.res = [];
  }
  /**
   * @param {number[]} candidates
   * @param {number} target
   * @return {number[][]}
   */
  combinationSum2(candidates, target) {
    this.res = [];
    candidates.sort((a, b) => a - b);
    const dfs = (idx, path, cur) => {
      if (cur === target) {
        res.push([...cur]);
        return;
      }
      for (let i = idx; i < candidates.length; i++) {
        if (i > idx && candidates[i] === candidates[i - 1]) break;
        if (cur + candidates[i] > target) break;
        path.push(candidates[i]);
        dfs(i + 1, path, cur + candidates[i]);
        path.pop();
      }
    };
    dfs(0, [], 0);
    return this.res;
  }
}

//Time Complexity: O(n * 2 **n)
//Space Complexity O(n)
