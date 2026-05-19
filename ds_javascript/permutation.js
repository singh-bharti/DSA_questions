// Permutations

// Given an array nums of unique integers, return all the possible permutations. You may return the answer in any order.

// Example 1:
// Input: nums = [1,2,3]
// Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

// Example 2:
// Input: nums = [7]
// Output: [[7]]

// Constraints:
// 1 <= nums.length <= 6
// -10 <= nums[i] <= 10

class Solution {
  /**
   * @param {number[]} nums
   * @return {number[][]}
   */
  permute(nums) {
    if (nums.length === 0) return [[]];
    let perms = this.permute(nums.slice(1));
    let res = [];
    for (let p of perms) {
      for (let i = 0; i <= p.length; i++) {
        let p_copy = p.slice();
        p_copy.splice(i, 0, nums[0]);
        res.push(p_copy);
      }
    }
    return res;
  }
}

//Time Complexity: O(n! * n**2)
//Space Complexity: O(n! * n) for the output list
