import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { GreetingPerson } from './LoginUser.jsx'

// Define a component for display a greeting according to session
const Greeting = () => {

    // Display a greeting with the person name that login
    return (
        <>
            <div>
                <GreetingPerson />
            </div>
        </>
    )
}

export default Greeting;