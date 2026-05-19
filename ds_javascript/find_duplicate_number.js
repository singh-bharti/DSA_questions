// Find The Duplicate Number

// You are given an array of integers nums containing n + 1 integers. Each integer in nums is in the range [1, n] inclusive.
// Every integer appears exactly once, except for one integer which appears two or more times. Return the integer that appears more than once.

// Example 1:
// Input: nums = [1,2,3,2,2]
// Output: 2

// Follow-up: Can you solve the problem without modifying the array nums and using O(1) extra space?

// Constraints:
// 1 <= n <= 10000
// nums.length == n + 1
// 1 <= nums[i] <= n

//Solution 1: Negative Marking

class Solution1 {
  findDuplicate(nums) {
    for (let num of nums) {
      let idx = Math.abs(num) - 1;
      if (nums[idx] < 0) {
        return Math.abs(num);
      }
      nums[idx] *= -1;
    }
    return -1;
  }
}

//Time Complexity: O(n)
//Space Complexity: O(1)

//Solution 1: slow fast

class Solution1 {
  findDuplicate(nums) {
    let slow = 0,
      fast = 0;
    while (true) {
      slow = nums[slow];
      fast = nums[nums[fast]];
      if (slow === fast) {
        break;
      }
    }

    let slow2 = 0;
    while (true) {
      slow = nums[slow];
      slow2 = nums[slow2];
      if (slow === slow2) {
        return slow;
      }
    }
  }
}

//Time Complexity: O(n)
//Space Complexity: O(1)
