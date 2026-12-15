class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let stack = [];
        for(let i=0; i<tokens.length; i++){
            const ch = tokens[i];
            if(ch ==='+'){
                const first =  stack.pop();
                const second = stack.pop();
                stack.push(first+second);
            }else if(ch==='-'){
                const first = stack.pop();
                const second = stack.pop();
                stack.push(second-first);
            }else if(ch==='*'){
                const first = stack.pop();
                const second = stack.pop();
                stack.push(first* second);
            }else if(ch==='/'){
                const first = stack.pop();
                const second = stack.pop();
                stack.push(parseInt(second/first));
            }else{
                stack.push(parseInt(ch));
            }
        }
        return stack.pop();
    }
}
