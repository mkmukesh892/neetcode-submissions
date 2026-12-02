class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let prefix_prod = Array(nums.length+1).fill(1);
        let suffix_prod = Array(nums.length+1).fill(1);
        for(let i=1; i<=nums.length; i++){
           prefix_prod[i] = prefix_prod[i-1] * nums[i-1];
        }
        
        for(let i=nums.length-1; i>=0; i--){
            suffix_prod[i] = suffix_prod[i+1] * nums[i];
        }
        prefix_prod = prefix_prod.slice(0, nums.length);
        suffix_prod = suffix_prod.slice(1,nums.length+1);
        const result = [];
        for(let i=0; i<nums.length; i++){
            result.push(prefix_prod[i]*suffix_prod[i]);
        }

        return result;
    }
}
