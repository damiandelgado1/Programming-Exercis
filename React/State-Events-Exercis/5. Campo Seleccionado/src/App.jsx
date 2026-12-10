import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Define a component for display a text field and a paragraph
const FieldText = () => {

    // Define the field text state
    const [fieldText, setFieldText] = useState("grey");

    // Define the paragraph state
    const [text, setText] = useState("Campo no seleccionado");

    // Display the field text and paragraph
    return (
        <div>
            <input type="text" onFocus={() => { setFieldText("blue"); setText("Campo seleccionado") }} style={{ border: fieldText }} onBlur={() => { setFieldText("grey"); setText("Campo no seleccionado")} } />
            <p> {text} </p>
        </div>
    )
}

export default FieldText;