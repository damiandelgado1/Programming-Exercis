import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component to display 4 buttons
const ButtonVariants = () => {
    
    return (
        <>
            <div>
                {/* Display the 4 buttons: 1 main button of blue color, 1 secondary button of gray color, 1 danger button of red color and 1 button with desactivate aspect */}
                <section className="buttons">
                    
                    {/* Every button show a different text and not set a text, display the text "Aceptar" */}
                    <button className="main-button"> Windows </button>
                    <button className="secondary-button"> SQL </button>
                    <button className="danger-button"> Angular </button>
                    <button className="desactivate-button"> Desactivado </button>
                </section>
            </div>
        </>
    )
}

export default ButtonVariants;