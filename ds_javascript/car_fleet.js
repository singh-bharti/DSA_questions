// Car Fleet

// There are n cars traveling to the same destination on a one-lane highway.
// You are given two arrays of integers position and speed, both of length n.

// position[i] is the position of the ith car (in miles)
// speed[i] is the speed of the ith car (in miles per hour)
// The destination is at position target miles.

// A car can not pass another car ahead of it. It can only catch up to another car and then drive at the same speed as the car ahead of it.
// A car fleet is a non-empty set of cars driving at the same position and same speed. A single car is also considered a car fleet.
// If a car catches up to a car fleet the moment the fleet reaches the destination, then the car is considered to be part of the fleet.

// Return the number of different car fleets that will arrive at the destination.

// Example 1:
// Input: target = 10, position = [1,4], speed = [3,2]
// Output: 1
// Explanation: The cars starting at 1 (speed 3) and 4 (speed 2) become a fleet, meeting each other at 10, the destination.

// Example 2:
// Input: target = 10, position = [4,1,0,7], speed = [2,2,1,1]
// Output: 3
// Explanation: The cars starting at 4 and 7 become a fleet at position 10. The cars starting at 1 and 0 never catch up to the car ahead of them. Thus, there are 3 car fleets that will arrive at the destination.

// Constraints:
// n == position.length == speed.length.
// 1 <= n <= 1000
// 0 < target <= 1000
// 0 < speed[i] <= 100
// 0 <= position[i] < target
// All the values of position are unique.

// STACK SOLUTION
class Solution1 {
  /**
   * @param {number} target
   * @param {number[]} position
   * @param {number[]} speed
   * @return {number}
   */
  carFleet(target, position, speed) {
    let pair = position.map((p, i) => [p, speed[i]]);
    pair.sort((a, b) => b[0] - a[0]);
    const stack = [];
    for (let [p, s] of pair) {
      stack.push((target - p) / s);
      if (
        stack.length > 0 &&
        stack[stack.length - 1] <= stack[stack.length - 2]
      ) {
        stack.pop();
      }
    }
    return stack.length;
  }
}

//ITERATION
class Solution2 {
  /**
   * @param {number} target
   * @param {number[]} position
   * @param {number[]} speed
   * @return {number}
   */
  carFleet(target, position, speed) {
    let pair = position.map((p, i) => [p, speed[i]]);
    pair.sort((a, b) => b[0] - a[0]);
    let prevTime = (target - pair[0][0]) / pair[0][1];
    let fleet = 1;
    for (let i = 1; i < position.length; i++) {
      let currTime = (target - pair[i][0]) / pair[i][1];
      if (prevTime < currTime) {
        fleet++;
        prevTime = currTime;
      }
    }
    return fleet;
  }
}

// Time complexity: O(nlogn)
// Space complexity: O(n)
