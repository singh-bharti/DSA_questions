// Longest consecutive sequence

// Given an array of integers nums, return the length of the longest consecutive sequence of elements that can be formed.

// A consecutive sequence is a sequence of elements in which each element is exactly 1 greater than the previous element. The elements do not have to be consecutive in the original array.

// You must write an algorithm that runs in O(n) time.

// Example 1:

// Input: nums = [2,20,4,10,3,4,5]

// Output: 4
// Explanation: The longest consecutive sequence is [2, 3, 4, 5].

class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  longestConsecutiveSequence(nums) {
    const newSet = new Set(nums);
    let longest = 0;
    for (let num of nums) {
      if (!newSet.has(num - 1)) {
        let length = 1;
        while (newSet.has(num + length)) {
          length += 1;
        }
        longest = Math.max(longest, length);
      }
    }
    return longest;
  }
}

//Time Complexity: O(n)
//Space Complexity: O(n)
