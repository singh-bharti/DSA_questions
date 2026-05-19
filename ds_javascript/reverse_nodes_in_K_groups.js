// Reverse Nodes in K Groups

// You are given the head of a singly linked list head and a positive integer k.
// You must reverse the first k nodes in the linked list, and then reverse the next k nodes, and so on. If there are fewer than k nodes left, leave the nodes as they are.
// Return the modified list after reversing the nodes in each group of k.
// You are only allowed to modify the nodes' next pointers, not the values of the nodes.

// Example 1:
// Input: head = [1,2,3,4,5,6], k = 3
// Output: [3,2,1,6,5,4]

// Example 2:
// Input: head = [1,2,3,4,5], k = 3
// Output: [3,2,1,4,5]

// Constraints:
// The length of the linked list is n.
// 1 <= k <= n <= 100
// 0 <= Node.val <= 100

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
   * @param {ListNode} head
   * @param {number} k
   * @return {ListNode}
   */
  reverseKGroup(head, k) {
    const dummy = new ListNode(0, head);
    let groupPrev = dummy;
    while (true) {
      const kth = this.getKth(groupPrev, k);
      if (kth === null) break;
      let groupNext = kth.next;

      let prev = kth.next;
      let curr = groupPrev.next;
      while (curr !== groupNext) {
        const temp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = temp;
      }

      const temp = groupPrev.next;
      groupPrev.next = kth;
      groupPrev = temp;
    }
    return dummy.next;
  }

  getKth(curr, k) {
    while (curr && k > 0) {
      curr = curr.next;
      k--;
    }
    return curr;
  }
}

//Time Complexity: O(n)
//Space Complexity: O(1)
