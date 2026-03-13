function infiniteLoop(arr, d, n) {

    for (let times = 0; times < n; times++) {
        if (d === "left") {
            let first = arr[0].shift();

            for (let i = 0; i < arr.length - 1; i++) {
                arr[i].push(arr[i + 1].shift());
            }

            arr[arr.length - 1].push(first);
        } else if (d === "right") {
            let last = arr[arr.length - 1].pop();

            for (let i = arr.length - 1; i > 0; i--) {
                arr[i].unshift(arr[i - 1].pop());
            }

            arr[0].unshift(last);
        }
    }

    return arr;
}