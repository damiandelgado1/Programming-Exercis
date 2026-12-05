import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component to display the header and footer page
const PageLayout = () => {

    return (
        <>
            <div>
                {/* Display the header with the title, subtitle, content paragraph and footer page with the company name and year */}
                <header className="company-information">
                    <h1 className="company-name"> Samsung </h1>
                    <h2 className="company-phrase"> Innovacion Tecnologica para una Vida Conectada </h2>
                </header>

                <main className="company-description">
                    <p> Samsung es una empresa global de tecnologia reconocida por desarrollar smartphones, televisores, electrodomesticos, semiconductores y otros dispositivos electronicos. Su enfoque se centra en la innovacion, el diseño y la integracion de ecosistemas tecnologicos que mejoran la experiencia de los usuarios tanto en el hogar como en el trabajo </p>
                </main>

                <footer className="company-footer">
                    <p className="company-name-year"> Samsung - 2026 </p>
                </footer>
            </div>
        </>
    )
}

export default PageLayout;