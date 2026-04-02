Object.defineProperty(Person.prototype, 'name', {
    get: function () {
        return this.firstName + ' ' + this.lastName;
    },

    set: function (fullName) {
        const partsOfFullname = fullName.split(' ');
        this.firstName = partsOfFullname[0];
        this.lastName = partsOfFullname[1];
    }
});