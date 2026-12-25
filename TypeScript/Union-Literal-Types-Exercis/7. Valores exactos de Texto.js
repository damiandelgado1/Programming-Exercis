"use strict";
// Create a function that receive a delivery state that alone could be "pendiente", "enviado" or "entregado"
function getProductState(product) {
    // Return a message to each one
    return product[1];
}
// Create a product with pending state
let product = ["Tablet", "pendiente"];
// Call the function to enter a product
let productState = getProductState(product);
// Display the pending state product
console.log(productState);
// Assing the send state to the product
productState = "enviado";
// Display the send state product
console.log(productState);
// Assing the delivered state to the product
productState = "entregado";
// Display the delivered state product
console.log(productState);
// Test a product with pending state
productState = "cancelado";
// Display the pending state product
console.log(productState);
