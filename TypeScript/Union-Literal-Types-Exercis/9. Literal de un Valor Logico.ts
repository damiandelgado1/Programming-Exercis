// Create a object where the "success" property have always "true" value and other where always is "false" value
interface successFirst {
    first: firstSuccess
};

interface successSecond {
    second: secondSuccess
}

type firstSuccess = true;

type secondSuccess = false;

// Assign the "true" value to the first "success" property
let firstSuccessProperty: firstSuccess = true;

// Assign the "false" value to the second "success" property
let secondSuccessProperty: secondSuccess = false;

// Display the assigns values to the "success" properties
console.log(firstSuccessProperty);
console.log(secondSuccessProperty);

// Test to the enter other value to the first success property
firstSuccessProperty = false;

// Display the different value assign to the first success property
console.log(firstSuccessProperty);

// Test to the enter other value to the second success property
secondSuccessProperty = true;

// Display the different value assign to the second success property
console.log(secondSuccessProperty);