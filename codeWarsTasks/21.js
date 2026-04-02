Plugboard = function (wires = "") {
    if (wires.length % 2 !== 0 || wires.length > 20) {
        throw "Error";
    }

    const map = {};

    for (let i = 0; i < wires.length; i += 2) {
        let a = wires[i];
        let b = wires[i + 1];

        if (map[a] || map[b]) {
            throw "Error";
        }

        map[a] = b;
        map[b] = a;
    }

    this.process = function (wire) {
        return map[wire] || wire;
    };
};