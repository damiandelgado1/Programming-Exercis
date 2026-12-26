"use strict";
// Create an variable
let options;
// Create a function to receive a options object with a theme
function getOptions(theme, letterSize) {
    // Return the theme and letter size enter
    return { theme, letterSize };
}
// Create a theme
let theme = "oscuro";
// Create a letter size
let letterSize = "grande";
// Call the function to enter the options values
let optionsSelect = getOptions(theme, letterSize);
// Display the theme and letter size select
console.log(optionsSelect);
// Call the function to enter the options values from exist variable
options = getOptions(theme, letterSize);
// Display the values options
console.log(options);
