import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component for display the counter that increases or decreases
const Counter = () => {

    // Define the counter value
    const [counter, setCounter] = useState(0);

    // Display the counter value, 1 button to increases the counter value, 1 button to decreases the counter value and 1 button to restart the counter value
    return (
        <div>
            <p> Contador: { counter } </p>
            <button onClick={() => setCounter(counter + 1)}> + </button>
            <button onClick={() => setCounter(counter - 1)}> - </button>
            <br/>
            <button onClick={() => setCounter(0)}> Reiniciar </button>
        </div>
    )
}

export default Counter;