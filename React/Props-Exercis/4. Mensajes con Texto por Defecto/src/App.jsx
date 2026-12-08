import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { TextMessages } from './TextMessages'

// Define a component for display the text messages
const TextMessage = () => {

    // Display the text messages
    return (
        <div>
            <TextMessages />
        </div>
    )
}

export default TextMessage;