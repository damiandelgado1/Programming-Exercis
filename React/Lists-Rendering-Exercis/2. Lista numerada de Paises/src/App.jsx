import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component for display a lists of countries
const CountriesLists = () => {

    // Create a lists of countries with 5 countries
    const countriesList = ["Estados Unidos", "Reino Unido", "España", "Mexico", "Irak", "Alemania", "Turquia", "Austria"];

    // Display every country in a number list
    return (
        <>
            <ol>
                {
                    countriesList.map((country) => {
                        return <li key={country}> {country} </li>
                    })
                }
            </ol>
        </>
    )
}

export default CountriesLists;