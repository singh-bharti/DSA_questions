// Set Matrix Zeros

// Given an m x n matrix of integers matrix, if an element is 0, set its entire row and column to 0's.

// You must update the matrix in-place.

// Follow up: Could you solve it using O(1) space?

// Example 1:
// Input: matrix = [
//   [0,1],
//   [1,0]
// ]
// Output: [
//   [0,0],
//   [0,0]
// ]

// Example 2:
// Input: matrix = [
//   [1,2,3],
//   [4,0,5],
//   [6,7,8]
// ]
// Output: [
//   [1,0,3],
//   [0,0,0],
//   [6,0,8]
// ]

// Constraints:
// 1 <= matrix.length, matrix[0].length <= 100
// -2^31 <= matrix[i][j] <= (2^31) - 1

class Solution {
  /**
   * @param {number[][]} matrix
   * @return {void}
   */
  setZeroes(matrix) {
    const ROWS = matrix.length;
    const COLS = matrix[0].length;

    let rowZero = false;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (matrix[r][c] === 0) {
          matrix[0][c] = 0;
          if (r > 0) {
            matrix[r][0] = 0;
          } else {
            rowZero = false;
          }
        }
      }
    }
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (matrix[0][c] === 0 || matrix[r][0] === 0) {
          matrix[r][c] = 0;
        }
      }
    }
    if (matrix[0][0] === 0) {
      for (let r = 0; r < ROWS; r++) {
        matrix[r][0] = 0;
      }
    }

    if (rowZero) {
      for (let c = 0; c < COLS; c++) {
        matrix[0][c] = 0;
      }
    }
  }
}

//Time Complexity: O(m * n)
//Space complexity: O(1)
//Where m is the number of rows and n is the number of columns.
