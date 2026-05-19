// Subsets

const { deflateSync } = require('zlib');

// Given an array nums of unique integers, return all possible subsets of nums.

// The solution set must not contain duplicate subsets. You may return the solution in any order.

// Example 1:
// Input: nums = [1,2,3]
// Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]

// Example 2:
// Input: nums = [7]
// Output: [[],[7]]

// Constraints:
// 1 <= nums.length <= 10
// -10 <= nums[i] <= 10

class Solution {
  /**
   * @param {number[]} nums
   * @return {number[][]}
   */
  subsets(nums) {
    let res = [];
    function backtrack(start, path) {
      res.push([...nums]);
      for (let i = start; i < nums.length; i++) {
        path.push(nums[i]);
        backtrack(i + 1, path);
        path.pop();
      }
    }
    backtrack(0, []);
    return res;
  }
}

//Time Complexity: O(n* 2**n)
//Space Complexity: O(n) extra space
//                  O(2**n) for output list

//Solution 2: DFS
class Solution2 {
  /**
   * @param {number[]} nums
   * @return {number[][]}
   */
  subsets(nums) {
    const res = [];
    const subset = [];
    this.dfs(nums, 0, subset, res);
    return res;
  }

  dfs(nums, i, subset, res) {
    if (i >= nums.length) {
      res.push([...subset]);
      return;
    }
    subset.push(nums[i]);
    this.dfs(nums, i + 1, subset, res);
    subset.pop();
    this.dfs(nums, i + 1, subset, res);
  }
}

//Time Complexity: O(n* 2**n)
//Space Complexity: O(n) extra space
//                  O(2**n) for output list
