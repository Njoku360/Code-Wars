class Account{
    constructor(name, balance){
        this.name = name
        this.balance = 0
    }
    credit(){
        let crediting = 1000
        this.balance += crediting
        console.log(`${this.name}\'s new balance is ${this.balance}`)
    }
    describe(){
        console.log(`Owner: ${this.name}, Balance: ${this.balance}`)
    }
}

const sean = new Account('Sean')
const brad = new Account('Brad')
const georges = new Account('Georges')
