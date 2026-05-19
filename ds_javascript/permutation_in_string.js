// Permutation in String
// You are given two strings s1 and s2.

// Return true if s2 contains a permutation of s1, or false otherwise. That means if a permutation of s1 exists as a substring of s2, then return true.

// Both strings only contain lowercase letters.

// Example 1:

// Input: s1 = "abc", s2 = "lecabee"

// Output: true
// Explanation: The substring "cab" is a permutation of "abc" and is present in "lecabee".

class Solution {
  permutation(s1, s2) {
    if (s1.length > s2.length) return false;
    let s1Count = new Array(26).fill(0);
    let s2Count = new Array(26).fill(0);
    for (let i = 0; i < s1.length; i++) {
      s1Count[s1.charCodeAt(i) - 97] += 1;
      s2Count[s2.charCodeAt(i) - 97] += 1;
    }
    let matches = 0;
    for (let i = 0; i < 26; i++) {
      if (s1Count[i] === s2Count[i]) {
        matches += 1;
      }
    }
    let l = 0;
    for (let r = s1.length; r < s2.length; i++) {
      if (matches === 26) return true;
      let index = s2.charCodeAt(r) - 97;
      s2Count[index]++;
      if (s1Count[index] === s2Count[index]) {
        matches++;
      } else if (s1Count[index] + 1 === s2Count[index]) {
        matches--;
      }

      index = s2.charCodeAt(l) - 97;
      s2Count[index]--;
      if (s1Count[index] === s2Count[index]) {
        matches++;
      } else if (s1Count[index] - 1 === s2Count[index]) {
        matches--;
      }
      l++;
    }
    return matches === 26;
  }
}

//Time Complexity: O(n)
//Space Complexity: 0(1)
