import "./Prices.css"

// Create a list with 4 originals prices and a optional discount percentage
const prices = [
    [20.00, 0.10],
    [23.00],
    [25.00, 0.15],
    [18.00, 0.20]
];

// Create a function for display the 4 originals prices with the optional discount percentage
export function Prices() {
    
    // Loop through the list with the 4 originals prices and the optional discount percentage
    return prices.map((price) => (

        // Display the original price and the optional discount percentage
        <p key={price} className="prices"> { price[0] } { price[1] } </p>
    ));
}