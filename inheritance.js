class Animal {
    constructor(name, age ){
        this.name = name;
        this.age = age;
    }
}




class Dog extends Animal {
    constructor(name, breed){
        super(name)
        this.breed = breed; 
    }
    eat(){
        console.log(`${this.name} is eating `);
    }
    bark(){
        console.log(`${this.name} is barking`)
    }
};

const dogi = new Dog('pinku', 'bangladeshi')
// console.log(dogi)
dogi.eat()


class Cat extends Animal {
    constructor(name, age, breed){
        super(name, age)
        this.breed = breed;
    }
    showeat(){
        console.log(`${this.name} is eating`);
    }
    showage(){
        console.log(`${this.age} year old`);
    }
    showbreed(){
        console.log(`${this.breed} jat`)
    }
}

const catty = new Cat('PUSSY', 2, 'naughty america');
// console.log(catty)
catty.showbreed()