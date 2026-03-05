function shuffleIt(arr, ...arrForSwap) {
    for (const [index1, index2] of arrForSwap) {
        [arr[index1], arr[index2]] = [arr[index2], arr[index1]];
    }

    return arr;
}