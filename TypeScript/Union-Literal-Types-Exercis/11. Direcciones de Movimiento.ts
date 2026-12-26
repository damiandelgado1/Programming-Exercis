// Define the X and Y value
interface directionOffsets {
    directionX: number,
    directionY: number
}

// Define the allow address
type Direction = "arriba" | "abajo" | "izquierda" | "derecha";

// Create a function that receive an address ("arriba", "abajo", "izquierda", "derecha")
function getDirectionResult(direction: Direction): directionOffsets {

    // Check the enter direction to return the x and y direction values
    switch (direction) {
        case "arriba":
            return { directionX: 0, directionY: -1 };
        case "abajo":
            return { directionX: 0, directionY: 1 };
        case "izquierda":
            return { directionX: -1, directionY: 0 };
        case "derecha":
            return { directionX: 1, directionY: 0 };
    }
}

// Create an address
let direction: Direction = "derecha";

// Call the function to enter an address
let directionResult = getDirectionResult(direction);

// Display the address result
console.log(directionResult);

// Test enter an incorrect address
let directionAddress: Direction = "centro";

// Call the function to enter the incorrect address
directionResult = getDirectionResult(directionAddress);

// Display the address result
console.log(directionResult);