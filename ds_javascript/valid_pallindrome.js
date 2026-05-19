//Valid Pallindrome
// Given a string s, return true if it is a palindrome, otherwise return false.

// A palindrome is a string that reads the same forward and backward. It is also case-insensitive and ignores all non-alphanumeric characters.

// Note: Alphanumeric characters consist of letters (A-Z, a-z) and numbers (0-9).

// Example 1:

// Input: s = "Was it a car or a cat I saw?"

// Output: true

//Two pointer solution
class Solution {
  /**
   * @param {string} s
   * @return {boolean}
   */
  isPalindrome(s) {
    let l = 0;
    let r = s.length - 1;
    while (l < r) {
      while (l < r && this.isAlphaNumeric(s[l])) {
        l++;
      }
      while (l < r && this.isAlphaNumeric(s[r])) {
        r--;
      }
      if (s[l].toLowerCase() !== s[r].toLowerCase()) {
        return false;
      }
      l++;
      r--;
    }
    return true;
  }

  isAlphaNumeric(s) {
    return (
      (s >= 'A' && s <= 'Z') || (s >= 'a' && s <= 'z') || (s >= '1' && s <= '9')
    );
  }
}

// Time complexity: O(n)

// Space complexity: O(1)
