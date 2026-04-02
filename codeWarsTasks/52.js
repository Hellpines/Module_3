Object.deepFreeze = function (object) {
    Object.freeze(object);

    for (let key in object) {
        let value = object[key];

        if (typeof value === "object" && value !== null) {
            Object.deepFreeze(value);
        }
    }

    return object;
};