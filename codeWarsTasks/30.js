function alienLanguage(str) {
    let upperCaseString = str.toUpperCase();
    let resultString = '';

    for (let index = 0; index < str.length; index++) {
        if (upperCaseString[index + 1] != ' ' && index !== str.length - 1) {
            resultString += upperCaseString[index];
        } else {
            resultString += upperCaseString[index].toLowerCase();
        }
    }

    return resultString;
}