function persistence(num) {
    let countOfAct = 0;

    while (num >= 10) {
        countOfAct++;
        
        num = String(num).split("").reduce((result, elem) => {
            return result *= Number(elem);
        }, 1)
    }

    return countOfAct;
}