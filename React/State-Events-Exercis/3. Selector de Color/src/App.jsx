import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import './BigBox.css'

// Define a component for display an big box with 3 buttons
const BigBox = () => {

    // Define the big box state
    const [box, setBox] = useState("white");

    // Display the big box with the 3 buttons for change their color according to the clicked button
    return (
        <div>
            <div className="big-box" style={{ backgroundColor: box }}></div>
            <button onClick={() => setBox("red")}> Rojo </button>
            <button onClick={() => setBox("green")}> Verde </button>
            <button onClick={() => setBox("blue")}> Azul </button>
        </div>
    )
}

export default BigBox;