function pickIt(arr) {
    let odd = [], even = [];

    for (let index = 0; index < arr.length; index++) {
        if (arr[index] % 2 === 0) {
            even.push(arr[index]);
        } else {
            odd.push(arr[index]);
        }
    }

    return [odd, even];
}