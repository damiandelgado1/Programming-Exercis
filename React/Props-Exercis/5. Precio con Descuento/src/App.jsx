import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Prices } from './Prices.jsx'

// Define a component for display the 4 originals prices and optional discount percentage
const PricesDiscount = () => {

    return (
        // Display the 4 originals prices and optional discount percentage
        <div>
            <Prices />
        </div>
    )
}

export default PricesDiscount;