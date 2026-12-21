import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component for display a lists of products
const PricesLists = () => {

    // Create a lists of products with 5 products
    const pricesList = [
        ["Iphone 17 Pro", 1.355],
        ["Multiplica tu Dinero", 11.70],
        ["Domina el Arte de los Negocios", 16.20],
        ["Audifonos Sony Inalambricos WH-CH520", 33.94],
        ["Audifonos Sony Inalambricos 1000X Series WH1000XM4C", 239.99]
    ]

    // Display every product with their name and their precio
    return (
        <>
            <ul>
                {
                    pricesList.map((name) => {
                        return <li key={name}> Nombre: {name[0]}, Precio: €{name[1]} </li>
                    })
                }
            </ul>
        </>
    )
}

export default PricesLists;