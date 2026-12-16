// Create a function for indicate if a product that in offer or not
function ProductOffer({ offer }) {
    
    // If the product that in offer
    if (offer) {
        
        // Display the product name together with "Offer" tag
        return <p> Esta en oferta </p>;
    
    // If the product that not in offer
    } else {

        // Display alone the product name
        return null;
    }
}    

// Create a function for display an product card
export function Product() {
    
    // Define the product offer
    const offer = true;

    // Display the product name with their price and if has offer or not
    return (
        <>
            <div>
                <article>
                    <h1> Sharkhead Cap </h1>
                    <p> $26 </p>
                    <p> { offer } </p>
                </article>
                
            </div>
            
            < ProductOffer offer={offer} />
        </>
    )
}