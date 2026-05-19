class Solution {
    public boolean isPalindrome(String s) {
        int l =0;
        int r = s.length() -1;
        while (l < r) {
            while ( l < r && !isAlpha(s.charAt(l))) {
                l++;
            }
            while ( l < r && !isAlpha(s.charAt(r))) {
                r--;
            }
            if (Character.toLowercase(s.charAt(l)) != Character.toLowercase(s.charAt(r))) {
                return false;
            }
            l++;
            r--;
        }
        return true;
    }

    public boolean isAlpha (char c) {
        return (c >= 'A' && c <= 'Z' ||
                c >= 'a' && c <= 'z' ||
                c >= '0' && c <= '9');
    }
}