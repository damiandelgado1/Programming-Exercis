import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Zones } from './ThreeZones'

// Define a component for display a text field and 3 zones
const ThreeZones = ({ threeZones }) => {

    // Display the text field and 3 zones with the enter name person
    return (
        <>
            <div>
                <Zones zones={threeZones} />
            </div>
        </>
    )
}

export default ThreeZones;