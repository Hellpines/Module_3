Function.prototype.call = function (thisParam, ...args) {
    return this.apply(thisParam, args)
}