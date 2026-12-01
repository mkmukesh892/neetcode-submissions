class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encode='';
        for(const str of strs){
            encode+=(str.length)+"#"+str;
        }
        return encode;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
      let decode =[];
       let num='';
      for(let i=0; i<str.length;i++){
       if(str[i]!=='#'){
        num+=str[i];
       }else{
        const word = str.substring(i+1, i+1+parseInt(num));
        decode.push(word);
        i+=parseInt(num);
        num='';
       }

      }
      return decode;
    }
}
