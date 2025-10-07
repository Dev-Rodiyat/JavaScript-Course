'use strict'
console.log('Assignment');

// Basic Array Questions

// (Q1)

let arr = [1, 2, 3];
console.log(arr[1]);   //2

// (Q2)

let emptArr = []

// (Q3)

// There is no such method as arr.size in js whereas arr.length is used to calculate the number of elements in an array.


// Array Method Questions

// (Q1)

// arr.push() adds element to the end of an array but arr.unshift() adds element to the beginning of an array

// (Q2)

// By using arr.pop()

// (Q3)

const spliceArr = arr.splice(1, 2);
console.log(spliceArr);


const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]
const concatArray = arr1.concat(arr2)

console.log(concatArray);

// Iterative Method Questions

// (Q1)

// For each method is used for each of the elements in an array but map method is used to map through elements in an array

// (Q2)

const array = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const filteredArr = array.filter((num) => num % 2 === 0);

console.log(filteredArr);

// (Q3)

const reduceArr = array.reduce((acc, elem) => acc + elem, 0)
console.log(reduceArr);

// It perform the operator assigned to its avalues and also the one after the comma

// (Q4)




// Practice Exercises

// (Q1)

const numberArr = [1, 2, 3, 4, 5]
const forEachNumber = numberArr.forEach((num) => {console.log(num)})
// const mapNumber = numberArr.map((num) => {console.log(num)})

// (Q2)

const mixedArr = [1, 'one', { name: 'Rodiyat' }, [1, 2, 3], 'Five', true, undefined, 'Seven'];

const filterString = mixedArr.filter((string) => typeof string === 'string');
console.log(filterString);

// (Q3)

const addArr = numberArr.reduce((acc, el) => acc + el)
console.log(addArr);

// (Q4)

const objectArr = [
    {name: 'Rodiyat', soo: 'Kwara'},
    {name: 'OG', soo: 'Ekiti'},
    {name: 'Chapo', soo: 'Kogi'},
    {name: 'Opera', soo: 'Ekiti'},
    {name: 'Teddy', soo: 'Delta'},
    {name: 'Muby', soo: 'Borno'}
]

const mappedArr = objectArr.map((obj) => `Name: ${obj.name}`)
console.log(mappedArr);

const sooArr = objectArr.map((obj) => obj.soo)
console.log(sooArr);







// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]  //How an array is being declared
// console.log(arr);

// const indexArr = arr[4]   //5
// console.log(indexArr);

// const lenghtArr = arr.length //9
// console.log(lenghtArr);

// const dataArr = ['Rodiyat', 3, {name: 'Rodiyat'}, true, undefined];
// console.log(dataArr);

// const fruitArr = ['Banana', 'Orange', 'Apple', 'Kiwi', 'Mango']
// console.log(fruitArr);

// const pushArr = fruitArr.push('lemon');
// console.log(fruitArr);

// const popArr = fruitArr.pop()
// console.log(fruitArr);

// const shiftArr = fruitArr.shift()
// console.log(fruitArr);

// const unshiftArr = fruitArr.unshift('Watermelon');
// console.log(fruitArr);

// const spliceArr = fruitArr.splice(2, 2, 'Avacado', 'Pear', 'Grape');
// console.log(spliceArr);

// const sliceArr = fruitArr.slice(2, 5)
// console.log(sliceArr);

// const concatArr = fruitArr.concat(arr, fruitArr)
// console.log(concatArr);






