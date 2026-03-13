function firstToLast(str, c) {
    let firstIndexOfChar = str.indexOf(c);
    let lastIndexOfChar = str.lastIndexOf(c);

    if (firstIndexOfChar !== -1) {

        if (firstIndexOfChar === lastIndexOfChar) {
            return 0;
        }

        return lastIndexOfChar - firstIndexOfChar;
    }

    return -1
}