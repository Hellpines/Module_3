function tailAndHead(arr) {
    const summaryArray = [];
    let lastDigitOfCurrentElem = -Infinity;
    let firstDigitOfNextElem = -Infinity;

    for (let index = 0; index < arr.length - 1; index++) {
        lastDigitOfCurrentElem = arr[index] % 10;
        firstDigitOfNextElem = Number(String(arr[index + 1]).slice(0, 1))
        summaryArray.push(lastDigitOfCurrentElem + firstDigitOfNextElem);
    }

    return summaryArray.reduce((resultOfMultiplication, elem) => {
        return resultOfMultiplication *= elem;
    }, 1)
}