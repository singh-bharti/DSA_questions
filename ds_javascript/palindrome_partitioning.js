// Palindrome Partitioning

// Given a string s, split s into substrings where every substring is a palindrome. Return all possible lists of palindromic substrings.
// You may return the solution in any order.

// Example 1:
// Input: s = "aab"
// Output: [["a","a","b"],["aa","b"]]

// Example 2:
// Input: s = "a"
// Output: [["a"]]

// Constraints:
// 1 <= s.length <= 20
// s contains only lowercase English letters.

class Solution {
  /**
   * @param {string} s
   * @return {string[][]}
   */
  partition(s) {
    let res = [];
    let part = [];
    const dfs = (j, i) => {
      if (i >= s.length) {
        if (i === j) {
          res.push([...path]);
        }
        return;
      }
      if (isPali(s, j, i)) {
        part.push(s.substring(j, i + 1));
        dfs(i + 1, i + 1);
        part.pop();
      }
      dfs(j, i + 1);
    };
    dfs(0, 0);
    return res;
  }

  isPali(s, l, r) {
    while (l < r) {
      if (s[l] !== s[r]) {
        return false;
      }
      l++;
      r--;
    }
    return true;
  }
}

// Time complexity: O(n∗2**n )
// Space complexity: O(n **2 ) extra space.
//    O(n∗2 **n) space for the output list.
