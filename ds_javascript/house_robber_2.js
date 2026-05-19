// House Robber II

// You are given an integer array nums where nums[i] represents the amount of money the ith house has. The houses are arranged in a circle, i.e. the first house and the last house are neighbors.

// You are planning to rob money from the houses, but you cannot rob two adjacent houses because the security system will automatically alert the police if two adjacent houses were both broken into.

// Return the maximum amount of money you can rob without alerting the police.

// Example 1:
// Input: nums = [3,4,3]
// Output: 4
// Explanation: You cannot rob nums[0] + nums[2] = 6 because nums[0] and nums[2] are adjacent houses. The maximum you can rob is nums[1] = 4.

// Example 2:
// Input: nums = [2,9,8,3,6]
// Output: 15
// Explanation: You cannot rob nums[0] + nums[2] + nums[4] = 16 because nums[0] and nums[4] are adjacent houses. The maximum you can rob is nums[1] + nums[4] = 15.

// Constraints:
// 1 <= nums.length <= 100
// 0 <= nums[i] <= 100

class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  rob(nums) {
    return Math.max(
      nums[0],
      Math.max(this.helper(nums.slice(1)), this.helper(nums.slice(0, -1)))
    );
  }

  helper(nums) {
    let rob1 = 0,
      rob2 = 0;
    for (let num of nums) {
      let temp = Math.max(num + rob1, rob2);
      rob1 = rob2;
      rob2 = temp;
    }
    return rob1;
  }
}

//Time Complexity: O(n)
//Space Complexity: O(1)
