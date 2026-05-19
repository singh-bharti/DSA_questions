class Solution {
    public int maxProfit(int[] prices) {
        int buy = prices[0];
        int maxProfit = 0;
        for (int sell : prices) {
            maxProfit = Math.max(maxProfit, (sell - buy));
            buy = Math.min(buy, sell);
        }
        return maxProfit;
    }
}
