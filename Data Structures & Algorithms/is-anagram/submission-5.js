class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !=t.length){
            return false;
        }
        const hash= new Array(26).fill(0);
        for(let i=0; i<s.length; i++){
            hash[s[i].charCodeAt() - 'a'.charCodeAt()]++;
            hash[t[i].charCodeAt() - 'a'.charCodeAt()]--;
        }

        for(const fr of hash){
            if (fr !=0){
                return false;
            }
        }
        return true;
    }
}
