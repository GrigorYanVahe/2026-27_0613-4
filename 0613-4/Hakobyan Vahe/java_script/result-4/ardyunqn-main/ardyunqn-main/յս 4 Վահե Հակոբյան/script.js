class Animal {

    constructor(name, color, age, breed) {
        this._name = name;
        this._color = color;
        this._age = age;
        this._breed = breed;
    }

    move() {
        alert("Animal is moving");
    }

    toWash() {
        alert("Who is washing the animal?");
    }

    setName(name) {
        this._name = name;
    }

    getName() {
        return this._name;
    }
}

let dog = new Animal("Max", "Black", 4, "German Shepherd");

dog.setName("Rocky");
console.log(dog.getName());

function Cat(morti, name, color, age, breed) {
    this.morti = morti;
}

Cat.prototype = Animal.prototype;

let cat1 = new Cat(true, "Mimi", "White", 2, "Persian");

cat1.toWash();