Function.prototype.bind = function (ctx) {
    const self = this._original || this;

    const bound = function () {
        return self.apply(ctx);
    };

    bound._original = self;

    return bound;
};