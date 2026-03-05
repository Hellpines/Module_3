function strCount(obj, countOfString = 0) {
    for (let key in obj) {
        if (typeof obj[key] !== 'object' && typeof obj[key] === 'string') {
            countOfString++;
        } else {
            countOfString += strCount(obj[key]);
        }
    }
    return countOfString;
}