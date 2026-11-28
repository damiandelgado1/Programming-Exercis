"use strict";
// Create a function for recevie one of the functions
function getReturnNumber(returnNumber) {
    // Create a list number
    let listNumber = [1, 2, 3, 4, 5];
    // Save the number in the list of number
    listNumber.push(returnNumber);
    // Return the list of number
    return listNumber;
}
// Call the function that receive a number to the return other number alias
let enterNumber = (number) => {
    return number * 2;
};
// Create multiple values that satisfy the function type
let firstNumber = enterNumber(2);
let secondNumber = enterNumber(4);
let thirdNumber = enterNumber(6);
let fourthNumber = enterNumber(8);
let fifthNumber = enterNumber(10);
// Display the multiple functions number
console.log(firstNumber);
console.log(secondNumber);
console.log(thirdNumber);
console.log(fourthNumber);
console.log(fifthNumber);
// Call the function for enter a function that fulfill it
let returnNumber = getReturnNumber(secondNumber);
// Display the list of number
console.log(returnNumber);
