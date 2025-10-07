// JS Array Methods

const arr = [1, 2, 3, 5];

let sum = 0;
for(let i = 0; i < arr.length; i++) {
    sum = sum + arr[i]
}
console.log({sum});

let newSum = 0;
arr.forEach((el) => (newSum = newSum + el))
console.log({newSum});

// SPLICE METHOD =>

// It allows to add elements or values to an array
// It can take three parameters
// The first parameter determines where the new elements are placed
// The first parameter represents the new elements you wish to add

// If we are not adding a new element to it the second element is to just delete drom the earlier element that have been earlier declared 

const foods = ['rice', 'beans', 'yam', 'fufu'];
foods.splice(1, 0, 'Bread')

// SLICE METHOD =>

// It returns a new array thta contains element from a certain point (excluding element sat the position of the second parameter input)
// First parameter is important for where to start from
// Seond parameter is where to end but excluding the element at that index position (When not used, it slices the rest of the element)#

const male = ['John', 'Mike', 'Kunle', 'Bobby', 'Teejay', 'Sola']

const slicedEl = male.slice(1, 3)
console.log({slicedEl});

// INLUDES
// It is used to return boolean values to hek if it returns an object

const isIncludesKunle = male.includes('Kunle')
console.log({isIncludesKunle});

const isIncludesTayo = male.includes('Tayo')
console.log({isIncludesTayo});

// SORT ==>
// It is used to sort the elements of an array and returns the sorted array either in aphabetical or ascending order

male.sort()
console.log({male});

const numb = [11, 2, 4, 5, 8, 1]
const sumbed = numb.sort((a, b) => a - b)
console.log(sumbed);

// INDEXOF() ==> 
// It is used to search or find the index of the first ocurence of a specefied element in an array
// It searches through the array from the beginning to the end and returns the first occurence of a specified element
// If the element is not found, it returns -1

// It can take 2 parameters 
// The first parameter is the element you want to search
// The second parameter is at which index position you want to start


const numbers = [1, 2, 3, 6, 2, 7, 8, 12, 4, 7, 8, 3, 2, 6, 8, 9, 0, 2, 1, 0]

const foundIndex = numbers.indexOf(2)
console.log(foundIndex);

// LASTINDEXOF()

const theLastIndex = numbers.lastIndexOf(2)
// const theNewLastIndex = numb.lastIndexOf(2, theLastIndex-1)
console.log(theLastIndex);


// FOREACH ==> 

// It os pne of the most used methods
// It performs actions for each element of an array
// You can use forEach to change something, performm calculations or do other actions when you don't actually need to return the array

const players = ['Ronaldo', 'Messi', 'Okocha', 'Kanu']

// ES5 for of loop

for (const player of players) {
    // console.log(player);
}

// ES5 for loop

for (let i = 0; i < players.length; i++) {
    // console.log(players[i]);
}

// FOREACH ==> 

players.forEach((player, index, array) =>{
    // console.log(array) 
    console.log(`${player} is at index ${index}`)
})

let totalVal = 0
const txns = [42, 30, 20, 15]
txns.forEach((txn) => (totalVal = totalVal + txn))
console.log(totalVal);

// MAP Method ==> 

// It is similar to forEach ,ethod It can also accept upto three parameters
// It returns new values
// Map method will return a new array while the original one is still intact

const inventory = [
    {name: 'Rice', price: 4200},
    {name: 'Beans', price: 2500},
    {name: 'Garri', price: 500},
    {name: 'Bread', price: 600},
]

const prices = inventory.map(price => price.price)
console.log(prices);

const names = inventory.map(name => {
    return name.name
})
console.log({names});
console.log({prices});

const val = 2
let sumOfVal = 3
sumOfVal += val


// FILTER ==> 
// Filter method creates a new array filled with elements that pass a test provided by a function 


const mixedNumbers = [-1, 4, 6, 8, 9, 10, -3, -7];

const negative = mixedNumbers.filter((element) => element < 0)
console.log(negative);

const positive = mixedNumbers.filter((element) => element > 0)
console.log(positive);

const filteredPriceEl = inventory.filter((element) => element.price < 1000)
console.log({filteredPriceEl});


// FIND ==>
// It returns the first value that satisfies its condition

const firstFound = inventory.find((element) => element.price < 1000)
console.log({firstFound});

// some() method ==> 
// It checks whether at least one element passes the test implemented by the provided function
// It returns boolean value

const newArr = [1, 3, 2, 56, 6, 9];
const isExist = newArr.some((el) => el > 56)
console.log(isExist);


// every() method ==> 
// It checks if all element passes the provided test
// It returns boolean value

const isAllTrue = newArr.every((el) => el < 100)
console.log(isAllTrue);

// Reduce() method
// This iterates all the elements in an array and ompute them into a single value
// It takes two parameters
// The first parameter is the callback function ==> The first parameter contains the accumulator and current value
// The second parameter is eah element in the array

const numberArr = [2, 3, 1, 6, 8, 1, 3]

const total = numberArr.reduce((acc, val) => {
    return acc += val
}, 0)
console.log({total});

// CONCAT

const concArr = [1, 2, 3, 4, 5]
const newConc = ['Kemi', 'Shola', 'Ade']
const concatResult = concArr.concat(newConc)
console.log({concatResult});

// REVERSE

const reversedArr = numberArr.reverse()
console.log({reversedArr});

// Pass by value and referene

// pass by value => primitive data types

let x = 10;
let y = x
y += 10
console.log({x, y});
console.log(x === y);

// pass by reference => non-primitive data types

const arrVar = [1, 3, 2, 7]
const newArrVar = arrVar
newArrVar.push(20) 

console.log({newArrVar, arrVar});
console.log(arrVar === newArrVar);

const objVar = {value: 'oldObject'}
const newObjVar = {value: 'oldObject'}


let ar1 = 2
let ar2 = 2
console.log(ar1 === ar2);

let ar11 = [2]
let ar12 = [2]
console.log(ar11 === ar12);

// Shallow cloning
// with spread operator

const spreadArr = [...arrVar];
spreadArr.push(50);
console.log(arrVar);
console.log(spreadArr);


const undestructuredArr = [1, 3, 5, 0, 1, 4]

const [var1, var2, var3, zero, newOne, four] = undestructuredArr
console.log(zero);
console.log(newOne);

// Destructuring object

const undestructuredObj = {
    student1: {name: 'Rocco', gender: 'male'},
    student2: {name: 'Muby', gender: 'male'},
    student3: {name: 'Rodiyat', gender: 'female'}
}
const { student1: rocco, student3, student2, student4 = 'Not available' } = undestructuredObj
console.log({  rocco, student3, student2, student4 })



