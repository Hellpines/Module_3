function sumMul(n, m) {
    let sum = 0;

    if (n <= 0 || m <= 0) {
        return "INVALID";
    }

    for (let i = 0; i < m; i++) {
        if (i % n == 0) {
            sum += i;
        }
    }

    return sum;
}