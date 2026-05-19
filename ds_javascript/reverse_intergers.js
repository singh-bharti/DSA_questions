// Reverse integers

// You are given a signed 32-bit integer x.

// Return x after reversing each of its digits. After reversing, if x goes outside the signed 32-bit integer range [-2^31, 2^31 - 1], then return 0 instead.

// Solve the problem without using integers that are outside the signed 32-bit integer range.

// Example 1:
// Input: x = 1234
// Output: 4321

// Example 2:
// Input: x = -1234
// Output: -4321

// Example 3:
// Input: x = 1234236467
// Output: 0

// Constraints:
// -2^31 <= x <= 2^31 - 1

class Solution {
  reverse(x) {
    let res = this.rec(Math.abs(x), 0) * (x < 0 ? -1 : 1);
    if (res < -(2 ** 31) || res > 2 ** 31 - 1) {
      return 0;
    }
    return res;
  }
  rec(n, rev) {
    if (n === 0) return rev;
    rev = rev * 10 + (n % 10);
    return this.rec(Math.floor(n / 10), rev);
  }
}

//Time Complexity: O(1)
//Space complexity: O(1)
