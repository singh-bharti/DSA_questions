// Spiral Matrix

// Given an m x n matrix of integers matrix, return a list of all elements within the matrix in spiral order.

// Example 1:
// Input: matrix = [[1,2],[3,4]]
// Output: [1,2,4,3]

// Example 2:
// Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]
// Output: [1,2,3,6,9,8,7,4,5]

// Example 3:
// Input: matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
// Output: [1,2,3,4,8,12,11,10,9,5,6,7]

// Constraints:
// 1 <= matrix.length, matrix[i].length <= 10
// -100 <= matrix[i][j] <= 100

class Solution {
  /**
   * @param {number[][]} matrix
   * @return {number[]}
   */
  spiralOrder(matrix) {
    let res = [];
    let left = 0;
    let right = matrix[0].length;
    let top = 0;
    let bottom = matrix.length;

    while (left < right && top < bottom) {
      for (let i = left; i < right; i++) {
        res.push(matrix[top][i]);
      }
      top++;
      for (let i = top; i < bottom; i++) {
        res.push(matrix[i][right - 1]);
      }
      right--;
      if (!(left < right && top < bottom)) {
        break;
      }
      for (let i = right - 1; i >= left; i--) {
        res.push(matrix[bottom - 1][i]);
      }
      bottom--;
      for (let i = bottom - 1; i >= top; i--) {
        res.push(matrix[i][left]);
      }
      left++;
    }
    return res;
  }
}

//Time Complexity: O(m * n)
//Space Complexity: O(1) extra space
//                    O(m * n) space for the output list
// Where m is the number of rows and n is the number of columns.
