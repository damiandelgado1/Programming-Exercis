// Create a function that search user by name in the list
function getFoundUser(users: string[]): string | undefined {
    
    // Loop through the lists of user
    const user = users.find(user => user === "Mateo");
    
    // Return the user found
    return user;
}

// Create a lists of user
let usersList: string[] = ["Fernando", "Nicolas", "Juan", "Martina", "Daniela", "Pedro"];

// Call the function for enter the lists of user
let users: string | undefined = getFoundUser(usersList);

// Display the lists of user
console.log(users);