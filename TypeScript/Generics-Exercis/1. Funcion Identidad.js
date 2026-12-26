"use strict";
// Create a function that receive a any type value
function getAnyTypeValue(anyTypeValue) {
    // Store the any type value in an variable
    const value = anyTypeValue;
    // Display the value with corect type
    console.log(typeof (value));
    // Return the value without modifying it
    return value;
}
// Create a value with string type
let stringValue = "nombre";
// Call the function to enter the string type value
let stringTypeValue = getAnyTypeValue(stringValue);
// Display the number type value
console.log(stringTypeValue);
// Create a value with number type
let numberValue = 1;
// Call the function to enter the number type value
let numberTypeValue = getAnyTypeValue(numberValue);
// Display the number type value
console.log(numberTypeValue);
// Create a value with object type
let objectValue = { brand: "Pagani", model: "Huayra" };
// Call the function to enter the object type value
let objectTypeValue = getAnyTypeValue(objectValue);
// Display the object type value
console.log(objectTypeValue);
