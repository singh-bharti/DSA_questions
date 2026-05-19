// Minimum Window Substring

// Given two strings s and t, return the shortest substring of s such that every character in t, including duplicates, is present in the substring. If such a substring does not exist, return an empty string "".

// You may assume that the correct output is always unique.

// Example 1:

// Input: s = "OUZODYXAZV", t = "XYZ"
// Output: "YXAZ"

// Constraints:

// 1 <= s.length <= 1000
// 1 <= t.length <= 1000
// s and t consist of uppercase and lowercase English letters.

class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {string}
   */
  minWindow(s, t) {
    if (t === '') return '';
    let countT = {},
      window = {};
    for (let c of t) {
      countT[c] = (countT[c] || 0) + 1;
    }
    let have = 0,
      need = Object.keys(countT).length;
    let res = [-1, -1],
      reslen = Infinity;
    let l = 0;
    for (let r = 0; r < s.length; r++) {
      let rChar = s[r];
      window[rChar] = (window[rChar] || 0) + 1;
      if (countT[rChar] && window[rChar] === countT[rChar]) {
        have += 1;
      }
      while (have === need) {
        if (r - l + 1 < reslen) {
          reslen = r - l + 1;
          res = [l, r];
        }
        //popping
        let lChar = s[l];
        window[lChar] -= 1;
        if (countT[lChar] && window[lChar] < countT[lChar]) {
          have -= 1;
        }
        l++;
      }
    }
    return reslen === Infinity ? '' : s.slice(res[0], res[1] + 1);
  }
}

//Time Complexity: O(n+m)
//Space complexity: O(m)
//Where n is the length of the string s and m is the total number of unique characters in the strings t and s.
