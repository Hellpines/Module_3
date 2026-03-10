function* generator(a, b) {
    for (let i = a; i <= b; i++) {

        const tableGenerator = function* (num) {
            for (let j = 1; j <= 10; j++) {
                yield `${num} x ${j} = ${num * j}`;
            }
        };

        yield tableGenerator(i);
    }
}