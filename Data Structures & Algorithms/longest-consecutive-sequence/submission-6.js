class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let numsSet = new Set(nums);
        let max = 0;
        
        for(let i =0; i<nums.length; i++){
            if(!numsSet.has(nums[i]-1)){
                let count = 0;
                while(numsSet.has(nums[i]+count)){
                    count++;
                }
                max=Math.max(count, max);
            }
        }
        return max;
    }
    
}
