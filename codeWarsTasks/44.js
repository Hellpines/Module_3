function blackAndWhite(arr) {
    if (!Array.isArray(arr)) {
        return "It's a fake array";
    }

    let isContainedRange = false;
    for (let index = 0; index < arr.length; index++) {
        if (arr[index] >= 5 && arr[index] <= 13) {
            isContainedRange = true;
        } else {
            isContainedRange = false;
        }
    }

    if (arr.includes(5) && arr.includes(13)) {
        return "It's a black array";
    }

    return "It's a white array";
}