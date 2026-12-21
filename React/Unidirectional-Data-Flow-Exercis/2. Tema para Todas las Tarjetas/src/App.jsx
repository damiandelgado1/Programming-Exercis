import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Card } from './Cards'

// Define a component for display 3 cards with a text and 1 button
const Cards = ({ cards }) => {

    // Display the 3 cards with a text and 1 button for change card theme
    return (
        <>
            <Card cards={cards} />
        </>
    )
}

export default Cards;