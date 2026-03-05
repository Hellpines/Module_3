function bigToSmall(arr) {
    const concatedArr = [];

    for (let index = 0; index < arr.length; index++) {
        concatedArr = concatedArr.concat(arr[index]);
    }

    return concatedArr.sort((a, b) => b - a).join('>');
}