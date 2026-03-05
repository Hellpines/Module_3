function splitAndMerge(string, separator) {
    const words = string.split(' ');

    return words.map(word => {
        return word.split('').join(separator);
    }).join(' ');
}