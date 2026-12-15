class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const pairs = {
            ']': '[',
            '}' : '{',
            ')' : '('
        };

        let stack = [];
        for(let i=0; i<s.length; i++){
            if(pairs[s[i]]){
                if(stack.pop()!==pairs[s[i]]){
                    return false;
                }
            }else{
                stack.push(s[i]);
            }
        }
        return stack.length === 0;
    }
}
