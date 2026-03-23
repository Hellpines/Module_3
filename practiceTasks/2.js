// const ProductsDiscount = new Map();

// class Product {
//     constructor(name, price) {
//         this.name = name;
//         this.price = price;
//     }

//     setDiscount(value) {
//         ProductsDiscount.set(this, value);
//     }

//     getDiscount() {
//         return ProductsDiscount.get(this) || 0;
//     }
// }

// let apple = new Product('Apple', 100);
// let bread = new Product('Bread', 50);

// apple.setDiscount(15);
// bread.setDiscount(5);

// console.log('Before garbage (apple):', ProductsDiscount.get(apple));
// console.log('Before garbage (bread):', ProductsDiscount.get(bread));

// apple = null;

// console.log('After garbage (apple):', ProductsDiscount.get(apple));
// console.log('After garbage (bread):', ProductsDiscount.get(bread));


// подумать как переделать




const ProductsDiscount = new Map();

class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    setDiscount(value) {
        ProductsDiscount.set(this, value);
    }

    getDiscount() {
        return ProductsDiscount.get(this) || 0;
    }

    destroy() {
        ProductsDiscount.delete(this);
        console.log(`Discount for ${this.name} removed.`);
    }
}

let apple = new Product('Apple', 100);
let bread = new Product('Bread', 50);

apple.setDiscount(15);
bread.setDiscount(5);

console.log('Before delete (apple discount):', apple.getDiscount());

apple.destroy(); 
apple = null;

console.log('After delete (apple):', apple ? apple.getDiscount() : 'Reference is null');
console.log('Check (bread):', bread.getDiscount());