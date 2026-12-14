class Vehicle {

    constructor(brand, color, year, type){
        this._brand = brand
        this._color = color
        this._year = year
        this._type = type
    }

    drive() {
        alert("superclass drive func call")
    }
    toRepair(){
        alert("Who is repairing?")
    }
    setBrand(brand){
        this._brand = brand
    }
    getBrand(){
        return this._brand
    }
}

let car = new Vehicle("Toyota", "Black", 2018, "Sedan")

car.setBrand("Honda")
console.log(car.getBrand());

function Bike(hasPedals, brand, color, year, type){
    this.hasPedals = hasPedals
}

Bike.prototype = Vehicle.prototype

let bike1 = new Bike(true, "Giant", "red", 2022, "Mountain")

bike1.toRepair()