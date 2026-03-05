function isSameLanguage(list) {
    const obj = {};

    for (let dev of list) {
        obj[dev.language] = (obj[dev.language] || 0) + 1;
    }

    return Object.keys(obj).length == 1;
}