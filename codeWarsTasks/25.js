function isSantaClausable(obj) {
    const santaMethods = ['sayHoHoHo', 'distributeGifts', 'goDownTheChimney'];

    return santaMethods.every(methodName => {
        return typeof obj[methodName] === 'function';
    });
}