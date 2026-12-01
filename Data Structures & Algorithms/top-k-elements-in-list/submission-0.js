class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const list = [];
        let map = new Map();
        for(const num of nums){
            map.set(num, (map.get(num)||0) + 1);
        }

        for(const [key, value] of map.entries()){
            list.push([key, value]);
        }
        list.sort((a,b)=> b[1] - a[1]);

        const result = [];
        for(let i=0; i<k;i++){
            result.push(list[i][0])
        }

        return result;

    }
}
