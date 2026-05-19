// Three Sum

// Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] where nums[i] + nums[j] + nums[k] == 0, and the indices i, j and k are all distinct.

// The output should not contain any duplicate triplets. You may return the output and the triplets in any order.

// Example 1:

// Input: nums = [-1,0,1,2,-1,-4]

// Output: [[-1,-1,2],[-1,0,1]]
// Explanation:
// nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
// nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
// nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
// The distinct triplets are [-1,0,1] and [-1,-1,2].

class Solution {
  /**
   * @param {number[]} nums
   * @return {number[][]}
   */
  threeSum(nums) {
    nums.sort((a, b) => a - b);
    let res = [];
    for (let i = 0; i < nums.length; i++) {
      if (nums[i] > 0) break;
      if (i > 0 && nums[i] === nums[i - 1]) continue;
      let l = i + 1;
      let r = nums.length - 1;
      while (l < r) {
        let sum = nums[i] + nums[l] + nums[r];
        if (sum > 0) {
          r--;
        } else if (sum < 0) {
          l++;
        } else {
          res.push([nums[i], nums[l], nums[r]]);
          r--;
          l++;
          while (l < k && nums[l] === nums[l - 1]) {
            l++;
          }
        }
      }
    }
    return res;
  }
}

//Time Complexity: O(n2)
//Space Complexity: O(1) or O(n) extra space depending on the sorting algorithm.
//                  O(m) space for the output list.
//where m is the number of triplets and n is the length of the array.

//Solution 2
class Solution2 {
  /**
   * @param {number[]} nums
   * @return {number[][]}
   */
  threeSum(nums) {
    nums.sort((a, b) => a - b);
    const count = new Map();
    for (let num of nums) {
      count.set(num, (count.get(num) || 0) + 1);
    }

    const res = [];
    for (let i = 0; i < nums.length; i++) {
      count.set(nums[i], count.get(nums[i]) - 1);
      if (i > 0 && nums[i] === nums[i - 1]) continue;

      for (let j = i + 1; j < nums.length; j++) {
        count.set(nums[j], count.get(nums[j]) - 1);
        if (j > i + 1 && nums[j] === nums[j - 1]) continue;

        const target = -(nums[i] + nums[j]);
        if (count.get(target) > 0) {
          res.push([nums[i], nums[j], target]);
        }
      }

      for (let j = i + 1; j < nums.length; j++) {
        count.set(nums[j], count.get(nums[j]) + 1);
      }
    }
    return res;
  }
}
//Time Complexity: O(n2)
//Space Complexity: O(n)
