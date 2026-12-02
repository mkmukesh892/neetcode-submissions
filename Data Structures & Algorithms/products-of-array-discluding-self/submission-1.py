class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        prefix_prod, suffix_prod  = [], []
        prefix, suffix = 1, 1
        for num in nums:
            prefix_prod.append(prefix)
            prefix*=num
        for i in range(len(nums)-1, -1, -1):
            suffix_prod.append(suffix)
            suffix*=nums[i]
        res =[]
        for i in range(len(nums)):
            res.append(prefix_prod[i]*suffix_prod[-1-i])
        return res
        