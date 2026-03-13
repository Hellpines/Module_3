function cutIt(arr) {
    let minLengthOfElem = +Infinity;

    arr.forEach(elem => {
        if (elem.length <= minLengthOfElem) {
            minLengthOfElem = elem.length;
        }
    })

    return arr.map(elem => {
        return elem.slice(0 , minLengthOfElem);
    })
}