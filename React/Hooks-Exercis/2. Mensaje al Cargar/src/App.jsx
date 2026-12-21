import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component for indicate that the page has loaded
const LoadMessage = () => {

    // Define the number state
    const [counter, setCounter] = useState(0);

    // Define the effect to display a message indicating that the page has loaded
    useEffect(() => {
        console.log("La aplicacion ha cargado");
    }, []);

    // Display the number and 1 button to increase the number value
    return (
        <>
            <div>
                <p> {counter} </p>
                <button onClick={() => setCounter(counter + 1)}> + </button>
            </div>
        </>
    )
}

export default LoadMessage;