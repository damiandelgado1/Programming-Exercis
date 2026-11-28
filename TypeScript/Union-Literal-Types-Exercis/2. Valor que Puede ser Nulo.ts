// Create a function for receive a user name that can be string or null
function userGreeting(user: string | null): string | null {
    
    // If the user name is string
    if (user !== null) {
        
        // Create a greeting to greeting to the user
        const greeting: string = `Hola ${user}`;

        // Return the greeting to the user with their name
        return greeting;

    // If the user name is null
    } else {

        // Return the greeting as invited
        return "Hola invitado";
    
    }
}

// Create a user name
let user: string | null = "Tomas";

// Call the function for enter the user name
let greeting: string | null = userGreeting(user);

// Display the greeting to the user
console.log(greeting);

// Assign null value to the user name
user = null;

// Call the function to the enter user name with null value
greeting = userGreeting(user);

// Display the greeting in invited mode
console.log(greeting);

// Check that error show compiler if again use the name without check tha exit
console.log(user.toUpperCase);