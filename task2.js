// task 1
const chatGPTtask = [1,2,3,4,5];

const mapping10Multiply = chatGPTtask.map(num => num * 10);
// console.log(mapping10Multiply)
    // taSK 2
const abc = ['a',"b",'c','d','e','h'];

const abcUppercase = abc.map(abcd => abcd.toLocaleUpperCase());
// console.log(abcUppercase);

// TASK 3

const value = [5,10,15,20,25];

const valueUp = value.map(map => `Value: ${map}`)
// console.log(valueUp)

// task 4

const object = [
    {name: 'pen', price: 150},
    {name: 'matibabapen', price: 0},
    {name: 'kalipen', price: 50},
    {name: 'kolom', price: 100}
];
const objectPrice = object.map(price => price.price);
console.log(objectPrice)
