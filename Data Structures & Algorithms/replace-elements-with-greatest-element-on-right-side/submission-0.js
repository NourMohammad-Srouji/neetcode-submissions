class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr) {
        for (let i=0; i<arr.length; i++) {
            if (i === arr.length-1) {
                arr[arr.length-1] = -1
                break
            }
            const max = Math.max(...arr.slice(i+1))
            // console.log(Math.max(...arr.slice(i+1)))
            // console.log(max)
            arr[i] = max
        }
        console.log(arr)
        return arr
    }
}
