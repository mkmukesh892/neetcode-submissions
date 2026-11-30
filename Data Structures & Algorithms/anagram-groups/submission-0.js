class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let hashMap = new Map();
        for(let str of strs){
            const sorted = str.split('').sort().join('')
            if(!hashMap.has(sorted)){
                hashMap.set(sorted, [str]);
            }else{
                hashMap.get(sorted).push(str);
            }
        }

        return [...hashMap.values()];
    }
}
