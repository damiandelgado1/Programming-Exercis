// Create a list with numbers and texts
type elements = number | string;

const elementsList: elements[] = [2, 3, 4, "palabra", "celular", 8, 4, "naranja"];

// Loop through each element of the lists
for (let element of elementsList) {
    
    // Display each element according type
    console.log(element);
}

// Check the list not allow append boolean value
elementsList.push(true);

// Display the result in console
console.log(elementsList);