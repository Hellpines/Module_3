function cache(func) {
    const results = {};

    return function (...args) {
        const key = JSON.stringify(args);

        if (!(key in results)) {
            results[key] = func(...args);
        }

        return results[key];
    };
}