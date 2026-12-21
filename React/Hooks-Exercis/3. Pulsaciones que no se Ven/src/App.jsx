import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component to display the number of clicks in the console
const ClicksNumber = () => {

    // Define the clicks state
    const [counter, setCounter] = useState(0);

    // Define the effect to display the numbers of clicks in the console
    useEffect(() => {
        console.clear();
        console.log(`Pulsaciones: ${counter}`)
    }, [counter]);

    // Display 1 button to increase the number of clicks
    return (
        <>
            <div>
                <button onClick={() => setCounter(counter + 1)}> + </button>
            </div>
        </>
    )
}

export default ClicksNumber;