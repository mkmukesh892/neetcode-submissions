class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        map = [0] * 26
        for ch in s:
            index = ord(ch) - ord('a')
            map[index]=(map[index]|0)+1
        for ch in t:
            index = ord(ch) - ord('a')
            map[index]=map[index] - 1
        for item in map:
            if item != 0:
                return False;
        return True
        