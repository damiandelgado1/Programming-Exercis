"use strict";
// Create a function for receive each one
function getAliasValues(size, number) {
    // Return the values of the alias
    return `Tamaño: ${size}, Numero: ${number}`;
}
// Indicate a value of the sizes alias
let size = "pequeño";
// Indicate a value of the numbers alias
let number = 1;
// Call the function to enter the sizes and numbers of the alias
let aliasValues = getAliasValues(size, number);
// Display the values
console.log(aliasValues);
// Enter a size value different to the allows in the size alias
size = "muy grande";
// Enter a number value different to the allows in the number alias
number = 7;
// Enter the new values to the function
aliasValues = getAliasValues(size, number);
// Check the compiler reject any another value
console.log(aliasValues);
