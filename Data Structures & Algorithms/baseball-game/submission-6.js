class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        const stack = []
        let sum = 0
        let totalSum = 0;

        for (const op of operations) {
            if (op === '+') {
                sum = stack[stack.length-1] + stack[stack.length-2]
                stack.push(sum)
            } else if (op === 'C') {
                const deletedNum = parseInt(stack.pop())
                sum -= deletedNum
            } else if (op === 'D') {
                const double = Number(stack[stack.length-1]) * 2    
                sum += double
                stack.push(double)
            } else {
                stack.push(Number(op))
                console.log(sum)
            }
            console.log(stack)
        }
        
        for (let num of stack) {
            totalSum += num
        }

        return totalSum
    }
}
