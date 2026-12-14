let student = {
    name: "Aram",
    age: 20,

    showInfo: function() {
        return this.name + " - " + this.age;
    }
};

function createObject() {
    document.getElementById("result").innerHTML =
        student.showInfo();
}


function Person(name, age) {
    this.name = name;
    this.age = age;

    this.showInfo = function() {
        return this.name + " - " + this.age;
    };
}

function createConstructor() {
    let person = new Person("Aram", 20);

    document.getElementById("result").innerHTML =
        person.showInfo();
}


let user = {
    name: "Aram",

    get getName() {
        return this.name;
    },

    set setName(newName) {
        this.name = newName;
    }
};

function useGetterSetter() {
    user.setName = "Karen";

    document.getElementById("result").innerHTML =
        user.getName;
}



Person.prototype.sayHello = function() {
    return "Hello " + this.name;
};

function usePrototype() {
    let person = new Person("Aram", 20);

    document.getElementById("result").innerHTML =
        person.sayHello();
}


function useJSON() {

    let data = {
        name: "Aram",
        age: 20
    };

    let json = JSON.stringify(data);


    let newData = JSON.parse(json);

    document.getElementById("result").innerHTML =
        "Անուն: " + newData.name +
        "<br>Տարիք: " + newData.age;
}
