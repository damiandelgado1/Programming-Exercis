import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { ProductState } from "./Product"

// Define a component for display the product name with a message
const Product = () => {

    // Display the product name with a message
    return (
        <>
            <ProductState />
        </>
    )
}

export default Product;