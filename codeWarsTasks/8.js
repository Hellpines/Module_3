function getDivisorsCnt(n) {
    let countOfDivisors = 0;

    for (let num = 1; num <= Math.sqrt(n); num++) {
        if (n % num == 0) {
            if (num * num == n) {
                countOfDivisors++;
            } else {
                countOfDivisors += 2;
            }
        }
    }

    return countOfDivisors;
}
