const user = { name: "Ivan", age: 25, job: "Software Developer" };

console.log('Past:', Object.getOwnPropertyDescriptor(user, 'name'));

Object.defineProperties(user, {
    name: { writable: false, enumerable: false, configurable: false },
    age: { writable: false, enumerable: false, configurable: false },
    job: { writable: false, enumerable: false, configurable: false }
});

user.name = "Petya";
delete user.age;

console.log('Present (name):', user.name);
console.log('Age after delete:', user.age);
console.log('keys:', Object.keys(user));