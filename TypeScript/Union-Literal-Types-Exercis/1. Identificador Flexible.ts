// Create a function for receive a identifier
function getIdentifier(id: string | number): string | number {

    // Return a message to include
    return id;
}

// Define the value of the identifier
let identifier: string | number = 2;

// Call the function for enter id
let id: string | number = getIdentifier(identifier);

// Display the message with identifier
console.log(id);

// Assing value string type to the identifier
identifier = "123456789";

// Call the function for enter the identifier value string
id = getIdentifier(identifier);

// Display the properties can use in the identifier
console.log(id.valueOf());

// Display the new value of the identifier
console.log(id);

// Assing other type value to the identifier
identifier = true;

// Call the function for enter the identifier other type value
id = getIdentifier(identifier);

// Check the compiler reject values others types
console.log(id);