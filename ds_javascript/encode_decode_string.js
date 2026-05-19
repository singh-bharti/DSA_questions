//Encode Decode a string;
// Design an algorithm to encode a list of strings to a single string. The encoded string is then decoded back to the original list of strings.

// Please implement encode and decode

// Example 1:

// Input: ["neet","code","love","you"]

// Output:["neet","code","love","you"]

class Solution {
  /**
   * @param {string[]} strs
   * @returns {string}
   */
  encode(strs) {
    let res = '';
    for (let s of strs) {
      res += s.length + '#' + s;
    }
    return res;
  }

  decode(str) {
    let res = [];
    let i = 0;
    while (i < str.length) {
      let j = i;
      while (str[j] != '#') {
        j++;
      }
      let lenght = parseInt(str.substring(i, j));
      i = j + 1;
      j = i + lenght;
      res.push(str.substring(i, j));
      i = j;
    }
    return res;
  }
}
