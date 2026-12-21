import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import React from "react"
import { Helmet } from 'react-helmet'
import './App.css'

// Define a component to display the number of clicks in the page title
const Clicks = () => {

    // Define the clicks state
    const [clicks, setClicks] = useState(0);

    // Define the effect to display the number of clicks in the page title
    useEffect(() => {
        document.title = `Pulsaciones: ${clicks}`;
    }, [clicks]);

    // Display 1 button to increase the number of clicks in the page title
    return (
        <>
            <div>
                <button onClick={() => setClicks(clicks + 1)}> + </button>
            </div>
        </>
    )
}

export default Clicks;