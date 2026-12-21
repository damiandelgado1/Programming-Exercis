import { useState } from "react";

// Create a function for create an text field and 3 zones
export function Zones() {
    
    // Define the text field state
    const [textField, setTextField] = useState("");
    
    // Display the text field and the 3 zones that show enter name person
    return (
        <>
            <div>
                <header>
                    <input type="text" value={textField} onChange={(event) => setTextField(event.target.value)} />
                    <h1> Hola, { textField } </h1>
                </header>

                <nav>
                    <p> Sesion de {textField} </p>
                </nav>

                <footer>
                    <p> © {textField} </p>
                </footer>
            </div>
        </>
    )
}