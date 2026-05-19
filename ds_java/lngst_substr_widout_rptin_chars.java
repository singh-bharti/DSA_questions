class Solution {
    public int lengthOfLongestSubstring(String s) {
        HashMap<Character, Integer> charSet = new HashMap<>();
        int l = 0, res = 0;
        for (int r = 0; r < s.length(); r++) {
            if (charSet.containsKey(s.charAt(r)) && (charSet.get(s.charAt(r)) >= l)) {
                l = charSet.get(s.charAt(r)) + 1;
            }
            res = Math.max(res, (r - l +1));
            charSet.put(s.charAt(r), r);
        }

        return res;
    }
}
