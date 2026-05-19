//Anagram:
// Given two strings s and t, return true if the two strings are anagrams of each other, otherwise return false.
// An anagram is a string that contains the exact same characters as another string, but the order of the characters can be different.
//Example:
// Input: s = "racecar", t = "carrace"
// Output: true

class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {boolean}
   */
  isAnagram(s, t) {
    if (s.length != t.length) return false;
    return s.split('').sort().join('') === t.split('').sort().join('')
      ? true
      : false;
  }
}
