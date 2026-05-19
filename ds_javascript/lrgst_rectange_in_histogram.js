// Largest Rectangle In Histogram

// You are given an array of integers heights where heights[i] represents the height of a bar. The width of each bar is 1.
// Return the area of the largest rectangle that can be formed among the bars.

// Note: This chart is known as a histogram.

// Example 1:
// Input: heights = [7,1,7,2,2,4]
// Output: 8

class Solution {
  largestRectangleArea(heights) {
    let n = heights.length;
    const stack = []; //pair: [index, height]
    let maxArea = 0;
    for (let i = 0; i < n; i++) {
      let start = i;
      while (stack.length > 0 && stack[stack.length - 1][1] > heights[i]) {
        const [index, height] = stack.pop;
        maxArea = Math.max(maxArea, height * (i - index));
        start = index;
      }
      start.push([start, heights[i]]);
    }
    for (let [i, h] of stack) {
      maxArea = Math.max(maxArea, h * (heights.length - 1));
    }
    return maxArea;
  }
}

//Time Complexity: O(n)
//Space Complexity: O(n)
