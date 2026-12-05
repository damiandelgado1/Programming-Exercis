import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component to display 4 buttons with state
const StateBadge = () => {

    return (
        <div>
            {/* Display the 4 buttons with states: Activo, Pendiente, Error y Completado */}
            <section className="buttons">
                <button className="active-state"> Activo </button>
                <button className="pending-state"> Pendiente </button>
                <button className="error-state"> Error </button>
                <button className="completed-state"> Completado </button>
            </section>
        </div>
    )
}

export default StateBadge;