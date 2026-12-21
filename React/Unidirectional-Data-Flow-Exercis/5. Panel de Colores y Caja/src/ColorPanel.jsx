import { useState } from "react";
import "./Box.css"

// Create a function for create a colors panel, an box and a text
export function Box() {
    
    // Define the box state
    const [box, setBox] = useState("white");

    // Define the text state
    const [color, setColor] = useState("ninguno");

    // Display the colors panel, an box and the text that show the last select color
    return (
        <>
            <div>
                <div className="box" style={{ backgroundColor: box }}></div>
                <p> { color } </p>

                <div>
                    <button onClick={() => { setBox("red"), setColor("red") }}> Rojo </button>
                    <button onClick={() => { setBox("blue"), setColor("blue") }}> Azul </button>
                </div>
            </div>
        </>
    )
}