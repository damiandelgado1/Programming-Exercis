import './Products.css'

// Create a list with three products that has: the product name, price and category
const listProducts = [
    {name: "Rolex Submarine", price: 10.050, category: "Reloj de Lujo"},
    {name: "Porsche 911 GT3 RS", price: 250.000, category: "Hiperdeportivo"},
    {name: "Pagani Huayra", price: 219.000, category: "Hiperdeportivo"}
]

// Create a function to display products
export function Products() {
    
    // Loop through the three products
    return listProducts.map(product => (
        
        // Display the card with data of each one product
        <article key={product} className="product">
            <h1 className="product-name"> {product.name} </h1>
            <p className="product-price"> {product.price} </p>
            <p className="product-category"> {product.category} </p>
        </article>
    ));
}