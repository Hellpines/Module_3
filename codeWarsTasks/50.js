function isAgeDiverse(list) {
    const decades = list.map(dev => Math.floor(dev.age / 10));

    return [1, 2, 3, 4, 5, 6, 7, 8, 9].every(digit => {
        return decades.includes(digit) && list.some(dev => dev.age >= 100);
    })
}