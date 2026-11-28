"use strict";
// Create a function for receive the alias value
function getAliasValueDelivery(delivery) {
    // If the alias value enter is a string
    if (typeof delivery === "string") {
        // Create a message for the string value
        const message = `El identificador del Samsung Galaxy S24 es ${delivery}`;
        // Return the message
        return message;
        // If the alias value enter is a number
    }
    else {
        // Create a message for the number value
        const message = `El identificador del Samsung Galaxy S24 es ${delivery}`;
        // Return the message
        return message;
    }
}
// Enter the value as string type to the alias
let deliveryID = "SM-S921";
// Call the function for enter the alias values
let delivery = getAliasValueDelivery(deliveryID);
// Display the alias values
console.log(delivery);
// Enter the value as number type to the alias
deliveryID = 921;
// Call the function for enter
delivery = getAliasValueDelivery(deliveryID);
// Display the value as number type of the alias
console.log(delivery);
// Enter the id value as number type
delivery = 921;
// Check the properties allow the editor before check their type
console.log(delivery.toString);
