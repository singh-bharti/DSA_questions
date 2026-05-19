// Longest Substring Without Repeating Characters
// Given a string s, find the length of the longest substring without duplicate characters.

// A substring is a contiguous sequence of characters within a string.

// Example 1:

// Input: s = "zxyzxyz"

// Output: 3
// Explanation: The string "xyz" is the longest without duplicate characters.

class Solution {
  /**
   * @param {string} s
   * @return {number}
   */
  lengthOfLongestSubstring(s) {
    let subs = new Map();
    let l = 0,
      maxSubLen = 0;
    for (let r = 0; r < s.length; r++) {
      if (subs.has(s[r]) && subs.get(s[r]) >= l) {
        l = subs.get(s[r]) + 1;
      }
      maxSubLen = Math.max(maxSubLen, r - l + 1);
      subs.set(s[r], r);
    }
    return maxSubLen;
  }
}
// Time Complexity: O(n)

// Space Complexity: O(m)
// Where n is the length of the string and m is the total number of unique characters in the string.
