// Define the request puntuation
type Puntuation = 1 | 2 | 3 | 4 | 5;

// Create a function to receive an puntuation that alone must be 1, 2, 3, 4 or 5
function getPuntuation(puntuation: Puntuation): number {
    
    // Return an text valoration
    return puntuation
}

// Create a number
let puntuation: Puntuation = 1;

// Call the function to enter the number
let displayPuntuation: number = getPuntuation(puntuation);

// Display the puntuation
console.log(displayPuntuation);

// Test enter other number
puntuation = 6;

// Display the compiler response to the receive an puntuation of 0, 6 and decimal numbers
console.log(puntuation);