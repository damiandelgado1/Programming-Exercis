// Create an alias that only allows the values "pequeño", "mediano" and "grande"
type Sizes = "pequeño" | "mediano" | "grande";

// Create a alias only allows the 1, 2, 3, 4 and 5 numbers
type Numbers = 1 | 2 | 3 | 4 | 5;

// Create a function for receive each one
function getAliasValues(size: Sizes, number: Numbers): string {

    // Return the values of the alias
    return `Tamaño: ${size}, Numero: ${number}`;
}

// Indicate a value of the sizes alias
let size: Sizes = "pequeño";

// Indicate a value of the numbers alias
let number: Numbers = 1;

// Call the function to enter the sizes and numbers of the alias
let aliasValues: string = getAliasValues(size, number);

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