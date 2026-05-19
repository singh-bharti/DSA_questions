// Search a 2D Matrix

// You are given an m x n 2-D integer array matrix and an integer target.

// Each row in matrix is sorted in non-decreasing order.
// The first integer of every row is greater than the last integer of the previous row.
// Return true if target exists within matrix or false otherwise.

// Can you write a solution that runs in O(log(m * n)) time?

// Example:
// Input: matrix = [[1,2,4,8],[10,11,12,13],[14,20,30,40]], target = 10
// Output: true

// Constraints:
// m == matrix.length
// n == matrix[i].length
// 1 <= m, n <= 100
// -10000 <= matrix[i][j], target <= 10000

class Solution {
  /**
   * @param {number[][]} matrix
   * @param {number} target
   * @return {boolean}
   */
  searchMatrix(matrix, target) {
    const ROW = matrix.length;
    const COL = matrix[0].length;
    let l = 0,
      r = ROW * COL - 1;
    while (l <= r) {
      let m = l + Math.floor((r - l) / 2);
      let row = Math.floor(m / COL),
        col = m % COL;
      if (target > matrix[row][col]) {
        l = m + 1;
      } else if (target < matrix[row][col]) {
        r = m - 1;
      } else {
        return true;
      }
    }
    return false;
  }
}

// Time complexity: O(log(m∗n))
// Space complexity: O(1)
// Where m is the number of rows and n is the number of columns of matrix.
