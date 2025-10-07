// console.log('Revision Time');

// (Q1)

let x = 5;
let y = 10;

console.log(x + y);     //15

// (Q2)

console.log(typeof 'Hello, World!');   //string

// (Q3)

// Write a function named greet that takes a name as an argument and returns a greeting string.

const greet = () => {
    return 'Bonjour'
}
const greeting = greet();
console.log(greeting);


// (Q4)

let score = 85;

if (score >= 90) {
    console.log('A');
} else if (score >= 80) {
    console.log('B');         // B
} else {
    console.log('C');
}

// (Q5)

for (let i = 1; i < 6; i++) {
    console.log(i);
}


// (Q6)

const fruit = ['Apple', 'Banana', 'Cherry']
console.log(fruit[0]);


// (Q7)

const person = {
    name: 'John',
    age: 30,
    city: 'New York'
}
console.log(person.age);

// (Q8)

let str = 'Hello'
console.log(str.toLowerCase());   // hello

// (Q9)

fruit.push('Orange');
console.log(fruit);


// (Q10)

// The addEventListener which is an event handling property is used to handle event to be performed

document.addEventListener('DOMContentLoaded', function() {
    const clickButton = document.getElementById('clickBtn');

    clickButton.addEventListener('click', function(e) {
        e.preventDefault();
        setTimeout(() => {
            const newElement = document.createElement('h1');
            newElement.textContent = 'Good morning';
            console.log(newElement);
            document.body.appendChild(newElement);
        }, 1000);
    });
});

const myName = 'Rodiyat'
console.log(`Hello ${myName}!`);

const addNumbers = (a, b) => {
    return a + b
}
console.log(addNumbers(5, 4));


// const displayButton = document.querySelector('.displayBtn');

// displayButton.addEventListener('click', function (e) {
//     e.preventDefault();
//     alert('Button Clicked!')
// })

for (let i = 1; i < 11; i++) {
    console.log(i);
}



const demo = document.getElementById('demo');

demo.addEventListener('click', function() {
    alert('Hey famz')
})









