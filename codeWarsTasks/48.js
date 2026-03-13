function findSenior(list) {
    let maxAge = -Infinity;

    list.forEach(elem => {
        if (elem.age >= maxAge) {
            maxAge = elem.age;
        }
    })

    return list.filter(elem => elem.age == maxAge)
}