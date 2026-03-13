function padIt(str, n) {
    const leftCountOfStars = Math.ceil(n / 2);
    const rightCountOfStars = n - leftCountOfStars;
    let i = 1;
    let j = 1;

    while (i <= leftCountOfStars) {
        i++;
        str = '*' + str;
    }

    while (j <= rightCountOfStars) {
        j++;
        str += '*';
    }

    return str;
}