class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const regex = /[^A-Za-z\d]/g;
        s= s.trim().replace(regex, "").toLowerCase();
        let i = 0;
        let j = s.length - 1;
        while(i<=j){
            if(s[i]==s[j]){
                i++;
                j--;
            }else{
            return false;
            }
        }
        return true;

    }
}
