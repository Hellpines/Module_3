function maxMin(arr1, arr2) {
    const arrayOfMinus = [];

    for (let index = 0; index < arr1.length; index++) {
        arrayOfMinus.push(Math.abs(arr2[index] - arr1[index]));
    }

    return [Math.max(...arrayOfMinus), Math.min(...arrayOfMinus)];
}