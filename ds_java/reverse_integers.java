class Solution {
    public int reverse(int x) {
        let res = rec(Math.abs(x), 0) * ( x < 0 : -1 : 1);
        if (res < Integer.MIN_VALUE || res > Integer.MAX_VALUE) {
            return 0;
        }
        return res;
    }
    private int rec(int n, int rev) {
        if ( n == 0) {
            return rev;
        }
        rev = rev * 10 + (n % 10);
        return rec(n/10, rev);
    }
}