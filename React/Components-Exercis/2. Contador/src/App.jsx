import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Query the button to increases counter and decreases counter
let increasesButton = document.querySelector(".botonAumentar");
let decreasesButton = document.querySelector(".botonDisminuir");
let counterValue = document.querySelector(".counterValue");

// Define the counter
let counter = 0;

function Counter() {
  
    // Listen for the clic event to clic the counter increases button
    increasesButton.addEventListener("click", (event) => {

        // Increases the counter value
        counter++;

        // Display the counter value in the page
        counterValue.textContent = `${counter}`;
    });

    // Listen for the clic event to clic the counter decreases button
    decreasesButton.addEventListener("click", (event) => {
    
        // Decreases the counter value
        counter--;

        // If the counter arrives to 0
        if (counter === 0) {
            
            // Display that can't decreases more the counter
            alert("El contador no se puede disminuir mas");
        }
    });
      
    return (
        <>
            <div>
                <p> { counterValue.textContent = `${counter}` } </p>

                <button type="submit" className="botonAumentar"> + </button>
                <button type="submit" className="botonDisminuir"> - </button>
            </div>
        </>
    );
}

export default Counter;