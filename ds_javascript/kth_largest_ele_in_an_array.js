// Kth Largest Element in an Array

// Given an unsorted array of integers nums and an integer k, return the kth largest element in the array.

// By kth largest element, we mean the kth largest element in the sorted order, not the kth distinct element.

// Follow-up: Can you solve it without sorting?

// Example 1:
// Input: nums = [2,3,1,5,4], k = 2
// Output: 4

// Example 2:
// Input: nums = [2,3,1,1,5,5,4], k = 3
// Output: 4

// Constraints:
// 1 <= k <= nums.length <= 10000
// -1000 <= nums[i] <= 1000

class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number}
   */
  findKthLargest(nums, k) {
    const minHeap = new MinPriorityQueue();
    for (const num of nums) {
      minHeap.enqueue(num);
      if (minHeap.size() > k) {
        minHeap.dequeue();
      }
    }
    return minHeap.front();
  }
}

//Time Complexity: O(n log k)
//Space Complexity: O(k)
//where n is the length of the array nums.
