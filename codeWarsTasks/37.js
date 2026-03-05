function threeInOne(arr) {
    const resultArr = [];

    for (let i = 0; i < arr.length; i += 3) {
        let group = arr.slice(i, i + 3);
        let sum = group[0] + group[1] + group[2];
        resultArr.push(sum);
    }

    return resultArr;
}