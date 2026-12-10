class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let prefixMax = [];
        let suffixMax =  [];
        let n = height.length;
        let max = 0;
        prefixMax[0] = height[0];
        suffixMax[n-1] = height[n-1];
        for(let i=1; i< height.length; i++){
            prefixMax[i] = Math.max(prefixMax[i-1], height[i]);
        }

        for(let i=n-2; i>=0; i--){
            suffixMax[i] = Math.max(suffixMax[i+1], height[i]);
        }

        console.log(prefixMax);
        console.log(suffixMax);

        for(let i=0; i<n;i++){
            max+=Math.min(prefixMax[i], suffixMax[i])-height[i];
        }
        return max;
    }
}
