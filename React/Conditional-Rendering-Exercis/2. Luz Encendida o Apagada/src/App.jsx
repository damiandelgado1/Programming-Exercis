import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Light } from './Light.jsx'

// Define a component for display the square with a below text
const light = () => {

    // Display the square with a below text
    return (
        <>
            <Light /> 
        </>
    )
}

export default light;