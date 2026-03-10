function countAnimals(animals, count) {
    const countArray = [];

    for (let c of count) {
        let reg = new RegExp(c, 'ig');

        if (animals.match(reg) != null) {
            countArray.push(animals.match(reg).length)
        } else {
            countArray.push(0);
        }
    }

    return countArray;
}