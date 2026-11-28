// Create a alias to user id
type UserID = {
    id: number
};

// Create a alias to user name
type UserName = {
    name: string
};

// Create a function for receive the user id and user name
function getAlias(id: UserID, name: UserName): string {
    
    // Return a phrase
    return `El usuario ${name.name} con el ID ${id.id} es desarrollador de agentes de ia`;

}

// Enter id to user id type
let userID: UserID = {
    id: 1
}

// Enter name to user name type
let userName: UserName = {
    name: "Vicente"
};

// Call the function to enter user id and user name
let user: string = getAlias(userID, userName);

// Display the user data
console.log(user);

// Check if the compiler distinguishes between the alias and original type
let id: { id: number } = userID;

// Call the function to enter new user id
user = getAlias(id, userName);

// Display the new ID for user
console.log(user);