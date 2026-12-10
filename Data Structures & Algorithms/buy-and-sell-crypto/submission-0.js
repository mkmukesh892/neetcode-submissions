class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let min = prices[0];
        let max = 0;
        for(let i =0; i<prices.length; i++){
            const diff = prices[i] - min;
            max = Math.max(max, diff);
            min = Math.min(min, prices[i]);
        }
        return max;
    }
}
