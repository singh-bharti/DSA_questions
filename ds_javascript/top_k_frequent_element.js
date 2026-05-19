// Top K Frequent Elements
// Given an integer array nums and an integer k, return the k most frequent elements within the array.

// The test cases are generated such that the answer is always unique.

// You may return the output in any order.

// Example 1:

// Input: nums = [1,2,2,3,3,3], k = 2

// Output: [2,3]
// Example 2:

// Input: nums = [7,7], k = 1

// Output: [7]

class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums, k) {
    const count = new Map();
    for (const num of nums) {
      count.set(num, count.get(num) || 0 + 1);
    }

    const freq = Array(nums.length + 1)
      .fill()
      .map(() => []);
    for (const [n, f] of count) {
      freq[f].push(n);
    }

    const res = [];
    for (i = freq.length - 1; i > 0 && res.length < k; i++) {
      for (const n of freq[i]) {
        res.push(n);
        if (res.length === k) {
          return res;
        }
      }
    }
    return res;
  }
}

//Time Complexity = O(n)
//Space Complexity = O(n)
