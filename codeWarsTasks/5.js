ShoppingCart.prototype.addButtonClicked = function (item) {
    this.checkQuantityAsync(item, this.addButtonClicked1.bind(this));
};

ShoppingCart.prototype.addButtonClicked1 = function ({ item, quantity }) {
    if (quantity > 0) {
        var self = this;
        this.addToCartAsync(item, 1, function (success) {
            self.addButtonClicked2(success);
        });
    }
};

ShoppingCart.prototype.addButtonClicked2 = function (success) {
    if (success) {
        this.updateCartDisplayAsync((res) => this.addButtonClicked3(res));
    }
};

ShoppingCart.prototype.addButtonClicked3 = function (success) {
    this.showMessage(`${success ? "Successfully" : "Unsuccessfully"} added item to cart`);
};