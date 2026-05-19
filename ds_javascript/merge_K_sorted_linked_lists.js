// Merge K Sorted Linked Lists

// You are given an array of k linked lists lists, where each list is sorted in ascending order.

// Return the sorted linked list that is the result of merging all of the individual linked lists.

// Example 1:
// Input: lists = [[1,2,4],[1,3,5],[3,6]]
// Output: [1,1,2,3,3,4,5,6]

// Example 2:
// Input: lists = []
// Output: []

// Constraints:
// 0 <= lists.length <= 1000
// 0 <= lists[i].length <= 100
// -1000 <= lists[i][j] <= 1000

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
   * @param {ListNode[]} lists
   * @return {ListNode}
   */
  mergeKLists(lists) {
    if (!lists || lists.length === 0) return null;
    while (lists.length > 1) {
      const mergedList = [];
      for (let i = 0; i < lists.length; i += 2) {
        const l1 = lists[i];
        const l2 = i + 1 < lists.length ? lists[i + 1] : null;
        mergedList.push(this.mergeList(l1, l2));
      }
      lists = mergedList;
    }
    return lists[0];
  }

  mergeList(l1, l2) {
    const dummy = new ListNode(0);
    let curr = dummy;

    while (l1 && l2) {
      if (l1.val <= l2.val) {
        curr.next = l1;
        l1 = l1.next;
      } else {
        curr.next = l2;
        l2 = l2.next;
      }
      curr = curr.next;
    }
    curr.next = l1 ? l1 : l2;
    return dummy.next;
  }
}

// Time Complexity: O(n log k)
// Space Complexity: O(k)

// Where k is the total number of lists and n is the total number of nodes across k lists.
