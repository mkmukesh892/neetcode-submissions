class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let hashMap = new Map();
        for(let str of strs){
            let alphabets = new Array(26).fill(0);
            for(let ch of str){
                alphabets[ch.charCodeAt()-'a'.charCodeAt()]++;
            }
            let word="";
            for(let i=0; i<26; i++){
                word+=alphabets[i]+'#';
            }
            if(!hashMap.has(word)){
                hashMap.set(word, [str]);
            }else{
                hashMap.get(word).push(str);
            }
        }

        return [...hashMap.values()];
    }
}
