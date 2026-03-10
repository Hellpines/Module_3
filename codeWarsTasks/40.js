function pipeline(seed, ...funcs) {
    return funcs.reduce((value, func) => func(value), seed);
};

function compose(...funcs) {
    return function (seed) {
        return funcs.reduceRight((value, func) => func(value), seed);
    };
}