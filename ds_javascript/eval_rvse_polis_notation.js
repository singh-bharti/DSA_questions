//Evaluate Reverse Polish Notation

// You are given an array of strings tokens that represents a valid arithmetic expression in Reverse Polish Notation.

// Return the integer that represents the evaluation of the expression.

// The operands may be integers or the results of other operations.
// The operators include '+', '-', '*', and '/'.
// Assume that division between integers always truncates toward zero.
// Example 1:

// Input: tokens = ["1","2","+","3","*","4","-"]

// Output: 5

// Explanation: ((1 + 2) * 3) - 4 = 5
// Constraints:
// 1 <= tokens.length <= 1000.
// tokens[i] is "+", "-", "*", or "/", or a string representing an integer in the range [-100, 100].

//Solution 1: Stack

class Solution1 {
  /**
   * @param {string[]} tokens
   * @return {number}
   */
  evalRPN(tokens) {
    const stack = [];
    for (const token of tokens) {
      if (token === '+') {
        stack.push(stack.pop() + stack.pop());
      } else if (token === '*') {
        stack.push(stack.pop() * stack.pop());
      } else if (token === '-') {
        let a = stack.pop();
        let b = stack.pop();
        stack.push(b - a);
      } else if (token === '/') {
        let a = stack.pop();
        let b = stack.pop();
        stack.push(Math.trunc(b / a));
      } else {
        stack.push(parseInt(token));
      }
    }
    return stack.pop();
  }
}

//Solution 2: dfs
class Solution2 {
  /**
   * @param {string[]} tokens
   * @return {number}
   */
  evalRPN(tokens) {
    const dfs = () => {
      const token = tokens.pop();
      if (!'+-*/'.includes(token)) {
        return parseInt(token);
      }
      const right = dfs();
      const left = dfs();

      if (token === '+') {
        return left + right;
      } else if (token === '*') {
        return left * right;
      } else if (token === '-') {
        return left - right;
      } else {
        return Math.trunc(left / right);
      }
    };
    return dfs();
  }
}
//Time Complexity: O(n)
//Space Complexity: O(n)
