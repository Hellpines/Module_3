function findSimilarity(str, word) {
    const middleDots = ".".repeat(word.length - 2);
    const pattern = "^" + word[0] + middleDots + word.slice(-1) + "$";

    const reg = new RegExp(pattern);

    return str.split(' ').filter(w => reg.test(w)).join(' ');
}