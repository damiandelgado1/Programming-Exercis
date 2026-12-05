import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
// import products from './main'

// Define the component to display the list of products with 5 products
const ListProducts = () => {

    // Define the list of products
    const products = [
        {name: "Aprendiendo React: Guia practica para aprender desde cero", price: 15, tag: "Oferta"},
        {name: "iPhone 16 Pro Max", price: 1.079},
        {name: "Notebook HP Omnibook 3", price: 749},
        {name: "Samsung Galaxy S24", price: 574},
        {name: "Essential Pre-workout", price: 29}
    ];

    return (
        <div>
            {
                // Loop through the products of the list 5 products
                products.map(product => (
                
                    // Display the name, price and offer tag if the product has a minor price to 20€
                    <ul>
                        <li className='product'> { product.name } { product.price } { product.tag } </li>
                    </ul>
                ))
            }
        </div>
    )
}

export default ListProducts;