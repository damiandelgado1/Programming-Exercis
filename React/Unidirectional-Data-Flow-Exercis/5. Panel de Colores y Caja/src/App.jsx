import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Box } from './ColorPanel'

// Define a component for display the colors panel, the box and the text
const ColorsPanel = ({ colorsPanel }) => {

    // Display the colors panel, the box and the text that indicate the last select color
    return (
        <>
            <div>
                <Box colorPanel={colorsPanel} />
            </div>
        </>
    )
}

export default ColorsPanel;