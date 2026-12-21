import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component for display a fruits lists
const FruitLists = () => {

    // Create a fruits lists with 5 fruits
    const fruitLists = ["platano", "durazno", "manzana", "frutilla", "pera"];

    // Display every fruit as a list element
    return (
        <>
            <ul>
                {
                    fruitLists.map((fruit) => {
                        return <li key={fruit}> { fruit } </li>
                    })
                }
            </ul>
        </>
    )
}

export default FruitLists;