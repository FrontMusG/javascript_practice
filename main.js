let products = [
    {
    type: 'fruits',
    name: 'Banana',
    price: 200
    },
    {
    type: 'technic',
    name: 'TV',
    price: 7990,
    sale: 50
    },
    {
    type: 'technic',
    name: 'headphones',
    price: 1590,
    sale: 0
    },
    {
    type: 'fruits',
    name: 'Apple',
    price: 340
    },
    {
    type: 'fruits',
    name: 'Orange',
    price: 457
    },
    {
    type: 'technic',
    name: 'Screen',
    price: 5990,
    sale: 10
    },
    {
    type: 'fruits',
    name: 'Melon',
    price: 330
    },
    {
    type: 'fruits',
    name: 'Peach',
    price: 700
    },
    {
    type: 'technic',
    name: 'telephone',
    price: 15990,
    sale: 0
    },
    {
    type: 'technic',
    name: 'tablet',
    price: 10990,
    sale: 0
    }
]
let fruits = [
    {
    type: 'fruits',
    name: 'Melon',
    price: 330
    },
    {
    type: 'fruits',
    name: 'Peach',
    price: 700
    },
    {
    type: 'fruits',
    name: 'Apple',
    price: 340
    },
    {
    type: 'fruits',
    name: 'Orange',
    price: 457
    },
    {
    type: 'fruits',
    name: 'Banana',
    price: 200
    },
]
let sum = 0;

fruits.forEach(element => {
  sum += element.price;
});

console.log(sum);
let technic = [
    {
    type: 'technic',
    name: 'telephone',
    price: 15990,
    sale: 0
    },
    {
    type: 'technic',
    name: 'tablet',
    price: 10990,
    sale: 0
    },
    {
    type: 'technic',
    name: 'Screen',
    price: 5990,
    sale: 10
    },
    {
    type: 'technic',
    name: 'TV',
    price: 7990,
    sale: 50
    },
    {
    type: 'technic',
    name: 'headphones',
    price: 1590,
    sale: 0
    },
]
let summa = 0;

technic.forEach(element => {
  summa += element.price;
});

console.log(summa);


console.log('fruits',fruits);
console.log('fruits',fruits[1].price);
console.log('products',products);
console.log('technic',technic);