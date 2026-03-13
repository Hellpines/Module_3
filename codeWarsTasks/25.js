function cutCube(volume, n) {
    let sideOfSmallCube = Math.round(Math.cbrt(n));
    let sideOfBigCube = Math.round(Math.cbrt(volume));

    if (Math.pow(sideOfSmallCube, 3) !== n) {
        return false;
    }

    if (Math.pow(sideOfBigCube, 3) !== volume) {
        return false;
    }

    return sideOfBigCube % sideOfSmallCube === 0
}