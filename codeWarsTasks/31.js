function topSecret(str) {
    let decryptedString = '';

    for (let i = 0; i < str.length; i++) {
        let char = str[i];

        if (char >= 'A' && char <= 'Z') {
            decryptedString += String.fromCharCode(
                (char.charCodeAt(0) - 65 - 3 + 26) % 26 + 65
            );
        } else if (char >= 'a' && char <= 'z') {
            decryptedString += String.fromCharCode(
                (char.charCodeAt(0) - 97 - 3 + 26) % 26 + 97
            );
        } else {
            decryptedString += char;
        }
    }

    return decryptedString;
}

let answer1 = '3861';
let answer2 = 'hjkCkB';
let answer3 = 'Marie\'s husband'