// K Closest Points To Origin

// You are given an 2-D array points where points[i] = [xi, yi] represents the coordinates of a point on an X-Y axis plane. You are also given an integer k.

// Return the k closest points to the origin (0, 0).

// The distance between two points is defined as the Euclidean distance (sqrt((x1 - x2)^2 + (y1 - y2)^2)).

// You may return the answer in any order.

// Example 1:
// Input: points = [[0,2],[2,2]], k = 1
// Output: [[0,2]]
// Explanation : The distance between (0, 2) and the origin (0, 0) is 2. The distance between (2, 2) and the origin is sqrt(2^2 + 2^2) = 2.82842. So the closest point to the origin is (0, 2).

// Example 2:
// Input: points = [[0,2],[2,0],[2,2]], k = 2
// Output: [[0,2],[2,0]]
// Explanation: The output [2,0],[0,2] would also be accepted.

// Constraints:
// 1 <= k <= points.length <= 1000
// -100 <= points[i][0], points[i][1] <= 100

/**
 * const { MinPriorityQueue } = require('@datastructures-js/priority-queue');
 */

class Solution {
  /**
   * @param {number[][]} points
   * @param {number} k
   * @return {number[][]}
   */
  kClosest(points, k) {
    const minHeap = new MinPriorityQueue((point) => point[0]);
    for (cont[(x, y)] of points) {
      const dist = x ** 2 + y ** 2;
      minHeap.enqueue(dist, x, y);
    }
    let res = [];
    for (let i = 0; i < k; i++) {
      const [_, x, y] = minHeap.dequeue();
      res.push([x, y]);
    }
    return res;
  }
}

// Time complexity: O(k∗logn)
// Space complexity: O(n)
// Where n is the length of the array points.
