import "./Product.css"

// Create a function for view the product stock
function ProductStock({ stock }) {
    
    // If the product stock is 0
    if (stock === 0) {
        
        // Display a message indicate that the product is out stock
        return <p className="sold-out-product"> Agotado </p>
        
    // If the product stock is major to 0
    } else {

        // Display a message indicate that the product is availability
        return <p className="availability-product"> Disponible </p>
    }
}    

// Create a function for display the product
export function ProductState() {
    
    // Define the product stock
    const stock = 5;
    
    // Display the product with a message
    return (
        <>
            <div>
                <article>
                    <h1> Iphone 17 Pro </h1>
                </article>
            </div>

            <ProductStock stock={stock} />
        </>
    )
}