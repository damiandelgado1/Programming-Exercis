// Define a allow text
type allowText = "palabra";

// Define an constant and an variable with same text
const firstText: allowText = "palabra";

let secondText: string = "texto";

// Display the type of each one
console.log(typeof(firstText));
console.log(typeof(secondText));

// Create a function to enter the two texts
function allowAloneText(text: allowText): string {

    // Return the obtain result
    return text;
}

// Call the function to enter the 2 text
let enterFirstText: allowText = firstText;

// Call the function to enter the allow text
let displayFirstText: string = allowAloneText(enterFirstText);

// Display the result return of the function
console.log(displayFirstText);

// Call the function to enter the allow text
let enterSecondText: allowText = secondText;

// Display the result return of the function
console.log(enterSecondText);