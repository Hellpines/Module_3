function fiveLine(s) {
    let stringWithoutSpace = s.trim();
    let resultString = '';

    for (let count = 1; count <= 5; count++) {
        if (count !== 5) {
            resultString += `${stringWithoutSpace.repeat(count)}\n`;
        } else {
            resultString += `${stringWithoutSpace.repeat(count)}`;
        }
    }

    return resultString;
}