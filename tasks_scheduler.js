// Task Scheduler

// You are given an array of CPU tasks tasks, where tasks[i] is an uppercase english character from A to Z. You are also given an integer n.

// Each CPU cycle allows the completion of a single task, and tasks may be completed in any order.

// The only constraint is that identical tasks must be separated by at least n CPU cycles, to cooldown the CPU.

// Return the minimum number of CPU cycles required to complete all tasks.

// Example 1:
// Input: tasks = ["X","X","Y","Y"], n = 2
// Output: 5
// Explanation: A possible sequence is: X -> Y -> idle -> X -> Y.

// Example 2:
// Input: tasks = ["A","A","A","B","C"], n = 3
// Output: 9
// Explanation: A possible sequence is: A -> B -> C -> Idle -> A -> Idle -> Idle -> Idle -> A.

// Constraints:
// 1 <= tasks.length <= 1000
// 0 <= n <= 100

//Solution 1: MaxHeap and Queue

class Solution {
  /**
   * @param {character[]} tasks
   * @param {number} n
   * @return {number}
   */
  leastInterval(tasks, n) {
    const count = new Array(26).fill(0);
    for (const task of tasks) {
      count[task.charCodeAt(0) - 'A'.charCodeAt(0)]++;
    }

    const maxHeap = new MaxPriorityQueue();
    for (let i = 0; i < 26; i++) {
      if (count[i] > 0) maxHeap.push(count[i]);
    }
    let time = 0;
    let q = new Queue();

    while (maxHeap.size() > 0 || q.size() > 0) {
      time++;

      if (maxHeap.size() > 0) {
        let cnt = maxHeap.pop() - 1;
        if (cnt !== 0) q.push([cnt, time + n]);
      }
      if (q.size() > 0 && q.front()[1] === time) {
        maxHeap.push(q.pop()[0]);
      }
    }
    return time;
  }
}

// Time complexity: O(m)
// Space complexity: O(1) since we have at most 26 different characters.
// Where m is the number of tasks.

// Solution 2 : Maths

class Solution2 {
  /**
   * @param {character[]} tasks
   * @param {number} n
   * @return {number}
   */
  leastInterval(tasks, n) {
    const count = new Array(26).fill(0);
    for (const task of tasks) {
      count[task.charCodeAt(0) - 'A'.charCodeAt(0)]++;
    }
    let maxf = Math.max(...count);
    let maxCount = 0;
    for (const i of count) {
      if (i === maxf) {
        maxCount++;
      }
    }

    let time = (maxf - 1) * (n + 1) + maxCount;
    return Math.max(tasks.length, time);
  }
}

// Time complexity: O(m)
// Space complexity: O(1) since we have at most 26 different characters.
// Where m is the number of tasks.
