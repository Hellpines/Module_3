var summation = function (num) {
    let resultOfSummation = 0;

    for (let summand = 1; summand <= num; summand++) {
        resultOfSummation += summand;
    }

    return resultOfSummation;
}