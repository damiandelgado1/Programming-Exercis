import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { InitialPersons } from './InitialPersons'

// Define a component to display initials of the 4 persons names
const PersonsAvatars = () => {

    return (
    // Display the initials of the names each person
        <div>
            <section className="avatar-person">
                <InitialPersons />
            </section>
        </div>
    )
}

export default PersonsAvatars;