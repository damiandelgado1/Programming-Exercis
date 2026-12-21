import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component for display the an lists of the products
const ProductsLists = () => {

    // Create a list of the 6 products, 4 differents products and 2 repeats products with price and id different
    const productsList = [
        { id: 1, name: "Iphone 14 Pro Max", price: 698.99 },
        { id: 2, name: "Habla Menos, Actua Mas", price: 9.23 },
        { id: 3, name: "Multiplica tu Dinero", price: 11.70 },
        { id: 4, name: "Toma el Control de Tu Vida", price: 15.49 },
        { id: 5, name: "Lamborghini Huracan", price: 239.99 },
        { id: 6, name: "Multiplica tu Dinero", price: 30.90 }
    ]

    // Display the lists of the products with the name and price of the 6 products
    return (
        <ul>
            {
                productsList.map((product) => {
                    return <li key={product}> {product.id} {product.name} {product.price} </li>
                })
            }
        </ul>
    )
}

export default ProductsLists;