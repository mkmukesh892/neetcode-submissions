class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let stack = [];
        let n = temperatures.length;
        let result = new Array(n).fill(0);
        for(let i=0; i<n; i++){
            while(stack.length>0 &&stack[stack.length-1][0]<temperatures[i]){
                const [stackTop, stackIndex] = stack.pop();
                result[stackIndex] = i-stackIndex;
            }
            
            stack.push([temperatures[i], i]);
        }

        return result;
    }
}
