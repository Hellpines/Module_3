function sortIt(arr) {
    const count = {};

    arr.forEach(n => count[n] = (count[n] || 0) + 1);

    return [...arr].sort((a, b) => {
        if (count[a] === count[b]) {
            return b - a;
        }
        return count[a] - count[b];
    });
}