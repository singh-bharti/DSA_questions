class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] output = new int [n - k + 1];
        Deque<Integer> q = new LinkedList<>();
        int l = r = 0;
        while ( r < n) {
            while (!q.isEmpty() && nums[q.getLast()] < nums[r]) {
                q.removeBack();
            }
            q.addLast(r);
            if ( l > q.getFirst()) {
                q.removeFront();
            }
            if ((r + 1) >= k) {
                output[l] = nums[q.getFirst()];
                l++;
            }
            k++;
        }
        return output;
    }
}