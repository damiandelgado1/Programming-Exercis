import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import './GreySquare.css'

// Define a component for display a grey square and a text below of the square
const GreySquare = () => {

    // Define the square state
    const [square, setSquare] = useState("grey");

    // Define the text state
    const [text, setText] = useState("El raton esta fuera");

    // Display the grey square and a below text of the square
    return (
        <div>
            <div className="grey-square" style={{ backgroundColor: square }} onMouseEnter={() => { setSquare("blue"); setText("El raton esta dentro")}} onMouseLeave={() => { setSquare("grey"); setText("El raton esta fuera"); }}></div>
            
            <p> {text} </p>
        </div>
    )
}

export default GreySquare;