Object.defineProperty(
    Function.prototype,
    'wrap',
    {
        value:
            function wrap(wrappedFunc) {
                const original = this;
                return function (...args) {
                    return wrappedFunc(original, ...args);
                };
            }
    }
);