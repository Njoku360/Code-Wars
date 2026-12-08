class Dog{
    constructor(name, species, size, barking){
        this.naming = name
        this.species = species
        this.size = size
        this.barking = barking
    }
    bark(){
        console.log(this.barking)
    }
}

const fang = new Dog('Fang', 'barhound', 75,'Grrr! Grrr!')
const snowy = new Dog('Snowy', 'terrier', 22, 'Woof! Woof!')
