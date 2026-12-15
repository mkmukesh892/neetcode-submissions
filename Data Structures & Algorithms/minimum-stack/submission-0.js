class MinStack {
    constructor() {
        this.stack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        if(this.stack.length===0){
            this.stack.push([val, val]);
        }else{
            let minVal = Math.min(val, this.stack[this.stack.length - 1][1]);
        this.stack.push([val, minVal]);
       
        }
    }

    /**
     * @return {void}
     */
    pop() {
      this.stack.pop();
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack[this.stack.length-1][0];
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.stack[this.stack.length-1][1];
    }
}
