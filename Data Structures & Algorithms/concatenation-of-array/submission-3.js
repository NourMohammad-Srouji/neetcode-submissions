class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        // const ans = nums.concat(nums)
        // console.log(ans)
        // return ans

        // const ans = []
        // let k = 0;
        // for(let i=0; i<(nums.length*2); i++) {
        //     ans[i] = nums[k] 
        //     k++
        //     if (i === nums.length-1) {
        //         k = 0
        //     }
        // }
        // console.log(ans)
        // return ans
        // const n = nums.length
        // const ans = new Array(2*n)
        // for (let i=0; i<n; i++) {
        //     ans[i] = ans[i+n] = nums[i]
        // }
        // console.log(ans)
        // return ans

        let ans = [];
        for (let i = 0; i < 2; i++) {
            for (let num of nums) {
                ans.push(num);
            }
        }
        return ans;
    }
}
