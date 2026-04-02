function submitOrder(user) {
    var shoppingCart, zipCode, shippingRate, orderSuccessful;

    Promise.all([
        OrderAPI.getShoppingCartAsync(user),
        CustomerAPI.getProfileAsync(user)
    ])
        .then(function (results) {
            shoppingCart = results[0];
            zipCode = results[1].zipCode;

            shippingRate = calculateShipping(shoppingCart, zipCode);

            return OrderAPI.placeOrderAsync(shoppingCart, shippingRate);
        })
        .then(function (success) {
            console.log(`Your order ${success ? "was" : "was NOT"} placed successfully`);
        });
}