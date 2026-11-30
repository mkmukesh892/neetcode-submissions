class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        local_set = set()
        for num in nums:
            if num in local_set:
                return True
            local_set.add(num)
        return False
        