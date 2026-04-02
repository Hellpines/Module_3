Array.prototype.reduce = function (process, initial) {
    let index = 0;
    let accumulator;

    if (initial !== undefined) {
        accumulator = initial;
    } else {
        accumulator = this[0];
        index = 1;
    }

    for (; index < this.length; index++) {
        accumulator = process(accumulator, this[index]);
    }

    return accumulator;
};