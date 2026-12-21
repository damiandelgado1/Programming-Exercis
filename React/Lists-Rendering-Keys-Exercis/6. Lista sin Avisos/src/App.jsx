import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component for display a lists of the cities
const CitiesList = () => {

    // Create a list of the cities with 5 cities name
    const citiesLists = ["Andorra la Vella", "Escaldes-Engordany", "Encamp", "Sant Julia de Loria", "La Massana"];
    
    // Display the list of the cities with the name of the 5 cities
    return (
        <ul>
            {
                citiesLists.map((city) => {
                    return <li key={city}> {city} </li>
                })
            }
        </ul>
    )
}

export default CitiesList;