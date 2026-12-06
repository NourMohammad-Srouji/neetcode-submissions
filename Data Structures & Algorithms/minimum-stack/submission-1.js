// class MinStack {
//     constructor() {
//         this.stack = []
//     }
//     /**
//      * @param {number} val
//      * @return {void}
//      */
//     push(val) {
//         this.stack.push(val)
//     }

//     /**
//      * @return {void}
//      */
//     pop() {
//         if (this.isEmpty()) {
//             return 'Stack is Empty!'
//         } else {
//             return this.stack.pop()
//         }
//     }

//     /**
//      * @return {number}
//      */
//     top() {
//         if (this.isEmpty()) {
//             return 'Stack is Empty!'
//         } else {
//             return this.stack[this.getSize()-1]
//         }
//     }

//     isEmpty() {
//         return this.stack.length === 0
//     }

//     getSize() {
//         return this.stack.length
//     }
//     /**
//      * @return {number}
//      */
//     getMin() {
//         let min = this.stack[this.getSize()-1]
//         for (let i=this.getSize()-1; i>=0; i--) {
//             if (this.stack[i] <= min) {
//                 min = this.stack[i]
//             }
//         }

//         return min
//     }
// }

class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = [Infinity];

    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
            this.stack.push(val);
    this.minStack.push(Math.min(val, this.minStack[this.minStack.length - 1]));

    }

    /**
     * @return {void}
     */
    pop() {
            this.stack.pop();
    this.minStack.pop();

    }

    /**
     * @return {number}
     */
    top() {
        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.minStack[this.minStack.length - 1];
    }
}

