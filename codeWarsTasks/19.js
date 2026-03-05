function grabDoll(dolls) {
    const bag = [];

    for (let index = 0; index < dolls.length; index++) {
        if (bag.length < 3) {
            if (dolls[index] == 'Hello Kitty' || dolls[index] == 'Barbie doll') {
                bag.push(dolls[index]);
            } else {
                continue;
            }
        } else {
            break;
        }
    }

    return bag;
}