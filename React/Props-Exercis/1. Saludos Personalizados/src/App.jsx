import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { GreetingPersons } from './Saludo.jsx'

// Define a component to display the customs greetings
const CustomGreeting = () => {

    return (
        // Display the customs greetings with the names of persons
        <div>
            <GreetingPersons />
        </div>
    )
}

export default CustomGreeting;