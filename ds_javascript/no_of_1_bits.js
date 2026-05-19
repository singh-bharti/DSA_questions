// Number of 1 Bits

// You are given an unsigned integer n. Return the number of 1 bits in its binary representation.

// You may assume n is a non-negative integer which fits within 32-bits.

// Example 1:
// Input: n = 00000000000000000000000000010111
// Output: 4

// Example 2:
// Input: n = 01111111111111111111111111111101
// Output: 30

class Solution {
  /**
   * @param {number} n - a positive integer
   * @return {number}
   */
  hammingWeight(n) {
    let count = 0;
    while (n) {
      n &= n - 1;
      count++;
    }
    return count;
  }
}

//Time Complexity: O(1)
//Space Complexity: O(1)
