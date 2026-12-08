import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { CustomGreeting } from './Persons'

// Define a component for display the greetings with the names of 3 persons
const customGreeting = () => {

    return (
        
        // Display the customs greetings to the 3 persons
        <div>
            <CustomGreeting />
        </div>
    )
}

export default customGreeting;