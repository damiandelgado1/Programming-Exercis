// Define a interface for describe a functions that receive a text
interface Validators {
    email: string,
    password: string
}

// Create a function for check the logic functions fulfilled the validators
function checkValidators(validators: Validators): Boolean[] {
    
    // Create a list to storage the validators
    const validations: Boolean[] = [];
    
    // If the email and password is valid
    if (typeof validators.email === "string" && typeof validators.password === "string") {
        
        // Convert the validators in boolean data
        const email: Boolean = Boolean(validators.email);
        const password: Boolean = Boolean(validators.password);

        // Save in the list
        validations.push(email, password);

        // Indicate the data is valid
        console.log("El email y la password son validos");

    // If the email and password is not valid
    } else {

        // Indicate the data is not valid
        console.log("El email y la password no son validos");
        
    }

    return validations;
}

// Call the function to enter values for validators
let inputValidators: Boolean[] = checkValidators({ email: "usuario@gmail.com", password: "usuario123" });

// Display the validation
console.log(inputValidators);