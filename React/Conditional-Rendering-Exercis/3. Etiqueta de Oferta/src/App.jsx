import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Product } from './ProductCard'

// Define a component for display the product name with their price and if has offer
const ProductCard = () => {

    // Display the product name with their price and if has the offer tag or not
    return (
        <>
            <div>
                <Product />
            </div>
        </>
    )
}

export default ProductCard;