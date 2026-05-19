//Longest Repeating Character Replacement

// You are given a string s consisting of only uppercase english characters and an integer k. You can choose up to k characters of the string and replace them with any other uppercase English character.

// After performing at most k replacements, return the length of the longest substring which contains only one distinct character.

// Example 1:

// Input: s = "XYYX", k = 2

// Output: 4
// Explanation: Either replace the 'X's with 'Y's, or replace the 'Y's with 'X's.

class Solution {
  /**
   * @param {string} s
   * @param {number} k
   * @return {number}
   */
  characterReplacement(s, k) {
    let subStr = new Map();
    let l = 0,
      maxF = 0,
      res = 0;
    for (let r = 0; r < s.length; r++) {
      subStr.set(s[r], (subStr.get(s[r]) || 0) + 1);
      maxF = Math.max(maxF, subStr.get(s[r]));
      while (r - l + 1 - maxF > k) {
        subStr.set(s[l], subStr.get(s[l]) - 1);
        l++;
      }
      res = Math.max(res, r - l + 1);
    }
    return res;
  }
}

// Time Complexity: O(n)

// Space Complexity: O(m)
// Where n is the length of the string and m is the total number of unique characters in the string.
