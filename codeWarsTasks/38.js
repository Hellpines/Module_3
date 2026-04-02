Function.prototype.pipe = function (...funcs) {
    const firstFunc = this;

    return function (input) {
        let result = firstFunc(input);

        for (const func of funcs) {
            result = func(result);
        }

        return result;
    };
};