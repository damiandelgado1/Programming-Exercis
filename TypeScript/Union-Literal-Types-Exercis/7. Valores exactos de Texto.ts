// Define the product state
type State = "pendiente" | "enviado" | "entregado";

// Define the data product
type Product = [string, State];

// Create a function that receive a delivery state that alone could be "pendiente", "enviado" or "entregado"
function getProductState(product: Product): State {
    
    // Return a message to each one
    return product[1];
}

// Create a product with pending state
let product: Product = ["Tablet", "pendiente"];

// Call the function to enter a product
let productState: State = getProductState(product);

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