import "./TextMessages.css"

// Create a list with 4 text messages
const textMessages = ["¿Al final te quedaste con React o seguiste con Django?", "La reunion con el cliente se movio para el jueves.", "Voy llegando al gimnasio, ¿entrenamos pecho hoy?", "Sin informacion disponible"];

// Create a function to display the 4 text messages
export function TextMessages() {
    
    // Loop through with the text messages
    return textMessages.map((message) => (

        // Display the text messages
        <p key={message} className="text-message"> {message} </p>
    ));
}