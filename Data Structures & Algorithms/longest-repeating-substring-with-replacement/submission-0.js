class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let l = 0;
        let r = 0;
        let chars = new Map();
        let res = 0;
        while(r<s.length){
            chars.set(s[r], (chars.get(s[r])||0) + 1);
            const max = Math.max(...chars.values());
            if((r-l+1 - max) <=k){
                res = r - l + 1;
            }else{
                chars.set(s[l], chars.get(s[l]) - 1);
                l++;
            }
            r++;
        }
        return res;
    }
}
