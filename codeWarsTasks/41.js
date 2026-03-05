function mirrorImage(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        let firstNum = String(arr[i]);
        let secondNum = String(arr[i + 1]).split('').reverse().join('');

        if (firstNum === secondNum) {
            return [arr[i], arr[i + 1]];
        }
    }

    return [-1, -1];
}