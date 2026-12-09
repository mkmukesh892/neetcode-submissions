class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let max = 0;
        let l =0;
        let r = heights.length-1;
        while(l<r){
            const min = Math.min(heights[l], heights[r]);
            max = Math.max(max, ((r-l)*min));
            if(min === heights[l]){
                l++;
            }else{
                r--;
            }
        }
        return max;
    }
}
