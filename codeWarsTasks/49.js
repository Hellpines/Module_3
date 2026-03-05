function askForMissingDetails(list) {
    const result = [];

    for (let dev of list) {
        for (let key in dev) {
            if (dev[key] === null) {
                result.push({ ...dev, question: `Hi, could you please provide your ${key}.` });
            }
        }
    }

    return result;
}