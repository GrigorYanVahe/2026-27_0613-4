class Animal {

    constructor(name, color, age, breed){
        this._name = name
        this._color = color
        this._age = age
        this._breed =  breed
    }

    move() {
         alert("superclass move func call")
    }
    toWash(){
        alert("Who is washing?")
    }
    setName(name){
        this._name = name
    }
    getName(){
        return this._name
    }
}

let dog = new Animal("Rex", "Grey", 6, "Doberman")

dog.setName("Sharik")
console.log(dog.getName());

function Cat(morti, name, color, age, breed){
    this.morti = morti
}

Cat.prototype = Animal.prototype

let cat1 = new Cat(true, "Luna", "white", 3,  "unknow")

cat1.toWash()
