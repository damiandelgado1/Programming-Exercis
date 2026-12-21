import { useState } from "react";
import "./Click.css"

// Create a function for create a button inside of the card and a text
export function Click() {
    
    // Define the text state
    const [clicks, setClicks] = useState(0);

    // Display the button inside of the card and the text with clicks number
    return (
        <>
           <div>
                <p> Pulsaciones: {clicks} </p>

                <article className="card">
                    <button onClick={() => setClicks(clicks + 1)} className="click"> Pulsar </button>
                </article>
            </div>
        </>
    )
}