function splitTheBill(x) {
    let sum = 0;
    let countOfFriends = Object.keys(x).length;
    for (let friend in x) {
        sum += x[friend];
    }

    for (let friend in x) {
        let diff = x[friend] - sum / countOfFriends
        x[friend] = Math.round(diff * 100) / 100;
    }

    return x;
}