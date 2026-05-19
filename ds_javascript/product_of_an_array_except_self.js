//Product of an array except self

//Given an integer array nums, return an array output where output[i] is the product of all the elements of nums except nums[i].

// Each product is guaranteed to fit in a 32-bit integer.

// Follow-up: Could you solve it in O(n) time without using the division operation?

// Example 1:

// Input: nums = [1,2,4,6]

// Output: [48,24,12,8]
// Example 2:

// Input: nums = [-1,0,1,2,3]

// Output: [0,-6,0,0,0]
// Constraints:
// 2 <= nums.length <= 1000
// -20 <= nums[i] <= 20

class Solution {
  /**
   * @param {number[]} nums
   * @return {number[]}
   */
  productExceptSelf(nums) {
    let n = nums.length();
    let pre = new Array(n);
    let post = new Array(n);
    let res = new Array(n);

    pre[0] = 1;
    post[n - 1] = 1;
    for (let i = 1; i < n; i++) {
      pre[i] = nums[i - 1] * pre[i - 1];
    }

    for (let i = n - 2; i >= 0; i--) {
      post[i] = nums[i + 1] * post[i + 1];
    }

    for (let i = 0; i < n; i++) {
      res[i] = pre[i] * post[i];
    }
    return res;
  }
}

//Time Complexity: O(n)
//Space complexity: O (n)

class Solution1 {
  /**
   * @param {number[]} nums
   * @return {number[]}
   */
  productExceptSelf(nums) {
    let n = nums.length;
    let res = new Array(n);
    res[0] = 1;
    for (let i = 1; i < n; i++) {
      res[i] = res[i - 1] * nums[i - 1];
    }
    let postfix = 1;
    for (let i = n - 1; i >= 0; i--) {
      res[i] *= postfix;
      postfix *= nums[i];
    }
    return res;
  }
}
