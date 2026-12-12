class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let s1Word = this.getWord(s1);
        let length = s1.length;
        
        for(let i = 0; i<s2.length; i++){
          let j=i;
          let word="";
          while(j<i+length && j<s2.length){
            word+=s2[j];
            j++;
          }
          if(s1Word===this.getWord(word)){
            return true;
          }
        }
        return false;
    }

    getWord(s){
        let chars = {};
        for(let i=0; i<s.length; i++){
            let x = s[i].charCodeAt() - 'a'.charCodeAt();
            if(!chars[x]){
                chars[x]= 1;
            }else{
                chars[x]++;
            }
        }
        let word = "";
        for(let i=0; i<26; i++){
            if(chars[i]){
            word+= chars[i] + String.fromCharCode(i+97);
            }
        }
        return word;
    }
}
