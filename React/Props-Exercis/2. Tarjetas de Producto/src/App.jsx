import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Products } from './Products.jsx'

// Define a component to display the three products cards
const ProductCard = () => {
    
    return (
        // Display the three products cards
        <div>
            <section className="products">
                <Products />
            </section>
        </div>
    )
}

export default ProductCard;