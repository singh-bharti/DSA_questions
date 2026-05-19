// Median of Two Sorted Arrays
// You are given two integer arrays nums1 and nums2 of size m and n respectively, where each is sorted in ascending order. Return the median value among all elements of the two arrays.

// Your solution must run in O(log(m+n)) time.

// Example 1:
// Input: nums1 = [1,2], nums2 = [3]
// Output: 2.0
// Explanation: Among [1, 2, 3] the median is 2.

// Example 2:
// Input: nums1 = [1,3], nums2 = [2,4]
// Output: 2.5
// Explanation: Among [1, 2, 3, 4] the median is (2 + 3) / 2 = 2.5.

// Constraints:
// nums1.length == m
// nums2.length == n
// 0 <= m <= 1000
// 0 <= n <= 1000
// -10^6 <= nums1[i], nums2[i] <= 10^6

class Solution {
  /**
   * @param {number[]} nums1
   * @param {number[]} nums2
   * @return {number}
   */
  findMedianSortedArrays(nums1, nums2) {
    let A = nums1;
    let B = nums2;
    const total = A.length + B.length;
    const half = Math.floor((total + 1) / 2);
    if (B.length < A.length) {
      [A, B] = [B, A];
    }
    let l = 0;
    let r = A.length;
    while (l <= r) {
      let m1 = Math.floor((l + r) / 2);
      let m2 = half - m1;
      const Aleft = m1 > 0 ? A[m1 - 1] : Number.MIN_SAFE_INTEGER;
      const Aright = m1 < A.length ? A[m1] : Number.MAX_SAFE_INTEGER;
      const Bleft = m2 > 0 ? B[m2 - 1] : Number.MIN_SAFE_INTEGER;
      const Bright = m2 < B.length ? B[m2] : Number.MAX_SAFE_INTEGER;

      if (Aleft <= Bright && Bleft <= Aright) {
        if (total % 2 !== 0) {
          return Math.max(Aleft, Bleft);
        }
        return (Math.max(Aleft, Bleft) + Math.min(Aright, Bright)) / 2;
      } else if (Aleft > Bright) {
        r = m1 - 1;
      } else {
        l = m1 + 1;
      }
    }
    return -1;
  }
}
// Time complexity: O(log(min(n,m)))
// Space complexity: O(1)

// Where n is the length of nums1 and m is the length of nums2.
