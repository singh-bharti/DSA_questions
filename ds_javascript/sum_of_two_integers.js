// Sum of two integers

// Given two integers a and b, return the sum of the two integers without using the + and - operators.

// Example 1:
// Input: a = 1, b = 1
// Output: 2

// Example 2:
// Input: a = 4, b = 7
// Output: 11

// Constraints:
// -1000 <= a, b <= 1000

class Solution {
  sum(a, b) {
    while (b) {
      let carry = (a & b) << 1;
      a ^= b;
      b = carry;
    }
    return a;
  }
}

//Time Complexity: O(1)
//Space Complexity: O(1)
