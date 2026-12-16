import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { PersonInformation } from './Person'

// Define a component for display the person name with their age and a message indicating if is adult or minor
const Person = () => {

    // Display the person name with their age and a message indicating if is adult or minor
    return (
        <PersonInformation />
    )
}

export default Person;