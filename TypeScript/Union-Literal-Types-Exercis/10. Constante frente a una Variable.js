"use strict";
// Define an constant and an variable with same text
const firstText = "palabra";
let secondText = "texto";
// Display the type of each one
console.log(typeof (firstText));
console.log(typeof (secondText));
// Create a function to enter the two texts
function allowAloneText(text) {
    // Return the obtain result
    return text;
}
// Call the function to enter the 2 text
let enterFirstText = firstText;
// Call the function to enter the allow text
let displayFirstText = allowAloneText(enterFirstText);
// Display the result return of the function
console.log(displayFirstText);
// Call the function to enter the allow text
let enterSecondText = secondText;
// Display the result return of the function
console.log(enterSecondText);
