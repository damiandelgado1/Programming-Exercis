// Create a object of the product
interface Product {
    name: string,
    price: string | number
};

// Create a function to receive that product
function getPriceProduct(product: Product): number {

    // Store final price in number format
    const finalNumberPrice: number = Number(product.price);

    // Display the final price as number
    console.log(finalNumberPrice);

    // Return final price as number
    return finalNumberPrice;
}

// Create a function to receive that product
function getPriceString(product: Product): string {

    // Store final price in string format
    const finalStringPrice: string = String(product.price);

    // Display the final price as string
    console.log(finalStringPrice);
    
    // Return final price as string
    return finalStringPrice;
}

// Create a first product
let product: Product = { name: "Lamborghini Huracan", price: 20.00 };

// Call the function to enter the product with price in number format
let displayProduct: number | string = getPriceProduct(product);

// Display the product price in number format
console.log(displayProduct);

// Create a second product
product = { name: "Notebook HP Omnibook 5", price: "gratis" };

// Call the function to enter the product with price in string format
displayProduct = getPriceString(product);

// Display the product price in string format
console.log(displayProduct);