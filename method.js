// asole amader kache jokhon onk gulo object thakbe sei object gulor kaj sohoj korar jonno class use kora hoy

// class declare er somoy always first word boro hat er hote hobe
class Player {
    goal(){
        console.log('ami goal korechi')
    }

    constructor(){
        console.log('constractor direct call hoy')
    }
}
const player1 = new Player()
console.log(player1)