function getCount(words) {
    const obj = { vowels: 0, consonants: 0 };
    const vowels = 'aeiou';

    if (typeof words !== "string") {
        return obj;
    }

    for (let letter of words) {
        const l = letter.toLowerCase();

        if (vowels.includes(l)) {
            obj.vowels += 1;
        } else if (/[a-z]/.test(l)) {
            obj.consonants += 1;
        }
    }

    return obj;
}