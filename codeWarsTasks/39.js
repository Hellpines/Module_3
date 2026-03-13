function isolateIt(arr) {
    return arr.map(elem => {
        if (elem.length % 2 == 0) {
            return elem.slice(0, elem.length / 2) + '|' + elem.slice(elem.length / 2)
        } else {
            return elem.split('').map((el, index) => {
                if (index == (elem.length - 1) / 2) {
                    return el = '|'
                } else {
                    return el;
                }
            }).join('')
        }
    })
}