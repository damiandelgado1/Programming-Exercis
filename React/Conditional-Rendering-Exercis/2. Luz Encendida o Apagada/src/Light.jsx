import { useState } from "react"
import "./Light.css"

// Create a function for check the light state
function LightState({ light }) {
    
    // If the light state is on
    if (light) {
        
        // Display a text indicate that the light it is on
        return <p> Encendida </p>;
        
    // If the light state is off
    } else {
        
        // Display a text indicate that the light it is off
        return <p> Apagada </p>;
    }
}

// Create a function for display a square with a below text
export function Light() {
    
    // Define the light state
    const [light, setLight] = useState("grey");

    // Define the text state
    const [text, setText] = useState("");
    
    // Display the square with the below text
    return (
        <>
            <div className="light" style={{ backgroundColor: light }}></div>
            <p> { text } </p>
            <button onClick={() => { setText("Encendida"); setLight("yellow") }}> Encender </button>
            <button onClick={() => { setText("Apagada"); setLight("grey") }}> Apagar </button>
            
            { LightState }
        </>
    )
}