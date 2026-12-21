import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import './Visors.css'
import { Visor } from "./Visors"

// Define a component for display 2 visors and 1 button
function Visors({ visor }) {

    // Display the 2 visors with same value and 1 button for increases the visors value
    return (
        <>
            <Visor visor={visor} />
        </>
    )
}

export default Visors;