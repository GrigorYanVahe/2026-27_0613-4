
// Արդյունքը ցուցադրելու ֆունկցիա

function showResult(text) {
    document.getElementById("result").innerHTML = text;
}


// 1. ՕԲՅԵԿՏԻ ՍՏԵՂԾՈՒՄ

let student = {};

document.getElementById("createObject").addEventListener("click", function() {

    let name = document.getElementById("name").value;
    let age = Number(document.getElementById("age").value);

    if (name.trim() === "" || document.getElementById("age").value === "") {
        showResult("Լրացրեք բոլոր դաշտերը։");
        return;
    }

    student = {
        name: name,
        age: age,

        info: function() {
            return "Իմ անունն է " + this.name +
                   ", իմ տարիքը՝ " + this.age;
        }
    };

    showResult(
        "Օբյեկտը ստեղծվեց։" +
        "<br>Անուն՝ " + student.name +
        "<br>Տարիք՝ " + student.age +
        "<br>" + student.info()
    );

});


// 2. CONSTRUCTOR (ԿԱՌՈՒՑԻՉ)

function Student(name, age, group) {

    this.name = name;
    this.age = age;
    this.group = group;

    // Getter
    this.getInfo = function() {
        return this.name + " - " + this.group;
    };

    // Setter և Getter
    Object.defineProperty(this, "studentName", {

        get: function() {
            return this.name;
        },

        set: function(newName) {
            if (newName.trim() !== "") {
                this.name = newName;
            }
        }

    });

}


let currentStudent = null;


document.getElementById("createStudent").addEventListener("click", function() {

    let name = document.getElementById("studentName").value.trim();
    let age = Number(document.getElementById("studentAge").value);
    let group = document.getElementById("studentGroup").value.trim();

    if (name === "" ||
        document.getElementById("studentAge").value === "" ||
        group === "") {

        showResult("Լրացրեք բոլոր դաշտերը։");
        return;
    }

    if (!Number.isInteger(age) || age < 1) {
        showResult("Մուտքագրեք ճիշտ տարիք։");
        return;
    }

    currentStudent = new Student(name, age, group);

    showResult(
        "Ուսանողը ստեղծվեց։" +
        "<br>Անուն՝ " + currentStudent.name +
        "<br>Տարիք՝ " + currentStudent.age +
        "<br>Խումբ՝ " + currentStudent.group
    );

});


// 3. ՄԵԹՈԴՆԵՐ, GETTER ԵՎ SETTER


document.getElementById("showMethod").addEventListener("click", function() {

    if (currentStudent === null) {
        showResult("Նախ ստեղծեք ուսանող։");
        return;
    }

    showResult(
        "Մեթոդի արդյունքը՝ " + currentStudent.getInfo()
    );

});


document.getElementById("changeName").addEventListener("click", function() {

    if (currentStudent === null) {
        showResult("Նախ ստեղծեք ուսանող։");
        return;
    }

    let newName = prompt("Մուտքագրեք նոր անունը։");

    if (newName === null || newName.trim() === "") {
        showResult("Անունը չի փոխվել։");
        return;
    }

    currentStudent.studentName = newName;

    showResult(
        "Անունը փոխվեց։" +
        "<br>Նոր անուն՝ " + currentStudent.studentName
    );

});


document.getElementById("showGetter").addEventListener("click", function() {

    if (currentStudent === null) {
        showResult("Նախ ստեղծեք ուսանող։");
        return;
    }

    showResult(
        "Getter-ի միջոցով ստացված անունը՝ " +
        currentStudent.studentName
    );

});


// 4. PROTOTYPE


Student.prototype.showGroup = function() {

    return "Ուսանողի խումբը՝ " + this.group;

};


document.getElementById("addPrototype").addEventListener("click", function() {

    if (currentStudent === null) {
        showResult("Նախ ստեղծեք ուսանող։");
        return;
    }

    showResult(
        "Prototype-ի միջոցով ավելացվել է showGroup մեթոդը։"
    );

});


document.getElementById("usePrototype").addEventListener("click", function() {

    if (currentStudent === null) {
        showResult("Նախ ստեղծեք ուսանող։");
        return;
    }

    showResult(currentStudent.showGroup());

});


// 5. JSON-Ի ՀԵՏ ԱՇԽԱՏԱՆՔ


let savedJSON = "";


document.getElementById("convertJSON").addEventListener("click", function() {

    if (currentStudent === null) {
        showResult("Նախ ստեղծեք ուսանող։");
        return;
    }

    // Օբյեկտը դարձնում ենք JSON տեքստ

    savedJSON = JSON.stringify(currentStudent, null, 4);

    showResult(
        "Օբյեկտը դարձավ JSON։" +
        "<br><pre>" + savedJSON + "</pre>"
    );

});


document.getElementById("readJSON").addEventListener("click", function() {

    if (savedJSON === "") {
        showResult("Նախ փոխարկեք օբյեկտը JSON-ի։");
        return;
    }

    // JSON-ը դարձնում ենք JavaScript օբյեկտ

    let data = JSON.parse(savedJSON);

    showResult(
        "JSON տվյալները հաջողությամբ կարդացվեցին։" +
        "<br>Անուն՝ " + data.name +
        "<br>Տարիք՝ " + data.age +
        "<br>Խումբ՝ " + data.group
    );

});
