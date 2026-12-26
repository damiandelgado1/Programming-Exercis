// Define the options object
interface options {
    theme: string,
    letterSize: string
}

// Create an variable
let options: string;

// Define a theme
type Theme = "claro" | "oscuro";

// Define a letter size
type letterSize = "pequeño" | "mediano" | "grande";

// Create a function to receive a options object with a theme
function getOptions(theme: Theme, letterSize: letterSize): options {

    // Return the theme and letter size enter
    return { theme, letterSize }
}

// Create a theme
let theme: Theme = "oscuro";

// Create a letter size
let letterSize: letterSize = "grande";

// Call the function to enter the options values
let optionsSelect: options = getOptions(theme, letterSize);

// Display the theme and letter size select
console.log(optionsSelect);

// Call the function to enter the options values from exist variable
options = getOptions(theme, letterSize);

// Display the values options
console.log(options);