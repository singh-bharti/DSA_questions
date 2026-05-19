// Subsets II

// You are given an array nums of integers, which may contain duplicates. Return all possible subsets.

// The solution must not contain duplicate subsets. You may return the solution in any order.

// Example 1:
// Input: nums = [1,2,1]
// Output: [[],[1],[1,2],[1,1],[1,2,1],[2]]

// Example 2:
// Input: nums = [7,7]
// Output: [[],[7], [7,7]]

// Constraints:
// 1 <= nums.length <= 11
// -20 <= nums[i] <= 20

class Solution {
  /**
   * @param {number[]} nums
   * @return {number[][]}
   */
  subsetsWithDup(nums) {
    nums.sort((a, b) => a - b);
    const res = [];
    function backtrack(i, subset) {
      if (i === nums.length) {
        res.push([...subset]);
        return;
      }
      subset.push(nums[i]);
      backtrack(i + 1, subset);
      subset.pop();
      while (i + 1 < nums.length && nums[i] === nums[i + 1]) {
        i += 1;
      }
      backtrack(i + 1, subset);
    }
    backtrack(0, []);
    return res;
  }
}

//Time Complexity: O(n * 2 ** n)
//Space Complexity: O(n) extra space
// O(2 ** n) space for the output list
