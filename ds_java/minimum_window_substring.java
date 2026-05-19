class Solution {
    public String minWindow(String s, String t) {
        if (t.isEmpty()) return "";
        Map<Character, Integer> countT = new HashMap<>();
        Map<Character, Integer> window = new HashMap<>();

        for (char c: t.toCharArray()) {
            countT.put(c, countT.getOrDefault(c, 0) + 1);
        }
        int have = 0;
        int need = countT.size();
        int l = 0;
        int[] res = [-1, -1];
        int reslen = Integer.MAX_VALUE;

        for (int r = 0; r < s.length(); r ++) {
            char rightC = s.charAt(r);
            window.put(rightC, window.getOrDefault(rightC, 0) + 1);
            if (countT.containsKey(rightC) && window.get(rightC).equals(countT.get(rightC))) {
                have++;
            }

            while (have == need) {
                if ((r - l + 1) < reslen) {
                    reslen = r - l + 1;
                    res[0] = l;
                    res[1] = r;
                }

                char leftC = s.charAt(l);
                window.put(leftC, window.get(leftC) - 1);
                if (countT.containsKey(leftC) && window.get(leftC) < countT.get(leftC)) {
                    have--;
                }
                l++;
            }
        }
        return reslen == Integer.MAX_VALUE ? "" : s.substring(res[0], res[1] + 1);
    }
}
