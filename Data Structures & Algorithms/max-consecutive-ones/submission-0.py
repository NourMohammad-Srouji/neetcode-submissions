class Solution:
    def findMaxConsecutiveOnes(self, nums: List[int]) -> int:
        foundedMax = 0
        currentMax = 0
        for i in range(len(nums)):
            if (nums[i] == 1):
                currentMax += 1
            else:
                if (currentMax > foundedMax):
                    foundedMax = currentMax
                currentMax = 0

        return max(foundedMax, currentMax)