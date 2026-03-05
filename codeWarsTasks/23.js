function roundIt(n) {
    const array = n.toString().split('.');

    if (array[0].length < array[1].length) {
        return Math.ceil(n);
    }

    else if (array[0].length > array[1].length) {
        return Math.floor(n);
    }

    return Math.round(n);
}