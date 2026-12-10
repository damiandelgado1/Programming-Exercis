import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component for display in a paragraph the text write in the text field
const MirrorTextField = () => {
    
    // Define the paragraph state
    const [paragraph, setParagraph] = useState();

    return (
        // Display in the paragraph the content write in the text field
        <div>
            <p> {paragraph} </p>
            <input type="text" value={paragraph} onChange={(event) => { setParagraph(event.target.value) }} />
        </div>
    )
}

export default MirrorTextField;