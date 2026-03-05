function oddBall(arr) {
    let indexOfOddWord = -Infinity;

    for (let index = 0; index < arr.length; index++) {
        if (arr[index] === 'odd') {
            indexOfOddWord = index;
        }
    }

    for (let index = 0; index < arr.length; index++) {
        if (typeof arr[index] === 'number' && arr[index] === indexOfOddWord) {
            return true;
        }
    }

    return false;
}