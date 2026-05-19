// Letter Combinations of a Phone Number

// You are given a string digits made up of digits from 2 through 9 inclusive.

// Each digit (not including 1) is mapped to a set of characters as shown below:
// A digit could represent any one of the characters it maps to.

// Return all possible letter combinations that digits could represent. You may return the answer in any order.

// Example 1:
// Input: digits = "34"
// Output: ["dg","dh","di","eg","eh","ei","fg","fh","fi"]

// Example 2:
// Input: digits = ""
// Output: []

// Constraints:
// 0 <= digits.length <= 4
// 2 <= digits[i] <= 9

class Solution {
  /**
   * @param {string} digits
   * @return {string[]}
   */
  letterCombinations(digits) {
    let res = [];
    if (digits.length === 0) return res;

    const digitsToChar = {
      2: 'abc',
      3: 'def',
      4: 'ghi',
      5: 'jkl',
      6: 'mno',
      7: 'pqrs',
      8: 'tuv',
      9: 'wxyz',
    };

    const backtrack = (i, curString) => {
      if (curString.length == digits.length) {
        res.push(curString);
        return;
      }
      for (const c of digitsToChar[digits[i]]) {
        backtrack(i + 1, curString + c);
      }
    };
    backtrack(0, '');
    return res;
  }
}

// Time Complexity: O (n * 4 ^n)
// Space complexity: O (n) extra space
//                 O (n* 4^n) space for the output list
