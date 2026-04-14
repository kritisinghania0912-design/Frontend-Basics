// function checkPrime(num){
// if (num == 1){
//     return 'Not Prime';
// }
//     for (let i=2; i<num; i++){
//         let remainder = (num%i);
//         if (remainder == 0){
//             return 'Not Prime';
//         }
//     }
//     return 'Prime';
// }
// console.log(checkPrime(1));

// function factorial(num){
//     let facto = 1;
//     for(let i=1; i<=num; i++){
//         facto = facto * i;
//     }
//     return facto;
// }
// console.log(factorial(6));


// const myMap = new Map();
// myMap.set(9213830992, 'Mohit');
// myMap.set(9006256367, 'Kriti');
// myMap.set(9205930503, 'Mumma');
// myMap.set(3.14, 'Pie');
// myMap.set(6.23e23, 'AvogadroNumber')
// myMap.set('Pikachu', 'Ash\'s first pokemon');

// console.log(myMap);
// console.log(myMap.size);
// console.log(myMap.has(3.14));
// console.log(myMap.get(3.14));
// console.log(myMap.has('9213830992'));
// console.log(myMap.get('9213830992'));

// myMap.delete(9213830992);

// for (let [key, value] of myMap.entries()) {
//     console.log(key, value);
// }

// for (let key of myMap.keys()) {
//     console.log(key);
// }

// for (let value of myMap.values()) {
//     console.log(value);
// }

// myMap.clear();

// const arr = [13, -2, 5, 2334, 100, 0, 11];
// const square = arr.map((item) => {
//     return item * item;
// });

// console.log(square);

// const fName = "Mohit_Sharma!@34";

// const removeSpecialChars = [...fName].map((ch) => {
//     if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z')) {
//         return ch;
//     } else {
//         return ' ';
//     }
// });

// console.log(removeSpecialChars);

// function fullName({fName, lName}) {
//     return fName + lName;
// }

// console.log(fullName({fName: "Mohit", lName: "SHarma"}));

class Book {
    constructor(pageCount, author, year) {
        this._pageCount =pageCount;
        this._author = author;
        this._year = year;
    }
}

class FictionBook extends Book {
    constructor(pageCount, author, year, genre) {
        super(pageCount, author, year);
        this._genre = genre;
    }

    printBookMetadata() {
        return [this._pageCount, this._author, this._year, this._genre];
    }

    // set author(auth) {
    //     this._author = auth;
    // }

    // get author() {
    //     return this._author;
    // }
}

const fic = new FictionBook(1200, "Abcd", 2002, "Horror");
console.log(fic.printBookMetadata());
// fic.author = "Chameli";
// console.log(fic.author);

// const car = {
//     year: 2022,
//     model: "Awesome",
//     company: "TATA",
//     age: function () {
//         const currDate = new Date();
//         return currDate.getFullYear() - this.year;
//     },
// }

// console.log(car.age());
// console.log(car.company);