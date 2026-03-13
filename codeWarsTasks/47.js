function countDevelopers(list) {
    let countOfDevelopers = 0;

    list.forEach(elem => {
        if (elem.continent == 'Europe' && elem.language == 'JavaScript') {
            countOfDevelopers++
        }
    })

    return countOfDevelopers;
}