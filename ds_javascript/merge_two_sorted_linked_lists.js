// Merge Two Sorted Linked Lists

// You are given the heads of two sorted linked lists list1 and list2.
// Merge the two lists into one sorted linked list and return the head of the new sorted linked list.
// The new list should be made up of nodes from list1 and list2.

// Example 1:
// Input: list1 = [1,2,4], list2 = [1,3,5]
// Output: [1,1,2,3,4,5]

// Constraints:
// 0 <= The length of the each list <= 100.
// -100 <= Node.val <= 100

//Solution 1: Recurrsion

/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
  /**
   * @param {ListNode} list1
   * @param {ListNode} list2
   * @return {ListNode}
   */
  mergeTwoLists(list1, list2) {
    if (!list1) return list2;
    if (!list2) return list1;
    if (list1.val <= list2.val) {
      list1.next = this.mergeTwoLists(list1.next, list2);
      return list1;
    } else {
      list2.next = this.mergeTwoLists(list1, list2.next);
      return list2;
    }
  }
}

//Time Complexity: O(n+m)
//Space Complexity: O(n+m)
//Where n is the length of list1 and m is the length of list2.

//Solution 2: Iteration

class Solution2 {
  /**
   * @param {ListNode} list1
   * @param {ListNode} list2
   * @return {ListNode}
   */
  mergeTwoLists(list1, list2) {
    let dummy = { val: 0, next: null };
    let node = dummy;
    while (list1 && list2) {
      if (list1.val <= list2.val) {
        node.next = list1;
        list1 = list1.next;
      } else {
        node.next = list2;
        list2 = list2.next;
      }
      node = node.next;
    }
    if (list1) {
      node.next = list1;
    } else {
      node.next = list2;
    }
    return dummy.next;
  }
}

//Time Complexity: O(n+m)
//Space Complexity: O(1)
//Where n is the length of list1 and m is the length of list2.
