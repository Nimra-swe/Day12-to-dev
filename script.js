                          //    For Loop
// Task 1: For Loop
// Write a program that prints numbers from 1 to 10 using a for loop.

for (let i = 0; i <= 10; i++) {
  console.log(i);
}

// Question: Print the multiplication table of 5 using a for loop.

for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}
                              // Task 2: For...of Loop
// You have an array:
// let fruits = ["Apple", "Banana", "Mango", "Orange"];
let fruits = ["Apple", "Banana", "Mango", "Orange"];

for (let fruit of fruits) {
  console.log(fruit);
}
// Question: You have an array of numbers:
// let numbers = [2, 4, 6, 8];
// Use for...of to print the square of each number.
let nums = [2, 4, 6, 8];
for (let num of nums){
    console.log(nums);
}

                           // Task 3: map()
// You have an array of numbers:
// let numbers = [2, 4, 6, 8, 10];
// Use the map() method to create a new array where each number is doubled.
let numbers = [2, 4, 6, 8 ,10];
let doubled = numbers.map(num => (num * 2));
console.log(doubled); 

// Question: You have an array of names:
// let names = ["nimra", "saad", "ali"];
// Use map() to capitalize the first letter of each name.
let names = ["nimra", "saad", "ali"];
let capitalizedNames = names.map(name => {
  return name.charAt(0).toUpperCase() + name.slice(1);
});
console.log(capitalizedNames);
                      // Task 4: filter()
// You have an array of ages:
// let ages = [12, 18, 22, 15, 30, 10, 25];
// Use the filter() method to get a new array that only contains ages greater than or equal to 18.
let ages = [12, 18, 22, 15, 30, 10, 25];
let adults = ages.filter(age => (age >= 18));
console.log(adults);

// Question: You have an array of numbers:
// let numbers = [10, 15, 20, 25, 30];
// Use filter() to create a new array of only even numbers.
let number = [10, 15, 20, 25, 30];
let res = number.filter(number => (number %2 ===0));
console.log(res);

// Question: You have an array of ages:
// let ages = [12, 18, 22, 16, 25];
// Use filter() to return only the ages that are 18 or older.
let age = [12, 18, 22, 16, 25];
let rep = age.filter(age => (age <=18));
console.log(rep);