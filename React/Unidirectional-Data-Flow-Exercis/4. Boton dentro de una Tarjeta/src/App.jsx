import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Click } from './Click'

// Define a component for display the button inside in the card and the text with clicks number
const Clicks = ({ clicks }) => {

    // Display the button inside of the card and the text that show clicks number
    return (
        <>
            <div>
                <Click clicks={clicks} />
            </div>
        </>
    )
}

export default Clicks;