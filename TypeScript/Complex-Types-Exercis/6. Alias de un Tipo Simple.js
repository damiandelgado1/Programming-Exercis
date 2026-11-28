"use strict";
// Create a function to receive the user id and user name
function getAlias(id, name) {
    // Return a phrase
    return `El usuario ${name.name} con el ID ${id.id} es desarrollador de agentes de ia`;
}
// Enter id to user id type
let userID = {
    id: 1
};
// Enter name to user name type
let userName = {
    name: "Vicente"
};
// Call the function to enter user id and user name
let user = getAlias(userID, userName);
// Display the user data
console.log(user);
// Check if the compiler distinguishes between the alias and original type
let id = userID;
// Call the function to enter new user id
user = getAlias(id, userName);
// Display the new ID for user
console.log(user);
