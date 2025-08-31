const numbers = [12,1,3,4,5,63];
const maping = numbers.map(num => num * 2);
// console.log(maping)
// console.log(numbers)

const names = ['labib', 'shams', 'rafi'];

const maping1 = names.map((name, i) => `${i+1}. ${name}`);
// console.log(maping1)

const arrayObject = [
    {job: 'tokai', sallary: "30k"},
    {job: 'cowBoy', sallary: "100k"},
    {job: 'suiper', sallary: "40k"},
    {job: 'cleaner', sallary: "50k"}
]
const arrayName = arrayObject.map((find, i) => `${i+1}.${find.job} ${find.sallary}`);
console.log(arrayName)