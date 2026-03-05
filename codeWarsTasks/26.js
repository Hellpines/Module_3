function rndCode() {
    const letters = 'ABCDEFGHIJKLM';
    const characters = '~!@#$%^&*';
    let resultCode = '';

    for (let i = 1; i <= 8; i++) {
        if (i <= 2) {
            resultCode += letters[~~(letters.length * Math.random())];
        } else if (i > 2 && i <= 6) {
            resultCode += Math.round(Math.random() * 10 - 1);
        } else {
            resultCode += characters[~~(characters.length * Math.random())];
        }
    }

    return resultCode;
}