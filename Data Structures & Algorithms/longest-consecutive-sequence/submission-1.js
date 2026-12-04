class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if(nums.length===0){
            return 0;
        }
        nums.sort((a,b)=>a-b);
        let count  = 1;
        let max= 0;
        for(let i=1; i<nums.length;i++){
            if(nums[i]==nums[i-1]){
                continue;
            }
            else if(nums[i]==nums[i-1]+1){
                count++;
            }else{
                max=Math.max(count, max);
                count=1;
            }
        }
        return Math.max(count, max);
    }
    
}
