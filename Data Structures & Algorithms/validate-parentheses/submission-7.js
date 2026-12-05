class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        // let isParanthesisValid = false
        // const stack = []
        // for (const bracket of s) {
        //     isParanthesisValid = false
        //     const validOpenedBrackets = bracket === '(' || bracket === '{' || bracket === '['
        //     const validClosedBrackets = bracket === ')' || bracket === '}' || bracket === ']'
        //     if (validOpenedBrackets) {
        //         stack.push(bracket)
        //     } else if (validClosedBrackets) {
        //         if (stack.length > 0) {
        //             const openedBracket = stack.pop()

        //             if ((bracket === ')' && openedBracket === '(') || (bracket === ']' && openedBracket === '[') || bracket === '}' && openedBracket === '{') {
        //                 isParanthesisValid = true

        //             } else {
        //                 break
        //             }
        //         } else {
        //             break
        //         }
        //     }
        // }

        // if (stack.length !== 0) {
        //     isParanthesisValid = false
        // }

        // return isParanthesisValid

       const map = new Map([
            ["]", "["],
            [")", "("],
            ["}", "{"],
        ]);
        const stack = []
        for (const letter of s){
            if (['(', '{', '['].includes(letter)){
                stack.push(letter)
            }
            else{
                if (map.get(letter) !== stack.pop()){
                    return false
                }
            }
        }
        if (stack.length === 0){
            return true
        }
        else{
            return false
        }

    }
}
